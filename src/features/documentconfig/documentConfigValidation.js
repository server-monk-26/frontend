import * as yup from 'yup';

const optStr = yup.string().nullable().optional().transform((v) => (v === '' ? undefined : v));

export const updateDocumentConfigSchema = yup.object({
  prefix:             yup.string().required('Prefix is required').max(20, 'Max 20 characters'),
  startingNumber:     yup.number()
    .typeError('Must be a number')
    .required('Starting number is required')
    .min(1, 'Must be at least 1')
    .integer('Must be a whole number'),
  currentNumber:      yup.number()
    .typeError('Must be a number')
    .required('Current number is required')
    .min(1, 'Must be at least 1')
    .integer('Must be a whole number'),
  signatureKey:       optStr.max(500, 'Max 500 characters'),
  termsAndConditions: optStr,
  footerNotes:        optStr,
});
