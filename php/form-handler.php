<?php
/**
 * php/form-handler.php
 * ตัวรับและประมวลผลข้อมูลจากแบบฟอร์ม (Vanilla PHP Form Handler)
 * - ตรวจสอบความถูกต้องของข้อมูลฝั่ง Server ก่อนประมวลผล
 * - แสดงผลข้อมูลที่ผู้ใช้ส่งมาโดยใช้ htmlspecialchars() ผ่านฟังก์ชัน e()
 * - ยังไม่ใช้ MySQL หรือ Database (ไม่มีการบันทึกข้อมูลจริงอย่างถาวร)
 */

date_default_timezone_set('Asia/Bangkok');
header('Content-Type: text/html; charset=UTF-8');

require_once __DIR__ . '/validators.php';

$method       = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$formType     = trim((string) ($_POST['form_type'] ?? ''));
$responseMode = trim((string) ($_POST['response_mode'] ?? 'page')); // 'fragment' (สำหรับ Modal) หรือ 'page' (หน้า HTML เต็ม)

/**
 * สร้างตารางสรุปข้อมูลที่ผู้ใช้ส่งมา (Escape ทุกค่าด้วย e() / htmlspecialchars())
 */
function build_submitted_rows_html(string $formType, array $data): string
{
    $rows = [];

    if ($formType === 'register') {
        $pwLength = text_length((string) ($data['password'] ?? ''));
        $rows = [
            'ชื่อ-นามสกุล'       => $data['fullname'],
            'ชื่อร้าน / กลุ่มชุมชน' => $data['shopName'],
            'เบอร์โทรศัพท์'       => $data['phone'],
            'อีเมล'              => $data['email'],
            'รหัสผ่าน'           => str_repeat('•', min($pwLength, 10)) . ' (ตรวจสอบแล้ว ไม่แสดงรหัสผ่านจริง)',
            'ยอมรับเงื่อนไข'      => $data['agreeTerms'] ? 'ยอมรับแล้ว' : 'ยังไม่ยอมรับ',
        ];
    } elseif ($formType === 'login') {
        $pwLength = text_length((string) ($data['password'] ?? ''));
        $rows = [
            'อีเมลหรือเบอร์โทร'    => $data['identity'],
            'รหัสผ่าน'           => str_repeat('•', min($pwLength, 10)) . ' (ตรวจสอบแล้ว ไม่แสดงรหัสผ่านจริง)',
            'บทบาททดสอบที่จับคู่' => $data['simulatedRole'],
        ];
    } elseif ($formType === 'product') {
        $rows = [
            'รูปแบบการส่งข้อมูล'   => $data['actionMode'],
            'ชื่อสินค้า'           => $data['title'],
            'ราคา (บาท)'         => $data['price'] . ' บาท',
            'หมวดหมู่'           => $data['category'],
            'รายละเอียดสินค้า'    => $data['description'],
            'จุดเด่นสินค้า'        => $data['highlights'] !== '' ? $data['highlights'] : '-',
            'วัสดุ / ส่วนประกอบ'  => $data['materials'] !== '' ? $data['materials'] : '-',
            'เบอร์โทรศัพท์ติดต่อ'  => $data['phone'],
            'LINE ID'            => $data['lineId'] !== '' ? $data['lineId'] : '-',
            'Facebook'           => $data['facebook'] !== '' ? $data['facebook'] : '-',
            'สถานะการแสดงผล'    => $data['status'],
        ];
    } elseif ($formType === 'address') {
        $rows = [
            'ชื่อ-นามสกุล ผู้รับ'   => $data['fullname'],
            'เบอร์โทรศัพท์ติดต่อ'  => $data['phone'],
            'ที่อยู่จัดส่ง'         => $data['detail'],
        ];
    }

    $html = '<div class="php-result-table">';
    foreach ($rows as $label => $value) {
        $html .= '<div class="php-result-row">';
        $html .= '<span class="php-result-label">' . e($label) . '</span>';
        $html .= '<span class="php-result-value">' . nl2br(e($value)) . '</span>';
        $html .= '</div>';
    }
    $html .= '</div>';

    return $html;
}

