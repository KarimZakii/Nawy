"use client";

import {
  Bath,
  BedDouble,
  Building2,
  Hash,
  MapPin,
  Ruler,
  Tag,
} from "lucide-react";
import { ApartmentDetails } from "@/lib/apartments";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ApartmentDetailsModalProps {
  isOpen: boolean;
  apartment: ApartmentDetails | null;
  onClose: () => void;
}

export function ApartmentDetailsModal({
  isOpen,
  apartment,
  onClose,
}: ApartmentDetailsModalProps) {
  if (!apartment) return null;

  const specs = [
    apartment.bedrooms != null && {
      icon: BedDouble,
      label: "Bedrooms",
      value: apartment.bedrooms,
    },
    apartment.bathrooms != null && {
      icon: Bath,
      label: "Bathrooms",
      value: apartment.bathrooms,
    },
    apartment.area != null && {
      icon: Ruler,
      label: "Area",
      value: `${apartment.area} sqft`,
    },
  ].filter(Boolean) as { icon: typeof Ruler; label: string; value: string | number }[];

  const unitInfo = [
    apartment.project && {
      icon: Building2,
      label: "Project",
      value: apartment.project,
    },
    apartment.unitName && {
      icon: Tag,
      label: "Unit Name",
      value: apartment.unitName,
    },
    apartment.unitNumber && {
      icon: Hash,
      label: "Unit Number",
      value: apartment.unitNumber,
    },
  ].filter(Boolean) as { icon: typeof Tag; label: string; value: string }[];

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl">{apartment.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-1.5">
            <MapPin className="size-4 shrink-0 text-brand-orange" />
            {apartment.location}
          </DialogDescription>
        </DialogHeader>

        <p className="text-3xl font-bold text-brand-navy">
          ${apartment.price.toLocaleString()}
        </p>

        {specs.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {specs.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1 rounded-xl border border-border bg-muted/50 px-3 py-3 text-center"
              >
                <Icon className="size-5 text-brand-blue" />
                <span className="text-sm font-semibold text-foreground">
                  {value}
                </span>
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        )}

        <div>
          <h3 className="mb-1 text-sm font-semibold text-foreground">
            Description
          </h3>
          <p className="text-sm whitespace-pre-line text-muted-foreground">
            {apartment.description}
          </p>
        </div>

        {unitInfo.length > 0 && (
          <div className="space-y-2 rounded-xl border border-border bg-muted/50 p-4">
            {unitInfo.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 text-sm"
              >
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Icon className="size-4 text-brand-teal" />
                  {label}
                </span>
                <span className="font-medium text-foreground">{value}</span>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
