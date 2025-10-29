import { MD3LightTheme as DefaultTheme } from "react-native-paper";

export const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: "#2F61D5",
        background: "#F6F6F9",
        surface: "#FFFFFF",
        onSurface: "#1A1A3C",
        backgroundColor: "#EBEFFA",
        primaryTextColor: "#25265E",
        secondaryBackground: "#EBEFFA",
        secondaryTextColor: "#9FA1BA",

        // Additional colors from Figma
        success: "#2CC86D",
        info: "#3F87DC",
        accent: "#763EF8",
        selection: "#9747FF",
        error: "#DC2525",
        successBackground: "#E9F9EF",
        disabledBackground: "#EAE9EF",
        infoBackground: "#ECF7FB",
        subtleBackground: "#F1F0F5",
        accentBackground: "#F2EBFD",
        warning: "#FFC800",
        errorBackground: "#FFF0ED",
        warningBackground: "#FFF9E8"
    },
};

