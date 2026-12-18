#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="287"
SKILL_SLUG="mfg-occupational-safety-atvsld"
REPO_URL="https://github.com/vbc-official/mfg-occupational-safety-atvsld.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Danh sách nhân sự và vị trí công việc" "Tổng số lao động, chức danh công việc, danh sách quản lý, người làm công việc có yêu cầu nghiêm ngặt về ATVSLĐ và an toàn vệ sinh viên."
  printf '  - %s: %s\n' "Danh mục máy móc thiết bị" "Các thiết bị nâng hạ (xe nâng, cầu trục), thiết bị áp lực (nồi hơi, bình nén khí), hệ thống lạnh, thang máy."
  printf '  - %s: %s\n' "Hóa chất và yếu tố có hại tại xưởng" "Bảng dữ liệu an toàn hóa chất (SDS/MSDS), khu vực phát sinh tiếng ồn, bụi, nhiệt độ cao, hơi dung môi, rung động."
  printf '  - %s: %s\n' "Hồ sơ ATVSLĐ hiện có" "Kết quả quan trắc năm trước, giấy chứng nhận kiểm định, thẻ an toàn và sổ theo dõi cấp phát bảo hộ lao động (PPE)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Hồ sơ phân nhóm và chứng chỉ/thẻ huấn luyện ATVSLĐ (Nhóm 1 đến Nhóm 6)."
  printf '%s\n' "2. [ ] Danh mục thiết bị có yêu cầu nghiêm ngặt về ATLĐ kèm Giấy chứng nhận kiểm định còn hiệu lực và công văn khai báo."
  printf '%s\n' "3. [ ] Báo cáo Quan trắc môi trường lao động hằng năm và Hồ sơ khám sức khỏe định kỳ / bệnh nghề nghiệp."
  printf '%s\n' "4. [ ] Bảng Đánh giá rủi ro (HIRA), Sổ cấp phát PPE, Nội quy an toàn và Kế hoạch ATVSLĐ hằng năm."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
