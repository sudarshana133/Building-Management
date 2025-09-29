import { STATUS } from "@/types/shared/maintenance";

export const STATUSES = [
  "OPEN",
  "IN_PROGRESS",
  "SUBMITTED",
  "RESOLVED",
  "CANCELLED",
];

export const STATUS_LABELS: Record<string, string> = {
  ALL: "All",
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  SUBMITTED: "Submitted",
  RESOLVED: "Resolved",
  CANCELLED: "Cancelled",
};

export const STATUS_VALUES: Record<string, STATUS> = {
  All: "ALL",
  Open: "OPEN",
  "In Progress": "IN_PROGRESS",
  Submitted: "SUBMITTED",
  Resolved: "RESOLVED",
  Cancelled: "CANCELLED",
};
