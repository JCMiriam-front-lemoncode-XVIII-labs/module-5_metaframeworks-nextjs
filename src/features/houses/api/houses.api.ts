import { cache } from "react";
import type { House } from "@/common/models/house";

const apiBaseUrl = (process.env.API_BASE_URL ?? "http://localhost:3001").replace(
  /\/$/,
  "",
);

const resolveImageUrl = (house: House): House => ({
  ...house,
  image: house.image.startsWith("http")
    ? house.image
    : `${apiBaseUrl}${house.image}`,
});

const fetchApi = async (path: string) => {
  try {
    return await fetch(`${apiBaseUrl}${path}`, { cache: "no-store" });
  } catch (error) {
    throw new Error(
      `No se pudo conectar con el api-server en ${apiBaseUrl}. Arráncalo con "pnpm dev:api".`,
      { cause: error },
    );
  }
};

export async function getHouses(): Promise<House[]> {
  const response = await fetchApi("/api/houses");

  if (!response.ok) throw new Error("No se pudo obtener el catálogo de casas");
  const data = (await response.json()) as House[];
  return data.map(resolveImageUrl);
}

export const getHouse = cache(async (id: string): Promise<House | undefined> => {
  const response = await fetchApi(`/api/houses/${id}`);

  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error("No se pudo obtener la casa");
  const body = await response.text();
  return body ? resolveImageUrl(JSON.parse(body) as House) : undefined;
});
