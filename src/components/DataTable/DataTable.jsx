import styles from './DataTable.module.css';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import EmptyState from '../EmptyState/EmptyState';

const DataTable = ({ columns, data, loading, emptyMessage }) => (
  <div className={styles.wrapper}>
    {loading && (
      <div className={styles.loadingOverlay}>
        <LoadingSpinner size="lg" />
      </div>
    )}
    <table className={styles.table}>
      <thead className={styles.thead}>
        <tr>
          {columns.map((col) => (
            <th key={col.key} className={styles.th}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {!loading && data.length === 0 ? (
          <tr>
            <td colSpan={columns.length} className={styles.emptyCell}>
              <EmptyState message={emptyMessage} />
            </td>
          </tr>
        ) : (
          data.map((row, idx) => (
            <tr key={row.id ?? idx} className={styles.tr}>
              {columns.map((col) => (
                <td key={col.key} className={styles.td}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default DataTable;
