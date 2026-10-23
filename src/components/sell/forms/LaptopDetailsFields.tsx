"use client";

import React from "react";
import { FormCombobox, FormSelect, InfoCallout } from "./FormControls";
import { LaptopSpecs } from "@/types/sell";

interface LaptopDetailsFieldsProps {
  specs: LaptopSpecs;
  onChange: (field: keyof LaptopSpecs, value: string) => void;
  errors?: Partial<Record<keyof LaptopSpecs, string>>;
}

const BRANDS = [
  { value: "Apple", label: "Apple" },
  { value: "Dell", label: "Dell" },
  { value: "HP", label: "HP" },
  { value: "Lenovo", label: "Lenovo" },
  { value: "ASUS", label: "ASUS" },
  { value: "Acer", label: "Acer" },
  { value: "MSI", label: "MSI" },
  { value: "Samsung", label: "Samsung" },
  { value: "Microsoft", label: "Microsoft" },
  { value: "LG", label: "LG" },
  { value: "Other", label: "Other / Custom Brand" },
];

const BRAND_MODELS: Record<string, { value: string; label: string }[]> = {
  Apple: [
    { value: "MacBook Pro", label: "MacBook Pro" },
    { value: "MacBook Air", label: "MacBook Air" },
    { value: "MacBook 12-inch", label: "MacBook 12-inch" },
  ],
  Dell: [
    { value: "Inspiron 14 / 15 / 16", label: "Dell Inspiron (e.g. 15 3520)" },
    { value: "XPS 13 / 15 / 17", label: "Dell XPS" },
    { value: "Latitude Series", label: "Dell Latitude" },
    { value: "Alienware Gaming", label: "Dell Alienware" },
    { value: "Precision Mobile Workstation", label: "Dell Precision" },
    { value: "Vostro Series", label: "Dell Vostro" },
  ],
  HP: [
    { value: "Pavilion 14 / 15", label: "HP Pavilion" },
    { value: "Envy Series", label: "HP Envy" },
    { value: "Spectre x360", label: "HP Spectre" },
    { value: "EliteBook 840 / 850", label: "HP EliteBook" },
    { value: "OMEN Gaming", label: "HP OMEN" },
    { value: "Victus Gaming", label: "HP Victus" },
    { value: "ProBook Series", label: "HP ProBook" },
  ],
  Lenovo: [
    { value: "IdeaPad 3 / 5 / Slim", label: "Lenovo IdeaPad (e.g. Slim 3)" },
    { value: "ThinkPad X1 / T / E", label: "Lenovo ThinkPad" },
    { value: "Yoga 2-in-1 / Slim", label: "Lenovo Yoga" },
    { value: "Legion Gaming", label: "Lenovo Legion" },
    { value: "LOQ Gaming", label: "Lenovo LOQ" },
  ],
  ASUS: [
    { value: "TUF Gaming A15 / F15", label: "ASUS TUF Gaming" },
    { value: "ZenBook Series", label: "ASUS ZenBook" },
    { value: "VivoBook Series", label: "ASUS VivoBook" },
    { value: "ROG Zephyrus / Strix", label: "ASUS ROG Gaming" },
    { value: "ExpertBook", label: "ASUS ExpertBook" },
  ],
  Acer: [
    { value: "Aspire 3 / 5 / 7", label: "Acer Aspire" },
    { value: "Swift 3 / 5 / Go", label: "Acer Swift" },
    { value: "Nitro 5 / 16", label: "Acer Nitro Gaming" },
    { value: "Predator Helios / Triton", label: "Acer Predator" },
    { value: "Spin 2-in-1", label: "Acer Spin" },
  ],
  MSI: [
    { value: "Modern 14 / 15", label: "MSI Modern Series" },
    { value: "Prestige 14 / 16", label: "MSI Prestige" },
    { value: "Stealth Gaming", label: "MSI Stealth" },
    { value: "Katana / Sword", label: "MSI Katana / Sword" },
    { value: "Thin GF63", label: "MSI Thin Series" },
  ],
  Samsung: [
    { value: "Galaxy Book 3 / 4", label: "Samsung Galaxy Book" },
    { value: "Galaxy Book Pro / 360", label: "Samsung Galaxy Book Pro" },
    { value: "Galaxy Book Ultra", label: "Samsung Galaxy Book Ultra" },
    { value: "Notebook 9 / Plus", label: "Samsung Notebook Series" },
  ],
  Microsoft: [
    { value: "Surface Laptop 4 / 5 / 6", label: "Surface Laptop" },
    { value: "Surface Pro 8 / 9 / 10", label: "Surface Pro 2-in-1" },
    { value: "Surface Laptop Studio", label: "Surface Laptop Studio" },
    { value: "Surface Laptop Go", label: "Surface Laptop Go" },
    { value: "Surface Book 3", label: "Surface Book" },
  ],
  LG: [
    { value: "LG gram 14 / 16 / 17", label: "LG gram" },
    { value: "LG gram SuperSlim", label: "LG gram SuperSlim" },
    { value: "LG UltraPC", label: "LG UltraPC" },
    { value: "LG UltraGear Gaming", label: "LG UltraGear" },
  ],
};

