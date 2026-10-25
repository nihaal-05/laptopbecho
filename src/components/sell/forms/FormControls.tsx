"use client";

import React, { useState, useRef, useEffect } from "react";

export interface ComboboxOption {
  value: string;
  label: string;
  badge?: string;
}

interface FormComboboxProps {
  label: string;
  required?: boolean;
  options: ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  allowCustom?: boolean;
  customOptionLabel?: (query: string) => string;
  id?: string;
  className?: string;
}

export function FormCombobox({
  label,
  required,
  options,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  allowCustom = true,
  customOptionLabel,
  id,
  className = "",
}: FormComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUserTyping, setIsUserTyping] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const comboboxId = id || label.toLowerCase().replace(/[^a-z0-9]/g, "-");

  // Filter options: if user is typing, filter; if user opened dropdown to browse, show full list
  const query = (value || "").trim().toLowerCase();
  const filteredOptions =
    isUserTyping && query
      ? options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(query) ||
            opt.value.toLowerCase().includes(query)
        )
      : options;

  const hasExactMatch = options.some(
    (opt) =>
      opt.value.toLowerCase() === query ||
      opt.label.toLowerCase() === query ||
      opt.value === "__custom_entry__" ||
      opt.value === "Custom / Other"
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setIsUserTyping(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (val: string) => {
    if (val === "__custom_entry__" || val === "Custom / Other") {
      onChange("");
      setIsOpen(false);
      setIsUserTyping(true);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return;
    }
    onChange(val);
    setIsOpen(false);
    setIsUserTyping(false);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((prev) =>
        prev < filteredOptions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredOptions.length - 1
      );
    } else if (e.key === "Enter") {
      if (isOpen && highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
        e.preventDefault();
        handleSelect(filteredOptions[highlightedIndex].value);
      } else if (isOpen) {
        e.preventDefault();
        setIsOpen(false);
        setIsUserTyping(false);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setIsUserTyping(false);
    }
  };

  return (
    <div ref={containerRef} className="relative flex flex-col w-full">
      <label
        htmlFor={comboboxId}
        className="text-[13px] font-bold text-[#172337] mb-1.5 flex items-center gap-1 select-none"
      >
        <span>{label}</span>
        {required && <span className="text-[#E63946] font-bold">*</span>}
      </label>

      <div className="relative w-full">
        <input
          ref={inputRef}
          id={comboboxId}
          type="text"
          value={value || ""}
          onChange={(e) => {
            onChange(e.target.value);
            setIsUserTyping(true);
            setIsOpen(true);
          }}
          onFocus={() => {
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          aria-controls={`${comboboxId}-listbox`}
          aria-invalid={!!error}
          aria-describedby={error ? `${comboboxId}-error` : undefined}
          className={`w-full h-11 sm:h-12 px-3.5 sm:px-4 pr-10 rounded-xl bg-white text-[#172337] text-[16px] sm:text-[14.5px] font-medium border transition-all duration-200 outline-none placeholder:text-[#94A3B8] ${
            error
              ? "border-[#E63946] focus:ring-2 focus:ring-[#E63946]/15"
              : "border-[#DFEBF6] hover:border-[#B8D5ED] focus:border-[#1880E6] focus:ring-2 focus:ring-[#1880E6]/15"
          } ${className}`}
        />

        {/* Chevron Dropdown Toggle Button */}
        <button
          type="button"
          tabIndex={-1}
          onClick={() => {
            const next = !isOpen;
            setIsOpen(next);
            setIsUserTyping(false);
            if (next) {
              inputRef.current?.focus();
            }
          }}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#64748B] hover:text-[#1880E6] hover:bg-[#F6F9FC] transition-colors cursor-pointer"
          aria-label={`Toggle ${label} options`}
        >
          <svg
            className={`w-4 h-4 stroke-[2] transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#1880E6]" : ""
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {/* Dropdown Options Overlay */}
      {isOpen && (
        <ul
          id={`${comboboxId}-listbox`}
          role="listbox"
          className="absolute z-50 left-0 right-0 top-full mt-1.5 bg-white rounded-xl border border-[#DFEBF6] shadow-[0_12px_36px_rgba(23,35,55,0.12)] max-h-60 overflow-y-auto py-1.5 text-xs sm:text-sm animate-in fade-in-50 duration-150"
        >
          {/* Custom Typed Option when not in list */}
          {allowCustom && query && !hasExactMatch && (
            <li
              role="option"
              aria-selected={false}
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(value);
              }}
              className="px-3.5 py-2.5 cursor-pointer bg-[#F8FAFD] hover:bg-[#EBF5FC] text-[#1880E6] font-semibold flex items-center justify-between border-b border-[#EDF3F9]"
            >
              <span className="truncate pr-2">
                {customOptionLabel
                  ? customOptionLabel(value)
                  : `Use custom ${label.toLowerCase()}: "${value}"`}
              </span>
              <span className="text-[11px] font-normal text-[#64748B] bg-white px-2 py-0.5 rounded border border-[#DFEBF6] shrink-0">
                Custom
              </span>
            </li>
          )}

          {/* Filtered Predefined Options */}
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt, idx) => (
              <li
                key={opt.value}
                role="option"
                aria-selected={opt.value === value}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(opt.value);
                }}
                onMouseEnter={() => setHighlightedIndex(idx)}
                className={`px-3.5 py-3 sm:py-2.5 cursor-pointer transition-colors flex items-center justify-between text-sm sm:text-[13.5px] ${
                  idx === highlightedIndex || opt.value === value
                    ? "bg-[#F0F7FF] text-[#1880E6] font-semibold"
                    : "text-[#172337] hover:bg-[#F8FAFD]"
                }`}
              >
                <span>{opt.label}</span>
                {opt.badge && (
                  <span className="text-[10.5px] font-medium text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded">
                    {opt.badge}
                  </span>
                )}
                {opt.value === value && (
                  <svg className="w-4 h-4 text-[#1880E6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </li>
            ))
          ) : !allowCustom ? (
            <li className="px-3.5 py-3 text-center text-[#64748B] text-xs">
              No matching {label.toLowerCase()} found
            </li>
          ) : null}
        </ul>
      )}

      {error ? (
        <p id={`${comboboxId}-error`} className="text-xs text-[#E63946] mt-1 font-medium">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-[#64748B] mt-1">{helperText}</p>
      ) : null}
    </div>
  );
}

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  required?: boolean;
  options: { value: string; label: string }[];
  error?: string;
  helperText?: string;
  placeholder?: string;
}


export function FormSelect({
  label,
  required,
  options,
  error,
  helperText,
  placeholder,
  value,
  onChange,
  className = "",
  id,
  ...props
}: FormSelectProps) {
  const selectId = id || label.toLowerCase().replace(/[^a-z0-9]/g, "-");

  return (
    <div className="flex flex-col w-full">
      <label
        htmlFor={selectId}
        className="text-[13px] font-bold text-[#172337] mb-1.5 flex items-center gap-1 select-none"
      >
        <span>{label}</span>
        {required && <span className="text-[#E63946] font-bold">*</span>}
      </label>

      <div className="relative w-full">
        <select
          id={selectId}
          value={value || ""}
          onChange={onChange}
          aria-invalid={!!error}
          aria-describedby={error ? `${selectId}-error` : undefined}
          className={`w-full h-11 sm:h-12 px-3.5 sm:px-4 pr-10 rounded-xl bg-white text-[#172337] text-[16px] sm:text-[14.5px] font-medium border appearance-none cursor-pointer transition-all duration-200 outline-none ${
            error
              ? "border-[#E63946] focus:ring-2 focus:ring-[#E63946]/15"
              : "border-[#DFEBF6] hover:border-[#B8D5ED] focus:border-[#1880E6] focus:ring-2 focus:ring-[#1880E6]/15"
          } ${className}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>


        {/* Custom Chevron Down Icon */}
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748B]">
          <svg
            className="w-4 h-4 stroke-[2]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      {error ? (
        <p id={`${selectId}-error`} className="text-xs text-[#E63946] mt-1 font-medium">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-[#64748B] mt-1">{helperText}</p>
      ) : null}
    </div>
  );
}

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
  error?: string;
  helperText?: string;
}

export function FormInput({
  label,
  required,
  error,
  helperText,
  value,
  onChange,
  className = "",
  id,
  placeholder,
  ...props
}: FormInputProps) {
  const inputId = id || label.toLowerCase().replace(/[^a-z0-9]/g, "-");

  return (
    <div className="flex flex-col w-full">
      <label
        htmlFor={inputId}
        className="text-[13px] font-bold text-[#172337] mb-1.5 flex items-center gap-1 select-none"
      >
        <span>{label}</span>
        {required && <span className="text-[#E63946] font-bold">*</span>}
      </label>

      <input
        id={inputId}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-white text-[#172337] text-[16px] sm:text-[14.5px] font-medium border transition-all duration-200 outline-none placeholder:text-[#94A3B8] ${
          error
            ? "border-[#E63946] focus:ring-2 focus:ring-[#E63946]/15"
            : "border-[#DFEBF6] hover:border-[#B8D5ED] focus:border-[#1880E6] focus:ring-2 focus:ring-[#1880E6]/15"
        } ${className}`}
        {...props}
      />

      {error ? (
        <p id={`${inputId}-error`} className="text-xs text-[#E63946] mt-1 font-medium">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-[#64748B] mt-1">{helperText}</p>
      ) : null}
    </div>
  );
}

export function InfoCallout({ message }: { message?: string }) {
  return (
    <div className="w-full flex items-center gap-2.5 p-3 sm:p-3.5 rounded-xl bg-[#EBF5FC] border border-[#D5E9F8] text-[12.5px] sm:text-[13px] text-[#2C5282] font-medium leading-relaxed">
      <div className="w-4 h-4 rounded-full bg-[#1880E6] text-white flex items-center justify-center font-bold text-[10px] shrink-0" aria-hidden="true">
        i
      </div>
      <p>
        {message || (
          <>
            Can&apos;t find your model? You can still continue and tell us more in the next step.
          </>
        )}
      </p>
    </div>
  );
}
