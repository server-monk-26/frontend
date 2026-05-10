import * as yup from 'yup';

export const createOrganisationSchema = yup.object({
  organisationName: yup.string().required('Organisation name is required').max(255),
  ownerFirstName:   yup.string().required('First name is required').max(100),
  ownerLastName:    yup.string().required('Last name is required').max(100),
  ownerEmail:       yup.string().email('Invalid email').required('Email is required'),
  ownerPhone:       yup.string()
    .matches(/^\+?[0-9]{7,20}$/, 'Invalid phone number')
    .required('Phone is required'),
  status: yup.string()
    .oneOf(['ACTIVE', 'INACTIVE', 'TRIAL'], 'Invalid status')
    .required('Status is required'),
});
