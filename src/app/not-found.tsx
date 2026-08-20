import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return <main className={styles.page}><p className={styles.eyebrow}>Error 404</p><h1>Este camino no lleva a ninguna casa.</h1><p>Quizá el alojamiento ya no esté disponible o la dirección no sea correcta.</p><Link href="/">Volver al catálogo</Link></main>;
}
