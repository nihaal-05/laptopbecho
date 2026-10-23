"use client";

import React from "react";
import Image from "next/image";
import { DeviceCategoryType, LaptopSpecs, DesktopSpecs, RAMSpecs, SSDSpecs, HDDSpecs } from "@/types/sell";
import { DEVICE_CATEGORIES } from "./ChooseYourDeviceSection";

interface DeviceSummaryPanelProps {
  deviceType: DeviceCategoryType;
  laptopSpecs: LaptopSpecs;
  desktopSpecs: DesktopSpecs;
  ramSpecs: RAMSpecs;
  ssdSpecs: SSDSpecs;
  hddSpecs: HDDSpecs;
  condition?: import("@/types/sell").DeviceConditionDraft;
  contact?: import("@/types/sell").ContactDraft;
  currentStepNumber?: number;
  title?: string;
  onEditDevice: () => void;
  onEditDetails?: () => void;
  onEditCondition?: () => void;
  onEditContact?: () => void;
}

interface SpecItem {
  iconType: "brand" | "model" | "year" | "screen" | "cpu" | "ram" | "storage" | "gpu" | "type" | "quantity" | "status" | "condition" | "issues" | "photos" | "user" | "phone" | "email" | "location";
  label: string;
  value: string;
}

function SpecIcon({ type, className = "w-3.5 h-3.5 text-[#1880E6]" }: { type: SpecItem["iconType"]; className?: string }) {
  switch (type) {
    case "brand":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      );
    case "model":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <line x1="2" y1="20" x2="22" y2="20" />
        </svg>
      );
    case "year":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "screen":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case "cpu":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <line x1="9" y1="1" x2="9" y2="4" />
          <line x1="15" y1="1" x2="15" y2="4" />
          <line x1="9" y1="20" x2="9" y2="23" />
          <line x1="15" y1="20" x2="15" y2="23" />
          <line x1="20" y1="9" x2="23" y2="9" />
          <line x1="20" y1="14" x2="23" y2="14" />
          <line x1="1" y1="9" x2="4" y2="9" />
          <line x1="1" y1="14" x2="4" y2="14" />
        </svg>
      );
    case "ram":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 19v-3" />
          <path d="M10 19v-3" />
          <path d="M14 19v-3" />
          <path d="M18 19v-3" />
          <path d="M2 11h20v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5Z" />
          <path d="M6 11V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
        </svg>
      );
    case "storage":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );
    case "gpu":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      );
    case "type":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <line x1="8" y1="6" x2="16" y2="6" />
          <line x1="16" y1="14" x2="16" y2="18" />
          <path d="M16 10h.01" />
        </svg>
      );
    case "quantity":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="9" x2="20" y2="9" />
          <line x1="4" y1="15" x2="20" y2="15" />
          <line x1="10" y1="3" x2="8" y2="21" />
          <line x1="16" y1="3" x2="14" y2="21" />
        </svg>
      );
    case "status":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "condition":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    case "issues":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
    case "photos":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      );
    case "user":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case "phone":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "email":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "location":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    default:
      return null;
  }
}

