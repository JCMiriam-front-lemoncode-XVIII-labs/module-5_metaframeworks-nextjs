"use client";

import { useState } from "react";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { formatCurrency } from "@/common/utils/formatters";
import styles from "./booking-card.module.css";

interface Props { houseName: string; price: number; rating: number }

export function BookingCard({ houseName, price, rating }: Props) {
  const [sent, setSent] = useState(false);

  return (
    <aside className={styles.card}>
      <div className={styles.heading}>
        <p><strong>{formatCurrency(price)}</strong> <span>/ noche</span></p>
        <span className={styles.rating}><StarRoundedIcon aria-hidden="true" /> {rating.toFixed(1)}</span>
      </div>
      <div className={styles.dates}>
        <div><small>LLEGADA</small><span>Elige una fecha</span></div>
        <div><small>SALIDA</small><span>Elige una fecha</span></div>
      </div>
      <button type="button" onClick={() => setSent(true)}>
        {sent ? "Solicitud enviada ✓" : "Solicitar reserva"}
      </button>
      <small>{sent ? `Te contactaremos para confirmar ${houseName}.` : "No se realizará ningún cargo todavía."}</small>
    </aside>
  );
}
