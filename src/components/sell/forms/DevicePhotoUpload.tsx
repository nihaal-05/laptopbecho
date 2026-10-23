"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { UploadedPhoto } from "@/types/sell";
import { X } from "@/components/Icons";

interface DevicePhotoUploadProps {
  deviceLabel?: string;
  photos: UploadedPhoto[];
  onChangePhotos: (photos: UploadedPhoto[]) => void;
}

const MAX_PHOTOS = 5;
const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic"];

export function DevicePhotoUpload({
  deviceLabel = "laptop",
  photos,
  onChangePhotos,
}: DevicePhotoUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setErrorMessage("");

    const remainingSlots = MAX_PHOTOS - photos.length;
    if (remainingSlots <= 0) {
      setErrorMessage(`You can upload a maximum of ${MAX_PHOTOS} photos.`);
      return;
    }

    const filesToProcess = Array.from(files).slice(0, remainingSlots);
    const validPhotos: UploadedPhoto[] = [];

    for (const file of filesToProcess) {
      // Validate file size
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setErrorMessage(
          `"${file.name}" exceeds the ${MAX_FILE_SIZE_MB}MB size limit.`
        );
        continue;
      }

      // Validate file type
      const isAllowed =
        ALLOWED_TYPES.includes(file.type.toLowerCase()) ||
        /\.(jpe?g|png|webp|heic)$/i.test(file.name);

      if (!isAllowed) {
        setErrorMessage(
          `"${file.name}" is not a supported image format (JPEG, PNG, WebP, HEIC).`
        );
        continue;
      }

      const previewUrl = URL.createObjectURL(file);
      validPhotos.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        name: file.name,
        url: previewUrl,
        size: file.size,
      });
    }

    if (validPhotos.length > 0) {
      onChangePhotos([...photos, ...validPhotos]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleRemovePhoto = (id: string) => {
    const updated = photos.filter((p) => p.id !== id);
    onChangePhotos(updated);
  };

  const emptySlotsCount = Math.max(0, MAX_PHOTOS - photos.length);
  // Show up to 2 empty slot indicators in the row as seen in the visual reference
  const displayedEmptySlots = Math.min(2, emptySlotsCount);

  return (
    <div className="w-full pt-6 sm:pt-7">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3.5">
        <div>
          <h3 className="text-[17px] sm:text-[18px] font-[800] text-[#172337] tracking-tight">
            Add Photos (Optional)
          </h3>
          <p className="text-xs sm:text-[13px] text-[#55657B] mt-0.5">
            Upload clear photos of your {deviceLabel.toLowerCase()} to help us give a more accurate offer.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#1880E6] font-medium shrink-0 pt-1 sm:pt-0">
          <div className="w-4 h-4 rounded-full bg-[#E5F1FA] text-[#1880E6] flex items-center justify-center font-bold text-[10px]" aria-hidden="true">
            i
          </div>
          <span>You can upload up to {MAX_PHOTOS} photos.</span>
        </div>
      </div>

      {/* Upload Zone & Previews Row */}
      <div className="flex flex-col md:flex-row items-stretch gap-3.5">
        {/* Drag & Drop Upload Card */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload photos"
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`flex-1 min-h-[105px] sm:min-h-[110px] p-4 rounded-2xl border-2 border-dashed transition-all duration-200 cursor-pointer flex items-center justify-center gap-3.5 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6] ${
            isDragging
              ? "bg-[#EBF5FC] border-[#1880E6]"
              : "bg-[#F8FAFD] border-[#CBD5E1] hover:bg-[#F0F7FD] hover:border-[#1880E6]/50"
          } ${photos.length >= MAX_PHOTOS ? "opacity-50 pointer-events-none" : ""}`}
        >
          {/* Upload Cloud Icon */}
          <div className="w-10 h-10 rounded-full bg-[#E5F1FA] text-[#1880E6] flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5 stroke-[2]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
              <path d="M12 12v9" />
              <path d="m16 16-4-4-4 4" />
            </svg>
          </div>

          {/* Text Instructions */}
          <div className="min-w-0">
            <div className="text-xs sm:text-[13px] font-[800] text-[#172337]">
              Click to upload photos
            </div>
            <div className="text-[11px] text-[#64748B]">
              or drag and drop
            </div>
            <div className="text-[10px] text-[#94A3B8] mt-0.5">
              JPG, PNG or HEIC (max {MAX_FILE_SIZE_MB} MB each)
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/heic"
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = "";
            }}
            className="hidden"
          />
        </div>

        {/* Photo Previews & Slot Grid */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1 md:pb-0 shrink-0">
          {/* Existing Uploaded Photos */}
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative w-24 h-24 sm:w-26 sm:h-26 rounded-2xl overflow-hidden border border-[#DCE8F4] bg-[#F1F5F9] shrink-0 group shadow-xs"
            >
              <Image
                src={photo.url}
                alt={photo.name}
                fill
                sizes="104px"
                className="object-cover"
                unoptimized
              />

              {/* Remove button (Dark circle with X) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemovePhoto(photo.id);
                }}
                aria-label={`Remove photo ${photo.name}`}
                className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#172337]/85 hover:bg-[#172337] text-white flex items-center justify-center transition-all shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-3.5 h-3.5 text-white stroke-[2.5]" />
              </button>
            </div>
          ))}

          {/* Empty Slot Placeholders */}
          {photos.length < MAX_PHOTOS &&
            Array.from({ length: displayedEmptySlots }).map((_, idx) => (
              <button
                key={`empty-slot-${idx}`}
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Add another photo"
                className="w-24 h-24 sm:w-26 sm:h-26 rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFD] hover:bg-[#F0F7FD] hover:border-[#1880E6] flex items-center justify-center text-[#1880E6] transition-all cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1880E6]"
              >
                <div className="w-8 h-8 rounded-full border border-[#BBD8F0] flex items-center justify-center text-lg font-light text-[#1880E6]">
                  +
                </div>
              </button>
            ))}
        </div>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <p className="text-xs text-[#E63946] mt-2 font-medium animate-fade-in">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
