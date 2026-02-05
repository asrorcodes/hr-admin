/**
 * Utility function to extract error message from API errors
 */
export const getErrorMessage = (error: any, defaultMessage: string): string => {
  return error?.response?.data?.message || error?.message || defaultMessage;
};
