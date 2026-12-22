import { Stage } from './stage';
import { StageOverrides } from './types';

/**
 * TODO: UAT account id, hosted zone, and domain from CloudOps. Until then this stage
 * deploys only the *.cloudfront.net URL (no customDomain), which needs no hosted-zone lookup.
 */
export const UAT_CONFIG: StageOverrides = { stage: Stage.UAT };
