import Link from "next/link";
import CottageRoundedIcon from "@mui/icons-material/CottageRounded";
import styles from "./brand.module.css";

export function Brand() {
  return (
    <Link className={styles.brand} href="/" aria-label="Ruralia, volver al inicio">
      <span className={styles.mark} aria-hidden="true"><CottageRoundedIcon /></span>
      <span>ruralia</span>
    </Link>
  );
}
