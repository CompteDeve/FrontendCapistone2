import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import dynamic from 'next/dynamic';
import styles from '../styles/Analysis.module.css';
import * as Hi from 'react-icons/hi';

const BarChart = dynamic(() => import('../components/BarChart'), { ssr: false });
const PieChart = dynamic(() => import('../components/PieChart'), { ssr: false });
const TreemapChart = dynamic(() => import('../components/TreemapChart'), { ssr: false });

interface QuartierData {
  nb_annonces: number;
  prix_moyen_mru: number;
  prix_m2_moyen_mru: number;
  surface_moyenne_m2: number;
  dist_centre_ville_km?: number;
  nb_ecoles_1km?: number;
  nb_mosquees_1km?: number;
  nb_commerces_1km?: number;
}

export default function Analysis() {
  const [data, setData] = useState<Record<string, QuartierData> | null>(null);

  useEffect(() => {
    fetch('/quartiers_data.json')
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) {
    return (
      <Layout title="Analyse - Immo Mauritanie">
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
        </div>
      </Layout>
    );
  }

  const quartiers = Object.keys(data);
  
  // Préparation des données pour les graphiques
  const prixMoyenData = quartiers
    .map(q => ({ name: q, value: data[q].prix_moyen_mru }))
    .sort((a, b) => b.value - a.value);

  const prixM2Data = quartiers
    .map(q => ({ name: q, value: data[q].prix_m2_moyen_mru }))
    .sort((a, b) => b.value - a.value);

  const nbAnnoncesData = quartiers
    .map(q => ({ name: q, value: data[q].nb_annonces }))
    .sort((a, b) => b.value - a.value);

  const surfaceData = quartiers
    .map(q => ({ name: q, value: data[q].surface_moyenne_m2 }))
    .sort((a, b) => b.value - a.value);

  return (
    <Layout title="Analyse - Immo Mauritanie">
      <div className="container">
        <h1 className={styles.pageTitle}>Analyse du marché par quartier</h1>

        <div className={styles.chartGrid}>
          {/* Prix moyen */}
          <div className={styles.chartCard}>
            <h2><Hi.HiChartBar /> Prix moyen par quartier (MRU)</h2>
            <BarChart data={prixMoyenData} dataKey="value" color="#4F46E5" />
          </div>

          {/* Prix au m² (Pie chart) */}
          <div className={styles.chartCard}>
            <h2><Hi.HiChartPie /> Répartition du prix au m²</h2>
            <PieChart data={prixM2Data} />
          </div>

          {/* Nombre d'annonces (Bar chart) */}
          <div className={styles.chartCard}>
            <h2><Hi.HiHome /> Nombre d'annonces par quartier</h2>
            <BarChart data={nbAnnoncesData} dataKey="value" color="#10B981" />
          </div>

          {/* Surface moyenne (Treemap) */}
          <div className={styles.chartCard}>
            <h2><Hi.HiOutlineViewGrid /> Surface moyenne par quartier (m²)</h2>
            <TreemapChart data={surfaceData} />
          </div>
        </div>

        {/* Cartes détaillées des quartiers */}
        <div className={styles.quartierGrid}>
          {quartiers.map(q => (
            <div key={q} className={styles.quartierCard}>
              <h3>{q}</h3>
              <ul className={styles.quartierStats}>
                <li><Hi.HiHome className={styles.statIcon} /> {data[q].nb_annonces} annonces</li>
                <li><Hi.HiCurrencyDollar className={styles.statIcon} /> {data[q].prix_moyen_mru.toLocaleString()} MRU</li>
                <li><Hi.HiTag className={styles.statIcon} /> {data[q].prix_m2_moyen_mru.toLocaleString()} MRU/m²</li>
                <li><Hi.HiOutlineViewGrid className={styles.statIcon} /> {data[q].surface_moyenne_m2} m²</li>
                {data[q].dist_centre_ville_km !== undefined && (
                  <li><Hi.HiLocationMarker className={styles.statIcon} /> {data[q].dist_centre_ville_km} km du centre</li>
                )}
                <li><Hi.HiAcademicCap className={styles.statIcon} /> {data[q].nb_ecoles_1km} écoles</li>
                <li><Hi.HiHeart className={styles.statIcon} /> {data[q].nb_mosquees_1km} mosquées</li>
                <li><Hi.HiShoppingBag className={styles.statIcon} /> {data[q].nb_commerces_1km} commerces</li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}