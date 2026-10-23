"use client";

import React from "react";
import { FormSelect, FormInput, InfoCallout } from "./FormControls";
import { SSDSpecs } from "@/types/sell";

interface SSDDetailsFieldsProps {
  specs: SSDSpecs;
  onChange: (field: keyof SSDSpecs, value: string) => void;
  errors?: Partial<Record<keyof SSDSpecs, string>>;
}

const SSD_INTERFACES = [
  { value: "M.2 NVMe PCIe", label: "M.2 NVMe PCIe (Fast gum-stick format)" },
  { value: "2.5-inch SATA SSD", label: "2.5-inch SATA SSD (Traditional drive box)" },
  { value: "M.2 SATA SSD", label: "M.2 SATA SSD" },
  { value: "External Portable SSD", label: "External USB-C Portable SSD" },
  { value: "Not Sure", label: "Not Sure / Other" },
];

const SSD_CAPACITIES = [
  { value: "512 GB", label: "500 GB / 512 GB" },
  { value: "1 TB", label: "1 TB (1000 GB)" },
  { value: "256 GB", label: "256 GB" },
  { value: "2 TB", label: "2 TB (2000 GB)" },
  { value: "128 GB", label: "128 GB" },
  { value: "4 TB+", label: "4 TB or higher" },
];

const SSD_BRANDS = [
  { value: "Samsung", label: "Samsung (980/990 Pro, 870 EVO, T7)" },
  { value: "Western Digital", label: "Western Digital (WD Black / Blue / Green)" },
  { value: "Crucial", label: "Crucial / Micron (P3, P5 Plus, MX500)" },
  { value: "Kingston", label: "Kingston (NV2, KC3000, A400)" },
  { value: "Seagate", label: "Seagate (FireCuda / BarraCuda)" },
  { value: "SanDisk", label: "SanDisk (Extreme / Ultra)" },
  { value: "Kioxia", label: "Kioxia / Toshiba" },
  { value: "Other", label: "Other / OEM Brand" },
];

const DRIVE_QUANTITIES = [
  { value: "1 Drive", label: "1 Drive" },
  { value: "2 Drives", label: "2 Drives" },
  { value: "3 Drives", label: "3 Drives" },
  { value: "4+ Drives", label: "4 or more drives" },
];

const HEALTH_OPTIONS = [
  { value: "100% Health (Flawless)", label: "100% Health (No bad blocks, fast speeds)" },
  { value: "Normal Working Condition", label: "Normal Working Condition (Used daily)" },
  { value: "Minor Read/Write Issues", label: "Slow read/write speeds or minor warnings" },
  { value: "Not Sure", label: "Not Sure (Will be tested at doorstep)" },
];

export function SSDDetailsFields({
  specs,
  onChange,
  errors = {},
}: SSDDetailsFieldsProps) {
  return (
    <div className="space-y-5">
      {/* Row 1: Interface, Capacity, Quantity */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Interface & Form Factor */}
        <FormSelect
          label="Interface & Form Factor"
          required
          placeholder="Select SSD interface"
          options={SSD_INTERFACES}
          value={specs.interfaceType}
          onChange={(e) => onChange("interfaceType", e.target.value)}
          error={errors.interfaceType}
        />

        {/* Capacity */}
        <FormSelect
          label="Storage Capacity"
          required
          placeholder="Select capacity"
          options={SSD_CAPACITIES}
          value={specs.capacity}
          onChange={(e) => onChange("capacity", e.target.value)}
          error={errors.capacity}
        />

        {/* Number of drives */}
        <FormSelect
          label="Number of Drives"
          required
          placeholder="Select quantity"
          options={DRIVE_QUANTITIES}
          value={specs.quantity}
          onChange={(e) => onChange("quantity", e.target.value)}
          error={errors.quantity}
        />
      </div>

      {/* Row 2: Brand, Model, Health */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Brand */}
        <FormSelect
          label="Manufacturer (Optional)"
          placeholder="Select brand (optional)"
          options={SSD_BRANDS}
          value={specs.brand || ""}
          onChange={(e) => onChange("brand", e.target.value)}
        />

        {/* Specific Series / Model */}
        <FormInput
          label="Model / Series (Optional)"
          placeholder="e.g. 980 Pro, 870 EVO or SN850X"
          value={specs.model || ""}
          onChange={(e) => onChange("model", e.target.value)}
        />

        {/* Health */}
        <FormSelect
          label="Reported Health (Optional)"
          placeholder="Select health (optional)"
          options={HEALTH_OPTIONS}
          value={specs.health || ""}
          onChange={(e) => onChange("health", e.target.value)}
        />
      </div>

      {/* Contextual Guidance */}
      <InfoCallout message="We buy both internal M.2 NVMe drives and external portable SSDs. Our technicians run quick non-destructive health scans to verify SMART health." />
    </div>
  );
}