const YEARS = [
  { value: "2024", label: "2024" },
  { value: "2023", label: "2023" },
  { value: "2022", label: "2022" },
  { value: "2021", label: "2021" },
  { value: "2020", label: "2020" },
  { value: "2019", label: "2019" },
  { value: "2018", label: "2018" },
  { value: "2017 & older", label: "2017 & older" },
  { value: "Not Sure", label: "Not Sure" },
];

const SCREEN_SIZES = [
  { value: "13.3 inch", label: "13.3 inch" },
  { value: "14 inch", label: "14 inch" },
  { value: "15.6 inch", label: "15.6 inch" },
  { value: "16 inch", label: "16 inch" },
  { value: "17.3 inch", label: "17.3 inch" },
  { value: "Other / Not Sure", label: "Other / Not Sure" },
];

const APPLE_PROCESSORS = [
  { value: "Apple M1", label: "Apple M1" },
  { value: "Apple M1 Pro / Max", label: "Apple M1 Pro / Max" },
  { value: "Apple M2", label: "Apple M2" },
  { value: "Apple M2 Pro / Max", label: "Apple M2 Pro / Max" },
  { value: "Apple M3", label: "Apple M3" },
  { value: "Apple M3 Pro / Max", label: "Apple M3 Pro / Max" },
  { value: "Intel Core i5 / i7 (Pre-2020)", label: "Intel Core i5 / i7 (Older Mac)" },
  { value: "Other / Not Sure", label: "Other / Not Sure" },
];

const WINDOWS_PROCESSORS = [
  { value: "Intel Core i3", label: "Intel Core i3" },
  { value: "Intel Core i5", label: "Intel Core i5" },
  { value: "Intel Core i7", label: "Intel Core i7" },
  { value: "Intel Core i9", label: "Intel Core i9" },
  { value: "Intel Core Ultra 5 / 7", label: "Intel Core Ultra 5 / 7" },
  { value: "AMD Ryzen 3", label: "AMD Ryzen 3" },
  { value: "AMD Ryzen 5", label: "AMD Ryzen 5" },
  { value: "AMD Ryzen 7", label: "AMD Ryzen 7" },
  { value: "AMD Ryzen 9", label: "AMD Ryzen 9" },
  { value: "Other / Not Sure", label: "Other / Not Sure" },
];

const RAM_OPTIONS = [
  { value: "4 GB", label: "4 GB" },
  { value: "8 GB", label: "8 GB" },
  { value: "16 GB", label: "16 GB" },
  { value: "24 GB", label: "24 GB" },
  { value: "32 GB", label: "32 GB" },
  { value: "64 GB", label: "64 GB" },
  { value: "Other / Not Sure", label: "Other / Not Sure" },
];

const STORAGE_OPTIONS = [
  { value: "128 GB SSD", label: "128 GB SSD" },
  { value: "256 GB SSD", label: "256 GB SSD" },
  { value: "512 GB SSD", label: "512 GB SSD" },
  { value: "1 TB SSD", label: "1 TB SSD" },
  { value: "2 TB SSD", label: "2 TB SSD" },
  { value: "500 GB HDD", label: "500 GB HDD" },
  { value: "1 TB HDD", label: "1 TB HDD" },
  { value: "SSD + HDD Combo", label: "SSD + HDD Combo" },
  { value: "Not Sure", label: "Not Sure" },
];

const APPLE_GRAPHICS = [
  { value: "Apple Integrated Graphics", label: "Apple Integrated Graphics" },
  { value: "AMD Radeon Pro (Intel Mac)", label: "AMD Radeon Pro (Intel Mac)" },
  { value: "Not Sure", label: "Not Sure" },
];

const WINDOWS_GRAPHICS = [
  { value: "Integrated Graphics", label: "Integrated Graphics (Intel UHD / Iris / AMD)" },
  { value: "NVIDIA RTX 40-Series", label: "Dedicated NVIDIA RTX 40-Series" },
  { value: "NVIDIA RTX 30-Series", label: "Dedicated NVIDIA RTX 30-Series" },
  { value: "NVIDIA GTX Series", label: "Dedicated NVIDIA GTX Series" },
  { value: "AMD Radeon Dedicated", label: "Dedicated AMD Radeon" },
  { value: "Not Sure", label: "Not Sure" },
];

