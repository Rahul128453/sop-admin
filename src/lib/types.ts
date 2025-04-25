import type { HTMLInputTypeAttribute } from "react";

export interface CategoryProps {
  name: string;
  slug: string;
}

export interface APIStatus {
  success: boolean;
  status_code: number;
}

export interface APIResponse<T> {
  data: T;
  status: APIStatus;
}

export interface APIErrorResponse {
  statusCode: number;
  message: string;
}

export interface Cookie {
  name: string;
  value: string;
}

// Our medications section
export type StockBadgeType = "Available" | "Back soon" | "Running low";

export const StockBadgeValue = {
  available: "Available",
  back_soon: "Back soon",
  running_low: "Running low",
};

export type InputSpacing = {
  type: HTMLInputTypeAttribute | undefined;
  fieldDescription: boolean;
  fieldValidated: boolean;
  IconRight: React.ElementType | undefined;
  IconLeft: React.ElementType | undefined;
};

export type Options = {
  get<T = string | boolean | undefined>(key: string): T; // Default to 'string | undefined' but allow overriding
  set<T>(key: string, value: T): void;
};

export type FetchRequestAPIType = "auth" | "user";

export type BuilderCondition = {
  id: string;
  name: string;
  slug: string;
};

export type GroupedCategory = {
  categoryName: string;
  categoryId: string;
  conditions: BuilderCondition[];
  categorySortingNumber: number;
  blogContent:
    | {
        [key: string]: string;
      }
    | undefined;
};

export type TopSearchProps = {
  label: string;
  url: string;
};
