import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const router = useRouter();

  // Fonction pour vérifier si le lien est actif
  const isActive = (path: string) => router.pathname === path;

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <i className="fas fa-map-marked-alt"></i>
          <span>Immo Mauritanie</span>
        </Link>
        <ul className={styles.menu}>
          <li>
            <Link
              href="/"
              className={isActive('/') ? styles.active : ''}
            >
              <i className="fas fa-home"></i> Accueil
            </Link>
          </li>
          <li>
            <Link
              href="/predict"
              className={isActive('/predict') ? styles.active : ''}
            >
              <i className="fas fa-chart-line"></i> Prédiction
            </Link>
          </li>
          <li>
            <Link
              href="/analysis"
              className={isActive('/analysis') ? styles.active : ''}
            >
              <i className="fas fa-chart-pie"></i> Analyse
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;