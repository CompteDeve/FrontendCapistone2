import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import styles from '../styles/Home.module.css';
import Link from 'next/link';
import { 
  HiArrowRight, 
  HiOutlineChartBar, 
  HiOutlineHome,
  HiCurrencyDollar,
  HiTag,
  HiOutlineViewGrid,
  HiStar,
  HiSparkles 
} from 'react-icons/hi';

interface MarketStats {
  nb_annonces: number;
  prix_moyen_mru: number;
  prix_m2_moyen_mru: number;
  surface_moyenne_m2: number;
  quartier_plus_cher: string;
  quartier_moins_cher: string;
}

export default function Home() {
  const [stats, setStats] = useState<MarketStats | null>(null);

  useEffect(() => {
    fetch('/market_stats.json')
      .then(res => res.json())
      .then(setStats);
  }, []);

  if (!stats) {
    return (
      <Layout title="Accueil - Immo Mauritanie">
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Accueil - Immo Mauritanie">
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroBlob1}></div>
          <div className={styles.heroBlob2}></div>
        </div>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Estimez votre bien immobilier<br />en <span className={styles.heroHighlight}>Mauritanie</span>
            </h1>
            <br></br>
            <p className={styles.heroSubtitle}>Grâce à l'analyse de plus de <strong>{stats.nb_annonces}</strong> annonces locales<br></br>
            notre outil vous aide à estimer la valeur de votre bien immobilier en Mauritanie.</p>
            <div className={styles.heroButtons}>
              {/* <Link href="/predict" className={styles.primaryButton}>
                Commencer l'estimation
                <HiArrowRight className={styles.buttonIcon} />
              </Link>
              <Link href="/analysis" className={styles.secondaryButton}>
                Explorer les données
                <HiOutlineChartBar className={styles.buttonIcon} />
              </Link> */}
            </div>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className={styles.statsSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>
            Statistiques clés du marché
          </h2>
          <div className={styles.statsGrid}>
            <StatCard title="Annonces analysées" value={stats.nb_annonces} icon={HiOutlineHome} />
            <StatCard title="Prix moyen (MRU)" value={`${stats.prix_moyen_mru.toLocaleString()} MRU`} icon={HiCurrencyDollar} />
            <StatCard title="Prix / m² (MRU)" value={`${stats.prix_m2_moyen_mru.toLocaleString()} MRU`} icon={HiTag} />
            <StatCard title="Surface moyenne" value={`${stats.surface_moyenne_m2} m²`} icon={HiOutlineViewGrid} />
            <StatCard title="Quartier + cher" value={stats.quartier_plus_cher} icon={HiStar} />
            <StatCard title="Quartier - cher" value={stats.quartier_moins_cher} icon={HiSparkles} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <h2>Prêt à estimer votre bien ?</h2>
            <p>
              Notre modèle prédictif vous donne une estimation fiable en quelques secondes.
            </p>
            <Link href="/predict" className={styles.ctaButton}>
              Essayez maintenant
              <HiArrowRight className={styles.ctaButtonIcon} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}