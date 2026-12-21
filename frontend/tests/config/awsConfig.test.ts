describe('awsConfig', () => {
  const ORIGINAL_ENV = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...ORIGINAL_ENV };
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  it('reports unconfigured and skips Amplify.configure when env vars are missing or placeholders', () => {
    const configure = jest.fn();
    jest.doMock('aws-amplify', () => ({ Amplify: { configure } }));

    delete process.env.VITE_AWS_COGNITO_USER_POOL_ID;
    delete process.env.VITE_AWS_COGNITO_CLIENT_ID;

    const { isCognitoConfigured, initializeAmplify } = require('@/config/awsConfig');
    expect(isCognitoConfigured()).toBe(false);
    initializeAmplify();
    expect(configure).not.toHaveBeenCalled();
  });

  it('reports configured and initializes Amplify when valid Cognito env vars are present', () => {
    const configure = jest.fn();
    jest.doMock('aws-amplify', () => ({ Amplify: { configure } }));

    process.env.VITE_AWS_REGION = 'ap-southeast-1';
    process.env.VITE_AWS_COGNITO_USER_POOL_ID = 'ap-southeast-1_6VbH4mWUG';
    process.env.VITE_AWS_COGNITO_CLIENT_ID = '76sf25noiodrt53ujtmhhk58i7';

    const { isCognitoConfigured, initializeAmplify } = require('@/config/awsConfig');
    expect(isCognitoConfigured()).toBe(true);
    initializeAmplify();
    expect(configure).toHaveBeenCalledWith({
      Auth: {
        Cognito: {
          region: 'ap-southeast-1',
          userPoolId: 'ap-southeast-1_6VbH4mWUG',
          userPoolClientId: '76sf25noiodrt53ujtmhhk58i7',
        },
      },
    });
  });
});
