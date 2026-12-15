import type { InvoiceLanguage } from "@/lib/enums";

// Everything printed on an invoice, in each language we bill in. Line descriptions are printed as written.

type InvoiceText = {
  invoice: string;
  number: string;
  issueDate: string;
  dueDate: string;
  servicePeriod: string;
  billTo: string;
  description: string;
  quantity: string;
  unitPrice: string;
  amount: string;
  subtotal: string;
  vat: (rate: string) => string;
  total: string;
  paymentDetails: string;
  bank: string;
  payBy: (date: string) => string;
  reference: string;
  businessNumber: string;
  fiscalNumber: string;
  vatNumber: string;
  clientTaxId: string;
  stamp: { draft: string; paid: string; cancelled: string };
  thanks: string;
};

export const INVOICE_TEXT: Record<InvoiceLanguage, InvoiceText> = {
  sq: {
    invoice: "Faturë",
    number: "Nr. i faturës",
    issueDate: "Data e lëshimit",
    dueDate: "Afati i pagesës",
    servicePeriod: "Periudha e shërbimit",
    billTo: "Faturuar për",
    description: "Përshkrimi",
    quantity: "Sasia",
    unitPrice: "Çmimi për njësi",
    amount: "Vlera",
    subtotal: "Shuma pa TVSH",
    vat: (rate) => `TVSH ${rate}%`,
    total: "Totali për pagesë",
    paymentDetails: "Të dhënat e pagesës",
    bank: "Banka",
    payBy: (date) => `Ju lutemi paguani deri më ${date}.`,
    reference: "Shënoni numrin e faturës si referencë të pagesës.",
    businessNumber: "NUI",
    fiscalNumber: "Nr. fiskal",
    vatNumber: "Nr. i TVSH-së",
    clientTaxId: "NUI / Nr. fiskal",
    stamp: { draft: "Skicë", paid: "E paguar", cancelled: "Anuluar" },
    thanks: "Faleminderit për bashkëpunimin!",
  },
  de: {
    invoice: "Rechnung",
    number: "Rechnungsnummer",
    issueDate: "Rechnungsdatum",
    dueDate: "Fällig am",
    servicePeriod: "Leistungszeitraum",
    billTo: "Rechnungsempfänger",
    description: "Beschreibung",
    quantity: "Menge",
    unitPrice: "Einzelpreis",
    amount: "Betrag",
    subtotal: "Nettobetrag",
    vat: (rate) => `MwSt. ${rate} %`,
    total: "Gesamtbetrag",
    paymentDetails: "Bankverbindung",
    bank: "Bank",
    payBy: (date) => `Zahlbar bis ${date}.`,
    reference: "Bitte geben Sie die Rechnungsnummer als Verwendungszweck an.",
    businessNumber: "Unternehmens-Nr. (NUI)",
    fiscalNumber: "Steuernummer",
    vatNumber: "USt-IdNr.",
    clientTaxId: "Steuer-/USt-Nr.",
    stamp: { draft: "Entwurf", paid: "Bezahlt", cancelled: "Storniert" },
    thanks: "Vielen Dank für die Zusammenarbeit!",
  },
  en: {
    invoice: "Invoice",
    number: "Invoice no.",
    issueDate: "Issue date",
    dueDate: "Due date",
    servicePeriod: "Service period",
    billTo: "Bill to",
    description: "Description",
    quantity: "Qty",
    unitPrice: "Unit price",
    amount: "Amount",
    subtotal: "Subtotal",
    vat: (rate) => `VAT ${rate}%`,
    total: "Total due",
    paymentDetails: "Payment details",
    bank: "Bank",
    payBy: (date) => `Please pay by ${date}.`,
    reference: "Please use the invoice number as the payment reference.",
    businessNumber: "Business no. (NUI)",
    fiscalNumber: "Fiscal no.",
    vatNumber: "VAT no.",
    clientTaxId: "Tax / VAT no.",
    stamp: { draft: "Draft", paid: "Paid", cancelled: "Cancelled" },
    thanks: "Thank you for working with us!",
  },
};

const LOCALE: Record<InvoiceLanguage, string> = { sq: "sq-XK", de: "de-DE", en: "en-GB" };

/** Dates, amounts and quantities the way readers of each language expect them. */
export function invoiceFormat(language: InvoiceLanguage) {
  const locale = LOCALE[language];
  const day = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const money = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" });
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  return {
    day: (value: string) => day.format(new Date(`${value}T00:00:00Z`)),
    money: (cents: number) => money.format(cents / 100),
    number: (value: number) => number.format(value),
  };
}
