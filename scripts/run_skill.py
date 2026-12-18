#!/usr/bin/env python3
"""Python runner and input validator for mfg-occupational-safety-atvsld."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "287",
  "slug": "mfg-occupational-safety-atvsld",
  "title": "Lập hồ sơ An toàn vệ sinh lao động (ATVSLĐ), quan trắc và huấn luyện",
  "description": "Hoàn thiện hệ thống hồ sơ pháp lý và vận hành An toàn vệ sinh lao động (ATVSLĐ) theo quy định Việt Nam: nhận diện mối nguy, quan trắc môi trường lao động, phân nhóm huấn luyện 1-6, kiểm định máy thiết bị và khám sức khỏe định kỳ.",
  "category": "Sản xuất, Chất lượng, ISO & An toàn",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Danh sách nhân sự và vị trí công việc",
      "detail": "Tổng số lao động, chức danh công việc, danh sách quản lý, người làm công việc có yêu cầu nghiêm ngặt về ATVSLĐ và an toàn vệ sinh viên."
    },
    {
      "field": "Danh mục máy móc thiết bị",
      "detail": "Các thiết bị nâng hạ (xe nâng, cầu trục), thiết bị áp lực (nồi hơi, bình nén khí), hệ thống lạnh, thang máy."
    },
    {
      "field": "Hóa chất và yếu tố có hại tại xưởng",
      "detail": "Bảng dữ liệu an toàn hóa chất (SDS/MSDS), khu vực phát sinh tiếng ồn, bụi, nhiệt độ cao, hơi dung môi, rung động."
    },
    {
      "field": "Hồ sơ ATVSLĐ hiện có",
      "detail": "Kết quả quan trắc năm trước, giấy chứng nhận kiểm định, thẻ an toàn và sổ theo dõi cấp phát bảo hộ lao động (PPE)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân loại đối tượng huấn luyện ATVSLĐ (Nhóm 1 đến Nhóm 6) và lập kế hoạch đào tạo",
      "actions": [
        "Rà soát toàn bộ nhân sự để xếp đúng nhóm theo Nghị định 44/2016/NĐ-CP: Nhóm 1 (Quản lý), Nhóm 2 (Chuyên trách/Bán chuyên trách ATVSLĐ), Nhóm 3 (Công việc có yêu cầu nghiêm ngặt), Nhóm 4 (Lao động còn lại), Nhóm 5 (Y tế), Nhóm 6 (An toàn vệ sinh viên).",
        "Tổ chức huấn luyện với đơn vị đủ điều kiện (cho Nhóm 1,2,3,5,6) hoặc tự huấn luyện hợp lệ (Nhóm 4), cấp thẻ an toàn và lưu sổ theo dõi."
      ]
    },
    {
      "stepTitle": "Lập danh mục và kiểm định máy, thiết bị có yêu cầu nghiêm ngặt về ATLĐ",
      "actions": [
        "Đối chiếu danh mục thiết bị tại nhà máy với Thông tư 36/2019/TT-BLĐTBXH (nồi hơi, bình chịu áp lực, xe nâng, palang, cầu trục, hệ thống nạp khí).",
        "Thực hiện kiểm định lần đầu trước khi sử dụng, kiểm định định kỳ đúng hạn, dán tem kiểm định và khai báo sử dụng với cơ quan chức năng địa phương."
      ]
    },
    {
      "stepTitle": "Thực hiện Quan trắc môi trường lao động và Khám sức khỏe định kỳ",
      "actions": [
        "Thuê đơn vị đủ điều kiện thực hiện Quan trắc môi trường lao động ít nhất 1 lần/năm tại các vị trí có yếu tố độc hại (tiếng ồn, ánh sáng, bụi, hơi khí độc, vi khí hậu).",
        "Tổ chức khám sức khỏe định kỳ ít nhất 1 lần/năm (6 tháng/lần đối với lao động làm nghề nặng nhọc, độc hại, nguy hiểm) và khám phát hiện bệnh nghề nghiệp."
      ]
    },
    {
      "stepTitle": "Đánh giá rủi ro (HIRA/JSA), quản lý hóa chất và cấp phát PPE",
      "actions": [
        "Lập bảng Nhận diện mối nguy và Đánh giá rủi ro (HIRA) cho từng công đoạn; thiết lập quy trình Khóa/Gắn thẻ an toàn (LOTO) khi sửa chữa máy.",
        "Niêm yết SDS/MSDS tiếng Việt tại nơi sử dụng hóa chất, bố trí vòi rửa mắt/tắm khẩn cấp và lập sổ ký nhận trang bị bảo hộ cá nhân (PPE) đúng tiêu chuẩn."
      ]
    },
    {
      "stepTitle": "Lập Kế hoạch ATVSLĐ hằng năm và báo cáo định kỳ",
      "actions": [
        "Xây dựng Kế hoạch ATVSLĐ hằng năm kèm dự toán ngân sách trình Ban giám đốc phê duyệt và thành lập mạng lưới An toàn vệ sinh viên.",
        "Lưu sổ theo dõi tai nạn lao động, sự cố suýt xảy ra (Near-miss) và nộp báo cáo ATVSLĐ định kỳ (6 tháng/hằng năm) đúng hạn quy định."
      ]
    }
  ],
  "rules": [
    "Tần suất kiểm tra bắt buộc: Quan trắc môi trường lao động >= 1 lần/năm; Khám sức khỏe >= 1 lần/năm (hoặc 6 tháng/lần cho nhóm nặng nhọc độc hại); Huấn luyện Nhóm 3 định kỳ 2 năm/lần.",
    "Tháp kiểm soát rủi ro (Hierarchy of Controls): Loại bỏ mối nguy -> Thay thế -> Biện pháp kỹ thuật (che chắn, hút bụi) -> Biện pháp hành chính (SOP, biển báo) -> Bảo hộ cá nhân (PPE - lớp cuối cùng).",
    "Mọi thiết bị có yêu cầu nghiêm ngặt về ATLĐ hết hạn kiểm định tuyệt đối không được phép vận hành."
  ],
  "pitfalls": [
    "Sử dụng xe nâng hàng hoặc bình khí nén hết hạn tem kiểm định hoặc người lái xe nâng chưa có chứng chỉ/thẻ an toàn Nhóm 3.",
    "Có bảng SDS hóa chất bằng tiếng Anh nhưng công nhân tại xưởng không đọc hiểu được, thiếu nhãn phụ tiếng Việt trên can/chai chiết lẻ.",
    "Bỏ sót việc khai báo sử dụng thiết bị có yêu cầu nghiêm ngặt với Sở quản lý lao động địa phương trong vòng 30 ngày sau khi đưa vào sử dụng."
  ],
  "checklist": [
    "Hồ sơ phân nhóm và chứng chỉ/thẻ huấn luyện ATVSLĐ (Nhóm 1 đến Nhóm 6).",
    "Danh mục thiết bị có yêu cầu nghiêm ngặt về ATLĐ kèm Giấy chứng nhận kiểm định còn hiệu lực và công văn khai báo.",
    "Báo cáo Quan trắc môi trường lao động hằng năm và Hồ sơ khám sức khỏe định kỳ / bệnh nghề nghiệp.",
    "Bảng Đánh giá rủi ro (HIRA), Sổ cấp phát PPE, Nội quy an toàn và Kế hoạch ATVSLĐ hằng năm."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
