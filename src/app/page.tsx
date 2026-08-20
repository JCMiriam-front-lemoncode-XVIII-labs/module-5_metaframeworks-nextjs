import { SearchableHouseList } from "@/features/houses/components/searchable-house-list";
import { getHouses } from "@/features/houses/api/houses.api";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const houses = await getHouses();

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Casas rurales</h1>
          <p>Encuentra un alojamiento para tu próxima escapada.</p>
          <a className={styles.heroLink} href="#alojamientos">Ver alojamientos</a>
        </div>
      </section>

      <section className={styles.catalog} id="alojamientos">
        <div className={styles.sectionHeading}>
          <div><h2>Alojamientos disponibles</h2></div>
          <p>Explora nuestra selección de casas rurales.</p>
        </div>
        <SearchableHouseList houses={houses} />
      </section>
    </main>
  );
}
