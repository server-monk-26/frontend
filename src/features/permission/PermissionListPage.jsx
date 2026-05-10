import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchPermsStart, fetchPermsSuccess, fetchPermsFailure,
} from './permissionSlice';
import { fetchPermissionsApi } from './permissionService';
import { useDebounce } from '../../hooks/useDebounce';
import DataTable from '../../components/DataTable/DataTable';
import Pagination from '../../components/Pagination/Pagination';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import Modal from '../../components/Modal/Modal';
import PermissionCreateForm from './PermissionCreateForm';
import styles from './PermissionListPage.module.css';

const PermissionListPage = () => {
  const dispatch = useDispatch();
  const { list, pagination, loading, error } = useSelector((s) => s.permission);

  const [search,     setSearch]     = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  const loadPermissions = useCallback(async (params) => {
    dispatch(fetchPermsStart());
    try {
      const res = await fetchPermissionsApi(params);
      if (res.data.success) {
        dispatch(fetchPermsSuccess(res.data.data));
      } else {
        dispatch(fetchPermsFailure(res.data.message));
      }
    } catch (err) {
      if (process.env.NODE_ENV === 'development') console.error('[PermissionListPage]', err);
      dispatch(fetchPermsFailure(err.response?.data?.message ?? 'Failed to load permissions'));
    }
  }, [dispatch]);

  useEffect(() => {
    loadPermissions({ page: 0, size: 10, search: debouncedSearch });
  }, [debouncedSearch, loadPermissions]);

  const handlePageChange = (page) => {
    loadPermissions({ page, size: 10, search: debouncedSearch });
  };

  const columns = [
    { key: 'permissionCode', header: 'Code', render: (row) => (
      <code className={styles.code}>{row.permissionCode}</code>
    )},
    { key: 'permissionName', header: 'Name',        render: (row) => row.permissionName },
    { key: 'description',    header: 'Description', render: (row) => row.description || '—' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Permissions</h1>
          <p className={styles.meta}>
            {pagination.totalElements} permission{pagination.totalElements !== 1 ? 's' : ''}
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowCreate(true)}>
          + New Permission
        </Button>
      </div>

      <div className={styles.toolbar}>
        <input
          className={styles.searchInput}
          type="search"
          placeholder="Search by code or name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <ErrorMessage message={error} />}

      <DataTable
        columns={columns}
        data={list}
        loading={loading}
        emptyMessage="No permissions found."
      />

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onPageChange={handlePageChange}
      />

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Permission" size="md">
        <PermissionCreateForm onSuccess={() => setShowCreate(false)} />
      </Modal>
    </div>
  );
};

export default PermissionListPage;
