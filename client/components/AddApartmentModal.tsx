"use client";

import { useState } from "react";
import {
  createApartment,
  updateApartment,
  CreateApartmentInput,
  ApartmentDetails,
} from "@/lib/apartments";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface AddApartmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  editingApartment?: ApartmentDetails;
}

export function AddApartmentModal({
  isOpen,
  onClose,
  onSuccess,
  editingApartment,
}: AddApartmentModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<CreateApartmentInput>(() =>
    editingApartment
      ? {
          title: editingApartment.title,
          price: editingApartment.price,
          area: editingApartment.area,
          description: editingApartment.description,
          location: editingApartment.location,
          bedrooms: editingApartment.bedrooms ?? undefined,
          bathrooms: editingApartment.bathrooms ?? undefined,
          project: editingApartment.project ?? undefined,
          unitNumber: editingApartment.unitNumber ?? undefined,
          unitName: editingApartment.unitName ?? undefined,
        }
      : {
          title: "",
          price: 0,
          area: 0,
          description: "",
          location: "",
        },
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "price" ||
        name === "area" ||
        name === "bedrooms" ||
        name === "bathrooms"
          ? value === ""
            ? undefined
            : parseFloat(value)
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (editingApartment) {
        await updateApartment(editingApartment.id, formData);
      } else {
        await createApartment(formData);
      }
      onSuccess();
      onClose();
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { errors?: string } } }).response?.data
          ?.errors || "Failed to save apartment",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {editingApartment ? "Edit Apartment" : "Add Apartment"}
          </DialogTitle>
          <DialogDescription>
            {editingApartment
              ? "Update the details of this listing."
              : "Fill in the details to create a new listing."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {typeof error === "string" ? error : "Failed to save apartment"}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                placeholder="Apartment title"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="price">Price *</Label>
              <Input
                id="price"
                type="number"
                name="price"
                value={formData.price || ""}
                onChange={handleInputChange}
                required
                step="0.01"
                min="0"
                placeholder="Price"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="area">Area (sqft) *</Label>
              <Input
                id="area"
                type="number"
                name="area"
                value={formData.area || ""}
                onChange={handleInputChange}
                required
                min="10"
                placeholder="Area in sqft"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                placeholder="Location"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="bedrooms">Bedrooms</Label>
              <Input
                id="bedrooms"
                type="number"
                name="bedrooms"
                value={formData.bedrooms || ""}
                onChange={handleInputChange}
                min="0"
                step="1"
                placeholder="Number of bedrooms"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="bathrooms">Bathrooms</Label>
              <Input
                id="bathrooms"
                type="number"
                name="bathrooms"
                value={formData.bathrooms || ""}
                onChange={handleInputChange}
                min="0"
                step="1"
                placeholder="Number of bathrooms"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project">Project</Label>
              <Input
                id="project"
                type="text"
                name="project"
                value={formData.project || ""}
                onChange={handleInputChange}
                placeholder="Project name"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="unitNumber">Unit Number</Label>
              <Input
                id="unitNumber"
                type="text"
                name="unitNumber"
                value={formData.unitNumber || ""}
                onChange={handleInputChange}
                placeholder="Unit number"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <Label htmlFor="unitName">Unit Name</Label>
              <Input
                id="unitName"
                type="text"
                name="unitName"
                value={formData.unitName || ""}
                onChange={handleInputChange}
                placeholder="Unit name"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={4}
              placeholder="Apartment description"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : editingApartment
                  ? "Update Apartment"
                  : "Add Apartment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
