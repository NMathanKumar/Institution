---
inclusion: auto
name: Institution Results Service - API Standards
description: REST API design, contract, and integration standards. Use before implementing any backend endpoints or API clients.
---

# Institution Results Service - API Standards & Specifications

## API Overview

**Base URL (MVP)**: `https://api.institution-results.idp.local` (mock)  
**Base URL (Phase 2)**: `https://api.institution-results.idp.com` (production)  
**Authentication**: Bearer Token (JWT from Cognito)  
**Content-Type**: `application/json`  
**Rate Limiting**: 5 requests per 60 seconds (client-side MVP, server-side Phase 2)

---

## HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| **200** | OK - Success | Search result found |
| **201** | Created - Resource created | Invite sent, user created |
| **400** | Bad Request - Invalid input | Invalid Assessment ID format |
| **401** | Unauthorized - Auth required | Missing or invalid token |
| **403** | Forbidden - Insufficient permissions | User can't access institution |
| **404** | Not Found - Resource not found | Assessment ID not in system |
| **429** | Too Many Requests - Rate limited | 5+ requests in 60s |
| **500** | Server Error - Internal issue | Unexpected backend error |
| **503** | Service Unavailable - Temporary issue | Database temporarily down |

---

## Authentication

### JWT Token Format

```json
{
  "sub": "user-id-uuid",
  "email": "officer@university.edu",
  "institutionId": "inst-id-uuid",
  "role": "admissions_officer",
  "iat": 1660000000,
  "exp": 1660003600,
  "iss": "cognito"
}
```

### Request Header

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Token Refresh

Tokens expire in 1 hour. Client should refresh 5 minutes before expiry:

```http
POST /auth/refresh
Authorization: Bearer [current-token]

Response:
{
  "accessToken": "new-jwt-token",
  "expiresIn": 3600
}
```

---

## Endpoints

### Authentication

#### POST /auth/login

**Purpose**: Authenticate user with email/password

**Request**:
```json
{
  "email": "officer@university.edu",
  "password": "SecurePassword123!"
}
```

**Response (200)**:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600,
  "tokenType": "Bearer",
  "user": {
    "id": "user-uuid",
    "email": "officer@university.edu",
    "firstName": "John",
    "lastName": "Doe",
    "institutionId": "inst-uuid",
    "role": "admissions_officer"
  }
}
```

**Error (401)**:
```json
{
  "error": "INVALID_CREDENTIALS",
  "message": "Email or password is incorrect"
}
```

---

#### POST /auth/logout

**Purpose**: Invalidate session

**Request**:
```http
POST /auth/logout
Authorization: Bearer [token]
```

**Response (200)**:
```json
{
  "message": "Logged out successfully"
}
```

---

### Results

#### POST /results/search

**Purpose**: Search for test result by Assessment ID

**Request**:
```json
{
  "assessmentId": "ENV-HST-1234-5678"
}
```

**Response (200)** - Result Found:
```json
{
  "success": true,
  "result": {
    "id": "result-uuid",
    "assessmentId": "ENV-HST-1234-5678",
    "candidateName": "Jane Smith",
    "dateOfBirth": "1995-03-15",
    "testDate": "2026-08-01",
    "scores": {
      "listening": {
        "rawScore": 32,
        "cefr": "B2"
      },
      "reading": {
        "rawScore": 35,
        "cefr": "B2"
      },
      "writing": {
        "rawScore": 28,
        "cefr": "B1"
      },
      "speaking": {
        "rawScore": 30,
        "cefr": "B2"
      },
      "overall": {
        "rawScore": 125,
        "cefr": "B2"
      }
    },
    "validUntil": "2027-08-01"
  },
  "meetsRequirement": true
}
```

**Response (404)** - Not Found:
```json
{
  "success": false,
  "error": "RESULT_NOT_FOUND",
  "message": "No result found for Assessment ID ENV-HST-1234-5678"
}
```

**Response (400)** - Invalid Format:
```json
{
  "success": false,
  "error": "INVALID_FORMAT",
  "message": "Assessment ID must be in format ENV-HST-XXXX-XXXX"
}
```

**Response (429)** - Rate Limited:
```json
{
  "success": false,
  "error": "RATE_LIMITED",
  "message": "Too many requests. Please wait 1 minute before trying again.",
  "retryAfter": 45
}
```

---

#### GET /results/history

**Purpose**: Get user's search history (session-based)

**Request**:
```http
GET /results/history?limit=20&offset=0
Authorization: Bearer [token]
```

**Response (200)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "history-uuid",
      "assessmentId": "ENV-HST-1234-5678",
      "candidateName": "Jane Smith",
      "overallCEFR": "B2",
      "found": true,
      "timestamp": "2026-08-11T14:30:00Z"
    },
    {
      "id": "history-uuid-2",
      "assessmentId": "ENV-HST-9999-9999",
      "candidateName": null,
      "overallCEFR": null,
      "found": false,
      "timestamp": "2026-08-11T14:25:00Z"
    }
  ],
  "pagination": {
    "total": 42,
    "limit": 20,
    "offset": 0,
    "hasMore": true
  }
}
```

