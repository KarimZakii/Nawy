import { api } from "./api";

export interface Apartment {
  id: number;
  title: string;
  price: number;
  location: string;
}

export interface ApartmentDetails extends Apartment {
  area: number;
  description: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  project?: string | null;
  unitNumber?: string | null;
  unitName?: string | null;
  images?: string[];
}

export interface CreateApartmentInput {
  title: string;
  price: number;
  bedrooms?: number;
  bathrooms?: number;
  area: number;
  description: string;
  location: string;
  project?: string;
  unitNumber?: string;
  unitName?: string;
  images?: string[];
}

export interface UpdateApartmentInput {
  title?: string;
  price?: number;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  description?: string;
  location?: string;
  project?: string;
  unitNumber?: string;
  unitName?: string;
  images?: string[];
}

export async function getApartments(
  page: number,
  limit: number,
  q?: string,
): Promise<Apartment[]> {
  try {
    const response = await api.get("/apartments", {
      params: { page, limit, ...(q ? { q } : {}) },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch apartments:", (error as Error).message);
    return [];
  }
}

export async function getApartmentDetails(
  id: number,
): Promise<ApartmentDetails> {
  const response = await api.get(`/apartments/${id}`);
  return response.data;
}

export async function createApartment(data: CreateApartmentInput) {
  const response = await api.post("/apartments", data);
  return response.data;
}

export async function updateApartment(id: number, data: UpdateApartmentInput) {
  const response = await api.patch(`/apartments/${id}`, data);
  return response.data;
}

export async function deleteApartment(id: number) {
  await api.delete(`/apartments/${id}`);
}
