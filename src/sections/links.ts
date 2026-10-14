import { site } from "@/site.config";

const digits = site.phone.replace(/[^\d+]/g, "");
export const telHref = `tel:${digits}`;
// Opens the messages app — many people would rather text than call
export const smsHref = `sms:${digits}`;
