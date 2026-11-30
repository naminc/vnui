"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { Check, Braces } from "lucide-react";
import { CurrencyInput } from "@vnui/registry/components/currency-input";
import { PhoneInput } from "@vnui/registry/components/phone-input";
import { normalizePhone } from "@vnui/registry/lib/phone";
import { BankSelector } from "@vnui/registry/components/bank-selector";
import { TaxCodeInput } from "@vnui/registry/components/tax-code-input";
import { VietnameseSearch } from "@vnui/registry/components/vietnamese-search";
import type { Slug } from "@/lib/catalog";
const Address = dynamic(() =>
    import("@vnui/registry/components/address-picker").then(
      (m) => m.AddressPicker,
    ),
  ),
  Lunar = dynamic(() =>
    import("@vnui/registry/components/lunar-date-picker").then(
      (m) => m.LunarDatePicker,
    ),
  ),
  QR = dynamic(() =>
    import("@vnui/registry/components/vietqr").then((m) => m.VietQR),
  );
function Output({ label, value }: { label: string; value: string }) {
  return (
    <div className="sample-output">
      <span>
        <Braces size={13} />
        {label}
      </span>
      <code>{value}</code>
    </div>
  );
}
export function Demo({ slug, vi = false }: { slug: Slug; vi?: boolean }) {
  const [amount, setAmount] = useState<bigint | null>(1500000n),
    [phone, setPhone] = useState("0912345678"),
    [bank, setBank] = useState("970436"),
    [account, setAccount] = useState("0000000123"),
    [desc, setDesc] = useState("DEMO");
  switch (slug) {
    case "currency-input":
      return (
        <>
          <CurrencyInput
            label={vi ? "Số tiền" : "Amount"}
            value={amount}
            onValueChange={setAmount}
            min={0n}
          />
          <Output
            label={vi ? "Giá trị" : "Numeric value"}
            value={amount?.toString() ?? "null"}
          />
        </>
      );
    case "phone-input":
      return (
        <>
          <PhoneInput
            label={vi ? "Số điện thoại" : "Phone number"}
            value={phone}
            onValueChange={setPhone}
          />
          <div className="sample-output">
            <span>
              <Check size={14} />
              E.164
            </span>
            <code>{normalizePhone(phone) ?? "—"}</code>
          </div>
        </>
      );
    case "bank-selector":
      return (
        <>
          <BankSelector
            label={vi ? "Ngân hàng" : "Select bank"}
            value={bank}
            onValueChange={setBank}
          />
          <Output label="BIN" value={bank} />
        </>
      );
    case "tax-code-input":
      return <TaxCodeInput label={vi ? "Mã số thuế" : "Tax identifier"} />;
    case "address-picker":
      return (
        <Address
          label={vi ? "Tỉnh, thành phố" : "Province or municipality"}
          wardLabel={vi ? "Phường, xã" : "Ward or commune"}
          defaultValue={{ province: "01", ward: "00004" }}
        />
      );
    case "lunar-date-picker":
      return (
        <Lunar
          locale={vi ? "vi" : "en"}
          label={vi ? "Ngày dương lịch" : "Gregorian date"}
          defaultValue="2026-02-17"
        />
      );
    case "vietnamese-search":
      return (
        <VietnameseSearch
          items={["Hà Nội", "Đà Nẵng", "Đà Lạt", "Huế", "Hồ Chí Minh"]}
          defaultValue="da"
          fuzzy
          label={vi ? "Tìm địa danh" : "Search places"}
        />
      );
    case "vietqr":
      return (
        <div className="vn-stack">
          <BankSelector value={bank} onValueChange={setBank} />
          <label className="vn-field">
            Account
            <input
              value={account}
              onChange={(e) => setAccount(e.target.value)}
            />
          </label>
          <CurrencyInput value={amount} onValueChange={setAmount} />
          <label className="vn-field">
            Description
            <input value={desc} onChange={(e) => setDesc(e.target.value)} />
          </label>
          <QR
            bankBin={bank}
            accountNumber={account}
            description={desc}
            amount={amount ?? undefined}
          />
        </div>
      );
  }
}
