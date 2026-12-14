"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { NativeSelect, type SelectOption } from "@/components/form/fields";

/** A select that filters the current page through its URL, so filtered views can be bookmarked and shared. */
export function FilterSelect({ param, options, allLabel, label }: {
  param: string; options: SelectOption[]; allLabel: string; label: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function change(value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(param, value);
    else next.delete(param);
    router.push(next.size ? `${pathname}?${next}` : pathname);
  }

  return (
    <NativeSelect aria-label={label} value={searchParams.get(param) ?? ""} onChange={(e) => change(e.target.value)} className="w-auto min-w-40">
      <option value="">{allLabel}</option>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </NativeSelect>
  );
}
