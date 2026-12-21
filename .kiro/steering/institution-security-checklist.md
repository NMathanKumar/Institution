---
inclusion: auto
name: Institution Results Service - Security Checklist
description: Security requirements, vulnerability prevention, and security testing standards. Review before launch and during security audits.
---

# Institution Results Service - Security Checklist

## Security Overview

**Governance Tier**: HIGH  
**Risk Level**: MEDIUM (handles authentication, PII, test results)  
**Compliance**: GDPR-ready, SOC 2 considerations  
**Threat Model**: Authentication bypass, data leaks, rate limit abuse, XSS, CSRF  

---

## Pre-Launch Security Checklist

### Authentication & Authorization

#### Sign-In / Session Management

- [ ] **Cognito Integration Complete**
  - [ ] Cognito User Pool configured
  - [ ] Email verification enabled
  - [ ] MFA optional (not required for MVP, consider Phase 2)
  - [ ] Password policy enforced: Min 12 chars, complexity
  - [ ] Session timeout: 1 hour of inactivity

- [ ] **JWT Token Security**
  - [ ] Tokens stored in HttpOnly, Secure cookies (not localStorage)
  - [ ] Token expiration: 1 hour
  - [ ] Token refresh: 5 minutes before expiry
  - [ ] Tokens cleared on logout
  - [ ] No sensitive data in JWT payload

- [ ] **Account Lockout**
  - [ ] After 5 failed login attempts, 15-minute lockout
  - [ ] User notified of failed attempts
  - [ ] Admin can unlock account manually

#### Access Control

- [ ] **Role-Based Access**
  - [ ] Flat permission model (MVP): All users = Admissions Officers
  - [ ] Institution isolation: Users can only access their institution's data
  - [ ] Team members verified before access grant
  - [ ] Invite tokens expire after 7 days

- [ ] **API Authorization**
  - [ ] Every endpoint validates JWT token
  - [ ] Every endpoint verifies institutionId matches user's institution
  - [ ] Service-to-service calls use IAM roles (backend)

---

### Data Protection

#### Encryption in Transit

- [ ] **HTTPS/TLS**
  - [ ] All endpoints HTTPS only (HTTP redirects to HTTPS)
  - [ ] TLS 1.2+ minimum
  - [ ] Certificate pinning (optional, Phase 2)
  - [ ] HSTS header: `Strict-Transport-Security: max-age=31536000`

#### Encryption at Rest (Phase 2)

- [ ] **Database Encryption**
  - [ ] DynamoDB encryption enabled (AES-256)
  - [ ] Database backups encrypted
  - [ ] Keys managed by AWS KMS

- [ ] **Secrets Management**
  - [ ] Cognito credentials in AWS Secrets Manager
  - [ ] API keys in Secrets Manager
  - [ ] Never commit secrets to git
  - [ ] `.env.example` without actual values

#### PII Protection

- [ ] **Data Minimization**
  - [ ] Only collect: email, firstName, lastName, assessmentId (from user)
  - [ ] Don't store password (Cognito handles it)
  - [ ] Don't store full candidate names unnecessarily

- [ ] **Data Logging**
  - [ ] Never log full emails, passwords, tokens
  - [ ] Mask sensitive data in logs: `officer@******.edu`
  - [ ] Log only userId, action, result (no PII)

- [ ] **Data Retention**
  - [ ] Search history deleted after 90 days (TTL)
  - [ ] Invite tokens expire after 7 days
  - [ ] Deleted user data purged within 30 days

---

### Rate Limiting & Abuse Prevention

#### Client-Side (MVP)

- [ ] **Search Rate Limiting (MVP)**
  - [ ] Max 5 searches per 60 seconds enforced
  - [ ] User feedback: "5 searches remaining"
  - [ ] After limit reached: Show countdown timer
  - [ ] Clear on logout

#### Server-Side (Before Production)

