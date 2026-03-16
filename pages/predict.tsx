// import { useState, useEffect, useRef } from 'react';
// import dynamic from 'next/dynamic';
// import Layout from '../components/Layout';
// import styles from '../styles/Predict.module.css';
// import * as Hi from 'react-icons/hi';
// import { toast, Toaster } from 'react-hot-toast';

// const Map = dynamic(() => import('../components/Map'), { ssr: false });

// interface QuartierData {
//   nb_annonces: number;
//   prix_moyen_mru: number;
//   prix_m2_moyen_mru: number;
//   surface_moyenne_m2: number;
//   latitude: number;
//   longitude: number;
//   pois?: Array<{ type: string; lat: number; lon: number; name: string }>;
// }

// export default function Predict() {
//   const [quartiersData, setQuartiersData] = useState<Record<string, QuartierData> | null>(null);
//   const [formData, setFormData] = useState({
//     type: 'appartement',
//     surface: 100,
//     chambres: 3,
//     quartier: '',
//   });
//   const [prediction, setPrediction] = useState<any>(null);
//   const resultRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     fetch('/quartiers_data.json')
//       .then(res => res.json())
//       .then(data => {
//         const enrichedData: Record<string, QuartierData> = {};
//         for (const [key, val] of Object.entries(data)) {
//           enrichedData[key] = {
//             ...(val as QuartierData),
//             pois: [
//               { type: 'school', lat: (val as any).latitude + 0.001, lon: (val as any).longitude - 0.001, name: 'École primaire' },
//               { type: 'mosque', lat: (val as any).latitude - 0.002, lon: (val as any).longitude + 0.002, name: 'Mosquée du quartier' },
//               { type: 'shop', lat: (val as any).latitude + 0.002, lon: (val as any).longitude + 0.001, name: 'Supermarché' },
//             ]
//           };
//         }
//         setQuartiersData(enrichedData);
//       });
//   }, []);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setPrediction(null);
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!formData.quartier || !quartiersData) return;

//     const quartier = quartiersData[formData.quartier];
//     const basePrixM2 = quartier.prix_m2_moyen_mru;
//     let coeffType = 1.0;
//     if (formData.type === 'maison') coeffType = 1.2;
//     else if (formData.type === 'terrain') coeffType = 0.8;

//     const prixM2Estime = basePrixM2 * coeffType;
//     const prixTotal = prixM2Estime * formData.surface;
//     const intervalMin = prixTotal * 0.9;
//     const intervalMax = prixTotal * 1.1;
//     const prixM2Compare = (prixM2Estime / basePrixM2) * 100;

//     setPrediction({
//       prixMRU: Math.round(prixTotal),
//       prixEUR: Math.round(prixTotal / 60),
//       intervalMin: Math.round(intervalMin),
//       intervalMax: Math.round(intervalMax),
//       prixM2Estime: Math.round(prixM2Estime),
//       prixM2MoyenQuartier: basePrixM2,
//       prixM2Compare: prixM2Compare.toFixed(1),
//     });

//     toast.success('Estimation calculée avec succès !', {
//       icon: '🎉',
//       style: { borderRadius: '10px', background: '#333', color: '#fff' },
//     });

//     setTimeout(() => {
//       resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     }, 100);
//   };

//   if (!quartiersData) {
//     return (
//       <Layout title="Prédiction - Immo Mauritanie">
//         <div className={styles.loadingContainer}>
//           <div className={styles.spinner}></div>
//         </div>
//       </Layout>
//     );
//   }

//   return (
//     <Layout title="Prédiction - Immo Mauritanie">
//       <Toaster position="top-right" reverseOrder={false} />
//       <div className="container">
//         <h1 className={styles.pageTitle}>Estimez votre bien</h1>

