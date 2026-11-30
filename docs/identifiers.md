# Identifier and transfer profiles

Reviewed 2026-11-30. These components operate on the device. A successful format check describes the supplied string. Subscriber activity, taxpayer registration, account ownership and transfer completion require separate authoritative evidence.

## Phone

The consumer profile accepts ten-digit domestic mobile numbers starting with 03, 05, 07, 08 or 09, and eleven-digit geographic numbers starting with 02. The international form replaces the domestic zero with +84. Grouping spaces, periods, parentheses and hyphens are presentation characters. Prefix classes are deliberately broad. Special services, short codes and detailed operator allocations fall outside this profile. [Vietnam numbering updates supplied by the Ministry of Information and Communications to ITU](https://www.itu.int/oth/T02020000E4/en)

## Tax

The organization profile takes ten digits. Digits three through nine represent a nonzero sequence. The tenth digit checks the weighted sum of the preceding nine. The branch profile adds a suffix from 001 through 999 and accepts the conventional hyphen. The personal profile checks the twelve-digit shape of the national personal identifier. Select the profile appropriate to the taxpayer. Certain taxpayers, including individuals without national personal identifiers, retain tax-office-issued codes. [Ministry of Finance Circular 90/2026/TT-BTC, article 5](https://vanban.chinhphu.vn/?docid=218839&pageid=27160) · [State Audit guidance on personal identifiers](https://sav.gov.vn/vi/page/dangbokiemtoannhanuoc/bai-viet/tu-1-7-2025-su-dung-so-dinh-danh-ca-nhan-thay-cho-ma-so-thue-2025-06-27-11-42-58) · [Independent check-digit reference](https://lists.arthurdejong.org/python-stdnum-commits/2020/msg00030.html)

## Banks

The bundled directory contains nine curated Vietnamese bank names, abbreviations and six-digit BINs. This 2026-11-30 snapshot includes selected factual identifiers. Pass a custom list to cover other institutions or update names. Brands belong to their respective owners. The distribution includes no bank logo assets. [VietQR.io directory](https://api.vietqr.io/v2/banks)

## VietQR

The encoder implements account transfers under the NAPAS247 profile. It builds the nested beneficiary and service fields locally, preserves leading account zeros and calculates CRC-16/IBM-3740 over the message bytes including the final field header. The checksum test includes the published dynamic account-transfer example in section 6.1.3. [NAPAS VietQR transfer specification, version 1.0, September 2021 (mirror)](https://kiemtrabank.com/documents/QR_Format_T%26C_v1.0_VN_092021.pdf) · [NAPAS QR switching specification, version 1.5.2, October 2022 (mirror)](https://kiemtrabank.com/documents/QR_Format_T%26C_v1.5.2_EN_102022.pdf)

Use a six-digit BIN and an account of 1–19 ASCII letters or digits. An optional VND amount must be positive and contain up to 13 digits. When omitted, the QR leaves amount entry to the payer. The description accepts up to 25 unaccented letters, digits, spaces or the punctuation `.,/()-`. Out-of-profile fields raise a descriptive error. Checksum validation alone addresses transmission errors. Bank policies, transfer limits and supported accounts can vary.

The 13-digit limit describes the QR field capacity. When accepting amounts for a real transfer, apply the bank and network transaction limits separately. [NAPAS247 transfer service](https://napas.com.vn/dich-vu-chuyen-tien-nhanh-napas-247)
