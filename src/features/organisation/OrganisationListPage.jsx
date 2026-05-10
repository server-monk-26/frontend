import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchOrgsStart, fetchOrgsSuccess, fetchOrgsFailure, setSelectedOrg,
} from './organisationSlice';
import { fetchOrganisationsApi } from './organisationService';
import { useDebounce } from '../../hooks/useDebounce';
import DataTable from '../../components/DataTable/DataTable';
import Pagination from '../../components/Pagination/Pagination';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import Modal from '../../components/Modal/Modal';
import OrganisationCreateForm from './OrganisationCreateForm';
import OrganisationDetailModal from './OrganisationDetailModal';
import styles from './OrganisationListPage.module.css';

const OrganisationListPage = () => {
  const dispatch    = useDispatch();
  const { list, pagination, loading, error } = useSelector((s) => s.organisation);

  const [search,       setSearch]       = useState('');
  const [showCreate,   setShowCreate]   = useState(false);
  const [showDetail,   setShowDetail]   = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  const loadOrganisations = useCallback(async (params) => {
    dispatch(fetchOrgsStart());
    try {
      const res = await fetchOrganisationsApi(params);
      if (res.data.success) {
        dispatch(fetchOrgsSuccess(res.data.data));
      } else {
        dispatch(fetchOrgsFailure(res.data.message));
      }
    } catch (err) {
      if (process.env.NODE_ENV === 'development') console.error('[OrganisationListPage]', err);
      dispatch(fetchOrgsFailure(err.response?.data?.message ?? 'Failed to load organisations'));
    }
  }, [dispatch]);

  useEffect(() => {
    loadOrganisations({ page: 0, size: 10, search: debouncedSearch });
  }, [debouncedSearch, loadOrganisations]);

  const handlePageChange = (page) => {
    loadOrganisations({ page, size: 10, search: debouncedSearch });
  };

  const handleRowClick = (org) => {
    dispatch(setSelectedOrg(org));
    setShowDetail(true);
  };

  const columns = [
    { key: 'organisationName', header: 'Organisation', render: (row) => (
      <span className={styles.orgName}>{row.organisationName}</span>
    )},
    { key: 'ownerEmail',  header: 'Owner Email',  render: (row) => row.ownerEmail },
    { key: 'ownerPhone',  header: 'Phone',         render: (row) => row.ownerPhone },
    { key: 'status',      header: 'Status',        render: (row) => <Badge status={row.status} /> },
    { key: 'actions',     header: '',              render: (row) => (
      <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleRowClick(row); }}>
        View
      </Button>
    )},
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Organisations</h1>
          <p className={styles.meta}>
            {pagination.totalElements} organisation{pagination.totalElements !== 1 ? 's' : ''}
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowCreate(true)}>
          + New Organisation
        </Button>
      </div>

      <div className={styles.toolbar}>
        <input
          className={styles.searchInput}
          type="search"
          placeholder="Search organisations…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <ErrorMessage message={error} />}

      <DataTable
        columns={columns}
        data={list}
        loading={loading}
        emptyMessage="No organisations found."
      />

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onPageChange={handlePageChange}
      />

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Organisation" size="lg">
        <OrganisationCreateForm onSuccess={() => setShowCreate(false)} />
      </Modal>

      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title="Organisation Details" size="lg">
        <OrganisationDetailModal onClose={() => setShowDetail(false)} />
      </Modal>
    </div>
  );
};

export default OrganisationListPage;
