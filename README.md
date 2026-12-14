# Xử lý data & bill Kinh Doanh Ngoài Miền HCM 2027

Trang chạy độc lập trên GitHub Pages (không cần Claude). Mọi file chỉ xử lý trong trình duyệt.

## Cách dùng
1. Chọn **Đối tác (NCC)**, nhập **Thông tin gửi** một lần (Mã NV gửi, SĐT, Mã khách hàng, loại hàng hoá; Mã kho gửi tự = Mã khách hàng). Trang tự nhớ riêng theo NCC.
2. Nạp 3 file: Excel Import (sheet "ĐMX"), file nén Partner_ManageOrder (PO), file nén Hoa_don_dien_tu (Hoá đơn).
3. Nhập **Số kiện / Trọng lượng / Kích thước** từng bill: sửa trên bảng, gán hàng loạt (ô trống hoặc tất cả), hoặc import Excel (tải file mẫu theo bảng: PO, Điểm bán, Số kiện, Trọng lượng, Dài, Rộng, Cao).
4. Kiểm tra bảng đối soát (Mã kho, Kho TT phát cuối, người nhận, PDF thiếu). Sửa Mã kho trực tiếp nếu cần.
4. Tải 3 kết quả:
   - PDF PO & Hoá đơn gộp, khổ A4.
   - Excel tạo bill theo mẫu "Mẫu Tạo Thêm".
   - File in tem kiện (Mã kho, Số kiện, Loại hàng hoá) → nhập vào https://khovanhcm.github.io/in-tem-kien/

## In tem kiện (trang riêng `in-tem/`)
- Địa chỉ: https://khovanhcm.github.io/xu-ly-bill-kdn-hcm/in-tem/
- Mỗi bill (điểm bán + PO) in số tem = số kiện (1/N … N/N). Cuối tem: mã QR + Mã OD (cột J sheet ĐMX) và Mã PO.
- Ở trang xử lý (mục 5) bấm **Mở trang in tem kiện**: danh sách bill + số kiện + PO + OD + loại hàng được gửi thẳng sang (qua link, và tự cập nhật khi cả 2 trang cùng mở trên GitHub).
- **In ngay** (trang xử lý, mục 5): mở trang in và in luôn toàn bộ tem. Trên trang in còn có **In nhanh 1 kho (nhập tay)**: Mã kho, Số kiện, PO, OD → In ngay.
- Khổ tem mặc định **100 × 100 mm**; chọn được A5 ngang, A6 ngang, 150×100, Tuỳ chỉnh → bấm **In tất cả**. Khổ mới: thêm vào biến `PRESETS` trong `in-tem/index.html`.
- In thẳng không hiện hộp thoại: lối tắt Chrome có ` --kiosk-printing`, máy in mặc định cùng khổ giấy, lề Không có.

## Tạo bill tự động trên Logistic
- Cài 1 lần: kéo nút "⚡ Bill KDN 2027" (mục 4 trên trang) lên thanh bookmark.
- Mở Logistic → TransportShipping, đăng nhập → bấm bookmark → trang mở dạng khung nổi trên Logistic.
- Nạp 3 file → "Tạo bill trên Logistic": tự Import file → Upload → đọc kết quả → bấm "Tải file PDF chứng từ".
- `kdn-logistic.js` là script chạy trong trang Logistic (dựa trên bản của dự án Tạo Bill KD Ngoài).

## Đối tác (NCC)
- Chọn NCC ở góc phải trên. Mỗi NCC có cấu hình riêng (sheet, cột Excel, tên file PDF, Mã KH mặc định) trong biến `PARTNERS` ở `index.html`; Thông tin gửi được nhớ riêng theo từng NCC.
- Danh sách NCC + Mã KH **tự đọc** từ sheet "3. DANH SÁCH ĐỐI TÁC" mỗi lần mở trang: trang ghim đọc qua kết nối Google Sheets; bản GitHub đọc link CSV công bố của riêng sheet 3 (dán ở mục "Nguồn danh sách đối tác" cuối trang, hoặc điền hằng `PUB_CSV`). Không đọc được thì dùng danh sách lần trước / mặc định `NCC0`. NCC chưa có yêu cầu riêng dùng cấu hình chung `BASE` (như MUTOSI); NCC có yêu cầu riêng khai báo trong `CUSTOM`.

