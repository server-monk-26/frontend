import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchLegalEntitiesStart, fetchLegalEntitiesSuccess, fetchLegalEntitiesFailure,
  setSelectedLegalEntity,
} from './legalEntitySlice';
import { fetchLegalEntitiesApi } from './legalEntityService';
import { useDebounce } from '../../hooks/useDebounce';
import DataTable from '../../components/DataTable/DataTable';
import Pagination from '../../components/Pagination/Pagination';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import Modal from '../../components/Modal/Modal';
import LegalEntityForm from './LegalEntityForm';
import LegalEntityDetailModal from './LegalEntityDetailModal';
import styles from './LegalEntityListPage.module.css';

const LegalEntityListPage = () => {
  const dispatch = useDispatch();
  const { list, pagination, loading, error, selected } = useSelector((s) => s.legalEntity);

  const [search,     setSearch]     = useState('');
  const [status,     setStatus]     = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [showEdit,   setShowEdit]   = useState(false);
  const debouncedSearch = useDebounce(search, 300);

  const load = useCallback(async (params) => {
    dispatch(fetchLegalEntitiesStart());
    try {
      const res = await fetchLegalEntitiesApi(params);
      if (res.data.success) {
        dispatch(fetchLegalEntitiesSuccess(res.data.data));
      } else {
        dispatch(fetchLegalEntitiesFailure(res.data.message));
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error('[LegalEntityListPage]', err);
      dispatch(fetchLegalEntitiesFailure(
        err.response?.data?.message ?? 'Failed to load legal entities'
      ));
    }
  }, [dispatch]);

  useEffect(() => {
    load({ page: 0, size: 10, search: debouncedSearch || undefined, status: status || undefined });
  }, [debouncedSearch, status, load]);

  const handlePageChange = (page) => {
    load({ page, size: 10, search: debouncedSearch || undefined, status: status || undefined });
  };

  const handleRowClick = (entity) => {
    dispatch(setSelectedLegalEntity(entity));
    setShowDetail(true);
  };

  const handleEditClick = () => {
    setShowDetail(false);
    setShowEdit(true);
  };

  const columns = [
    {
      key: 'name', header: 'Legal Entity',
      render: (row) => <span className={styles.name}>{row.name}</span>,
    },
    { key: 'email',  header: 'Email',  render: (row) => row.email  ?? '—' },
    { key: 'city',   header: 'City',   render: (row) => row.city   ?? '—' },
    { key: 'gstNo',  header: 'GST No', render: (row) => row.gstNo  ?? '—' },
    { key: 'status', header: 'Status', render: (row) => <Badge status={row.status} /> },
    {
      key: 'actions', header: '',
      render: (row) => (
        <Button variant="ghost" size="sm"
          onClick={(e) => { e.stopPropagation(); handleRowClick(row); }}>
          View
        </Button>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Legal Entities</h1>
          <p className={styles.meta}>
            {pagination.totalElements} legal entit{pagination.totalElements !== 1 ? 'ies' : 'y'}
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowCreate(true)}>
          + New Legal Entity
        </Button>
      </div>

      <div className={styles.toolbar}>
        <input
          className={styles.searchInput}
          type="search"
          placeholder="Search by name, city or GST…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className={styles.filterSelect}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
      </div>

      {error && <ErrorMessage message={error} />}

      <DataTable
        columns={columns}
        data={list}
        loading={loading}
        emptyMessage="No legal entities found."
      />

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onPageChange={handlePageChange}
      />

      {/* Create */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)}
             title="Create Legal Entity" size="lg">
        <LegalEntityForm
          onSuccess={() => setShowCreate(false)}
          onCancel={() => setShowCreate(false)}
        />
      </Modal>

      {/* Detail */}
      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)}
             title="Legal Entity Details" size="lg">
        <LegalEntityDetailModal
          onClose={() => setShowDetail(false)}
          onEdit={handleEditClick}
        />
      </Modal>

      {/* Edit */}
      <Modal isOpen={showEdit} onClose={() => setShowEdit(false)}
             title="Edit Legal Entity" size="lg">
        <LegalEntityForm
          entity={selected}
          onSuccess={() => setShowEdit(false)}
          onCancel={() => setShowEdit(false)}
        />
      </Modal>
    </div>
  );
};

export default LegalEntityListPage;
