
export const second = 1e3;
export const min = second * 60;
export const hour = min * 60;
export const day = hour * 24;
export const week = day * 7;
export const month = day * 30;
export const year = month * 12;

export function dateToPassed(date: Date) {
    const now = Date.now();

    const diff = now - date.getTime();

    if (diff < min) {
        return `${Math.trunc(diff / second)} ثانیه پیش`;
    }

    if (diff < hour) {
        return `${Math.trunc(diff / min)} دقیقه پیش`;
    }

    if (diff < day) {
        return `${Math.trunc(diff / hour)} ساعت پیش`;
    }

    if (diff < week) {
        return `${Math.trunc(diff / day)} روز پیش`;
    }

    if (diff < month) {
        return `${Math.trunc(diff / week)} هفته پیش`;
    }

    if (diff < year) {
        return `${Math.trunc(diff / month)} ماه پیش`;
    }

    return `${Math.trunc(diff / year)} سال پیش`;
}