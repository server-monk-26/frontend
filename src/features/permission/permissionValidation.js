import * as yup from 'yup';

export const createPermissionSchema = yup.object({
  permissionCode: yup.string()
    .matches(/^[A-Z0-9_]+$/, 'Code must be uppercase letters, numbers, and underscores only')
    .required('Permission code is required'),
  permissionName: yup.string().required('Permission name is required').max(255),
  description:    yup.string().max(500).optional(),
});
