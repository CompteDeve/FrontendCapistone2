// pages/predict.tsx
import { useState } from "react";
import dynamic from "next/dynamic";
import Layout from "../components/Layout";
import styles from "../styles/Predict.module.css";
import { toast, Toaster } from "react-hot-toast";

// Import dynamique de la carte pour éviter le SSR
const MapComponent = dynamic(() => import("../components/Map"), { ssr: false });

// Données des quartiers avec TOUTES les informations géographiques (les vraies valeurs du dataset)
const quartiersInfo: Record<string, any> = {
  "Tevragh Zeina": { 
    quartier_encoded: 8013969.43699732, 
    latitude: 18.120, 
    longitude: -15.970, 
    dist_centre_ville_km: 4.225776690673765, 
    dist_aeroport_km: 5.873823428650048, 
    dist_plage_km: 4.641185531091832, 
    nb_ecoles_1km: 3, 
    nb_mosquees_1km: 3, 
    nb_commerce_1km: 16, 
    nb_hopitaux_1km: 0, 
    nb_total_pois_1km: 22 
  },
  "Ksar": { 
    quartier_encoded: 3612504.347826087, 
    latitude: 18.100, 
    longitude: -15.960, 
    dist_centre_ville_km: 0.0035805905757335, 
    dist_aeroport_km: 1.7708127278455823, 
    dist_plage_km: 6.797640291921312, 
    nb_ecoles_1km: 6, 
    nb_mosquees_1km: 3, 
    nb_commerce_1km: 60, 
    nb_hopitaux_1km: 5, 
    nb_total_pois_1km: 74 
  },
  "Sebkha": { 
    quartier_encoded: 3780000.0, 
    latitude: 18.085, 
    longitude: -15.978, 
    dist_centre_ville_km: 5.511701895622153, 
    dist_aeroport_km: 7.12984052327072, 
    dist_plage_km: 1.6815406951894047, 
    nb_ecoles_1km: 7, 
    nb_mosquees_1km: 10, 
    nb_commerce_1km: 49, 
    nb_hopitaux_1km: 0, 
    nb_total_pois_1km: 66 
  },
  "Arafat": { 
    quartier_encoded: 1676908.1967213114, 
    latitude: 18.050, 
    longitude: -15.950, 
    dist_centre_ville_km: 6.555869546570189, 
    dist_aeroport_km: 7.209088782152204, 
    dist_plage_km: 6.506583074063328, 
    nb_ecoles_1km: 14, 
    nb_mosquees_1km: 21, 
    nb_commerce_1km: 23, 
    nb_hopitaux_1km: 2, 
    nb_total_pois_1km: 60 
  },
  "Dar Naim": { 
    quartier_encoded: 2460492.68292683, 
    latitude: 18.115, 
    longitude: -15.920, 
    dist_centre_ville_km: 5.518093685011725, 
    dist_aeroport_km: 3.7921392805199456, 
    dist_plage_km: 12.297214781271224, 
    nb_ecoles_1km: 2, 
    nb_mosquees_1km: 8, 
    nb_commerce_1km: 2, 
    nb_hopitaux_1km: 1, 
    nb_total_pois_1km: 13 
  },
  "Toujounine": { 
    quartier_encoded: 1571960.0, 
    latitude: 18.070, 
    longitude: -15.905, 
    dist_centre_ville_km: 6.798401097987022, 
    dist_aeroport_km: 5.760954844879263, 
    dist_plage_km: 11.48021623371264, 
    nb_ecoles_1km: 6, 
    nb_mosquees_1km: 5, 
    nb_commerce_1km: 4, 
    nb_hopitaux_1km: 1, 
    nb_total_pois_1km: 16 
  },
  "Teyarett": { 
    quartier_encoded: 3330685.925925926, 
    latitude: 18.090, 
    longitude: -15.900, 
    dist_centre_ville_km: 7.200246788349669, 
    dist_aeroport_km: 5.984872496035576, 
    dist_plage_km: 13.691263479642489, 
    nb_ecoles_1km: 0, 
    nb_mosquees_1km: 0, 
    nb_commerce_1km: 0, 
    nb_hopitaux_1km: 0, 
    nb_total_pois_1km: 0 
  },
  "Riyadh": { 
    quartier_encoded: 3440769.230769231, 
    latitude: 18.040, 
    longitude: -15.930, 
    dist_centre_ville_km: 10.516813641742964, 
    dist_aeroport_km: 10.976270505447667, 
    dist_plage_km: 9.526247555589936, 
    nb_ecoles_1km: 5, 
    nb_mosquees_1km: 27, 
    nb_commerce_1km: 2, 
    nb_hopitaux_1km: 1, 
    nb_total_pois_1km: 35 
  }
};

// URL de l'API (à changer en production)
const API_URL = "http://localhost:5000/api/predict";