export function LaptopDetailsFields({
  specs,
  onChange,
  errors = {},
}: LaptopDetailsFieldsProps) {
  const isApple = specs.brand?.toLowerCase() === "apple";
  const brandKey = specs.brand || "";
  const baseSuggestions = BRAND_MODELS[brandKey] || [];
  const modelSuggestions = [
    ...baseSuggestions,
    { value: "__custom_entry__", label: "Enter custom model name..." },
  ];
  const processorOptions = isApple ? APPLE_PROCESSORS : WINDOWS_PROCESSORS;
  const graphicsOptions = isApple ? APPLE_GRAPHICS : WINDOWS_GRAPHICS;

  // Resolve current effective model value
  const displayModel =
    specs.model === "Custom / Other" && specs.customModel
      ? specs.customModel
      : specs.model === "Custom / Other"
      ? ""
      : specs.model || specs.customModel || "";

  // Brand change handler: updates brand and preserves existing model
  const handleBrandChange = (newBrand: string) => {
    onChange("brand", newBrand);

    // Contextually suggest Apple or Windows defaults if not already set
    if (newBrand.toLowerCase() === "apple") {
      if (!specs.processor || specs.processor.startsWith("Intel") || specs.processor.startsWith("AMD")) {
        onChange("processor", "Apple M1");
      }
      if (!specs.graphics || specs.graphics === "Integrated Graphics") {
        onChange("graphics", "Apple Integrated Graphics");
      }
    } else if (isApple && newBrand.toLowerCase() !== "apple") {
      if (specs.processor?.startsWith("Apple")) {
        onChange("processor", "Intel Core i5");
      }
      if (specs.graphics?.startsWith("Apple")) {
        onChange("graphics", "Integrated Graphics");
      }
    }
  };

  // Model change handler: keeps model and customModel in sync with any custom or suggested string
  const handleModelChange = (newModel: string) => {
    if (newModel === "__custom_entry__" || newModel === "Custom / Other") {
      onChange("model", "");
      onChange("customModel", "");
      return;
    }
    onChange("model", newModel);
    onChange("customModel", newModel);
  };

  // Dynamic sample model placeholder based on brand
  const sampleModelPlaceholder =
    specs.brand?.toLowerCase() === "apple"
      ? "e.g. MacBook Pro 14 (M1)"
      : specs.brand?.toLowerCase() === "dell"
      ? "e.g. Inspiron 15 3520"
      : specs.brand?.toLowerCase() === "hp"
      ? "e.g. Pavilion 14"
      : specs.brand?.toLowerCase() === "lenovo"
      ? "e.g. IdeaPad Slim 3"
      : specs.brand?.toLowerCase() === "asus"
      ? "e.g. TUF Gaming F15"
      : specs.brand?.toLowerCase() === "acer"
      ? "e.g. Aspire 7"
      : "e.g. Inspiron 15 3520, Pavilion 14";

  return (
    <div className="space-y-5">
      {/* Row 1: Brand (Editable Combobox), Model (Editable Combobox), Purchase Year */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Brand: Searchable, selectable and freely editable */}
        <FormCombobox
          label="Brand"
          required
          placeholder="Select or type brand"
          options={BRANDS}
          value={specs.brand || ""}
          onChange={handleBrandChange}
          allowCustom
          customOptionLabel={(q) => `Use brand: "${q}"`}
          error={errors.brand}
        />

        {/* Model: Freely type ANY model name, paste, or pick from suggestions */}
        <FormCombobox
          label="Model"
          required
          placeholder={sampleModelPlaceholder}
          options={modelSuggestions}
          value={displayModel}
          onChange={handleModelChange}
          allowCustom
          customOptionLabel={(q) => `Use model: "${q}"`}
          error={errors.model}
          helperText="Type any specific model name or choose from suggestions"
        />

        {/* Purchase Year */}
        <FormSelect
          label="Year"
          required
          placeholder="Select year"
          options={YEARS}
          value={specs.year}
          onChange={(e) => onChange("year", e.target.value)}
          error={errors.year}
        />
      </div>

      {/* Row 2: Screen Size, Processor, RAM */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Screen Size */}
        <FormSelect
          label="Screen Size"
          required
          placeholder="Select screen size"
          options={SCREEN_SIZES}
          value={specs.screenSize}
          onChange={(e) => onChange("screenSize", e.target.value)}
          error={errors.screenSize}
        />

        {/* Processor */}
        <FormSelect
          label="Processor"
          required
          placeholder="Select processor"
          options={processorOptions}
          value={specs.processor}
          onChange={(e) => onChange("processor", e.target.value)}
          error={errors.processor}
        />

        {/* RAM */}
        <FormSelect
          label="RAM"
          required
          placeholder="Select RAM capacity"
          options={RAM_OPTIONS}
          value={specs.ram}
          onChange={(e) => onChange("ram", e.target.value)}
          error={errors.ram}
        />
      </div>

      {/* Row 3: Storage, Graphics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Storage */}
        <FormSelect
          label="Storage"
          required
          placeholder="Select storage capacity"
          options={STORAGE_OPTIONS}
          value={specs.storage}
          onChange={(e) => onChange("storage", e.target.value)}
          error={errors.storage}
        />

        {/* Graphics */}
        <div className="sm:col-span-1 lg:col-span-2">
          <FormSelect
            label="Graphics (if applicable)"
            placeholder="Select graphics (optional)"
            options={graphicsOptions}
            value={specs.graphics}
            onChange={(e) => onChange("graphics", e.target.value)}
            error={errors.graphics}
          />
        </div>
      </div>

      {/* Contextual Guidance Callout */}
      <InfoCallout />
    </div>
  );
}
