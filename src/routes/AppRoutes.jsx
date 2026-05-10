import { Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout              from '../layouts/AuthLayout';
import AppLayout               from '../layouts/AppLayout';
import ProtectedRoute          from '../components/ProtectedRoute';
import RoleGuard               from '../components/RoleGuard';
import DefaultRedirect         from '../components/DefaultRedirect';
import LoginPage               from '../features/auth/LoginPage';
import ResetPasswordPage       from '../features/auth/ResetPasswordPage';
import OrganisationListPage    from '../features/organisation/OrganisationListPage';
import PermissionListPage      from '../features/permission/PermissionListPage';
import AdminDashboardPage      from '../features/dashboard/AdminDashboardPage';
import EmployeeListPage        from '../features/employee/EmployeeListPage';
import ProductListPage         from '../features/product/ProductListPage';
import PartiesListPage         from '../features/parties/PartiesListPage';
import LegalEntityListPage     from '../features/legalentity/LegalEntityListPage';
import DocumentConfigPage      from '../features/documentconfig/DocumentConfigPage';
import StorageUnitListPage     from '../features/storageunit/StorageUnitListPage';
import OnboardingPage          from '../features/onboarding/OnboardingPage';

const AppRoutes = () => (
  <Routes>
    <Route element={<AuthLayout />}>
      <Route path="/login"          element={<LoginPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
    </Route>

    <Route element={<ProtectedRoute />}>
      {/* Onboarding — protected but NO AppLayout (full-page, no sidebar/navbar) */}
      <Route path="/app/onboarding" element={
        <RoleGuard roles={['ADMIN']}>
          <OnboardingPage />
        </RoleGuard>
      } />

      <Route element={<AppLayout />}>

        {/* MASTER_ADMIN routes */}
        <Route path="/app/organisations" element={
          <RoleGuard roles={['MASTER_ADMIN']}>
            <OrganisationListPage />
          </RoleGuard>
        } />
        <Route path="/app/permissions" element={
          <RoleGuard roles={['MASTER_ADMIN', 'ADMIN']}>
            <PermissionListPage />
          </RoleGuard>
        } />

        {/* ADMIN routes */}
        <Route path="/app/dashboard" element={
          <RoleGuard roles={['ADMIN']}>
            <AdminDashboardPage />
          </RoleGuard>
        } />
        <Route path="/app/employees" element={
          <RoleGuard roles={['ADMIN']}>
            <EmployeeListPage />
          </RoleGuard>
        } />
        <Route path="/app/products" element={
          <RoleGuard roles={['ADMIN']}>
            <ProductListPage />
          </RoleGuard>
        } />
        <Route path="/app/parties" element={
          <RoleGuard roles={['ADMIN']}>
            <PartiesListPage />
          </RoleGuard>
        } />

        {/* ADMIN — Business Setup */}
        <Route path="/app/legal-entities" element={
          <RoleGuard roles={['ADMIN']}>
            <LegalEntityListPage />
          </RoleGuard>
        } />
        <Route path="/app/legal-entities/:legalEntityId/documents" element={
          <RoleGuard roles={['ADMIN']}>
            <DocumentConfigPage />
          </RoleGuard>
        } />
        <Route path="/app/storage-units" element={
          <RoleGuard roles={['ADMIN']}>
            <StorageUnitListPage />
          </RoleGuard>
        } />

        {/* Default: redirect based on role */}
        <Route path="/app" element={<DefaultRedirect />} />
      </Route>
    </Route>

    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>
);

export default AppRoutes;