## Yêu cầu riêng theo NCC (biến `CUSTOM` trong `index.html`)
- **MUTOSI**: sheet "ĐMX", 1 bill = điểm bán + PO, gộp PDF PO + HĐ; ghi chú thêm "- Hoàn Chứng từ về cho Quí - 83281 Kho 2393".
- **MUTOSI – kích thước**: thùng chuẩn 45×37×109 cm, 45 kg, 1 SP/thùng (sửa được trên trang): Số kiện = Tổng SP, KG = 45 × Tổng SP, Dài 45, Rộng 37, Cao = 109 × Tổng SP.
- **TITANI**: file PO (.csv hoặc .xlsx; sheet "PO", không có thì sheet đầu): A PO, E Sản phẩm, F SL, I Mã kho nhận, J Tên kho nhận; gộp theo mã kho nhận. File nén PO (Don_dat_hang) và Hoá đơn nhận .zip hoặc .rar; số HĐ lấy từ tên file `PO_SốHĐ.pdf` (hoặc `PO - SốHĐ.pdf`). File Excel Phiếu xuất kho (mỗi sheet tên = PO) được vẽ đúng mẫu Excel (vùng in, độ rộng cột, ô gộp, font, viền, logo). PDF A4 sắp theo Kho TT phát cuối, mỗi PO: Phiếu xuất kho ×2 (mỗi bản 1 trang) → PO → Hoá đơn. Trọng lượng = tổng SL / 10 × 5,4. Kích thước tự tính từ thùng chuẩn 47×30×25 cm, 10 SP/thùng (sửa được trên trang): Dài 47, Rộng 30, Cao = 25 × Tổng SP / 10 → số khối = (47×30×25)/1.000.000 × (Tổng SP/10). Ghi chú: PO - Số Hoá đơn - Sản phẩm (mã cuối tên SP) - Tổng sản phẩm - Kho TT Phát cuối - Hoàn chứng từ. Kho không có trong tuyến dùng sheet "5. TUYẾN BHX" (đã gộp vào `tuyen.json`). Mọi trang PDF đều A4 dọc (trang khổ ngang được xoay 90°) để in 1 lần. Giải nén .rar dùng `unrar.js` (node-unrar-js, WebAssembly).
- **TARA**: sheet "DMX" (tên cũ "DMX kho lẻ" vẫn đọc được) (B Số đơn hàng, C PO, E Mã kho nhận, I Tên SP, J SL). Các dòng cùng mã kho nhận gộp 1 bill; Kho nhận = mã kho; người nhận QLST - 0326147986; Trọng lượng = KG/1 SP × tổng SL; ghi chú "PO: … - Tổng … - Sản phẩm … - Kho TT Phát cuối: …"; không có PDF.

## Cập nhật Tracking (mục 6)
- Nạp file PDF chứng từ vận chuyển (tải từ Logistic; nhiều file hoặc .zip): trang đọc Mã bill TD, Ngày gửi, Mã kho nhận, PO, HĐ, TL, Hạn PO, Số kiện, địa chỉ; ghép với Excel Import cùng PO → **mỗi PO 1 dòng** Tracking 37 cột (bill gộp nhiều PO được tách ra) theo mẫu "THEO DÕI TRACKING KINH DOANH NGOÀI HCM".
- **Ghi lên file Tracking**: tự ghi nối tiếp, bỏ dòng đã có (trùng PO + Mã bill). Trang ghim trên Claude ghi qua kết nối Google Sheets. Bản GitHub ghi qua Google Apps Script `apps-script/Code.gs` (cài 1 lần theo hướng dẫn đầu file, dán Link Web App + Mã bảo vệ ở mục 6 → "Cài đặt ghi tự động"). Vẫn có Copy dòng / Tải Excel dự phòng.
- Link file Tracking từng NCC: biến `TRACK` trong `index.html` (sửa được trên trang).

## Dữ liệu
- `tuyen.json`: từ Google Sheets "TUYẾN GNNB TGDĐ-ĐMX-AK-AVA", sheet "Tuyến Tổng hợp". Dạng `{"mã kho": [tên kho, KTT phụ trách, hình thức VC, tỉnh]}`.
- Thư viện chạy offline trong `lib/` (SheetJS 0.18.5, JSZip 3.10.1, pdf-lib 1.17.1, html2canvas 1.4.1, qrcode-generator 1.4.4, pdf.js 3.11.174).
- Mã khách hàng theo NCC (sheet "3. DANH SÁCH ĐỐI TÁC": Mã Nhà Cung cấp, Tên) nằm trong biến `NCC` ở `index.html`; Tên người gửi = "Mã - Tên".

## Mã phường/xã & mã tỉnh thành
Cột F, G của file Excel tạo bill lấy từ sheet "4. MÃ TỈNH" (lưu sẵn trong `matinh.json`): đọc địa chỉ kho nhận (ưu tiên phần "Nay là …"), tìm tỉnh rồi phường/xã trong tỉnh đó. Không có địa chỉ thì chỉ lấy mã tỉnh (cột Tỉnh hoặc tỉnh trong tuyến). Sheet 4 thay đổi thì cập nhật lại `matinh.json`.
