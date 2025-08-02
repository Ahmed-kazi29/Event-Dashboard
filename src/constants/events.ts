export const EVENT_CATEGORIES = [
  "Technology",
  "Business",
  "Education",
  "Health",
  "Sports",
  "Entertainment",
  "Arts",
  "Other",
] as const;

export const DEFAULT_FILTERS = {
  eventType: "all" as const,
  category: "all",
  dateFrom: "",
  dateTo: "",
};

export const STORAGE_KEYS = {
  EVENTS: "events",
  USER_DATA: "userData",
} as const;
