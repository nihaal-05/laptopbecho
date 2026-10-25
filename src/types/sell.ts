export type DeviceCategoryType = "laptop" | "desktop" | "ram" | "ssd" | "hdd";

export interface LaptopSpecs {
  brand: string;
  model: string;
  customModel?: string;
  year: string;
  screenSize: string;
  processor: string;
  ram: string;
  storage: string;
  graphics: string;
}

export interface DesktopSpecs {
  desktopType: string;
  brand: string;
  model: string;
  processor: string;
  ram: string;
  storage: string;
  graphics: string;
  year?: string;
}

export interface RAMSpecs {
  generation: string;
  capacity: string;
  quantity: string;
  formFactor: string;
  brand?: string;
  speed?: string;
}

export interface SSDSpecs {
  interfaceType: string;
  capacity: string;
  brand?: string;
  model?: string;
  quantity: string;
  health?: string;
}

export interface HDDSpecs {
  driveType: string;
  capacity: string;
  brand?: string;
  model?: string;
  interfaceType: string;
  quantity: string;
}

export type WorkingStatus = "fully-working" | "minor-issues" | "not-working" | "";
export type PhysicalCondition = "excellent" | "good" | "fair" | "poor" | "";

export interface UploadedPhoto {
  id: string;
  name: string;
  url: string;
  size: number;
}

export interface DeviceConditionDraft {
  workingStatus: WorkingStatus;
  physicalCondition: PhysicalCondition;
  reportedIssues: string[];
  additionalNotes: string;
  photos: UploadedPhoto[];
}

export const initialConditionDraft: DeviceConditionDraft = {
  workingStatus: "",
  physicalCondition: "",
  reportedIssues: [],
  additionalNotes: "",
  photos: [],
};

export type PreferredContactMethod = "whatsapp" | "call" | "phone" | "email";

export interface ContactDraft {
  fullName: string;
  phoneNumber: string;
  email?: string;
  contactPreference?: "whatsapp" | "call";
  preferredContactMethod: PreferredContactMethod;
  serviceArea: string;
  customServiceArea: string;
  additionalAddressDetails: string;
  additionalNotes: string;
}

export const initialContactDraft: ContactDraft = {
  fullName: "",
  phoneNumber: "",
  email: "",
  contactPreference: "whatsapp",
  preferredContactMethod: "whatsapp",
  serviceArea: "",
  customServiceArea: "",
  additionalAddressDetails: "",
  additionalNotes: "",
};

export interface SellQuotationDraft {
  deviceType: DeviceCategoryType;
  selectedBrand?: string;
  laptopSpecs: LaptopSpecs;
  desktopSpecs: DesktopSpecs;
  ramSpecs: RAMSpecs;
  ssdSpecs: SSDSpecs;
  hddSpecs: HDDSpecs;
  condition: DeviceConditionDraft;
  contact: ContactDraft;
  currentStep: number;
}

export const initialLaptopSpecs: LaptopSpecs = {
  brand: "",
  model: "",
  customModel: "",
  year: "",
  screenSize: "",
  processor: "",
  ram: "",
  storage: "",
  graphics: "",
};

export const initialDesktopSpecs: DesktopSpecs = {
  desktopType: "",
  brand: "",
  model: "",
  processor: "",
  ram: "",
  storage: "",
  graphics: "",
  year: "",
};

export const initialRAMSpecs: RAMSpecs = {
  generation: "",
  capacity: "",
  quantity: "1",
  formFactor: "",
  brand: "",
  speed: "",
};

export const initialSSDSpecs: SSDSpecs = {
  interfaceType: "",
  capacity: "",
  brand: "",
  model: "",
  quantity: "1",
  health: "",
};

export const initialHDDSpecs: HDDSpecs = {
  driveType: "",
  capacity: "",
  brand: "",
  model: "",
  interfaceType: "",
  quantity: "1",
};

export interface EnquiryReceipt {
  enquiryId: string;
  timestamp: string;
  deviceType: DeviceCategoryType;
  selectedBrand?: string;
  laptopSpecs: LaptopSpecs;
  desktopSpecs: DesktopSpecs;
  ramSpecs: RAMSpecs;
  ssdSpecs: SSDSpecs;
  hddSpecs: HDDSpecs;
  condition: DeviceConditionDraft;
  contact: ContactDraft;
}