/**
 * ห่อหุ้มเนื้อหาเป็นหน้า HTML เต็ม (ใช้กรณีเปิดไฟล์ PHP โดยตรงหรือ Submit แบบไม่มี JS)
 */
function render_full_page(string $pageTitle, string $innerHtml): void
{
    ?>
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= e($pageTitle) ?> - แค็ตตาล็อกสินค้าชุมชน</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600;700;800&family=Sarabun:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/main.css">
  <link rel="stylesheet" href="../css/components.css">
  <link rel="stylesheet" href="../css/responsive.css">
</head>
<body>
  <div class="mobile-app-shell no-bottom-nav">
    <header class="app-header">
      <a href="../index.html#/home" class="btn-hamburger" aria-label="กลับหน้าแรก">←</a>
      <a href="../index.html#/home" class="brand-center-title">
        <span class="header-brand-text">สินค้าชุมชน (PHP)</span>
      </a>
      <div class="header-actions"></div>
    </header>

    <main id="app-content" style="padding: 1.25rem;">
      <div class="php-standalone-card">
        <span class="modal-badge">PHP Form Handler (Vanilla PHP)</span>
        <h1 style="font-size: 1.2rem; color: #2A1608; margin-bottom: 0.75rem;"><?= e($pageTitle) ?></h1>
        <?= $innerHtml ?>
        <div style="margin-top: 1.25rem; display: flex; gap: 0.5rem;">
          <a href="../index.html#/home" class="btn btn-primary btn-block">กลับไปหน้าแอปพลิเคชัน</a>
        </div>
      </div>
    </main>
  </div>
</body>
</html>
    <?php
}

// =========================================================================
// กรณีเปิดผ่าน GET โดยตรง (ยังไม่ได้ส่งข้อมูล POST)
// =========================================================================
if ($method !== 'POST') {
    $infoHtml = '
      <p style="margin-bottom: 0.75rem;">ไฟล์ <strong>php/form-handler.php</strong> ทำหน้าที่รับข้อมูลแบบ <code>POST</code> จากแบบฟอร์มในหน้าแอปพลิเคชัน</p>
      <div class="php-result-table">
        <div class="php-result-row">
          <span class="php-result-label">ฟอร์มที่รองรับ</span>
          <span class="php-result-value">register, login, product, address</span>
        </div>
        <div class="php-result-row">
          <span class="php-result-label">การตรวจสอบข้อมูล</span>
          <span class="php-result-value">ตรวจสอบฝั่ง Server ด้วย php/validators.php</span>
        </div>
        <div class="php-result-row">
          <span class="php-result-label">ฐานข้อมูล</span>
          <span class="php-result-value">ยังไม่ใช้ MySQL/Database (แสดงผลข้อมูลที่ส่งมาเท่านั้น)</span>
        </div>
      </div>
      <div class="prototype-alert-box">
        <span class="alert-icon">ℹ️</span>
        <div>กรุณากรอกและส่งข้อมูลผ่านแบบฟอร์มในหน้าหลักของแอปพลิเคชัน</div>
      </div>
    ';

    render_full_page('สถานะ PHP Form Handler', $infoHtml);
    exit;
}

// =========================================================================
// กรณีรับข้อมูล POST จากแบบฟอร์ม
// =========================================================================
$formLabels = [
    'register' => 'สมัครสมาชิกผู้ผลิต',
    'login'    => 'เข้าสู่ระบบ',
    'product'  => 'เพิ่ม / แก้ไขสินค้าชุมชน',
    'address'  => 'ข้อมูลที่อยู่จัดส่งสินค้า',
];

