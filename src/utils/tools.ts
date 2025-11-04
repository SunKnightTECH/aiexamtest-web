import { Option } from "@/dto/common.dto";
import busEvent from "@/utils/emitter";
import { message } from "ant-design-vue";

export function isEmpty(str: any) {
    if (str) {
        const s = JSON.stringify(str);
        return s == "{}" || s == "[]";
    }
    return true;
}

export const removeBlankRow = (content: string) => {
    const reg = /\n(\n)*( )*(\n)*\n/g;
    content = content.replace(reg, "\n");
    return content;
};

export const setBreadcrumbList = (breadcrumbList: Option[]) => {
    busEvent.emit("breadcrumbList", breadcrumbList);
};

export const validateURL = (url: string) => {
    const reg = /^([hH][tT]{2}[pP]:\/\/|[hH][tT]{2}[pP][sS]:\/\/)(([A-Za-z0-9-~]+).)+([A-Za-z0-9-~\/])+$/;
    return reg.test(url);
};

export const validateIP = (ip: string) => {
    const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    return ipRegex.test(ip);
};

export const validateEmail = (email: string) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
};

export const validateCardNum = (number: string) => {
    const digits = number.replace(/\D/g, "");
    if (digits.length < 14) return false;
    let sum = 0;
    let shouldDouble = false;
    for (let i = digits.length - 1; i >= 0; i--) {
        let digit = parseInt(digits.charAt(i), 10);

        if (shouldDouble) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        sum += digit;
        shouldDouble = !shouldDouble;
    }

    return sum % 10 === 0;
};

export const validateExpiryDate = (date: string) => {
    const currentYear = new Date().getFullYear() % 100;
    const dateRegex = /^(0[1-9]|1[0-2])\/(\d{2})$/;
    const match = date.match(dateRegex);
    if (!match) return false;
    const month = parseInt(match[1], 10);
    const year = parseInt(match[2], 10);
    if (month < 1 || month > 12) return false;
    if (year < currentYear) return false;
    if (year === currentYear && month < new Date().getMonth() + 1) return false;
    return true;
};
export const addFavicon = (imgSrc: string) => {
    const links = document.querySelectorAll('link[rel="icon"]');
    links.forEach((link) => {
        document.head.removeChild(link);
    });
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = imgSrc;
    document.head.appendChild(link);
};

export const isPositiveInteger = (input: any) => {
    if (typeof input === "string") {
        input = Number(input);
    }
    if (typeof input !== "number" || !isFinite(input)) {
        return false;
    }
    if (!Number.isInteger(input)) {
        return false;
    }
    return input > 0;
};

export const getTimeStr = (value: any) => {
    let second = parseInt(value);
    second = Math.abs(second);
    let minute = 0;
    let hour = 0;
    if (second > 60) {
        minute = parseInt((second / 60).toString());
        second = parseInt((second % 60).toString());
        if (minute > 60) {
            hour = parseInt((minute / 60).toString());
            minute = parseInt((minute % 60).toString());
        }
    }
    let result = parseInt(second.toString()) + "s";
    if (minute > 0) {
        result = `${minute}:${second > 0 ? `${second}` : ``}`;
    }
    if (hour > 0) {
        result = `${hour}:${minute > 0 ? `${minute}:` : `${second > 0 ? `0:` : ``}`}${second > 0 ? `${second}` : ``}`;
    }
    if (parseInt(value) < 0) {
        result = "-" + result;
    }
    return result;
};
