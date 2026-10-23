"use client";

import React from "react";
import Image from "next/image";
import { DeviceConditionDraft } from "@/types/sell";

interface ReviewConditionDetailsProps {
  condition: DeviceConditionDraft;
  onEdit: () => void;
}

export function ReviewConditionDetails({
  condition,
  onEdit,
}: ReviewConditionDetailsProps) {
  // Working status label
  const workingStatusLabel =
    condition.workingStatus === "fully-working"
      ? "Fully working"
      : condition.workingStatus === "minor-issues"
      ? "Works with minor issues"
      : condition.workingStatus === "not-working"
      ? "Not working"
      : "Not specified";

  // Physical condition label
  const physicalConditionLabel =
    condition.physicalCondition === "excellent"
      ? "Excellent"
      : condition.physicalCondition === "good"
      ? "Good"
      : condition.physicalCondition === "fair"
      ? "Fair"
      : condition.physicalCondition === "poor"
      ? "Poor"
      : "Not specified";

  // Reported issues
  const reportedIssuesText =
    condition.reportedIssues && condition.reportedIssues.length > 0
      ? condition.reportedIssues.join(", ")
      : "None";

  // Additional notes
  const notesText = condition.additionalNotes?.trim() || "-";

  // Photos count
  const photoCount = condition.photos ? condition.photos.length : 0;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 md:p-8 border border-[#DFEBF6] shadow-[0_4px_24px_-4px_rgba(23,35,55,0.04)]">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-[#EDF3F9]">
        <div className="flex items-center gap-3.5">
          {/* Badge Icon */}
          <div className="w-10 h-10 rounded-full bg-[#EBF5FD] text-[#1880E6] flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </div>
          <div>
            <h3 className="text-[17px] sm:text-[18px] font-[800] text-[#172337] tracking-tight">
              Condition Details
            </h3>
            <p className="text-xs sm:text-[13px] text-[#64748B] font-normal">
              Working status, physical condition and any issues.
            </p>
          </div>
        </div>

        {/* Edit Button */}
        <button
          type="button"
          onClick={onEdit}
          className="px-4 py-1.5 rounded-full text-xs font-bold text-[#1880E6] border border-[#BBD8F0] hover:bg-[#EBF5FC] hover:border-[#1880E6] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6]"
        >
          Edit
        </button>
      </div>

      {/* Content Body */}
      <div className="pt-5 sm:pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Column: Condition specs (~60%) */}
        <div className="md:col-span-7 space-y-2.5 text-xs sm:text-[13px]">
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Working Status</span>
            <span className="font-bold text-[#172337] text-right">{workingStatusLabel}</span>
          </div>
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Physical Condition</span>
            <span className="font-bold text-[#172337] text-right">{physicalConditionLabel}</span>
          </div>
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Reported Issues</span>
            <span className="font-bold text-[#172337] text-right">{reportedIssuesText}</span>
          </div>
          <div className="flex justify-between items-baseline gap-2">
            <span className="text-[#64748B] font-medium">Additional Notes</span>
            <span className="font-bold text-[#172337] text-right max-w-[65%] truncate">
              {notesText}
            </span>
          </div>
        </div>

        {/* Right Column: Photos Previews (~40%) */}
        <div className="md:col-span-5 md:border-l md:border-[#EDF3F9] md:pl-6">
          <h4 className="text-xs sm:text-[13px] font-bold text-[#172337] mb-2.5 tracking-tight">
            Photos ({photoCount})
          </h4>

          {photoCount > 0 ? (
            <div className="flex items-center gap-2.5 flex-wrap">
              {condition.photos.map((photo, index) => (
                <div
                  key={photo.id}
                  className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#DFEBF6] bg-[#F8FAFD] shadow-xs group"
                >
                  <Image
                    src={photo.url}
                    alt={photo.name || `Uploaded photo ${index + 1}`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ))}
              {photoCount < 5 && (
                <div
                  aria-hidden="true"
                  className="w-14 h-14 rounded-xl border border-dashed border-[#DFEBF6] bg-[#FBFDFE] flex items-center justify-center text-[#1880E6]"
                >
                  <span className="text-lg font-light text-[#1880E6]">+</span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-[#8CA0B4] italic py-1">
              No photos added &mdash; optional.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
