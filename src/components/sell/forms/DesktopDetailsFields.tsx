"use client";

import React from "react";
import { FormSelect, FormInput, InfoCallout } from "./FormControls";
import { DesktopSpecs } from "@/types/sell";

interface DesktopDetailsFieldsProps {
  specs: DesktopSpecs;
  onChange: (field: keyof DesktopSpecs, value: string) => void;
  errors?: Partial<Record<keyof DesktopSpecs, string>>;
}

const DESKTOP_TYPES = [
  { value: "Tower PC", label: "Full Tower / Mid Tower PC" },
  { value: "Small Form Factor", label: "Small Form Factor (SFF / Mini PC)" },
  { value: "All-in-One", label: "All-in-One (PC with built-in monitor)" },
  { value: "Workstation", label: "Professional Workstation" },
  { value: "Custom Built", label: "Custom Built Gaming / Rig" },
];

const DESKTOP_BRANDS = [
  { value: "Custom Built", label: "Custom Built PC" },
  { value: "Dell", label: "Dell (OptiPlex, Inspiron, XPS, Alienware)" },
  { value: "HP", label: "HP (Pavilion, OMEN, Envy, EliteDesk)" },
  { value: "Lenovo", label: "Lenovo (ThinkCentre, IdeaCentre, Legion)" },
  { value: "ASUS", label: "ASUS (ROG, TUF, ExpertCenter)" },
  { value: "Acer", label: "Acer (Predator, Aspire, Nitro)" },
  { value: "Apple", label: "Apple (iMac, Mac mini, Mac Studio, Mac Pro)" },
  { value: "Other", label: "Other Brand" },
];

const PROCESSORS = [
  { value: "Intel Core i5", label: "Intel Core i5" },
  { value: "Intel Core i7", label: "Intel Core i7" },
  { value: "Intel Core i9", label: "Intel Core i9" },
  { value: "Intel Core i3", label: "Intel Core i3" },
  { value: "Intel Core Ultra", label: "Intel Core Ultra" },
  { value: "AMD Ryzen 5", label: "AMD Ryzen 5" },
  { value: "AMD Ryzen 7", label: "AMD Ryzen 7" },
  { value: "AMD Ryzen 9", label: "AMD Ryzen 9" },
  { value: "AMD Ryzen 3", label: "AMD Ryzen 3" },
  { value: "Apple M-Series", label: "Apple M1 / M2 / M3" },
  { value: "Other / Not Sure", label: "Other / Not Sure" },
];

const RAM_OPTIONS = [
  { value: "8 GB", label: "8 GB" },
  { value: "16 GB", label: "16 GB" },
  { value: "32 GB", label: "32 GB" },
  { value: "64 GB", label: "64 GB" },
  { value: "128 GB+", label: "128 GB or more" },
  { value: "Other / Not Sure", label: "Other / Not Sure" },
];

const STORAGE_OPTIONS = [
  { value: "256 GB SSD", label: "256 GB SSD" },
  { value: "512 GB SSD", label: "512 GB SSD" },
  { value: "1 TB SSD", label: "1 TB SSD" },
  { value: "2 TB SSD", label: "2 TB SSD" },
  { value: "1 TB HDD", label: "1 TB HDD" },
  { value: "2 TB HDD", label: "2 TB HDD" },
  { value: "Dual Drive (SSD + HDD)", label: "Dual Drive (SSD + HDD)" },
  { value: "Not Sure", label: "Not Sure" },
];

const GRAPHICS_OPTIONS = [
  { value: "Integrated Graphics", label: "Integrated Graphics (Intel / AMD)" },
  { value: "NVIDIA RTX 40-Series", label: "Dedicated NVIDIA RTX 40-Series (4090/4080/4070)" },
  { value: "NVIDIA RTX 30-Series", label: "Dedicated NVIDIA RTX 30-Series (3080/3070/3060)" },
  { value: "NVIDIA GTX Series", label: "Dedicated NVIDIA GTX Series (1660/1080/1060)" },
  { value: "AMD Radeon Dedicated", label: "Dedicated AMD Radeon RX Series" },
  { value: "Apple M-Series GPU", label: "Apple Silicon Integrated GPU" },
  { value: "Not Sure", label: "Not Sure" },
];

const YEARS = [
  { value: "2024", label: "2024" },
  { value: "2023", label: "2023" },
  { value: "2022", label: "2022" },
  { value: "2021", label: "2021" },
  { value: "2020", label: "2020" },
  { value: "2019 or older", label: "2019 or older" },
  { value: "Not Sure", label: "Not Sure" },
];

export function DesktopDetailsFields({
  specs,
  onChange,
  errors = {},
}: DesktopDetailsFieldsProps) {
  const isCustom = specs.brand === "Custom Built" || specs.desktopType === "Custom Built";

  return (
    <div className="space-y-5">
      {/* Row 1: Desktop Type, Brand, Model */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Desktop Type */}
        <FormSelect
          label="Desktop Type"
          required
          placeholder="Select desktop type"
          options={DESKTOP_TYPES}
          value={specs.desktopType}
          onChange={(e) => onChange("desktopType", e.target.value)}
          error={errors.desktopType}
        />

        {/* Brand */}
        <FormSelect
          label="Brand / Origin"
          required
          placeholder="Select brand or custom"
          options={DESKTOP_BRANDS}
          value={specs.brand}
          onChange={(e) => onChange("brand", e.target.value)}
          error={errors.brand}
        />

        {/* Model or Case Name */}
        <FormInput
          label={isCustom ? "Cabinet / Case Model (Optional)" : "Desktop Model"}
          required={!isCustom}
          placeholder={isCustom ? "e.g. NZXT H510 or Corsair 4000D" : "e.g. OptiPlex 7090 or OMEN 45L"}
          value={specs.model}
          onChange={(e) => onChange("model", e.target.value)}
          error={errors.model}
        />
      </div>

      {/* Row 2: Processor, RAM, Storage */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Processor */}
        <FormSelect
          label="Processor (CPU)"
          required
          placeholder="Select processor"
          options={PROCESSORS}
          value={specs.processor}
          onChange={(e) => onChange("processor", e.target.value)}
          error={errors.processor}
        />

        {/* RAM */}
        <FormSelect
          label="RAM Capacity"
          required
          placeholder="Select RAM"
          options={RAM_OPTIONS}
          value={specs.ram}
          onChange={(e) => onChange("ram", e.target.value)}
          error={errors.ram}
        />

        {/* Storage */}
        <FormSelect
          label="Primary Storage"
          required
          placeholder="Select primary storage"
          options={STORAGE_OPTIONS}
          value={specs.storage}
          onChange={(e) => onChange("storage", e.target.value)}
          error={errors.storage}
        />
      </div>

      {/* Row 3: Graphics Card & Year */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Graphics */}
        <div className="sm:col-span-1 lg:col-span-2">
          <FormSelect
            label="Graphics Card (GPU)"
            placeholder="Select GPU (optional)"
            options={GRAPHICS_OPTIONS}
            value={specs.graphics}
            onChange={(e) => onChange("graphics", e.target.value)}
            error={errors.graphics}
          />
        </div>

        {/* Year */}
        <FormSelect
          label="Approximate Year (Optional)"
          placeholder="Select year"
          options={YEARS}
          value={specs.year}
          onChange={(e) => onChange("year", e.target.value)}
        />
      </div>

      {/* Contextual Guidance */}
      <InfoCallout message="For custom gaming PCs, you can enter your exact cabinet or leave the model field open. Our technicians inspect all specs during valuation." />
    </div>
  );
}