export default function Predict() {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);

  const [formData, setFormData] = useState({
    surface_m2: 100,
    nb_chambres: 3,
    nb_salons: 1,
    nb_sdb: 2,
    quartier: "",
    age_annonce: 1,
    has_garage: false,
    has_jardin: false,
    has_piscine: false,
    has_balcon: false,
    has_meuble: false,
    has_titre_foncier: false,
    est_neuf: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.quartier) {
      return toast.error("Veuillez sélectionner un quartier");
    }

    const quartierData = quartiersInfo[formData.quartier];
    
    // Calcul du nombre total de pièces (chambres + salons)
    const nb_pieces_total = Number(formData.nb_chambres) + Number(formData.nb_salons);

    // Construction du payload avec TOUTES les features attendues par l'API
    const payload = {
      surface_m2: Number(formData.surface_m2),
      nb_chambres: Number(formData.nb_chambres),
      nb_salons: Number(formData.nb_salons),
      nb_sdb: Number(formData.nb_sdb),
      quartier_encoded: quartierData.quartier_encoded,
      latitude: quartierData.latitude,
      longitude: quartierData.longitude,
      dist_centre_ville_km: quartierData.dist_centre_ville_km,
      dist_aeroport_km: quartierData.dist_aeroport_km,
      dist_plage_km: quartierData.dist_plage_km,
      nb_ecoles_1km: quartierData.nb_ecoles_1km,
      nb_mosquees_1km: quartierData.nb_mosquees_1km,
      nb_commerce_1km: quartierData.nb_commerce_1km,
      nb_hopitaux_1km: quartierData.nb_hopitaux_1km,
      nb_total_pois_1km: quartierData.nb_total_pois_1km,
      nb_pieces_total: nb_pieces_total,
      has_garage: formData.has_garage ? 1 : 0,
      has_jardin: formData.has_jardin ? 1 : 0,
      has_piscine: formData.has_piscine ? 1 : 0,
      has_balcon: formData.has_balcon ? 1 : 0,
      has_meuble: formData.has_meuble ? 1 : 0,
      has_titre_foncier: formData.has_titre_foncier ? 1 : 0,
      est_neuf: formData.est_neuf ? 1 : 0,
      age_annonce: Number(formData.age_annonce),
    };

    console.log("📤 Envoi des données à l'API:", payload);
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log("📥 Réponse de l'API:", data);
      
      if (response.ok) {
        setPrediction(data);
        toast.success("Estimation calculée avec succès !");
      } else {
        toast.error(data.error || "Erreur lors de l'estimation");
      }
    } catch (error) {
      console.error("❌ Erreur de connexion:", error);
      toast.error("Impossible de se connecter au serveur. Vérifiez que l'API est lancée sur http://localhost:5000");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Prédiction - Immo Mauritanie">
      <Toaster position="top-right" />
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>Estimez votre bien immobilier</h1>

        <div className={styles.grid}>
          {/* FORMULAIRE */}
          <form onSubmit={handleSubmit} className={styles.formCard}>
            <div className={styles.formGroup}>
              <label>
                <i className={`fas fa-ruler ${styles.inputIcon}`}></i>
                Surface (m²)
              </label>
              <input
                type="number"
                name="surface_m2"
                value={formData.surface_m2}
                onChange={handleChange}
                min="1"
                step="0.1"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>
                <i className={`fas fa-bed ${styles.inputIcon}`}></i>
                Nombre de chambres
              </label>
              <input
                type="number"
                name="nb_chambres"
                value={formData.nb_chambres}
                onChange={handleChange}
                min="0"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>
                <i className={`fas fa-couch ${styles.inputIcon}`}></i>
                Nombre de salons
              </label>
              <input
                type="number"
                name="nb_salons"
                value={formData.nb_salons}
                onChange={handleChange}
                min="0"
              />
            </div>

            <div className={styles.formGroup}>
              <label>
                <i className={`fas fa-bath ${styles.inputIcon}`}></i>
                Nombre de salles de bain
              </label>
              <input
                type="number"
                name="nb_sdb"
                value={formData.nb_sdb}
                onChange={handleChange}
                min="0"
              />
            </div>

            <div className={styles.formGroup}>
              <label>
                <i className={`fas fa-map-marker-alt ${styles.inputIcon}`}></i>
                Quartier
              </label>
              <select
                name="quartier"
                value={formData.quartier}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionnez un quartier</option>
                {Object.keys(quartiersInfo).map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>
                <i className={`fas fa-calendar-alt ${styles.inputIcon}`}></i>
                Âge de l'annonce (jours)
              </label>
              <input
                type="number"
                name="age_annonce"
                value={formData.age_annonce}
                onChange={handleChange}
                min="0"
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.checkboxLabel}>
                <i className={`fas fa-warehouse ${styles.checkboxIcon}`}></i>
                <input
                  type="checkbox"
                  name="has_garage"
                  checked={formData.has_garage}
                  onChange={handleChange}
                />
                <span>Garage</span>
              </label>

              <label className={styles.checkboxLabel}>
                <i className={`fas fa-seedling ${styles.checkboxIcon}`}></i>
                <input
                  type="checkbox"
                  name="has_jardin"
                  checked={formData.has_jardin}
                  onChange={handleChange}
                />
                <span>Jardin</span>
              </label>

              <label className={styles.checkboxLabel}>
                <i className={`fas fa-swimmer ${styles.checkboxIcon}`}></i>
                <input
                  type="checkbox"
                  name="has_piscine"
                  checked={formData.has_piscine}
                  onChange={handleChange}
                />
                <span>Piscine</span>
              </label>

              <label className={styles.checkboxLabel}>
                <i className={`fas fa-door-open ${styles.checkboxIcon}`}></i>
                <input
                  type="checkbox"
                  name="has_balcon"
                  checked={formData.has_balcon}
                  onChange={handleChange}
                />
                <span>Balcon</span>
              </label>

              <label className={styles.checkboxLabel}>
                <i className={`fas fa-couch ${styles.checkboxIcon}`}></i>
                <input
                  type="checkbox"
                  name="has_meuble"
                  checked={formData.has_meuble}
                  onChange={handleChange}
                />
                <span>Meublé</span>
              </label>

              <label className={styles.checkboxLabel}>
                <i className={`fas fa-file-signature ${styles.checkboxIcon}`}></i>
                <input
                  type="checkbox"
                  name="has_titre_foncier"
                  checked={formData.has_titre_foncier}
                  onChange={handleChange}
                />
                <span>Titre foncier</span>
              </label>

              <label className={styles.checkboxLabel}>
                <i className={`fas fa-home ${styles.checkboxIcon}`}></i>
                <input
                  type="checkbox"
                  name="est_neuf"
                  checked={formData.est_neuf}
                  onChange={handleChange}
                />
                <span>Neuf</span>
              </label>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              <i className={`fas fa-calculator ${styles.btnIcon}`}></i>
              {loading ? "Calcul en cours..." : "Estimer le prix"}
            </button>
          </form>

          {/* CARTE */}
          <div className={styles.mapCard}>
            <h3>
              <i className={`fas fa-map ${styles.mapTitleIcon}`}></i>
              Quartier sélectionné
            </h3>
            {formData.quartier ? (
              <>
                <div className={styles.mapWrapper}>
                  <MapComponent
                    lat={quartiersInfo[formData.quartier].latitude}
                    lon={quartiersInfo[formData.quartier].longitude}
                    quartier={formData.quartier}
                  />
                </div>
                <div className={styles.mapLegend}>
                  <span><i className="fas fa-map-pin" style={{color: 'var(--secondary)'}}></i> {formData.quartier}</span>
                  <span><i className="fas fa-store" style={{color: 'var(--accent)'}}></i> Commerces: {quartiersInfo[formData.quartier].nb_commerce_1km}</span>
                  <span><i className="fas fa-school" style={{color: 'var(--primary)'}}></i> Écoles: {quartiersInfo[formData.quartier].nb_ecoles_1km}</span>
                  <span><i className="fas fa-mosque" style={{color: 'var(--success)'}}></i> Mosquées: {quartiersInfo[formData.quartier].nb_mosquees_1km}</span>
                </div>
              </>
            ) : (
              <div className={styles.mapPlaceholder}>
                <i className={`fas fa-map-marked-alt ${styles.placeholderIcon}`}></i>
                <p>Sélectionnez un quartier pour afficher la carte</p>
              </div>
            )}
          </div>
        </div>

        {/* RÉSULTAT */}
        {prediction && (
          <div className={styles.resultCard}>
            <h2>
              <i className={`fas fa-euro-sign ${styles.resultIcon}`}></i>
              Prix estimé
            </h2>
            <div className={styles.priceGrid}>
              <div className={styles.priceBox}>
                <span className={styles.priceLabel}>Prix estimé</span>
                <span className={styles.priceValue}>{prediction.prix_estime?.toLocaleString()} MRU</span>
                <span className={styles.priceSub}>({prediction.prix_format})</span>
              </div>
              <div className={styles.priceBox}>
                <span className={styles.priceLabel}>Prix au m²</span>
                <span className={styles.priceValue}>{Math.round(prediction.prix_estime / formData.surface_m2).toLocaleString()} MRU</span>
              </div>
            </div>

            <div className={styles.details}>
              <h4>Détails de l'estimation</h4>
              <div className={styles.detailsGrid}>
                <div className={styles.detailItem}>
                  <span>Quartier:</span>
                  <strong>{formData.quartier}</strong>
                </div>
                <div className={styles.detailItem}>
                  <span>Surface:</span>
                  <strong>{formData.surface_m2} m²</strong>
                </div>
                <div className={styles.detailItem}>
                  <span>Pièces:</span>
                  <strong>{Number(formData.nb_chambres) + Number(formData.nb_salons)}</strong>
                </div>
                <div className={styles.detailItem}>
                  <span>Salles de bain:</span>
                  <strong>{formData.nb_sdb}</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}