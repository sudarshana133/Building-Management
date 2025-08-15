export const getStatusColor = (status: string) => {
    switch (status) {
        case "In Progress":
            return "#9C27B0";
        case "Resolved":  // Changed from "Completed"
            return "#4CAF50";
        case "Pending":
            return "#FF9800";
        case "Cancelled":
            return "#F44336";
        default:
            return "#666666"; // Fixed the color code
    }
};