//         <div className={styles.grid}>
//           <div className={styles.formCard}>
//             <form onSubmit={handleSubmit}>
//               <div className={styles.formGroup}>
//                 <label htmlFor="type">
//                   <Hi.HiHome className={styles.inputIcon} /> Type de bien
//                 </label>
//                 <select id="type" name="type" value={formData.type} onChange={handleChange}>
//                   <option value="appartement">Appartement</option>
//                   <option value="maison">Maison</option>
//                   <option value="terrain">Terrain</option>
//                 </select>
//               </div>

//               <div className={styles.formGroup}>
//                 <label htmlFor="surface">
//                   <Hi.HiOutlineViewGrid className={styles.inputIcon} /> Surface (m²)
//                 </label>
//                 <input
//                   type="number"
//                   id="surface"
//                   name="surface"
//                   min="10"
//                   max="1000"
//                   value={formData.surface}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className={styles.formGroup}>
//                 <label htmlFor="chambres">
//                   <Hi.HiUserGroup className={styles.inputIcon} /> Nombre de chambres
//                 </label>
//                 <input
//                   type="number"
//                   id="chambres"
//                   name="chambres"
//                   min="1"
//                   max="10"
//                   value={formData.chambres}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className={styles.formGroup}>
//                 <label htmlFor="quartier">
//                   <Hi.HiLocationMarker className={styles.inputIcon} /> Quartier
//                 </label>
//                 <select id="quartier" name="quartier" value={formData.quartier} onChange={handleChange} required>
//                   <option value="">Sélectionnez un quartier</option>
//                   {Object.keys(quartiersData).map(q => (
//                     <option key={q} value={q}>{q}</option>
//                   ))}
//                 </select>
//               </div>

//               <button type="submit" className={styles.submitBtn}>
//                 <Hi.HiCalculator className={styles.btnIcon} />
//                 Estimer le prix
//               </button>
//             </form>
//           </div>

//           <div className={styles.mapCard}>
//             <h3>
//               <Hi.HiMap className={styles.mapTitleIcon} /> Quartier sélectionné
//             </h3>
//             {formData.quartier && quartiersData[formData.quartier] ? (
//               <div className={styles.mapWrapper}>
//                 <Map
//                   lat={quartiersData[formData.quartier].latitude}
//                   lon={quartiersData[formData.quartier].longitude}
//                   quartier={formData.quartier}
//                   pois={quartiersData[formData.quartier].pois}
//                 />
//                 <div className={styles.mapLegend}>
//                   <span><img src="/icons/school.png" alt="École" width={20} /> École</span>
//                   <span><img src="/icons/mosque.png" alt="Mosquée" width={20} /> Mosquée</span>
//                   <span><img src="/icons/shop.png" alt="Commerce" width={20} /> Commerce</span>
//                 </div>
//               </div>
//             ) : (
//               <div className={styles.mapPlaceholder}>
//                 <Hi.HiLocationMarker className={styles.placeholderIcon} />
//                 <p>Sélectionnez un quartier pour afficher la carte et ses points d'intérêt</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div ref={resultRef}>
//           {prediction && (
//             <div className={styles.resultCard}>
//               <h2>
//                 <Hi.HiChartBar className={styles.resultIcon} /> Résultat de l'estimation
//               </h2>
//               <div className={styles.priceGrid}>
//                 <div className={styles.priceBox}>
//                   <span className={styles.priceLabel}>Prix estimé (MRU)</span>
//                   <span className={styles.priceValue}>{prediction.prixMRU.toLocaleString()} MRU</span>
//                 </div>
//                 <div className={styles.priceBox}>
//                   <span className={styles.priceLabel}>Prix estimé (EUR)</span>
//                   <span className={styles.priceValue}>{prediction.prixEUR.toLocaleString()} €</span>
//                 </div>
//               </div>

//               <div className={styles.interval}>
//                 <p>Intervalle de confiance (90%)</p>
//                 <p className={styles.intervalRange}>
//                   {prediction.intervalMin.toLocaleString()} MRU - {prediction.intervalMax.toLocaleString()} MRU
//                 </p>
//               </div>