---

### Institution

#### GET /institution/profile

**Purpose**: Get institution profile

**Request**:
```http
GET /institution/profile
Authorization: Bearer [token]
```

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "id": "inst-uuid",
    "name": "Example University",
    "domain": "example-university.edu",
    "minCEFRRequirement": "B2",
    "memberCount": 5,
    "createdAt": "2026-01-15T10:00:00Z"
  }
}
```

---

#### PUT /institution/settings

**Purpose**: Update institution settings (min CEFR requirement)

**Request**:
```json
{
  "minCEFRRequirement": "C1"
}
```

**Response (200)**:
```json
{
  "success": true,
  "message": "Settings updated successfully",
  "data": {
    "id": "inst-uuid",
    "minCEFRRequirement": "C1",
    "updatedAt": "2026-08-11T14:30:00Z"
  }
}
```

**Response (400)**:
```json
{
  "success": false,
  "error": "INVALID_CEFR",
  "message": "CEFR level must be one of: A1, A2, B1, B2, C1, C2"
}
```

---

### Team Management

#### GET /team/members

**Purpose**: Get institution team members

**Request**:
```http
GET /team/members?limit=50&offset=0
Authorization: Bearer [token]
```

**Response (200)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "user-uuid",
      "email": "officer@university.edu",
      "firstName": "John",
      "lastName": "Doe",
      "role": "admissions_officer",
      "status": "active",
      "createdAt": "2026-08-01T10:00:00Z"
    },
    {
      "id": "user-uuid-2",
      "email": "colleague@university.edu",
      "firstName": "Jane",
      "lastName": "Smith",
      "role": "admissions_officer",
      "status": "active",
      "createdAt": "2026-08-05T14:00:00Z"
    }
  ],
  "pagination": {
    "total": 2,
    "limit": 50,
    "offset": 0
  }
}
```

---

#### POST /team/invite

**Purpose**: Invite colleague to institution

**Request**:
```json
{
  "email": "newmember@university.edu"
}
```

**Response (201)**:
```json
{
  "success": true,
  "message": "Invitation sent successfully",
  "data": {
    "id": "invite-uuid",
    "email": "newmember@university.edu",
    "status": "pending",
    "expiresAt": "2026-08-18T14:30:00Z"
  }
}
```

**Response (400)** - Duplicate Invite:
```json
{
  "success": false,
  "error": "DUPLICATE_INVITE",
  "message": "An active invitation already exists for this email"
}
```

---

#### DELETE /team/{userId}

**Purpose**: Remove team member

**Request**:
```http
DELETE /team/user-uuid
Authorization: Bearer [token]
```

**Response (200)**:
```json
{
  "success": true,
  "message": "Team member removed successfully"
}
```

**Response (403)**:
```json
{
  "success": false,
  "error": "FORBIDDEN",
  "message": "Cannot remove the institution admin"
}
```

---

### Account Management

#### POST /auth/request-access

**Purpose**: External institution requests access (manual review)

**Request** (No auth required):
```json
{
  "institutionName": "Example University",
  "email": "admin@example-university.edu",
  "role": "Admissions Officer",
  "reason": "We want to integrate IDP English Test verification into our admissions portal"
}
```

