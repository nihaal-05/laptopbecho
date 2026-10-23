"use client";

import React from "react";
import { FormSelect, FormInput, InfoCallout } from "./FormControls";
import { RAMSpecs } from "@/types/sell";

interface RAMDetailsFieldsProps {
  specs: RAMSpecs;
  onChange: (field: keyof RAMSpecs, value: string) => void;
  errors?: Partial<Record<keyof RAMSpecs, string>>;
}

const RAM_GENERATIONS = [
  { value: "DDR4", label: "DDR4 (Most common standard)" },
  { value: "DDR5", label: "DDR5 (Latest generation)" },
  { value: "DDR3", label: "DDR3 (Legacy generation)" },
  { value: "Other", label: "Other / Not Sure" },
];

const CAPACITIES_PER_MODULE = [
  { value: "8 GB", label: "8 GB per stick" },
  { value: "16 GB", label: "16 GB per stick" },
  { value: "32 GB", label: "32 GB per stick" },
  { value: "4 GB", label: "4 GB per stick" },
  { value: "64 GB", label: "64 GB per stick" },
];

const QUANTITIES = [
  { value: "1 Stick", label: "1 Module (Single Stick)" },
  { value: "2 Sticks", label: "2 Modules (Dual Kit - 2x)" },
  { value: "4 Sticks", label: "4 Modules (Quad Kit - 4x)" },
  { value: "8+ Sticks", label: "Bulk / 8 or more sticks" },
];

const FORM_FACTORS = [
  { value: "Desktop DIMM", label: "Desktop DIMM (Standard full-size)" },
  { value: "Laptop SO-DIMM", label: "Laptop SO-DIMM (Compact size)" },
  { value: "Not Sure", label: "Not Sure" },
];

const MANUFACTURERS = [
  { value: "Corsair", label: "Corsair (Vengeance / Dominator)" },
  { value: "Kingston", label: "Kingston / Fury" },
  { value: "Crucial", label: "Crucial / Micron" },
  { value: "G.Skill", label: "G.Skill (Ripjaws / Trident Z)" },
  { value: "Samsung", label: "Samsung OEM" },
  { value: "SK Hynix", label: "SK Hynix OEM" },
  { value: "Adata", label: "Adata / XPG" },
  { value: "TeamGroup", label: "TeamGroup / T-Force" },
  { value: "Other", label: "Other / OEM Brand" },
];

const SPEEDS = [
  { value: "3200 MHz", label: "3200 MHz" },
  { value: "2400 / 2666 MHz", label: "2400 / 2666 MHz" },
  { value: "3600 MHz", label: "3600 MHz" },
  { value: "4800 MHz (DDR5)", label: "4800 MHz (DDR5)" },
  { value: "5600 MHz (DDR5)", label: "5600 MHz (DDR5)" },
  { value: "6000 MHz+ (DDR5)", label: "6000 MHz+ (DDR5)" },
  { value: "Not Sure", label: "Not Sure / Standard" },
];

export function RAMDetailsFields({
  specs,
  onChange,
  errors = {},
}: RAMDetailsFieldsProps) {
  return (
    <div className="space-y-5">
      {/* Row 1: Generation, Capacity, Quantity */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* RAM Generation */}
        <FormSelect
          label="RAM Generation"
          required
          placeholder="Select generation"
          options={RAM_GENERATIONS}
          value={specs.generation}
          onChange={(e) => onChange("generation", e.target.value)}
          error={errors.generation}
        />

        {/* Capacity per module */}
        <FormSelect
          label="Capacity per Stick"
          required
          placeholder="Select capacity"
          options={CAPACITIES_PER_MODULE}
          value={specs.capacity}
          onChange={(e) => onChange("capacity", e.target.value)}
          error={errors.capacity}
        />

        {/* Number of modules */}
        <FormSelect
          label="Number of Sticks"
          required
          placeholder="Select quantity"
          options={QUANTITIES}
          value={specs.quantity}
          onChange={(e) => onChange("quantity", e.target.value)}
          error={errors.quantity}
        />
      </div>

      {/* Row 2: Form Factor, Brand, Speed */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Form Factor */}
        <FormSelect
          label="Form Factor (Compatibility)"
          required
          placeholder="Select form factor"
          options={FORM_FACTORS}
          value={specs.formFactor}
          onChange={(e) => onChange("formFactor", e.target.value)}
          error={errors.formFactor}
        />

        {/* Brand */}
        <FormSelect
          label="Brand (Optional)"
          placeholder="Select brand (optional)"
          options={MANUFACTURERS}
          value={specs.brand || ""}
          onChange={(e) => onChange("brand", e.target.value)}
        />

        {/* Speed */}
        <FormSelect
          label="Speed / Frequency (Optional)"
          placeholder="Select speed (optional)"
          options={SPEEDS}
          value={specs.speed || ""}
          onChange={(e) => onChange("speed", e.target.value)}
        />
      </div>

      {/* Contextual Guidance */}
      <InfoCallout message="We accept both single sticks and matching dual-channel memory kits. Unsure of frequency? The sticker on your RAM stick lists both capacity and speed." />
    </div>
  );
}
