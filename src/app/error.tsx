"use client";

import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import styles from "./error.module.css";

interface Props {
  reset: () => void;
}

export default function ErrorPage({ reset }: Props) {
  return (
    <main className={styles.page}>
      <ErrorOutlineRoundedIcon aria-hidden="true" />
      <h1>No hemos podido cargar los alojamientos</h1>
      <p>Comprueba que el servidor de datos está disponible y vuelve a intentarlo.</p>
      <button type="button" onClick={reset}>Reintentar</button>
    </main>
  );
}
