"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { getHouseRating, type House } from "@/common/models/house";
import { formatCurrency } from "@/common/utils/formatters";
import styles from "./searchable-house-list.module.css";

interface Props { houses: House[] }

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function SearchableHouseList({ houses }: Props) {
  const [query, setQuery] = useState("");
  const filteredHouses = useMemo(() => {
    const normalizedQuery = normalize(query.trim());
    if (!normalizedQuery) return houses;
    return houses.filter(({ name, city }) =>
      normalize(`${name} ${city}`).includes(normalizedQuery),
    );
  }, [houses, query]);

  return (
    <>
      <div className={styles.search}>
        <SearchRoundedIcon aria-hidden="true" />
        <label className="sr-only" htmlFor="house-search">Buscar por nombre o ubicación</label>
        <input
          id="house-search"
          type="search"
          placeholder="Busca por nombre o destino"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <span className={styles.count}>{filteredHouses.length} alojamientos</span>
      </div>

      {filteredHouses.length ? (
        <div className={styles.grid}>
          {filteredHouses.map((house, index) => (
            <article className={styles.card} key={house.id}>
              <Link href={`/houses/${house.id}`} aria-label={`Ver ${house.name}`}>
                <div className={styles.image}>
                  <Image
                    src={house.image}
                    alt={`Exterior de ${house.name}`}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                    priority={index < 3}
                  />
                  <span className={styles.rating}><StarRoundedIcon aria-hidden="true" /> {getHouseRating(house).toFixed(1)}</span>
                </div>
                <div className={styles.content}>
                  <p className={styles.location}>{house.city}, {house.country}</p>
                  <h2>{house.name}</h2>
                  <p className={styles.meta}>{house.bedrooms} habitaciones · {house.beds} camas · {house.bathrooms} baños</p>
                  <div className={styles.cardFooter}>
                    <span>{house.amenities[0]}</span>
                    <p><strong>{formatCurrency(house.price)}</strong> / noche</p>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <SearchRoundedIcon aria-hidden="true" />
          <h2>No encontramos ese rincón</h2>
          <p>Prueba con otro nombre o destino.</p>
          <button type="button" onClick={() => setQuery("")}>Limpiar búsqueda</button>
        </div>
      )}
    </>
  );
}
