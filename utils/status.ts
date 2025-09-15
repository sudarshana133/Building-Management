export const getStatusColor = (status: string) => {
    switch (status) {
        case "OPEN":
            return "#ff077b";
        case "INPROGRESS":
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
