# Lập hồ sơ An toàn vệ sinh lao động (ATVSLĐ), quan trắc và huấn luyện

> **Nhóm chuyên môn:** Sản xuất, Chất lượng, ISO & An toàn | **Kho độc lập:** `vbc-official/mfg-occupational-safety-atvsld` | **Giấy phép:** MIT

Hoàn thiện hệ thống hồ sơ pháp lý và vận hành An toàn vệ sinh lao động (ATVSLĐ) theo quy định Việt Nam: nhận diện mối nguy, quan trắc môi trường lao động, phân nhóm huấn luyện 1-6, kiểm định máy thiết bị và khám sức khỏe định kỳ.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Lập hồ sơ An toàn vệ sinh lao động (ATVSLĐ), quan trắc và huấn luyện** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Nhà máy cần rà soát và hoàn thiện đầy đủ hồ sơ ATVSLĐ để sẵn sàng tiếp đoàn thanh tra Sở Lao động - Thương binh & Xã hội (hoặc Nội vụ) và đánh giá khách hàng.
- Doanh nghiệp mới đi vào hoạt động hoặc mở rộng xưởng, cần lập kế hoạch quan trắc môi trường lao động, kiểm định thiết bị có yêu cầu nghiêm ngặt về ATLĐ.
- Cần xây dựng quy trình đánh giá rủi ro tại nơi làm việc (JSA/HIRA) và quản lý tai nạn lao động, sự cố suýt xảy ra (Near-miss).

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mfg-occupational-safety-atvsld` để thực hiện: Lập hồ sơ An toàn vệ sinh lao động (ATVSLĐ), quan trắc và huấn luyện."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Lập hồ sơ An toàn vệ sinh lao động (ATVSLĐ), quan trắc và huấn luyện."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Lập hồ sơ An toàn vệ sinh lao động (ATVSLĐ), quan trắc và huấn luyện."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật An toàn, vệ sinh lao động số 84/2015/QH13 và Nghị định 39/2016/NĐ-CP quy định chi tiết thi hành một số điều của Luật ATVSLĐ.
- Nghị định 44/2016/NĐ-CP (sửa đổi bởi Nghị định 140/2018/NĐ-CP) về kiểm định kỹ thuật an toàn lao động, huấn luyện ATVSLĐ (Nhóm 1 đến 6) và quan trắc môi trường lao động.
- Thông tư 24/2017/TT-BLĐTBXH (hoặc Danh mục công việc nặng nhọc, độc hại, nguy hiểm theo Thông tư 11/2020/TT-BLĐTBXH) và Thông tư 28/2016/TT-BYT về bệnh nghề nghiệp.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Danh sách nhân sự và vị trí công việc** | Tổng số lao động, chức danh công việc, danh sách quản lý, người làm công việc có yêu cầu nghiêm ngặt về ATVSLĐ và an toàn vệ sinh viên. |
| **Danh mục máy móc thiết bị** | Các thiết bị nâng hạ (xe nâng, cầu trục), thiết bị áp lực (nồi hơi, bình nén khí), hệ thống lạnh, thang máy. |
| **Hóa chất và yếu tố có hại tại xưởng** | Bảng dữ liệu an toàn hóa chất (SDS/MSDS), khu vực phát sinh tiếng ồn, bụi, nhiệt độ cao, hơi dung môi, rung động. |
| **Hồ sơ ATVSLĐ hiện có** | Kết quả quan trắc năm trước, giấy chứng nhận kiểm định, thẻ an toàn và sổ theo dõi cấp phát bảo hộ lao động (PPE). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Danh sách nhân sự và vị trí công việc": "<Tổng số lao động, chức danh công việc, danh sách>",
  "Danh mục máy móc thiết bị": "<Các thiết bị nâng hạ (xe nâng, cầu trục), thiết >",
  "Hóa chất và yếu tố có hại tại xưởng": "<Bảng dữ liệu an toàn hóa chất (SDS/MSDS), khu vự>",
  "Hồ sơ ATVSLĐ hiện có": "<Kết quả quan trắc năm trước, giấy chứng nhận kiể>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Phân loại đối tượng huấn luyện ATVSLĐ (Nhóm 1 đến Nhóm 6) và lập kế hoạch đào tạo
  - Rà soát toàn bộ nhân sự để xếp đúng nhóm theo Nghị định 44/2016/NĐ-CP: Nhóm 1 (Quản lý), Nhóm 2 (Chuyên trách/Bán chuyên trách ATVSLĐ), Nhóm 3 (Công việc có yêu cầu nghiêm ngặt), Nhóm 4 (Lao động còn lại), Nhóm 5 (Y tế), Nhóm 6 (An toàn vệ sinh viên).
  - Tổ chức huấn luyện với đơn vị đủ điều kiện (cho Nhóm 1,2,3,5,6) hoặc tự huấn luyện hợp lệ (Nhóm 4), cấp thẻ an toàn và lưu sổ theo dõi.

### Bước 2: Lập danh mục và kiểm định máy, thiết bị có yêu cầu nghiêm ngặt về ATLĐ
  - Đối chiếu danh mục thiết bị tại nhà máy với Thông tư 36/2019/TT-BLĐTBXH (nồi hơi, bình chịu áp lực, xe nâng, palang, cầu trục, hệ thống nạp khí).
  - Thực hiện kiểm định lần đầu trước khi sử dụng, kiểm định định kỳ đúng hạn, dán tem kiểm định và khai báo sử dụng với cơ quan chức năng địa phương.

### Bước 3: Thực hiện Quan trắc môi trường lao động và Khám sức khỏe định kỳ
  - Thuê đơn vị đủ điều kiện thực hiện Quan trắc môi trường lao động ít nhất 1 lần/năm tại các vị trí có yếu tố độc hại (tiếng ồn, ánh sáng, bụi, hơi khí độc, vi khí hậu).
  - Tổ chức khám sức khỏe định kỳ ít nhất 1 lần/năm (6 tháng/lần đối với lao động làm nghề nặng nhọc, độc hại, nguy hiểm) và khám phát hiện bệnh nghề nghiệp.

### Bước 4: Đánh giá rủi ro (HIRA/JSA), quản lý hóa chất và cấp phát PPE
  - Lập bảng Nhận diện mối nguy và Đánh giá rủi ro (HIRA) cho từng công đoạn; thiết lập quy trình Khóa/Gắn thẻ an toàn (LOTO) khi sửa chữa máy.
  - Niêm yết SDS/MSDS tiếng Việt tại nơi sử dụng hóa chất, bố trí vòi rửa mắt/tắm khẩn cấp và lập sổ ký nhận trang bị bảo hộ cá nhân (PPE) đúng tiêu chuẩn.

### Bước 5: Lập Kế hoạch ATVSLĐ hằng năm và báo cáo định kỳ
  - Xây dựng Kế hoạch ATVSLĐ hằng năm kèm dự toán ngân sách trình Ban giám đốc phê duyệt và thành lập mạng lưới An toàn vệ sinh viên.
  - Lưu sổ theo dõi tai nạn lao động, sự cố suýt xảy ra (Near-miss) và nộp báo cáo ATVSLĐ định kỳ (6 tháng/hằng năm) đúng hạn quy định.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tần suất kiểm tra bắt buộc: Quan trắc môi trường lao động >= 1 lần/năm; Khám sức khỏe >= 1 lần/năm (hoặc 6 tháng/lần cho nhóm nặng nhọc độc hại); Huấn luyện Nhóm 3 định kỳ 2 năm/lần.
- Tháp kiểm soát rủi ro (Hierarchy of Controls): Loại bỏ mối nguy -> Thay thế -> Biện pháp kỹ thuật (che chắn, hút bụi) -> Biện pháp hành chính (SOP, biển báo) -> Bảo hộ cá nhân (PPE - lớp cuối cùng).
- Mọi thiết bị có yêu cầu nghiêm ngặt về ATLĐ hết hạn kiểm định tuyệt đối không được phép vận hành.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Sử dụng xe nâng hàng hoặc bình khí nén hết hạn tem kiểm định hoặc người lái xe nâng chưa có chứng chỉ/thẻ an toàn Nhóm 3.
- [!] Có bảng SDS hóa chất bằng tiếng Anh nhưng công nhân tại xưởng không đọc hiểu được, thiếu nhãn phụ tiếng Việt trên can/chai chiết lẻ.
- [!] Bỏ sót việc khai báo sử dụng thiết bị có yêu cầu nghiêm ngặt với Sở quản lý lao động địa phương trong vòng 30 ngày sau khi đưa vào sử dụng.

### Checklist đầu ra bắt buộc
- [ ] Hồ sơ phân nhóm và chứng chỉ/thẻ huấn luyện ATVSLĐ (Nhóm 1 đến Nhóm 6).
- [ ] Danh mục thiết bị có yêu cầu nghiêm ngặt về ATLĐ kèm Giấy chứng nhận kiểm định còn hiệu lực và công văn khai báo.
- [ ] Báo cáo Quan trắc môi trường lao động hằng năm và Hồ sơ khám sức khỏe định kỳ / bệnh nghề nghiệp.
- [ ] Bảng Đánh giá rủi ro (HIRA), Sổ cấp phát PPE, Nội quy an toàn và Kế hoạch ATVSLĐ hằng năm.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mfg-occupational-safety-atvsld.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mfg-occupational-safety-atvsld` (Windows) hoặc `~/.gemini/config/plugins/mfg-occupational-safety-atvsld` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mfg-occupational-safety-atvsld/` vào `.agents/skills/mfg-occupational-safety-atvsld` hoặc `.claude/skills/mfg-occupational-safety-atvsld`.

### Cấu trúc tệp trong Repository
```text
mfg-occupational-safety-atvsld/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mfg-occupational-safety-atvsld/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
