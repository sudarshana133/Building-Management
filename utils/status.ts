import { STATUS } from "@/types/shared/maintenance";

export const getStatusColor = (status: STATUS) => {
    switch (status) {
        case "OPEN":
            return "#ff077b";
        case "IN_PROGRESS":
            return "#9C27B0";
        case "RESOLVED":
            return "#4CAF50";
        case "SUBMITTED":
            return "#FF9800";
        case "CANCELLED":
            return "#F44336";
        default:
            return "#666666";
    }
};

export const getStatusIcon = (status: STATUS) => {
    switch (status) {
        case "OPEN":
            return "alert-circle";
        case "IN_PROGRESS":
            return "time";
        case "RESOLVED":
            return "checkmark-circle";
        case "SUBMITTED":
            return "paper-plane";
        case "CANCELLED":
            return "close-circle";
        default:
            return "information-circle";
    }
};
