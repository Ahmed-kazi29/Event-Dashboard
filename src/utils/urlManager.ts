"use client";

export interface URLQueryParams {
  search?: string;
  sortBy?: "startDate" | "title";
  sortDirection?: "asc" | "desc";
  eventType?: "Online" | "In-Person" | "all";
  category?: string;
  dateFrom?: string;
  dateTo?: string;
}

export class URLManager {
  private static updateURL(params: URLQueryParams) {
    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);
    const searchParams = new URLSearchParams();

    // Add non-empty parameters to URL
    Object.entries(params).forEach(([key, value]) => {
      if (value && value !== "all" && value !== "") {
        searchParams.set(key, value);
      }
    });

    // Update URL without page reload
    const newURL = searchParams.toString()
      ? `${url.pathname}?${searchParams.toString()}`
      : url.pathname;

    window.history.replaceState({}, "", newURL);
  }

  static getQueryParams(): URLQueryParams {
    if (typeof window === "undefined") return {};

    const searchParams = new URLSearchParams(window.location.search);

    return {
      search: searchParams.get("search") || "",
      sortBy:
        (searchParams.get("sortBy") as "startDate" | "title") || "startDate",
      sortDirection:
        (searchParams.get("sortDirection") as "asc" | "desc") || "asc",
      eventType:
        (searchParams.get("eventType") as "Online" | "In-Person" | "all") ||
        "all",
      category: searchParams.get("category") || "all",
      dateFrom: searchParams.get("dateFrom") || "",
      dateTo: searchParams.get("dateTo") || "",
    };
  }

  static updateSearch(search: string) {
    const currentParams = this.getQueryParams();
    this.updateURL({ ...currentParams, search });
  }

  static updateSort(
    sortBy: "startDate" | "title",
    sortDirection: "asc" | "desc"
  ) {
    const currentParams = this.getQueryParams();
    this.updateURL({ ...currentParams, sortBy, sortDirection });
  }

  static updateFilters(
    filters: Partial<
      Pick<URLQueryParams, "eventType" | "category" | "dateFrom" | "dateTo">
    >
  ) {
    const currentParams = this.getQueryParams();
    this.updateURL({ ...currentParams, ...filters });
  }

  static clearAll() {
    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);
    window.history.replaceState({}, "", url.pathname);
  }
}
