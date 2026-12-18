import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
