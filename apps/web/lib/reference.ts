export const reference = {
  "currency-input": {
    name: "CurrencyInput",
    valueType: "bigint | null",
    feedback: [
      "Amounts outside min or max set aria-invalid and show an inline error linked to the input.",
      "Số tiền ngoài giới hạn min hoặc max được đánh dấu aria-invalid và có thông báo lỗi gắn với ô nhập.",
    ],
    props: "defaultValue={1500000n} min={0n}",
    variant: 'symbol="VND" max={5000000n}',
    en: "The output is a bigint or null. Keep integer precision when persisting large amounts by serializing the value to a decimal string.",
    vi: "Giá trị trả về là bigint hoặc null. Chuyển bigint sang chuỗi thập phân khi lưu để giữ nguyên độ chính xác.",
    rows: [
      [
        "min, max",
        "bigint",
        "Inclusive validation bounds.",
        "Giới hạn kiểm tra, gồm cả hai đầu.",
      ],
      [
        "symbol",
        "string",
        "Trailing currency symbol.",
        "Ký hiệu tiền tệ phía sau.",
      ],
    ],
  },
  "phone-input": {
    name: "PhoneInput",
    valueType: "string",
    feedback: [
      "A malformed number shows a linked error after blur or form validation. onNormalizedChange returns null until the format is valid.",
      "Số sai định dạng hiển thị lỗi gắn với ô nhập sau khi rời trường hoặc kiểm tra biểu mẫu. onNormalizedChange trả về null cho đến khi hợp lệ.",
    ],
    props: 'defaultValue="0912345678"',
    variant: 'defaultValue="+84912345678"',
    en: "Local and international forms use the same normalization helper. It checks the format of mobile and geographic numbers. Subscriber activity requires a separate service.",
    vi: "Hai cách nhập nội địa và quốc tế dùng chung hàm chuẩn hóa. Hàm kiểm tra định dạng số di động và cố định. Trạng thái thuê bao cần được xác minh riêng.",
    rows: [
      [
        "onNormalizedChange",
        "(value: string ⏐ null) => void",
        "Receives E.164 or null.",
        "Nhận số E.164 hoặc null.",
      ],
      [
        "validate",
        "(text: string) => boolean",
        "Override the format check.",
        "Thay điều kiện kiểm tra.",
      ],
    ],
  },
  "bank-selector": {
    name: "BankSelector",
    valueType: "string",
    feedback: [
      "A search with no result announces No matches. Type a name or BIN, then use arrow keys, Enter and Escape in the combobox.",
      "Khi không có kết quả, danh sách thông báo No matches. Nhập tên hoặc BIN, rồi dùng phím mũi tên, Enter và Escape trong ô chọn.",
    ],
    props: 'defaultValue="970436"',
    variant:
      'entries={[{ bin: "970436", code: "VCB", shortName: "Vietcombank", name: "Ngân hàng TMCP Ngoại thương Việt Nam" }]}',
    en: "The bundled directory covers nine banks. Search by BIN, code, short name or Vietnamese name. Supply your own directory to change coverage. Provide a licensed local logo path in each bank record or display its code.",
    vi: "Danh mục đi kèm có chín ngân hàng. Tìm theo BIN, mã, tên ngắn hoặc tên tiếng Việt. Truyền danh mục riêng để mở rộng. Có thể cung cấp đường dẫn logo cục bộ có quyền sử dụng hoặc hiển thị mã ngân hàng.",
    rows: [
      [
        "entries",
        "readonly Bank[]",
        "Override the local bank directory.",
        "Thay danh mục ngân hàng.",
      ],
      ["value", "string", "Selected six-digit BIN.", "Mã BIN sáu chữ số."],
    ],
  },
  "address-picker": {
    name: "AddressPicker",
    valueType: "Address",
    feedback: [
      "An empty search announces No matches. Selecting a different province clears the ward; both selectors support keyboard search.",
      "Khi tìm không thấy, danh sách thông báo No matches. Đổi tỉnh sẽ xóa xã đã chọn; cả hai ô chọn hỗ trợ tìm bằng bàn phím.",
    ],
    props: 'defaultValue={{ province: "01", ward: "00004" }}',
    variant: 'label="Tỉnh thành" wardLabel="Phường xã"',
    en: "Snapshot v5.2.0 covers 34 provincial and 3,321 commune-level units through 20 September 2026. Changing province clears the ward. Historical three-level addresses require a separate crosswalk.",
    vi: "Dữ liệu v5.2.0 gồm 34 đơn vị cấp tỉnh và 3.321 đơn vị cấp xã, cập nhật đến 20/09/2026. Khi đổi tỉnh, phường xã được đặt lại. Địa chỉ ba cấp cũ cần bảng đối chiếu riêng.",
    rows: [
      [
        "entries",
        "Province[]",
        "Alternate versioned directory.",
        "Danh mục có phiên bản riêng.",
      ],
      [
        "value",
        "Address",
        "Province and ward codes as strings.",
        "Mã tỉnh và xã dưới dạng chuỗi.",
      ],
      ["wardLabel", "string", "Second field label.", "Nhãn trường phường xã."],
    ],
  },
  vietqr: {
    name: "VietQR",
    valueType: "",
    feedback: [
      "Invalid transfer details appear as an alert. While the local QR image is rendering, a status message is announced; download links appear only when ready.",
      "Dữ liệu chuyển khoản không hợp lệ được thông báo bằng alert. Khi ảnh QR đang tạo trên máy, trạng thái được thông báo; liên kết tải chỉ hiện khi hoàn tất.",
    ],
    props: 'bankBin="970436" accountNumber="0000000123" amount={1500000}',
    variant:
      'bankBin="970436" accountNumber="0000000123" description="DEMO" size={256}',
    en: "Generate NAPAS247 account-transfer instructions with a CRC-16 checksum. Keep leading zeros in account numbers. Download the locally rendered code as SVG or PNG. Payment confirmation must come from the bank.",
    vi: "Tạo chỉ dẫn chuyển tiền NAPAS247 với mã kiểm tra CRC-16. Giữ số 0 đầu số tài khoản. Tải mã SVG hoặc PNG đã tạo ngay trên máy. Xác nhận giao dịch phải đến từ ngân hàng.",
    rows: [
      ["bankBin", "string", "Six-digit bank BIN.", "BIN ngân hàng sáu chữ số."],
      [
        "accountNumber",
        "string",
        "1–19 ASCII letters or digits.",
        "1–19 chữ cái ASCII hoặc chữ số.",
      ],
      [
        "amount",
        "string ⏐ number ⏐ bigint",
        "Optional positive whole VND, up to 13 digits.",
        "Số đồng dương, tối đa 13 chữ số.",
      ],
      [
        "description",
        "string",
        "Optional transfer message, up to 25 supported ASCII characters.",
        "Nội dung tùy chọn, tối đa 25 ký tự ASCII được hỗ trợ.",
      ],
      [
        "size",
        "number",
        "Display width in pixels.",
        "Chiều rộng hiển thị theo pixel.",
      ],
    ],
  },
  "tax-code-input": {
    name: "TaxCodeInput",
    valueType: "string",
    feedback: [
      "An invalid identifier shows a linked inline message after blur or form validation. This does not confirm taxpayer registration.",
      "Mã sai định dạng hiển thị thông báo gắn với ô nhập sau khi rời trường hoặc kiểm tra biểu mẫu. Điều này không xác nhận đăng ký thuế.",
    ],
    props: 'type="auto"',
    variant: 'type="personal" label="Mã định danh cá nhân"',
    en: "Organization identifiers use a ten-digit checksum. Branch codes append a three-digit suffix. The personal profile checks the twelve-digit identifier format. Registration status requires an authoritative lookup.",
    vi: "Mã tổ chức có mười chữ số và chữ số kiểm tra. Mã đơn vị phụ thuộc có thêm ba chữ số. Chế độ cá nhân kiểm tra định dạng mười hai chữ số. Tình trạng đăng ký cần được tra cứu riêng.",
    rows: [
      [
        "type",
        "TaxCodeType",
        "auto, organization, branch or personal.",
        "auto, organization, branch hoặc personal.",
      ],
    ],
  },
  "lunar-date-picker": {
    name: "LunarDatePicker",
    valueType: "string",
    feedback: [
      "An out-of-range date sets aria-invalid and explains the allowed range. The lunar editor reports invalid day or leap-month combinations inline.",
      "Ngày ngoài phạm vi được đánh dấu aria-invalid và hiển thị giới hạn cho phép. Trình nhập ngày âm báo lỗi ngày hoặc tháng nhuận không hợp lệ ngay trong biểu mẫu.",
    ],
    props: 'defaultValue="2026-02-17"',
    variant: 'min="2026-01-01" max="2026-12-31" defaultValue="2026-02-17"',
    en: "Civil dates use UTC+7. The local table spans 1976–2099 and distinguishes leap months. Import gregorianToLunar and lunarToGregorian from the installed lib/lunar module for bidirectional conversion.",
    vi: "Dùng ngày dân sự theo UTC+7. Bảng cục bộ bao phủ 1976–2099 và phân biệt tháng nhuận. Nhập gregorianToLunar và lunarToGregorian từ lib/lunar để chuyển đổi hai chiều.",
    rows: [
      [
        "value",
        "string",
        "Gregorian date, YYYY-MM-DD.",
        "Ngày dương lịch YYYY-MM-DD.",
      ],
      [
        "min, max",
        "string",
        "Inclusive ISO date bounds within 1976–2099.",
        "Giới hạn ngày ISO trong khoảng 1976–2099.",
      ],
    ],
  },
  "vietnamese-search": {
    name: "VietnameseSearch",
    valueType: "string",
    feedback: [
      "No matches is announced as a status. Matching characters are highlighted while the original Vietnamese accents remain visible.",
      "Trạng thái No matches được thông báo khi không có kết quả. Ký tự khớp được tô sáng và dấu tiếng Việt gốc vẫn hiển thị.",
    ],
    props: 'items={["Hà Nội", "Đà Nẵng", "Đà Lạt"]} defaultValue="da"',
    variant: 'items={["Đà Nẵng", "Hồ Chí Minh"]} fuzzy',
    en: "Search uses Unicode decomposition, case folding and the đ/d mapping. Highlights preserve the original accents. Fuzzy matching accepts an ordered subsequence.",
    vi: "Tìm kiếm tách dấu Unicode, chuyển chữ thường và quy đổi đ thành d. Kết quả giữ nguyên dấu gốc. Tìm gần đúng cho phép khớp các ký tự theo thứ tự.",
    rows: [
      [
        "items",
        "readonly string[]",
        "Strings to search.",
        "Các chuỗi cần tìm.",
      ],
      [
        "fuzzy",
        "boolean",
        "Allow ordered subsequences.",
        "Khớp theo dãy ký tự có thứ tự.",
      ],
    ],
  },
} as const;