- [ ] **API Rate Limiting**
  - [ ] Implemented via Lambda + DynamoDB or Redis
  - [ ] Rate limit headers: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`
  - [ ] Return 429 (Too Many Requests) when exceeded
  - [ ] Include `Retry-After` header

- [ ] **Login Brute Force Protection**
  - [ ] Rate limit login attempts: 5 per minute per IP
  - [ ] Rate limit per username: 10 per 30 minutes
  - [ ] Log failed attempts for security review

- [ ] **IP-Based Throttling (Optional)**
  - [ ] CloudFront rate limiting: 2000 requests/5 minutes per IP
  - [ ] DDoS protection via AWS Shield (Standard)

---

### Input Validation & Sanitization

#### Client-Side Validation

- [ ] **Assessment ID Validation**
  - [ ] Format check: `ENV-HST-\d{4}-\d{4}`
  - [ ] Show format hint: "e.g., ENV-HST-1234-5678"
  - [ ] Reject invalid formats before server call

- [ ] **Email Validation**
  - [ ] HTML5 email input type
  - [ ] Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
  - [ ] Lowercase before API call

- [ ] **Password Validation (Cognito handles server-side)**
  - [ ] Min 8 characters
  - [ ] At least 1 uppercase letter
  - [ ] At least 1 number
  - [ ] At least 1 special character

#### Server-Side Validation (Phase 2)

- [ ] **Input Sanitization**
  - [ ] Whitelist allowed Assessment ID format
  - [ ] Reject SQL injection attempts
  - [ ] Sanitize HTML/JS in user-submitted text (invitations, settings)
  - [ ] Length limits: email (254 chars), name (100 chars)

---

### Cross-Site Scripting (XSS) Prevention

- [ ] **Content Security Policy**
  ```
  Content-Security-Policy: 
    default-src 'self'; 
    script-src 'self'; 
    style-src 'self' 'unsafe-inline'; 
    img-src 'self' https:; 
    connect-src 'self' https://cognito-idp.*.amazonaws.com
  ```

- [ ] **XSS Protections**
  - [ ] React escapes JSX by default (use)
  - [ ] Never use `dangerouslySetInnerHTML`
  - [ ] Text content in components (not user HTML)
  - [ ] Sanitize API response data before display

- [ ] **Third-Party Scripts**
  - [ ] Whitelist only necessary scripts
  - [ ] Use Subresource Integrity (SRI) hashing
  - [ ] No arbitrary CDN scripts

---

### Cross-Site Request Forgery (CSRF) Prevention

- [ ] **SameSite Cookie Attribute**
  ```
  Set-Cookie: jwt=token; SameSite=Strict; HttpOnly; Secure
  ```

- [ ] **CSRF Tokens (if not using SameSite)**
  - [ ] Generate CSRF token on page load
  - [ ] Include in POST/PUT/DELETE requests
  - [ ] Server validates token matches session

---

### Audit Logging (Phase 2 - Before Production)

- [ ] **Logging Infrastructure**
  - [ ] CloudWatch Logs enabled for all Lambda functions
  - [ ] API Gateway access logs enabled
  - [ ] Log retention: 30 days (adjustable)

- [ ] **Audit Log Events**
  - [ ] Login success/failure (timestamp, userId, IP)
  - [ ] Result search (userId, assessmentId, found/not found)
  - [ ] Team member invite (inviter, invitee, timestamp)
  - [ ] Settings changes (what changed, by whom, timestamp)
  - [ ] Access denial events (unauthorized attempt, reason)

- [ ] **Audit Log Access**
  - [ ] Logs readable only by authorized personnel
  - [ ] Logs immutable (append-only)
  - [ ] Regular review for suspicious patterns
  - [ ] Alerting on critical events (5+ failed logins, etc.)

---

### Dependency & Supply Chain Security

- [ ] **Dependency Management**
  - [ ] npm packages vetted for security
  - [ ] Run `npm audit` before deployment
  - [ ] No high-risk vulnerabilities
  - [ ] `npm-check-updates` reviewed monthly
  - [ ] Lock file (`package-lock.json`) committed

- [ ] **Build Pipeline Security**
  - [ ] No secrets in build logs
  - [ ] Builds reproducible and signed
  - [ ] Artifacts scanned with Snyk/OWASP
  - [ ] CI/CD pipeline protected (GitLab CI only)

---

### Security Testing

#### Before MVP Launch

- [ ] **Security Code Review**
  - [ ] Auth flows reviewed by security team
  - [ ] Rate limiting logic verified
  - [ ] No hardcoded secrets
  - [ ] No dangerous functions (eval, etc.)

- [ ] **OWASP Top 10 Check**
  - [ ] A01 - Broken Access Control: Role-based access verified
  - [ ] A02 - Cryptographic Failures: TLS + secrets reviewed
  - [ ] A03 - Injection: Input validation tested
  - [ ] A04 - Insecure Design: Architecture reviewed
  - [ ] A05 - Security Misconfiguration: Config reviewed
  - [ ] A06 - Vulnerable Components: Dependencies audited
  - [ ] A07 - Auth Failures: Cognito config verified
  - [ ] A08 - Software/Data Integrity: Signed builds
  - [ ] A09 - Logging/Monitoring: CloudWatch setup
  - [ ] A10 - SSRF: N/A (no backend calls to external services MVP)

#### Before Production (Phase 2)

- [ ] **Penetration Testing**
  - [ ] Professional pen test (3-5 days)
  - [ ] Focus: Auth bypass, injection, privilege escalation
  - [ ] All findings remediated
  - [ ] Sign-off from security team

- [ ] **Vulnerability Scanning**
  - [ ] Snyk SCA/SAST scan clean
  - [ ] OWASP ZAP scan clean
  - [ ] No high/critical findings

- [ ] **Load & Stress Testing**
  - [ ] 1000+ concurrent users tested
  - [ ] Rate limiting holds under load
  - [ ] No data leaks under stress
  - [ ] Graceful degradation

---

## Common Security Vulnerabilities & Mitigations

### Vulnerability 1: SQL Injection

**Risk**: If using SQL databases (not DynamoDB MVP)

**Prevention**:
- [ ] Use parameterized queries (DynamoDB queries are parameter-safe)
- [ ] Never concatenate user input into queries
- [ ] Validate input format before query

---

### Vulnerability 2: Broken Authentication

**Risk**: Session hijacking, weak password policy

**Prevention**:
- [ ] Use Cognito (managed service, secure)
- [ ] Enforce strong passwords
- [ ] Automatic logout after 1 hour inactivity
- [ ] Clear tokens on logout
- [ ] HTTPS only

---

### Vulnerability 3: Sensitive Data Exposure

**Risk**: PII logged, stored in localStorage, exposed in URLs

**Prevention**:
- [ ] Never log full emails/names
- [ ] Store tokens in HttpOnly cookies only
- [ ] HTTPS for all API calls
- [ ] Mask sensitive data in logs
- [ ] Encrypt at-rest (Phase 2)

---

### Vulnerability 4: Rate Limit Bypass

**Risk**: Attackers perform unlimited searches/brute force

**Prevention**:
- [ ] Server-side rate limiting (not client-side only)
- [ ] Per-user rate limits
- [ ] Per-IP rate limits
- [ ] Exponential backoff
- [ ] CAPTCHA after repeated failures (future)

---

### Vulnerability 5: Cross-Site Scripting (XSS)

**Risk**: Attacker injects malicious scripts

**Prevention**:
- [ ] React escapes JSX by default
- [ ] Never use `dangerouslySetInnerHTML`
- [ ] Content Security Policy header
- [ ] Input sanitization (server-side)
- [ ] Regular security testing

---

### Vulnerability 6: Insecure Direct Object Reference (IDOR)

**Risk**: User can access another institution's data via URL manipulation

**Prevention**:
- [ ] Validate institutionId on every API request
- [ ] User can only access their own institution
- [ ] No direct object references in URLs (use UUID, not sequential IDs)
- [ ] Example: `/institution/123` → verify user owns institution 123

---

## Post-Launch Security Monitoring

### Incident Response Plan

- [ ] **Incident Classification**
  - [ ] Critical: Data breach, complete service down
  - [ ] High: Auth bypass, partial service down
  - [ ] Medium: Performance degradation, minor data exposure
  - [ ] Low: Non-critical bugs, typos

- [ ] **Incident Response Team**
  - [ ] Security lead: [Name]
  - [ ] On-call engineer: [Rotation]
  - [ ] Product owner: [Name]
  - [ ] Comms lead: [Name]

- [ ] **Response Timeline**
  - [ ] Critical: 15-minute initial response, 1-hour status update
  - [ ] High: 1-hour response, 2-hour update
  - [ ] Medium/Low: Business hours response

### Continuous Security

- [ ] **Monthly**
  - [ ] Review audit logs for anomalies
  - [ ] Run `npm audit`, update dependencies
  - [ ] Check for new CVEs affecting dependencies

- [ ] **Quarterly**
  - [ ] Security training for team
  - [ ] Review and update security checklist
  - [ ] Penetration test (sample flows)

- [ ] **Annually**
  - [ ] Full security audit
  - [ ] Third-party pen test
  - [ ] SOC 2 audit (if required)

---

## Security Sign-Off

| Role | Name | Sign-Off Date |
|------|------|---------------|
| Security Lead | Romualdo Antonio | _____________ |
| Product Owner | Agnes Lee / Christopher Thomas | _____________ |
| Data Governance | Karthikeyan B | _____________ |
| CTO / Tech Lead | [Name] | _____________ |

---

**Last Updated**: August 11, 2026  
**Version**: 1.0 (DRAFT)  
**Next Review**: Before MVP launch
