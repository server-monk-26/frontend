import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchStorageUnitsStart, fetchStorageUnitsSuccess, fetchStorageUnitsFailure,
  setSelectedStorageUnit,
} from './storageUnitSlice';
import { fetchStorageUnitsApi } from './storageUnitService';
import { fetchLegalEntitiesApi } from '../legalentity/legalEntityService';
import { useDebounce } from '../../hooks/useDebounce';
import DataTable from '../../components/DataTable/DataTable';
import Pagination from '../../components/Pagination/Pagination';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import Modal from '../../components/Modal/Modal';
import StorageUnitForm from './StorageUnitForm';
import StorageUnitDetailModal from './StorageUnitDetailModal';
import styles from './StorageUnitListPage.module.css';

const StorageUnitListPage = () => {
  const dispatch = useDispatch();
  const { list, pagination, loading, error, selected } = useSelector((s) => s.storageUnit);

  const [search,        setSearch]        = useState('');
  const [legalEntityId, setLegalEntityId] = useState('');
  const [status,        setStatus]        = useState('');
  const [showCreate,    setShowCreate]    = useState(false);
  const [showDetail,    setShowDetail]    = useState(false);
  const [showEdit,      setShowEdit]      = useState(false);
  const [legalEntities, setLegalEntities] = useState([]);
  const debouncedSearch = useDebounce(search, 300);

  // Load legal entities for the filter dropdown
  useEffect(() => {
    fetchLegalEntitiesApi({ page: 0, size: 100 })
      .then((res) => { if (res.data.success) setLegalEntities(res.data.data.content); })
      .catch(() => {});
  }, []);

  const load = useCallback(async (params) => {
    dispatch(fetchStorageUnitsStart());
    try {
      const res = await fetchStorageUnitsApi(params);
      if (res.data.success) {
        dispatch(fetchStorageUnitsSuccess(res.data.data));
      } else {
        dispatch(fetchStorageUnitsFailure(res.data.message));
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error('[StorageUnitListPage]', err);
      dispatch(fetchStorageUnitsFailure(
        err.response?.data?.message ?? 'Failed to load storage units'
      ));
    }
  }, [dispatch]);

  useEffect(() => {
    load({
      page:          0,
      size:          10,
      search:        debouncedSearch  || undefined,
      legalEntityId: legalEntityId    || undefined,
      status:        status           || undefined,
    });
  }, [debouncedSearch, legalEntityId, status, load]);

  const handlePageChange = (page) => {
    load({
      page,
      size:          10,
      search:        debouncedSearch  || undefined,
      legalEntityId: legalEntityId    || undefined,
      status:        status           || undefined,
    });
  };

  const handleRowClick = (unit) => {
    dispatch(setSelectedStorageUnit(unit));
    setShowDetail(true);
  };

  const handleEditClick = () => {
    setShowDetail(false);
    setShowEdit(true);
  };

  const columns = [
    {
      key: 'name', header: 'Storage Unit',
      render: (row) => <span className={styles.name}>{row.name}</span>,
    },
    { key: 'city',    header: 'City',    render: (row) => row.city    ?? '—' },
    { key: 'state',   header: 'State',   render: (row) => row.state   ?? '—' },
    { key: 'pincode', header: 'Pincode', render: (row) => row.pincode ?? '—' },
    { key: 'status',  header: 'Status',  render: (row) => <Badge status={row.status} /> },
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
          <h1 className={styles.title}>Storage Units</h1>
          <p className={styles.meta}>
            {pagination.totalElements} storage unit{pagination.totalElements !== 1 ? 's' : ''}
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowCreate(true)}>
          + New Storage Unit
        </Button>
      </div>

      <div className={styles.toolbar}>
        <input
          className={styles.searchInput}
          type="search"
          placeholder="Search by name, city or state…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className={styles.filterSelect}
          value={legalEntityId}
          onChange={(e) => setLegalEntityId(e.target.value)}
        >
          <option value="">All Legal Entities</option>
          {legalEntities.map((le) => (
            <option key={le.id} value={le.id}>{le.name}</option>
          ))}
        </select>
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
        emptyMessage="No storage units found."
      />

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onPageChange={handlePageChange}
      />

      {/* Create */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)}
             title="Create Storage Unit" size="lg">
        <StorageUnitForm
          onSuccess={() => setShowCreate(false)}
          onCancel={() => setShowCreate(false)}
        />
      </Modal>

      {/* Detail */}
      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)}
             title="Storage Unit Details" size="lg">
        <StorageUnitDetailModal
          onClose={() => setShowDetail(false)}
          onEdit={handleEditClick}
        />
      </Modal>

      {/* Edit */}
      <Modal isOpen={showEdit} onClose={() => setShowEdit(false)}
             title="Edit Storage Unit" size="lg">
        <StorageUnitForm
          unit={selected}
          onSuccess={() => setShowEdit(false)}
          onCancel={() => setShowEdit(false)}
        />
      </Modal>
    </div>
  );
};

export default StorageUnitListPage;