**Response (201)**:
```json
{
  "success": true,
  "message": "Access request submitted. IDP team will review and contact you within 2 business days.",
  "data": {
    "id": "request-uuid",
    "status": "pending",
    "createdAt": "2026-08-11T14:30:00Z"
  }
}
```

---

#### POST /auth/setup

**Purpose**: Set up account for invited user

**Request** (Invite token in URL: `/ro/setup?token=...`):
```json
{
  "password": "SecurePassword123!",
  "token": "invite-token-from-email"
}
```

**Response (201)**:
```json
{
  "success": true,
  "message": "Account created successfully. Please log in.",
  "data": {
    "accessToken": "jwt-token",
    "user": {
      "id": "user-uuid",
      "email": "officer@university.edu"
    }
  }
}
```

**Response (400)**:
```json
{
  "success": false,
  "error": "INVALID_TOKEN",
  "message": "Invite token is expired or invalid"
}
```

---

## Error Response Format

**Standard Error Response**:
```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "Human-readable error message",
  "details": {
    "field": "value (optional)"
  },
  "timestamp": "2026-08-11T14:30:00Z",
  "requestId": "req-uuid-for-debugging"
}
```

---

## Common Error Codes

| Code | Meaning | Action |
|------|---------|--------|
| `INVALID_CREDENTIALS` | Email/password incorrect | Retry login |
| `INVALID_FORMAT` | Input format incorrect (e.g., Assessment ID) | Show format hint to user |
| `RESULT_NOT_FOUND` | Assessment ID doesn't exist | Suggest checking ID |
| `RATE_LIMITED` | Too many requests | Show retry countdown |
| `UNAUTHORIZED` | Token missing/invalid | Redirect to login |
| `FORBIDDEN` | No permission for operation | Show permission error |
| `INTERNAL_SERVER_ERROR` | Unexpected backend error | Show generic message, include requestId |

---

## Rate Limiting

### MVP (Client-Side Only)

```javascript
// Enforce 5 searches per 60 seconds
const RATE_LIMIT = {
  requests: 5,
  windowMs: 60000, // 60 seconds
};

const checkRateLimit = (userId) => {
  const now = Date.now();
  const userSearches = searchHistory[userId] || [];
  
  // Remove old searches outside window
  const recentSearches = userSearches.filter(
    (time) => now - time < RATE_LIMIT.windowMs
  );
  
  if (recentSearches.length >= RATE_LIMIT.requests) {
    const timeUntilReset = RATE_LIMIT.windowMs - (now - recentSearches[0]);
    return { allowed: false, retryAfter: Math.ceil(timeUntilReset / 1000) };
  }
  
  return { allowed: true };
};
```

### Phase 2 (Server-Side + Rate Limit Headers)

```http
Response Headers:
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 2
X-RateLimit-Reset: 1660003600
Retry-After: 45
```

---

## MVP Data Mocking

For MVP (before backend integration), mock API responses:

```javascript
// services/api.js - Mock Implementation
export const searchResults = async (assessmentId) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Mock database
  const mockResults = {
    'ENV-HST-1234-5678': {
      candidateName: 'Jane Smith',
      scores: { overall: { cefr: 'B2' } },
    },
    'ENV-HST-9999-9999': {
      candidateName: 'John Brown',
      scores: { overall: { cefr: 'C1' } },
    },
  };

  if (!mockResults[assessmentId]) {
    throw { response: { status: 404 } };
  }

  return mockResults[assessmentId];
};
```

---

## Phase 2: Backend Integration Checklist

- [ ] Results API endpoint defined + schema agreed
- [ ] Institution database table schema finalized
- [ ] User authentication (Cognito) configured
- [ ] Rate limiting implemented server-side (Redis or DynamoDB)
- [ ] Audit logging configured (CloudWatch)
- [ ] API Gateway endpoints deployed
- [ ] Lambda handlers tested
- [ ] Security review completed + approved
- [ ] Pen testing passed
- [ ] Load testing (1000+ concurrent users)
- [ ] Failover & disaster recovery tested

---

**Last Updated**: August 11, 2026  
**Version**: 1.0 (DRAFT)
