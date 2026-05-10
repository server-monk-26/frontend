import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Sidebar from '../components/Sidebar/Sidebar';
import ToastContainer from '../components/Toast/ToastContainer';
import styles from './AppLayout.module.css';

const AppLayout = () => (
  <div className={styles.shell}>
    <Navbar />
    <div className={styles.body}>
      <Sidebar />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
    <ToastContainer />
  </div>
);

export default AppLayout;
