"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import {
  Apartment,
  ApartmentDetails,
  getApartmentDetails,
} from "@/lib/apartments";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AddApartmentModal } from "./AddApartmentModal";
import { DeleteConfirmationModal } from "./DeleteConfirmationModal";
import { ApartmentDetailsModal } from "./ApartmentDetailsModal";

interface ApartmentsListProps {
  apartments: Apartment[];
  page: number;
  limit: number;
  q: string;
}

export function ApartmentsList({
  apartments,
  page,
  limit,
  q,
}: ApartmentsListProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(q);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApartment, setEditingApartment] =
    useState<ApartmentDetails | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [apartmentToDelete, setApartmentToDelete] = useState<{
    id: number;
    title: string;
  } | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detailsApartment, setDetailsApartment] =
    useState<ApartmentDetails | null>(null);

  const handleSearch = () => {
    const params = new URLSearchParams({ page: "1", limit: String(limit) });
    const trimmed = searchTerm.trim();
    if (trimmed) params.set("q", trimmed);
    router.push(`/apartments?${params.toString()}`);
  };

  const handleSuccess = () => {
    setIsModalOpen(false);
    setEditingApartment(null);
    router.refresh();
  };

  const openEditModal = (apartment: Apartment) => {
    getApartmentDetails(apartment.id)
      .then((fullDetails) => {
        setEditingApartment(fullDetails);
        setIsModalOpen(true);
      })
      .catch((error) => {
        console.error("Failed to fetch apartment details:", error);
      });
  };

  const openDeleteModal = (id: number, title: string) => {
    setApartmentToDelete({ id, title });
    setIsDeleteModalOpen(true);
  };

  const openDetailsModal = (apartment: Apartment) => {
    getApartmentDetails(apartment.id)
      .then((fullDetails) => {
        setDetailsApartment(fullDetails);
        setIsDetailsOpen(true);
      })
      .catch((error) => {
        console.error("Failed to fetch apartment details:", error);
      });
  };

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Apartments
          </h1>
          <p className="mt-1 text-muted-foreground">
            Browse available listings or add a new one.
          </p>
        </div>
        <Button
          size="lg"
          className="w-full sm:w-auto"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus data-icon="inline-start" />
          Add Apartment
        </Button>
      </div>

      <form
        className="mb-8 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
      >
        <Input
          type="search"
          placeholder="Search apartments..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="min-w-0 flex-1 sm:max-w-md"
        />
        <Button type="submit">
          <Search data-icon="inline-start" />
          Search
        </Button>
      </form>

      {apartments.length === 0 ? (
        <Card className="flex flex-col items-center gap-4 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-secondary">
            <Building2 className="size-7 text-brand-navy" />
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">
              No apartments found
            </p>
            <p className="text-muted-foreground">
              Get started by adding your first apartment.
            </p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus data-icon="inline-start" />
            Add Apartment
          </Button>
        </Card>
      ) : (
        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {apartments.map((apt) => (
            <Card
              key={apt.id}
              onClick={() => openDetailsModal(apt)}
              className="group cursor-pointer pt-0 transition-shadow hover:shadow-lg"
            >
              <div className="relative h-52 w-full overflow-hidden bg-muted">
                <Image
                  src="/apartment-logo.jpg"
                  alt={apt.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardContent className="flex flex-1 flex-col gap-2">
                <h2 className="text-lg font-semibold text-foreground">
                  {apt.title}
                </h2>
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0 text-brand-orange" />
                  {apt.location}
                </p>
                <p className="mt-2 text-2xl font-bold text-brand-navy">
                  ${apt.price.toLocaleString()}
                </p>
              </CardContent>
              <CardFooter className="gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEditModal(apt);
                  }}
                >
                  <Pencil data-icon="inline-start" />
                  Update
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    openDeleteModal(apt.id, apt.title);
                  }}
                >
                  <Trash2 data-icon="inline-start" />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <div className="flex items-center justify-center gap-3">
        {page > 1 ? (
          <Button
            variant="outline"
            nativeButton={false}
            render={
              <Link
                href={`/apartments?page=${page - 1}&limit=${limit}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
              />
            }
          >
            <ChevronLeft data-icon="inline-start" />
            Previous
          </Button>
        ) : (
          <Button variant="outline" disabled>
            <ChevronLeft data-icon="inline-start" />
            Previous
          </Button>
        )}
        <span className="px-2 text-sm font-medium text-muted-foreground">
          Page {page}
        </span>
        {apartments.length === limit ? (
          <Button
            variant="outline"
            nativeButton={false}
            render={
              <Link
                href={`/apartments?page=${page + 1}&limit=${limit}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
              />
            }
          >
            Next
            <ChevronRight data-icon="inline-end" />
          </Button>
        ) : (
          <Button variant="outline" disabled>
            Next
            <ChevronRight data-icon="inline-end" />
          </Button>
        )}
      </div>

      <ApartmentDetailsModal
        isOpen={isDetailsOpen}
        apartment={detailsApartment}
        onClose={() => {
          setIsDetailsOpen(false);
          setDetailsApartment(null);
        }}
      />

      <AddApartmentModal
        key={
          editingApartment
            ? `edit-${editingApartment.id}`
            : `create-${isModalOpen}`
        }
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingApartment(null);
        }}
        onSuccess={handleSuccess}
        editingApartment={editingApartment || undefined}
      />

      {apartmentToDelete && (
        <DeleteConfirmationModal
          isOpen={isDeleteModalOpen}
          apartmentId={apartmentToDelete.id}
          apartmentTitle={apartmentToDelete.title}
          onClose={() => {
            setIsDeleteModalOpen(false);
            setApartmentToDelete(null);
          }}
          onSuccess={() => {
            router.refresh();
            setIsDeleteModalOpen(false);
            setApartmentToDelete(null);
          }}
        />
      )}
    </>
  );
}
