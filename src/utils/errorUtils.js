import { ERROR_MESSAGES } from '../constants/errorCodes';

export const extractApiError = (err) => {
  const errorCode  = err.response?.data?.errorCode;
  const apiMessage = err.response?.data?.message;

  if (errorCode && ERROR_MESSAGES[errorCode]) {
    return ERROR_MESSAGES[errorCode];
  }
  if (apiMessage) return apiMessage;
  return 'An unexpected error occurred. Please try again.';
};
