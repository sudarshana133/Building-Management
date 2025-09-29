import { theme } from "@/styles/theme";

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount);
};

export const getStatusColor = (status: string): string => {
    switch (status) {
        case "paid":
            return theme.colors.primary;
        case "pending":
            return "#F59E0B";
        case "overdue":
            return "#EF4444";
        case "due-soon":
            return "#F97316";
        default:
            return theme.colors.secondaryTextColor;
    }
};

export const getStatusBgColor = (status: string): string => {
    switch (status) {
        case "paid":
            return `${theme.colors.primary}15`;
        case "pending":
            return "#F59E0B15";
        case "overdue":
            return "#EF444415";
        case "due-soon":
            return "#F9731615";
        default:
            return theme.colors.secondaryBackground;
    }
};