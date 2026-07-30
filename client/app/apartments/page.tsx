import { getApartments } from "@/lib/apartments";
import { ApartmentsList } from "@/components/ApartmentsList";

interface PageProps {
  searchParams: Promise<{ page?: string; limit?: string; q?: string }>;
}

export default async function Apartments({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || "1");
  const limit = parseInt(params.limit || "10");
  const q = params.q || "";

  const apartments = await getApartments(page, limit, q || undefined);

  return (
    <div className="flex-1 bg-muted/40 px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl">
        <ApartmentsList
          apartments={apartments}
          page={page}
          limit={limit}
          q={q}
        />
      </div>
    </div>
  );
}