//               <div className={styles.compare}>
//                 <div className={styles.compareItem}>
//                   <span>Prix au m² estimé</span>
//                   <strong>{prediction.prixM2Estime.toLocaleString()} MRU</strong>
//                 </div>
//                 <div className={styles.compareItem}>
//                   <span>Prix moyen du quartier</span>
//                   <strong>{prediction.prixM2MoyenQuartier.toLocaleString()} MRU</strong>
//                 </div>
//                 <div className={`${styles.compareBadge} ${prediction.prixM2Compare < 100 ? styles.below : styles.above}`}>
//                   {prediction.prixM2Compare < 100 ? '⬇️ Inférieur' : '⬆️ Supérieur'} à la moyenne du quartier
//                   ({prediction.prixM2Compare}%)
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </Layout>
//   );
// }

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import Layout from '../components/Layout';
import styles from '../styles/Predict.module.css';
import * as Hi from 'react-icons/hi';
import { toast, Toaster } from 'react-hot-toast';

const Map = dynamic(() => import('../components/Map'), { ssr: false });

interface QuartierData {
  nb_annonces: number;
  prix_moyen_mru: number;
  prix_m2_moyen_mru: number;
  surface_moyenne_m2: number;
  latitude: number;
  longitude: number;
  pois?: Array<{ type: string; lat: number; lon: number; name: string }>;
}

interface PredictionResponse {
  prixMRU: number;
  prixEUR: number;
  intervalMin: number;
  intervalMax: number;
  prixM2Estime: number;
  prixM2MoyenQuartier: number;
  prixM2Compare: string;
}

