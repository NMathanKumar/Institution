import { StageConfig } from './types';

const APPLICATION = 'iet';
const SERVICE = 'ui-institution';

export const COMMON_CONFIG: Omit<StageConfig, 'stage'> = {
  application: APPLICATION,
  service: SERVICE,
  serviceName: `${APPLICATION}-${SERVICE}`,
  applicationService: 'IET Institution Portal',
  projectName: 'MSP',
  awsRegion: 'ap-southeast-1',

  retainData: false,

  names: {
    siteBucket: 'site',
    distribution: 'cdn',
  },
};
