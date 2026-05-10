export const SIDEBAR_CONFIG = [
  // ── MASTER_ADMIN ──────────────────────────────────────────
  {
    key:   'organisations',
    type:  'item',
    label: 'Organisations',
    icon:  'BuildingOfficeIcon',
    path:  '/app/organisations',
    roles: ['MASTER_ADMIN'],
  },
  {
    key:   'permissions',
    type:  'item',
    label: 'Permissions',
    icon:  'KeyIcon',
    path:  '/app/permissions',
    roles: ['MASTER_ADMIN'],
  },

  // ── ADMIN ─────────────────────────────────────────────────
  {
    key:   'dashboard',
    type:  'item',
    label: 'Admin Dashboard',
    icon:  'DashboardIcon',
    path:  '/app/dashboard',
    roles: ['ADMIN'],
  },
  {
    key:   'employees',
    type:  'item',
    label: 'Employee',
    icon:  'UsersIcon',
    path:  '/app/employees',
    roles: ['ADMIN'],
  },
  {
    key:   'business-setup',
    type:  'group',
    label: 'Business Setup',
    icon:  'BusinessSetupIcon',
    roles: ['ADMIN'],
    children: [
      {
        key:   'legal-entities',
        label: 'Legal Entities',
        icon:  'LegalEntityIcon',
        path:  '/app/legal-entities',
        roles: ['ADMIN'],
      },
      {
        key:   'storage-units',
        label: 'Storage Units',
        icon:  'StorageIcon',
        path:  '/app/storage-units',
        roles: ['ADMIN'],
      },
    ],
  },
  {
    key:   'master-data',
    type:  'group',
    label: 'Master Data',
    icon:  'DatabaseIcon',
    roles: ['ADMIN'],
    children: [
      {
        key:   'products',
        label: 'Product',
        icon:  'PackageIcon',
        path:  '/app/products',
        roles: ['ADMIN'],
      },
      {
        key:   'parties',
        label: 'Parties',
        icon:  'PartiesIcon',
        path:  '/app/parties',
        roles: ['ADMIN'],
      },
    ],
  },
];
