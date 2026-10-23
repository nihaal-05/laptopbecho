"use client";

import React from "react";
import { DeviceCategoryType } from "@/types/sell";
import { Check } from "@/components/Icons";

interface DeviceIssueSelectorProps {
  deviceType?: DeviceCategoryType;
  selectedIssues: string[];
  onChangeIssues: (issues: string[]) => void;
  additionalNotes: string;
  onChangeNotes: (notes: string) => void;
}

const LAPTOP_ISSUES = [
  "Battery backup issue",
  "Display lines / screen damage",
  "Keyboard or trackpad problem",
  "Charging port / power issue",
  "USB / HDMI / Audio port issue",
  "Overheating / loud fan noise",
  "Does not power on / boot",
  "Body scratch / dent / loose hinge",
  "Other issue",
];

const DESKTOP_ISSUES = [
  "Does not boot or turn on",
  "Random freezing / sudden shutdown",
  "Graphics card / display glitch",
  "Power supply (PSU) problem",
  "Hard drive / storage error",
  "Damaged USB or audio ports",
  "Cabinet fan / overheating noise",
  "Other issue",
];

const RAM_ISSUES = [
  "Not detected by motherboard",
  "Blue screen / intermittent crashes",
  "Visible gold pin / PCB damage",
  "Untested / condition unknown",
  "Other issue",
];

const SSD_ISSUES = [
  "Drive not recognized in BIOS",
  "Slow read/write transfer speed",
  "Intermittent connection / disconnection",
  "Physical connector damage",
  "Untested / condition unknown",
  "Other issue",
];

const HDD_ISSUES = [
  "Drive not detected",
  "Clicking, grinding or buzzing noise",
  "Bad sectors / read write failure",
  "Dropped or casing dent",
  "Untested / condition unknown",
  "Other issue",
];

export function DeviceIssueSelector({
  deviceType = "laptop",
  selectedIssues,
  onChangeIssues,
  additionalNotes,
  onChangeNotes,
}: DeviceIssueSelectorProps) {
  const issuesList =
    deviceType === "desktop"
      ? DESKTOP_ISSUES
      : deviceType === "ram"
      ? RAM_ISSUES
      : deviceType === "ssd"
      ? SSD_ISSUES
      : deviceType === "hdd"
      ? HDD_ISSUES
      : LAPTOP_ISSUES;

  const handleToggleIssue = (issue: string) => {
    if (selectedIssues.includes(issue)) {
      onChangeIssues(selectedIssues.filter((i) => i !== issue));
    } else {
      onChangeIssues([...selectedIssues, issue]);
    }
  };

  const MAX_NOTES_CHARS = 500;

  return (
    <div className="w-full pt-6 sm:pt-7 animate-fade-in">
      <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFD] border border-[#DCE8F4] space-y-4">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1880E6]" aria-hidden="true" />
            <h4 className="text-[14.5px] sm:text-[15px] font-[800] text-[#172337] tracking-tight">
              Reported Issues (Select all that apply)
            </h4>
          </div>
          <p className="text-xs text-[#55657B] mt-0.5 pl-4">
            Tell us about any specific faults or wear so our quote can be accurate.
          </p>
        </div>

        {/* Checkbox Chips Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-2.5">
          {issuesList.map((issue) => {
            const isChecked = selectedIssues.includes(issue);

            return (
              <button
                key={issue}
                type="button"
                onClick={() => handleToggleIssue(issue)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all duration-150 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6] ${
                  isChecked
                    ? "bg-white border-[#1880E6] text-[#1880E6] shadow-xs ring-1 ring-[#1880E6]/25"
                    : "bg-white border-[#E2EDF7] text-[#55657B] hover:border-[#CBD5E1] hover:text-[#172337]"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? "border-[#1880E6] bg-[#1880E6] text-white"
                      : "border-[#CBD5E1] bg-white"
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 text-white stroke-[3]" />}
                </div>
                <span className="truncate">{issue}</span>
              </button>
            );
          })}
        </div>

        {/* Optional Multiline Notes */}
        <div className="pt-2">
          <label
            htmlFor="additional-condition-notes"
            className="block text-xs font-bold text-[#172337] mb-1.5"
          >
            Anything else we should know? (Optional)
          </label>
          <textarea
            id="additional-condition-notes"
            rows={3}
            maxLength={MAX_NOTES_CHARS}
            value={additionalNotes}
            onChange={(e) => onChangeNotes(e.target.value)}
            placeholder="e.g. Battery backup is under 1 hour, original charger and box included, minor scratches on outer lid..."
            className="w-full p-3 text-xs sm:text-[13px] text-[#172337] placeholder:text-[#94A3B8] rounded-xl border border-[#DCE8F4] bg-white outline-none focus:border-[#1880E6] focus:ring-2 focus:ring-[#1880E6]/15 transition-all resize-none"
          />
          <div className="flex justify-end text-[11px] text-[#8CA0B4] mt-1 font-mono">
            {additionalNotes.length} / {MAX_NOTES_CHARS}
          </div>
        </div>
      </div>
    </div>
  );
}
