import "server-only";
import { sql, type Db } from "@/lib/db";

// Who an invoice is from and to. Drafts show these live; issuing freezes a copy on the invoice.

export type Seller = {
  legalName: string; street: string | null; postalCode: string | null; city: string | null; country: string | null;
  businessNumber: string | null; fiscalNumber: string | null; vatNumber: string | null;
  email: string | null; phone: string | null; website: string | null;
  bankName: string | null; iban: string | null; swift: string | null;
};

export type Buyer = {
  name: string; street: string | null; postalCode: string | null; city: string | null; country: string | null;
  taxId: string | null; email: string | null;
};

export async function sellerOf(db: Db = sql): Promise<Seller> {
  const [seller] = await db<Seller[]>`
    select legal_name, street, postal_code, city, country, business_number, fiscal_number, vat_number,
           email, phone, website, bank_name, iban, swift
    from business_profile`;
  return seller;
}

/** The client as billed: its legal name when it has one. */
export async function buyerOf(clientId: string, db: Db = sql): Promise<Buyer> {
  const [buyer] = await db<Buyer[]>`
    select coalesce(legal_name, name) as name, street, postal_code, city, country, tax_id, email::text
    from clients where id = ${clientId}`;
  return buyer;
}
