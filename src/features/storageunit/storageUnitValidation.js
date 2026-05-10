import * as yup from 'yup';

const optStr = yup.string().nullable().optional().transform((v) => (v === '' ? undefined : v));

const addressFields = {
  name:         yup.string().required('Name is required').max(255, 'Max 255 characters'),
  addressLine1: yup.string().required('Address line 1 is required').max(255, 'Max 255 characters'),
  addressLine2: optStr.max(255, 'Max 255 characters'),
  city:         yup.string().required('City is required').max(100, 'Max 100 characters'),
  state:        yup.string().required('State is required').max(100, 'Max 100 characters'),
  pincode:      yup.string()
    .required('Pincode is required')
    .matches(/^[0-9]{6}$/, 'Pincode must be exactly 6 digits'),
  storeManagerId: optStr,
  status:       yup.string()
    .required('Status is required')
    .oneOf(['ACTIVE', 'INACTIVE'], 'Select a valid status'),
};

export const createStorageUnitSchema = yup.object({
  legalEntityId: yup.string().required('Legal entity is required'),
  ...addressFields,
});

export const updateStorageUnitSchema = yup.object(addressFields);
