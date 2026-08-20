import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { getHouseRating } from "@/common/models/house";
import { formatDate } from "@/common/utils/formatters";
import { getHouse } from "@/features/houses/api/houses.api";
import { BookingCard } from "@/features/houses/components/booking-card";
import styles from "./page.module.css";

interface Props { params: Promise<{ id: string }> }

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const house = await getHouse(id);
  return house ? { title: house.name, description: house.description } : { title: "Casa no encontrada" };
}

export default async function HouseDetailPage({ params }: Props) {
  const { id } = await params;
  const house = await getHouse(id);
  if (!house) notFound();
  const rating = getHouseRating(house);

  return (
    <main className={styles.page}>
      <Link className={styles.backLink} href="/"><ArrowBackRoundedIcon aria-hidden="true" /> Volver a todos los alojamientos</Link>
      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{house.city}, {house.country}</p>
          <h1>{house.name}</h1>
        </div>
        <p className={styles.heroRating}><StarRoundedIcon aria-hidden="true" /> {rating.toFixed(1)} <span>· {house.reviews.length} reseñas</span></p>
      </section>

      <div className={styles.image}>
        <Image src={house.image} alt={`Vista principal de ${house.name}`} fill priority sizes="100vw" />
        <span>{house.amenities[0]}</span>
      </div>

      <div className={styles.layout}>
        <article className={styles.content}>
          <section className={styles.intro}>
            <h2>Sobre el alojamiento</h2>
            <p>{house.description}</p>
          </section>

          <section className={styles.facts} aria-label="Características del alojamiento">
            <div><strong>{house.bedrooms}</strong><span>Habitaciones</span></div>
            <div><strong>{house.beds}</strong><span>Camas</span></div>
            <div><strong>{house.bathrooms}</strong><span>Baños</span></div>
          </section>

          <section className={styles.place}>
            <h2>Ubicación y servicios</h2>
            <p>{house.address}, {house.city}, {house.country}</p>
            <div className={styles.amenities}>{house.amenities.map((amenity) => <span key={amenity}><CheckCircleOutlineRoundedIcon aria-hidden="true" /> {amenity}</span>)}</div>
          </section>
        </article>
        <BookingCard houseName={house.name} price={house.price} rating={rating} />
      </div>

      <section className={styles.reviews}>
        <h2>Reseñas</h2>
        <div className={styles.reviewsGrid}>
          {house.reviews.map((review) => (
            <article key={review.id}>
              <span className={styles.reviewStars} aria-label={`${review.rating} de 5 estrellas`}>
                {Array.from({ length: review.rating }, (_, index) => <StarRoundedIcon aria-hidden="true" key={index} />)}
              </span>
              <blockquote>“{review.comment}”</blockquote>
              <p><strong>{review.author}</strong><small>{formatDate(review.date)}</small></p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
