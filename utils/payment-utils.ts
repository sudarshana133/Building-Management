import { PayStatus } from "@/components/authenticated/tenant/RentCard";

export const getStatusColor = (status: string) => {
  switch (status) {
    case "Paid":
      return "#4CAF50";
    case "Pending":
      return "#9C27B0";
    case "Overdue":
      return "#F44336";
    default:
      return "#757575";
  }
};

export const getStatusBackgroundColor = (status: string) => {
  switch (status) {
    case "Paid":
      return "#E8F5E8";
    case "Pending":
      return "#F3E5F5";
    case "Overdue":
      return "#FFEBEE";
    default:
      return "#F5F5F5";
  }
};

export const mapApiStatusToPayStatus = (status: string): PayStatus => {
  switch (status.toUpperCase()) {
    case "PAID":
      return "Paid";
    case "PENDING":
      return "Pending";
    case "OVERDUE":
      return "Overdue";
    default:
      return "Pending";
  }
};