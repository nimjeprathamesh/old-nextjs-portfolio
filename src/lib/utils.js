import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
    return twMerge(clsx(inputs))
}

export const cards = [
    {
        description: "Track, manage & automate debtors & creditors for smarter business.",
        title: "My Debt Tracker",
        src: "https://play-lh.googleusercontent.com/HVm-Hnmg8qaqkFaXasxn-mAxz87JWPplcEX_7cT_cRy8pmLCCHUNiiFIeLz_B2mVxqwxVBo4bHWGKGZk8gNlvg=w240-h480-rw",
        ctaText: "Open",
        ctaLink: "https://play.google.com/store/apps/details?id=com.peccular.debttracker",
        content: () => {
            return (
                <p>
                    No business can survive without a compact financial system.  Proper maintenance of financial records gives you a better control over your business. For the 21st Century digitally driven business environment, we’ve developed an app to help entrepreneurs automate and systematize the system of payment.  Developed with an objective of streamlining a business or occupation, it will make your financial foundation transparent and accurate.
                </p>
            );
        },
    },
    {
        description: "Simplify business billing with Mechanic Invoice Manager Android App.",
        title: "Mechanic Invoice Manager",
        src: "https://play-lh.googleusercontent.com/NjToYwGI2tpC6rxvkJeWgWL_XWIbCED_ayx-8EH11FcnIe7KE6aFlRbFEkB3EavJf06Bz0S6QREYI3nFk8_K=w240-h480-rw",
        ctaText: "Open",
        ctaLink: "https://play.google.com/store/apps/details?id=com.peccular.mechanic",
        content: () => {
            return (
                <p>
                    Invoices are official records of goods or services delivered, representing the amount payable by clients. With businesses rapidly shifting from manual billing to digital tools, e-invoicing has become essential for efficiency, accuracy, and automation. The Mechanic Invoice Manager Android App brings end-to-end invoicing, payment tracking, tax management, and financial reporting into one easy-to-use platform.
                </p>
            );
        },
    },
];
