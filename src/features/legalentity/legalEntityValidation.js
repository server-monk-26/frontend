import * as yup from 'yup';

// Reusable: convert empty string → undefined so optional matches don't fire on blank inputs
const optStr = yup.string().nullable().optional().transform((v) => (v === '' ? undefined : v));

export const legalEntitySchema = yup.object({
  name:         yup.string().required('Name is required').max(255, 'Max 255 characters'),
  email:        optStr.email('Invalid email format').max(255, 'Max 255 characters'),
  phoneNo:      optStr
    .max(20, 'Max 20 characters')
    .matches(/^\+?[0-9]{7,20}$/, { message: 'Invalid phone number', excludeEmptyString: true }),
  website:      optStr.max(255, 'Max 255 characters'),
  addressLine1: yup.string().required('Address line 1 is required').max(255, 'Max 255 characters'),
  addressLine2: optStr.max(255, 'Max 255 characters'),
  city:         yup.string().required('City is required').max(100, 'Max 100 characters'),
  state:        yup.string().required('State is required').max(100, 'Max 100 characters'),
  pincode:      yup.string()
    .required('Pincode is required')
    .matches(/^[0-9]{6}$/, 'Pincode must be exactly 6 digits'),
  gstNo:        optStr.matches(
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
    { message: 'Invalid GST number (e.g. 27AABCU9603R1ZX)', excludeEmptyString: true }
  ),
  panNo:        optStr.matches(
    /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
    { message: 'Invalid PAN number (e.g. AABCU9603R)', excludeEmptyString: true }
  ),
  status:       yup.string()
    .required('Status is required')
    .oneOf(['ACTIVE', 'INACTIVE'], 'Select a valid status'),
});
