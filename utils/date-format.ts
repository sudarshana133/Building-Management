export const dateFormat = (date: Date) => {
    return date.toISOString();
}

const getMonth = (month: number) => {
    switch (month) {
        case 1:
            return "Jan"
        case 2:
            return "Feb"
        case 3:
            return "Mar"
        case 4:
            return "Apr"
        case 5:
            return "May"
        case 6:
            return "Jun"
        case 7:
            return "Jul"
        case 8:
            return "Aug"
        case 9:
            return "Sep"
        case 10:
            return "Oct"
        case 11:
            return "Nov"
        case 12:
            return "Dec"
    }
}
/* 
    * Converting normal date time to format of Month Date, Year
    * Example
    *  - Input - (2025-09-13) Output (Sept 13, 2025)
*/
export const dateFormatFromString = (date: string) => {
    const dateFormat = new Date(date);
    const month = dateFormat.getMonth();
    const monthInString = getMonth(month + 1);
    const day = dateFormat.getDate();
    const year = dateFormat.getFullYear();
    return `${monthInString} ${day}, ${year}`;
}