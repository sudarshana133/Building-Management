export const capitilizeFirstWord = (str: string): string => {
    const converted = str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    return converted;
}