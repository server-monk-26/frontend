export const ERROR_CODES = {
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  ACCOUNT_LOCKED:      'ACCOUNT_LOCKED',
  ACCOUNT_INACTIVE:    'ACCOUNT_INACTIVE',
  VALIDATION_ERROR:    'VALIDATION_ERROR',
  DUPLICATE_RESOURCE:  'DUPLICATE_RESOURCE',
  RESOURCE_NOT_FOUND:  'RESOURCE_NOT_FOUND',
  ACCESS_DENIED:       'ACCESS_DENIED',
  UNAUTHORIZED:        'UNAUTHORIZED',
  INVALID_TOKEN:       'INVALID_TOKEN',
  SESSION_REVOKED:     'SESSION_REVOKED',
  SESSION_EXPIRED:     'SESSION_EXPIRED',
};

export const ERROR_MESSAGES = {
  [ERROR_CODES.INVALID_CREDENTIALS]: 'Invalid username or password.',
  [ERROR_CODES.ACCOUNT_LOCKED]:      'Your account has been locked. Contact your administrator.',
  [ERROR_CODES.ACCOUNT_INACTIVE]:    'Your account is inactive. Contact your administrator.',
  [ERROR_CODES.DUPLICATE_RESOURCE]:  'This record already exists.',
  [ERROR_CODES.RESOURCE_NOT_FOUND]:  'The requested resource was not found.',
  [ERROR_CODES.ACCESS_DENIED]:       'You do not have permission to perform this action.',
  [ERROR_CODES.UNAUTHORIZED]:        'Please sign in to continue.',
  [ERROR_CODES.INVALID_TOKEN]:       'Your session token is invalid.',
  [ERROR_CODES.SESSION_REVOKED]:     'Your session has been revoked.',
  [ERROR_CODES.SESSION_EXPIRED]:     'Your session has expired. Please sign in again.',
};
