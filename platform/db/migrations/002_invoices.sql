-- Invoices: drafts are free to edit; issuing assigns the next number of the year and freezes who billed whom.

CREATE TYPE invoice_language AS ENUM ('sq', 'de', 'en');
CREATE TYPE invoice_status AS ENUM ('draft', 'issued', 'paid', 'cancelled');

-- What an invoice needs to know about the client beyond the basics.
ALTER TABLE clients
  ADD COLUMN street text,
  ADD COLUMN postal_code text,
  ADD COLUMN invoice_language invoice_language NOT NULL DEFAULT 'sq';

-- The agency's own details, printed on every invoice. Exactly one row.
CREATE TABLE business_profile (
  id                  boolean PRIMARY KEY DEFAULT true CHECK (id),
  legal_name          text NOT NULL,
  street              text,
  postal_code         text,
  city                text,
  country             text,
  business_number     text,                                   -- NUI in Kosovo
  fiscal_number       text,
  vat_number          text,
  email               text,
  phone               text,
  website             text,
  bank_name           text,
  iban                text,
  swift               text,
  default_vat_rate    numeric(5, 2) NOT NULL DEFAULT 0 CHECK (default_vat_rate BETWEEN 0 AND 100),
  payment_terms_days  smallint NOT NULL DEFAULT 14 CHECK (payment_terms_days BETWEEN 0 AND 365),
  updated_at          timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER business_profile_touch BEFORE UPDATE ON business_profile FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

INSERT INTO business_profile (legal_name, postal_code, city, country, email, website)
VALUES ('ParallelMinds L.L.C.', '70000', 'Ferizaj', 'Kosovo', 'info@parallelminds.de', 'parallelminds.de');

-- Invoice numbers are gapless per year: the counter moves in the same transaction that issues the invoice.
CREATE TABLE invoice_counters (
  year         smallint PRIMARY KEY,
  last_number  integer NOT NULL
);

CREATE TABLE invoices (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  -- Issued invoices must be kept, so a client with invoices cannot be deleted (set it to Former instead).
  client_id      uuid NOT NULL REFERENCES clients (id) ON DELETE RESTRICT,
  number         text UNIQUE,                                 -- "2026-0007", assigned when issued
  status         invoice_status NOT NULL DEFAULT 'draft',
  language       invoice_language NOT NULL,
  issue_date     date NOT NULL,
  due_date       date NOT NULL,
  period_start   date,
  period_end     date,
  vat_rate       numeric(5, 2) NOT NULL DEFAULT 0 CHECK (vat_rate BETWEEN 0 AND 100),
  vat_note       text,                                        -- e.g. why no VAT is charged
  notes          text,
  -- Frozen copies of both parties at the moment of issuing, so later edits never change a sent invoice.
  seller         jsonb,
  buyer          jsonb,
  issued_at      timestamptz,
  paid_on        date,
  cancelled_at   timestamptz,
  created_by     uuid REFERENCES users (id) ON DELETE SET NULL,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  CHECK ((status = 'draft') = (number IS NULL)),
  CHECK ((status = 'draft') = (seller IS NULL AND buyer IS NULL)),
  CHECK ((status = 'paid') = (paid_on IS NOT NULL)),
  CHECK (due_date >= issue_date),
  CHECK (period_end IS NULL OR period_start IS NULL OR period_end >= period_start)
);
CREATE INDEX invoices_client_idx ON invoices (client_id);
CREATE INDEX invoices_status_idx ON invoices (status, due_date);
CREATE TRIGGER invoices_touch BEFORE UPDATE ON invoices FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TABLE invoice_items (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id        uuid NOT NULL REFERENCES invoices (id) ON DELETE CASCADE,
  position          smallint NOT NULL,
  description       text NOT NULL CHECK (length(description) BETWEEN 1 AND 500),
  quantity          numeric(10, 2) NOT NULL CHECK (quantity > 0),
  unit_price_cents  integer NOT NULL CHECK (unit_price_cents >= 0),
  UNIQUE (invoice_id, position)
);

-- The single place invoice amounts are calculated: per line, then net, VAT and gross per invoice.
CREATE FUNCTION line_cents(quantity numeric, unit_price_cents integer) RETURNS integer
LANGUAGE sql IMMUTABLE PARALLEL SAFE AS $$ SELECT round(quantity * unit_price_cents)::integer $$;

CREATE VIEW invoice_totals AS
SELECT i.id AS invoice_id,
       t.net_cents,
       round(t.net_cents * i.vat_rate / 100)::integer AS vat_cents,
       t.net_cents + round(t.net_cents * i.vat_rate / 100)::integer AS gross_cents
FROM invoices i
CROSS JOIN LATERAL (
  SELECT coalesce(sum(line_cents(it.quantity, it.unit_price_cents)), 0)::integer AS net_cents
  FROM invoice_items it WHERE it.invoice_id = i.id
) t;