export default function Predict() {
  const [quartiersData, setQuartiersData] = useState<Record<string, QuartierData> | null>(null);
  const [formData, setFormData] = useState({
    type: 'appartement',
    surface: 100,
    chambres: 3,
    quartier: '',
  });
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/quartiers_data.json')
      .then(res => res.json())
      .then(data => {
        const enrichedData: Record<string, QuartierData> = {};
        for (const [key, val] of Object.entries(data)) {
          enrichedData[key] = {
            ...(val as QuartierData),
            pois: [
              { type: 'school', lat: (val as any).latitude + 0.001, lon: (val as any).longitude - 0.001, name: 'École primaire' },
              { type: 'mosque', lat: (val as any).latitude - 0.002, lon: (val as any).longitude + 0.002, name: 'Mosquée du quartier' },
              { type: 'shop', lat: (val as any).latitude + 0.002, lon: (val as any).longitude + 0.001, name: 'Supermarché' },
            ]
          };
        }
        setQuartiersData(enrichedData);
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setPrediction(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.quartier || !quartiersData) return;

    setLoading(true);
    try {
      // Appel à l'API Flask (à adapter selon l'URL réelle)
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: formData.type,
          surface: formData.surface,
          chambres: formData.chambres,
          quartier: formData.quartier,
        }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la prédiction');
      }

      const data: PredictionResponse = await response.json();
      setPrediction(data);

      toast.success('Estimation calculée avec succès !', {
        icon: '🎉',
        style: { borderRadius: '10px', background: '#333', color: '#fff' },
      });

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (error) {
      console.error(error);
      toast.error('Erreur de connexion au serveur', {
        icon: '❌',
        style: { borderRadius: '10px', background: '#333', color: '#fff' },
      });
    } finally {
      setLoading(false);
    }
  };

  if (!quartiersData) {
    return (
      <Layout title="Prédiction - Immo Mauritanie">
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Prédiction - Immo Mauritanie">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="container">
        <h1 className={styles.pageTitle}>Estimez votre bien</h1>

        <div className={styles.grid}>
          <div className={styles.formCard}>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="type">
                  <Hi.HiHome className={styles.inputIcon} /> Type de bien
                </label>
                <select id="type" name="type" value={formData.type} onChange={handleChange}>
                  <option value="appartement">Appartement</option>
                  <option value="maison">Maison</option>
                  <option value="terrain">Terrain</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="surface">
                  <Hi.HiOutlineViewGrid className={styles.inputIcon} /> Surface (m²)
                </label>
                <input
                  type="number"
                  id="surface"
                  name="surface"
                  min="10"
                  max="1000"
                  value={formData.surface}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="chambres">
                  <Hi.HiUserGroup className={styles.inputIcon} /> Nombre de chambres
                </label>
                <input
                  type="number"
                  id="chambres"
                  name="chambres"
                  min="1"
                  max="10"
                  value={formData.chambres}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="quartier">
                  <Hi.HiLocationMarker className={styles.inputIcon} /> Quartier
                </label>
                <select id="quartier" name="quartier" value={formData.quartier} onChange={handleChange} required>
                  <option value="">Sélectionnez un quartier</option>
                  {Object.keys(quartiersData).map(q => (
                    <option key={q} value={q}>{q}</option>
                  ))}
                </select>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? (
                  <>Calcul en cours...</>
                ) : (
                  <>
                    <Hi.HiCalculator className={styles.btnIcon} />
                    Estimer le prix
                  </>
                )}
              </button>
            </form>
          </div>

          <div className={styles.mapCard}>
            <h3>
              <Hi.HiMap className={styles.mapTitleIcon} /> Quartier sélectionné
            </h3>
            {formData.quartier && quartiersData[formData.quartier] ? (
              <div className={styles.mapWrapper}>
                <Map
                  lat={quartiersData[formData.quartier].latitude}
                  lon={quartiersData[formData.quartier].longitude}
                  quartier={formData.quartier}
                  pois={quartiersData[formData.quartier].pois}
                />
                <div className={styles.mapLegend}>
                  <span><img src="/icons/school.png" alt="École" width={20} /> École</span>
                  <span><img src="/icons/mosque.png" alt="Mosquée" width={20} /> Mosquée</span>
                  <span><img src="/icons/shop.png" alt="Commerce" width={20} /> Commerce</span>
                </div>
              </div>
            ) : (
              <div className={styles.mapPlaceholder}>
                <Hi.HiLocationMarker className={styles.placeholderIcon} />
                <p>Sélectionnez un quartier pour afficher la carte et ses points d'intérêt</p>
              </div>
            )}
          </div>
        </div>

        <div ref={resultRef}>
          {prediction && (
            <div className={styles.resultCard}>
              <h2>
                <Hi.HiChartBar className={styles.resultIcon} /> Résultat de l'estimation
              </h2>
              <div className={styles.priceGrid}>
                <div className={styles.priceBox}>
                  <span className={styles.priceLabel}>Prix estimé (MRU)</span>
                  <span className={styles.priceValue}>{prediction.prixMRU.toLocaleString()} MRU</span>
                </div>
                <div className={styles.priceBox}>
                  <span className={styles.priceLabel}>Prix estimé (EUR)</span>
                  <span className={styles.priceValue}>{prediction.prixEUR.toLocaleString()} €</span>
                </div>
              </div>

              <div className={styles.interval}>
                <p>Intervalle de confiance (90%)</p>
                <p className={styles.intervalRange}>
                  {prediction.intervalMin.toLocaleString()} MRU - {prediction.intervalMax.toLocaleString()} MRU
                </p>
              </div>

              <div className={styles.compare}>
                <div className={styles.compareItem}>
                  <span>Prix au m² estimé</span>
                  <strong>{prediction.prixM2Estime.toLocaleString()} MRU</strong>
                </div>
                <div className={styles.compareItem}>
                  <span>Prix moyen du quartier</span>
                  <strong>{prediction.prixM2MoyenQuartier.toLocaleString()} MRU</strong>
                </div>
                <div className={`${styles.compareBadge} ${parseFloat(prediction.prixM2Compare) < 100 ? styles.below : styles.above}`}>
                  {parseFloat(prediction.prixM2Compare) < 100 ? '⬇️ Inférieur' : '⬆️ Supérieur'} à la moyenne du quartier
                  ({prediction.prixM2Compare}%)
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}