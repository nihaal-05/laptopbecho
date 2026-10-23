"use client";

import React from "react";
import { FormSelect, FormInput, InfoCallout } from "./FormControls";
import { HDDSpecs } from "@/types/sell";

interface HDDDetailsFieldsProps {
  specs: HDDSpecs;
  onChange: (field: keyof HDDSpecs, value: string) => void;
  errors?: Partial<Record<keyof HDDSpecs, string>>;
}

const DRIVE_TYPES = [
  { value: "3.5-inch Desktop Internal", label: "3.5-inch Internal Desktop Hard Drive" },
  { value: "2.5-inch Laptop Internal", label: "2.5-inch Internal Laptop Hard Drive" },
  { value: "External USB Portable", label: "External Portable USB Drive" },
  { value: "Surveillance / NAS Drive", label: "Surveillance / NAS Server Drive (WD Purple/Red, IronWolf)" },
  { value: "Not Sure", label: "Not Sure" },
];

const HDD_CAPACITIES = [
  { value: "1 TB", label: "1 TB (1000 GB)" },
  { value: "2 TB", label: "2 TB (2000 GB)" },
  { value: "500 GB", label: "500 GB" },
  { value: "4 TB", label: "4 TB" },
  { value: "6 TB / 8 TB+", label: "6 TB / 8 TB or larger" },
  { value: "320 GB or smaller", label: "320 GB or smaller" },
];

const HDD_BRANDS = [
  { value: "Western Digital", label: "Western Digital (WD)" },
  { value: "Seagate", label: "Seagate" },
  { value: "Toshiba", label: "Toshiba" },
  { value: "Hitachi", label: "Hitachi (HGST)" },
  { value: "Other", label: "Other / OEM Brand" },
];

const INTERFACES = [
  { value: "SATA III (Internal)", label: "SATA III (Internal cable connection)" },
  { value: "USB 3.0 / USB-C (External)", label: "USB 3.0 / USB-C (External cable)" },
  { value: "Not Sure", label: "Not Sure / Standard" },
];

const QUANTITIES = [
  { value: "1 Drive", label: "1 Drive" },
  { value: "2 Drives", label: "2 Drives" },
  { value: "3 Drives", label: "3 Drives" },
  { value: "4+ Drives", label: "4 or more drives" },
];

export function HDDDetailsFields({
  specs,
  onChange,
  errors = {},
}: HDDDetailsFieldsProps) {
  return (
    <div className="space-y-5">
      {/* Row 1: Drive Type, Capacity, Quantity */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Drive Type */}
        <FormSelect
          label="Drive Form & Type"
          required
          placeholder="Select drive type"
          options={DRIVE_TYPES}
          value={specs.driveType}
          onChange={(e) => onChange("driveType", e.target.value)}
          error={errors.driveType}
        />

        {/* Capacity */}
        <FormSelect
          label="Storage Capacity"
          required
          placeholder="Select capacity"
          options={HDD_CAPACITIES}
          value={specs.capacity}
          onChange={(e) => onChange("capacity", e.target.value)}
          error={errors.capacity}
        />

        {/* Quantity */}
        <FormSelect
          label="Number of Drives"
          required
          placeholder="Select quantity"
          options={QUANTITIES}
          value={specs.quantity}
          onChange={(e) => onChange("quantity", e.target.value)}
          error={errors.quantity}
        />
      </div>

      {/* Row 2: Brand, Model, Interface */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Brand */}
        <FormSelect
          label="Brand (Optional)"
          placeholder="Select brand (optional)"
          options={HDD_BRANDS}
          value={specs.brand || ""}
          onChange={(e) => onChange("brand", e.target.value)}
        />

        {/* Series / Model */}
        <FormInput
          label="Series / Color (Optional)"
          placeholder="e.g. BarraCuda, WD Blue, IronWolf"
          value={specs.model || ""}
          onChange={(e) => onChange("model", e.target.value)}
        />

        {/* Interface */}
        <FormSelect
          label="Interface Type"
          placeholder="Select interface (optional)"
          options={INTERFACES}
          value={specs.interfaceType}
          onChange={(e) => onChange("interfaceType", e.target.value)}
        />
      </div>

      {/* Contextual Guidance */}
      <InfoCallout message="Have multiple internal drives from an old desktop? You can sell them together in one doorstep inspection with instant spot payment." />
    </div>
  );
}