export function DeviceSummaryPanel({
  deviceType,
  laptopSpecs,
  desktopSpecs,
  ramSpecs,
  ssdSpecs,
  hddSpecs,
  condition,
  contact,
  currentStepNumber = 2,
  title = "Your Selected Device",
  onEditDevice,
  onEditDetails,
  onEditCondition,
  onEditContact,
}: DeviceSummaryPanelProps) {
  const currentCategory = DEVICE_CATEGORIES.find((d) => d.id === deviceType) || DEVICE_CATEGORIES[0];

  // Dynamic model subtitle
  let categorySubtitle = currentCategory.description;
  if (deviceType === "laptop" && laptopSpecs.brand) {
    const model = laptopSpecs.model === "Custom / Other" ? laptopSpecs.customModel || "" : laptopSpecs.model;
    categorySubtitle = `${laptopSpecs.brand} ${model}`.trim();
  } else if (deviceType === "desktop" && desktopSpecs.brand) {
    categorySubtitle = `${desktopSpecs.brand} ${desktopSpecs.model}`.trim();
  }

  // Build reactive specs list based on current active category
  const specItems: SpecItem[] = [];

  if (deviceType === "laptop") {
    if (laptopSpecs.brand) specItems.push({ iconType: "brand", label: "Brand", value: laptopSpecs.brand });
    const modelDisplay =
      laptopSpecs.model === "Custom / Other" && laptopSpecs.customModel
        ? laptopSpecs.customModel
        : laptopSpecs.model === "Custom / Other"
        ? ""
        : laptopSpecs.model || laptopSpecs.customModel || "";
    if (modelDisplay) specItems.push({ iconType: "model", label: "Model", value: modelDisplay });
    if (laptopSpecs.year) specItems.push({ iconType: "year", label: "Year", value: laptopSpecs.year });
    if (laptopSpecs.screenSize) specItems.push({ iconType: "screen", label: "Screen Size", value: laptopSpecs.screenSize });
    if (laptopSpecs.processor) specItems.push({ iconType: "cpu", label: "Processor", value: laptopSpecs.processor });
    if (laptopSpecs.ram) specItems.push({ iconType: "ram", label: "RAM", value: laptopSpecs.ram });
    if (laptopSpecs.storage) specItems.push({ iconType: "storage", label: "Storage", value: laptopSpecs.storage });
    if (laptopSpecs.graphics) specItems.push({ iconType: "gpu", label: "Graphics", value: laptopSpecs.graphics });
  } else if (deviceType === "desktop") {
    if (desktopSpecs.desktopType) specItems.push({ iconType: "type", label: "Type", value: desktopSpecs.desktopType });
    if (desktopSpecs.brand) specItems.push({ iconType: "brand", label: "Brand", value: desktopSpecs.brand });
    if (desktopSpecs.model) specItems.push({ iconType: "model", label: "Model", value: desktopSpecs.model });
    if (desktopSpecs.processor) specItems.push({ iconType: "cpu", label: "Processor", value: desktopSpecs.processor });
    if (desktopSpecs.ram) specItems.push({ iconType: "ram", label: "RAM", value: desktopSpecs.ram });
    if (desktopSpecs.storage) specItems.push({ iconType: "storage", label: "Storage", value: desktopSpecs.storage });
    if (desktopSpecs.graphics) specItems.push({ iconType: "gpu", label: "Graphics", value: desktopSpecs.graphics });
    if (desktopSpecs.year && desktopSpecs.year !== "Not Sure") specItems.push({ iconType: "year", label: "Year", value: desktopSpecs.year });
  } else if (deviceType === "ram") {
    if (ramSpecs.generation) specItems.push({ iconType: "cpu", label: "Generation", value: ramSpecs.generation });
    if (ramSpecs.capacity) specItems.push({ iconType: "ram", label: "Capacity", value: ramSpecs.capacity });
    if (ramSpecs.quantity) specItems.push({ iconType: "quantity", label: "Quantity", value: ramSpecs.quantity });
    if (ramSpecs.formFactor) specItems.push({ iconType: "type", label: "Form Factor", value: ramSpecs.formFactor });
    if (ramSpecs.brand) specItems.push({ iconType: "brand", label: "Brand", value: ramSpecs.brand });
    if (ramSpecs.speed) specItems.push({ iconType: "cpu", label: "Speed", value: ramSpecs.speed });
  } else if (deviceType === "ssd") {
    if (ssdSpecs.interfaceType) specItems.push({ iconType: "cpu", label: "Interface", value: ssdSpecs.interfaceType });
    if (ssdSpecs.capacity) specItems.push({ iconType: "storage", label: "Capacity", value: ssdSpecs.capacity });
    if (ssdSpecs.quantity) specItems.push({ iconType: "quantity", label: "Quantity", value: ssdSpecs.quantity });
    if (ssdSpecs.brand) specItems.push({ iconType: "brand", label: "Brand", value: ssdSpecs.brand });
    if (ssdSpecs.model) specItems.push({ iconType: "model", label: "Model", value: ssdSpecs.model });
    if (ssdSpecs.health) specItems.push({ iconType: "type", label: "Health", value: ssdSpecs.health });
  } else if (deviceType === "hdd") {
    if (hddSpecs.driveType) specItems.push({ iconType: "storage", label: "Type", value: hddSpecs.driveType });
    if (hddSpecs.capacity) specItems.push({ iconType: "ram", label: "Capacity", value: hddSpecs.capacity });
    if (hddSpecs.quantity) specItems.push({ iconType: "quantity", label: "Quantity", value: hddSpecs.quantity });
    if (hddSpecs.brand) specItems.push({ iconType: "brand", label: "Brand", value: hddSpecs.brand });
    if (hddSpecs.model) specItems.push({ iconType: "model", label: "Series", value: hddSpecs.model });
    if (hddSpecs.interfaceType) specItems.push({ iconType: "cpu", label: "Interface", value: hddSpecs.interfaceType });
  }

  // Build reactive condition items list
  const conditionItems: SpecItem[] = [];
  if (condition) {
    if (condition.workingStatus) {
      const statusLabel =
        condition.workingStatus === "fully-working"
          ? "Fully working"
          : condition.workingStatus === "minor-issues"
          ? "Works with minor issues"
          : "Not working";
      conditionItems.push({ iconType: "status", label: "Working Status", value: statusLabel });
    }

    if (condition.physicalCondition) {
      const conditionLabel =
        condition.physicalCondition === "excellent"
          ? "Excellent"
          : condition.physicalCondition === "good"
          ? "Good"
          : condition.physicalCondition === "fair"
          ? "Fair"
          : "Poor";
      conditionItems.push({ iconType: "condition", label: "Physical Condition", value: conditionLabel });
    }

    if (condition.reportedIssues && condition.reportedIssues.length > 0) {
      conditionItems.push({
        iconType: "issues",
        label: "Reported Issues",
        value: `${condition.reportedIssues.length} issue${condition.reportedIssues.length > 1 ? "s" : ""} selected`,
      });
    }

    const photoCount = condition.photos ? condition.photos.length : 0;
    conditionItems.push({
      iconType: "photos",
      label: "Photos",
      value: photoCount > 0 ? `${photoCount} photo${photoCount > 1 ? "s" : ""} uploaded` : "No photos added",
    });
  }

  // Build reactive contact items list
  const contactItems: SpecItem[] = [];
  if (contact && (contact.fullName || contact.phoneNumber || contact.serviceArea)) {
    if (contact.fullName) {
      contactItems.push({
        iconType: "user",
        label: "Name",
        value: contact.fullName,
      });
    }
    if (contact.phoneNumber) {
      contactItems.push({
        iconType: "phone",
        label: "Phone",
        value: `+91 ${contact.phoneNumber}`,
      });
    }
    if (contact.email) {
      contactItems.push({
        iconType: "email",
        label: "Email",
        value: contact.email,
      });
    }
    if (contact.preferredContactMethod) {
      const pMethod =
        contact.preferredContactMethod === "phone"
          ? "Phone Call"
          : contact.preferredContactMethod === "whatsapp"
          ? "WhatsApp"
          : "Email";
      contactItems.push({
        iconType: "user",
        label: "Preferred Method",
        value: pMethod,
      });
    }
    if (contact.serviceArea) {
      const areaLabel =
        contact.serviceArea === "Other Hyderabad Area" && contact.customServiceArea
          ? `${contact.customServiceArea} (Other)`
          : contact.serviceArea;
      contactItems.push({
        iconType: "location",
        label: "Hyderabad Area",
        value: areaLabel,
      });
    }
  }

  return (
    <aside
      aria-label="Selected device live summary"
      className="w-full bg-white rounded-3xl p-6 sm:p-7 border border-[#DFEBF6] shadow-[0_4px_24px_-4px_rgba(23,35,55,0.04)] sticky top-6"
    >
      {/* Header with Title and Edit Button */}
      <div className="flex items-center justify-between pb-4 border-b border-[#EDF3F9]">
        <h2 className="text-[16px] sm:text-[17px] font-bold text-[#172337] tracking-tight">
          {title}
        </h2>
        <button
          type="button"
          onClick={onEditDevice}
          className="px-3.5 py-1 rounded-full text-xs font-bold text-[#1880E6] border border-[#BBD8F0] hover:bg-[#EBF5FC] hover:border-[#1880E6] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6]"
        >
          Edit
        </button>
      </div>

      {/* Selected Category Box */}
      <div className="flex items-center gap-4 py-4">
        <div className="w-16 h-14 rounded-xl bg-[#F6F9FC] border border-[#E2EDF7] flex items-center justify-center p-1 shrink-0">
          <Image
            src={currentCategory.image}
            alt={currentCategory.label}
            width={54}
            height={40}
            className="object-contain max-h-[36px] w-auto pointer-events-none"
            unoptimized
          />
        </div>
        <div className="min-w-0">
          <h3 className="text-[16px] font-[800] text-[#172337] leading-tight">
            {currentCategory.label}
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5 truncate font-medium">
            {categorySubtitle}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#EDF3F9] my-1" />

      {/* Device Details Section */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-2.5">
          <h4 className="text-[12.5px] font-bold text-[#172337] tracking-wide uppercase font-sans">
            Specifications
          </h4>
          {onEditDetails && (
            <button
              type="button"
              onClick={onEditDetails}
              className="text-xs font-semibold text-[#1880E6] hover:underline cursor-pointer"
            >
              Edit
            </button>
          )}
        </div>

        {specItems.length > 0 ? (
          <dl className="space-y-2">
            {specItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between text-xs py-1 border-b border-[#F4F8FD] last:border-b-0"
              >
                <dt className="text-[#64748B] flex items-center gap-2 font-medium">
                  <SpecIcon type={item.iconType} className="w-3.5 h-3.5 text-[#1880E6] shrink-0" />
                  <span>{item.label}</span>
                </dt>
                <dd className="font-semibold text-[#172337] text-right truncate max-w-[55%]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-xs text-[#8CA0B4] italic py-2 leading-relaxed">
            Fill in the device details on the left to see your live specification summary.
          </p>
        )}
      </div>

      {/* Condition Details Section (Active in Step 03+) */}
      {condition && (
        <>
          <div className="border-t border-[#EDF3F9] my-3" />
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-[12.5px] font-bold text-[#172337] tracking-wide uppercase font-sans">
                Condition
              </h4>
              {onEditCondition && (
                <button
                  type="button"
                  onClick={onEditCondition}
                  className="text-xs font-semibold text-[#1880E6] hover:underline cursor-pointer"
                >
                  Edit
                </button>
              )}
            </div>

            <dl className="space-y-2">
              {conditionItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between text-xs py-1 border-b border-[#F4F8FD] last:border-b-0"
                >
                  <dt className="text-[#64748B] flex items-center gap-2 font-medium">
                    <SpecIcon type={item.iconType} className="w-3.5 h-3.5 text-[#1880E6] shrink-0" />
                    <span>{item.label}</span>
                  </dt>
                  <dd className="font-semibold text-[#172337] text-right truncate max-w-[55%]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </>
      )}

      {/* Contact & Location Details Section (Active in Step 05) */}
      {contact && contactItems.length > 0 && (
        <>
          <div className="border-t border-[#EDF3F9] my-3" />
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-[12.5px] font-bold text-[#172337] tracking-wide uppercase font-sans">
                Contact &amp; Location
              </h4>
              {onEditContact && (
                <button
                  type="button"
                  onClick={onEditContact}
                  className="text-xs font-semibold text-[#1880E6] hover:underline cursor-pointer"
                >
                  Edit
                </button>
              )}
            </div>

            <dl className="space-y-2">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between text-xs py-1 border-b border-[#F4F8FD] last:border-b-0"
                >
                  <dt className="text-[#64748B] flex items-center gap-2 font-medium">
                    <SpecIcon type={item.iconType} className="w-3.5 h-3.5 text-[#1880E6] shrink-0" />
                    <span>{item.label}</span>
                  </dt>
                  <dd className="font-semibold text-[#172337] text-right truncate max-w-[55%]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </>
      )}
    </aside>
  );
}