if (!array_key_exists($formType, $formLabels)) {
    http_response_code(400);
    $errorHtml = '
      <div class="php-error-box">
        <strong>ไม่พบประเภทแบบฟอร์มที่รองรับ (form_type: ' . e($formType !== '' ? $formType : 'ไม่ระบุ') . ')</strong>
      </div>
      <div class="prototype-alert-box">
        <span class="alert-icon">⚠️</span>
        <div>กรุณาส่งข้อมูลจากแบบฟอร์มที่กำหนดในแอปพลิเคชัน</div>
      </div>
    ';

    if ($responseMode === 'fragment') {
        echo $errorHtml;
    } else {
        render_full_page('คำขอไม่ถูกต้อง', $errorHtml);
    }
    exit;
}

// เรียกตัวตรวจสอบตามประเภทฟอร์ม
switch ($formType) {
    case 'register':
        $validation = validate_register_form($_POST);
        break;
    case 'login':
        $validation = validate_login_form($_POST);
        break;
    case 'product':
        $validation = validate_product_form($_POST);
        break;
    case 'address':
        $validation = validate_address_form($_POST);
        break;
}

$formTitle = $formLabels[$formType];

// หากตรวจสอบฝั่ง Server ไม่ผ่าน
if (!$validation['valid']) {
    http_response_code(422);

    $errorItemsHtml = '';
    foreach ($validation['errors'] as $errMsg) {
        $errorItemsHtml .= '<li>' . e($errMsg) . '</li>';
    }

    $innerHtml = '
      <div class="php-error-box">
        <p style="font-weight: 700; margin-bottom: 0.4rem;">❌ การตรวจสอบข้อมูลฝั่ง Server ไม่ผ่าน (' . e($formTitle) . ')</p>
        <ul class="php-error-list">' . $errorItemsHtml . '</ul>
      </div>
      <div class="prototype-alert-box">
        <span class="alert-icon">ℹ️</span>
        <div><strong>หมายเหตุ:</strong> ระบบตรวจสอบข้อมูลด้วย Vanilla PHP แล้ว แต่ยังไม่มีการบันทึกลงฐานข้อมูลจริง กรุณาแก้ไขข้อมูลให้ครบถ้วน</div>
      </div>
    ';

    if ($responseMode === 'fragment') {
        echo $innerHtml;
    } else {
        render_full_page('ข้อมูลไม่ถูกต้อง: ' . $formTitle, $innerHtml);
    }
    exit;
}

// หากตรวจสอบฝั่ง Server ผ่านครบถ้วน -> แสดงผลข้อมูลที่ผู้ใช้ส่งมา (Escape ด้วย e() / htmlspecialchars())
http_response_code(200);
$submittedTableHtml = build_submitted_rows_html($formType, $validation['data']);
$receivedAt = date('d/m/Y H:i:s');

$innerHtml = '
  <p style="margin-bottom: 0.65rem;">
    <strong>แบบฟอร์ม:</strong> ' . e($formTitle) . '<br>
    <span style="font-size: 0.8rem; color: #64748b;">รับข้อมูลโดย PHP Server เวลา: ' . e($receivedAt) . '</span>
  </p>
  <p style="font-weight: 700; color: #1f6f43; margin-bottom: 0.4rem;">ข้อมูลที่ผู้ใช้ส่งมา (ตรวจสอบแล้ว):</p>
  ' . $submittedTableHtml . '
  <div class="prototype-alert-box">
    <span class="alert-icon">ℹ️</span>
    <div>
      <strong>ข้อกำหนดโครงงาน (ยังไม่ใช้ฐานข้อมูล):</strong> ข้อมูลนี้ถูกรับและตรวจสอบความถูกต้องโดย PHP ฝั่ง Server เรียบร้อยแล้ว <em>แต่ยังไม่มีการบันทึกลง MySQL หรือฐานข้อมูลจริงอย่างถาวร</em>
    </div>
  </div>
';

if ($responseMode === 'fragment') {
    echo $innerHtml;
} else {
    render_full_page('ผลการส่งข้อมูล: ' . $formTitle, $innerHtml);
}
