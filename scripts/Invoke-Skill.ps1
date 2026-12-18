<#
.SYNOPSIS
PowerShell runner for standalone skill repository mfg-occupational-safety-atvsld.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mfg-occupational-safety-atvsld'
)

$ErrorActionPreference = 'Stop'
$SkillId = '287'
$SkillSlug = 'mfg-occupational-safety-atvsld'
$RepoUrl = 'https://github.com/vbc-official/mfg-occupational-safety-atvsld.git'

$RequiredInputs = @(
    @{ Field = 'Danh sách nhân sự và vị trí công việc'; Detail = 'Tổng số lao động, chức danh công việc, danh sách quản lý, người làm công việc có yêu cầu nghiêm ngặt về ATVSLĐ và an toàn vệ sinh viên.' },
    @{ Field = 'Danh mục máy móc thiết bị'; Detail = 'Các thiết bị nâng hạ (xe nâng, cầu trục), thiết bị áp lực (nồi hơi, bình nén khí), hệ thống lạnh, thang máy.' },
    @{ Field = 'Hóa chất và yếu tố có hại tại xưởng'; Detail = 'Bảng dữ liệu an toàn hóa chất (SDS/MSDS), khu vực phát sinh tiếng ồn, bụi, nhiệt độ cao, hơi dung môi, rung động.' },
    @{ Field = 'Hồ sơ ATVSLĐ hiện có'; Detail = 'Kết quả quan trắc năm trước, giấy chứng nhận kiểm định, thẻ an toàn và sổ theo dõi cấp phát bảo hộ lao động (PPE).' }
)
$Checklist = @(
    'Hồ sơ phân nhóm và chứng chỉ/thẻ huấn luyện ATVSLĐ (Nhóm 1 đến Nhóm 6).',
    'Danh mục thiết bị có yêu cầu nghiêm ngặt về ATLĐ kèm Giấy chứng nhận kiểm định còn hiệu lực và công văn khai báo.',
    'Báo cáo Quan trắc môi trường lao động hằng năm và Hồ sơ khám sức khỏe định kỳ / bệnh nghề nghiệp.',
    'Bảng Đánh giá rủi ro (HIRA), Sổ cấp phát PPE, Nội quy an toàn và Kế hoạch ATVSLĐ hằng năm.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập hồ sơ An toàn vệ sinh lao động (ATVSLĐ), quan trắc và huấn luyện'
            Category = 'Sản xuất, Chất lượng, ISO & An toàn'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
