<?php
/**
 * php/validators.php
 * ฟังก์ชันช่วยความปลอดภัยและการตรวจสอบความถูกต้องของข้อมูลฝั่ง Server (Vanilla PHP)
 * - ยังไม่เชื่อมต่อ MySQL / Database
 * - ใช้ htmlspecialchars() ป้องกัน XSS เมื่อนำข้อมูลผู้ใช้มาแสดงผลใน HTML
 */

/**
 * แปลงข้อความให้ปลอดภัยก่อนแสดงใน HTML (ป้องกัน XSS)
 */
function e($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/**
 * ลบขีด (-) และช่องว่างออกจากเบอร์โทรศัพท์ก่อนตรวจสอบรูปแบบ
 */
function clean_phone(string $phone): string
{
    return preg_replace('/[-\s]/', '', trim($phone)) ?? '';
}

/**
 * หาความยาวข้อความภาษาไทย/UTF-8 อย่างถูกต้อง (รองรับกรณีไม่มี mbstring)
 */
function text_length(string $text): int
{
    if (function_exists('mb_strlen')) {
        return mb_strlen($text, 'UTF-8');
    }
    return strlen($text);
}

/**
 * แปลงรหัสหมวดหมู่เป็นชื่อภาษาไทย
 */
function get_category_label(string $categoryId): string
{
    $categories = [
        'food'        => 'ของกิน',
        'home'        => 'ของใช้ในบ้าน',
        'agriculture' => 'เกษตรกร',
        'textiles'    => 'ผ้าและเครื่องแต่งกาย',
        'community'   => 'ผลิตภัณฑ์ชุมชน',
        'others'      => 'อื่นๆ',
        'crafts'      => 'งานหัตถกรรมและจักสาน',
    ];

    return $categories[$categoryId] ?? $categoryId;
}

/**
 * 1. ตรวจสอบข้อมูลฟอร์มสมัครสมาชิกผู้ผลิต (form_type = register)
 */
function validate_register_form(array $post): array
{
    $errors = [];

    $fullname        = trim((string) ($post['fullname'] ?? ''));
    $shopName        = trim((string) ($post['shopName'] ?? ''));
    $rawPhone        = trim((string) ($post['phone'] ?? ''));
    $cleanedPhone    = clean_phone($rawPhone);
    $email           = trim((string) ($post['email'] ?? ''));
    $password        = (string) ($post['password'] ?? '');
    $confirmPassword = (string) ($post['confirmPassword'] ?? '');
    $agreeTerms      = !empty($post['agreeTerms']);

    if (text_length($fullname) < 3) {
        $errors[] = 'กรุณากรอกชื่อ-นามสกุลอย่างน้อย 3 ตัวอักษร';
    }

    if (text_length($shopName) < 3) {
        $errors[] = 'กรุณากรอกชื่อร้านหรือกลุ่มวิสาหกิจชุมชนอย่างน้อย 3 ตัวอักษร';
    }

    if ($cleanedPhone === '') {
        $errors[] = 'กรุณากรอกเบอร์โทรศัพท์สำหรับติดต่อลูกค้า';
    } elseif (!preg_match('/^0[0-9]{8,9}$/', $cleanedPhone)) {
        $errors[] = 'รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง (ต้องขึ้นต้นด้วย 0 และมี 9-10 หลัก เช่น 0812345678)';
    }

    if ($email === '') {
        $errors[] = 'กรุณากรอกอีเมล';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'รูปแบบอีเมลไม่ถูกต้อง (เช่น name@example.com)';
    }

    if (text_length($password) < 6) {
        $errors[] = 'รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร';
    }

    if ($confirmPassword === '') {
        $errors[] = 'กรุณายืนยันรหัสผ่าน';
    } elseif ($password !== $confirmPassword) {
        $errors[] = 'รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน';
    }

    if (!$agreeTerms) {
        $errors[] = 'กรุณายอมรับข้อกำหนดและเงื่อนไขการเผยแพร่ข้อมูลสินค้าชุมชน';
    }

    return [
        'valid'  => count($errors) === 0,
        'errors' => $errors,
        'data'   => [
            'fullname'   => $fullname,
            'shopName'   => $shopName,
            'phone'      => $rawPhone,
            'email'      => $email,
            'password'   => $password,
            'agreeTerms' => $agreeTerms,
        ],
    ];
}

/**
 * 2. ตรวจสอบข้อมูลฟอร์มเข้าสู่ระบบ (form_type = login)
 */
function validate_login_form(array $post): array
{
    $errors = [];

    $identity     = trim((string) ($post['identity'] ?? ''));
    $password     = (string) ($post['password'] ?? '');
    $cleanedPhone = clean_phone($identity);

    if ($identity === '') {
        $errors[] = 'กรุณากรอกอีเมลหรือเบอร์โทรศัพท์';
    } else {
        $isEmail = (bool) filter_var($identity, FILTER_VALIDATE_EMAIL);
        $isPhone = (bool) preg_match('/^0[0-9]{8,9}$/', $cleanedPhone);

        if (!$isEmail && !$isPhone) {
            $errors[] = 'กรุณากรอกอีเมล (เช่น user@example.com) หรือเบอร์โทรศัพท์ 9-10 หลักให้ถูกต้อง';
        }
    }

    if ($password === '') {
        $errors[] = 'กรุณากรอกรหัสผ่าน';
    } elseif (text_length($password) < 6) {
        $errors[] = 'รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร';
    }

    // ประเมินบทบาทจำลองจากข้อความที่ใช้เข้าสู่ระบบ (เพื่อสาธิตเท่านั้น ไม่ใช่ Auth จริง)
    $lowerIdentity = strtolower($identity);
    $simulatedRole = 'สมาชิกทั่วไป';
    if (strpos($lowerIdentity, 'admin') !== false) {
        $simulatedRole = 'ผู้ดูแลระบบ (Admin)';
    } elseif (strpos($lowerIdentity, 'producer') !== false || strpos($lowerIdentity, 'somsri') !== false) {
        $simulatedRole = 'ผู้ผลิตชุมชน';
    }

    return [
        'valid'  => count($errors) === 0,
        'errors' => $errors,
        'data'   => [
            'identity'      => $identity,
            'password'      => $password,
            'simulatedRole' => $simulatedRole,
        ],
    ];
}

/**
 * 3. ตรวจสอบข้อมูลฟอร์มเพิ่ม/แก้ไขสินค้า (form_type = product)
 */
function validate_product_form(array $post): array
{
    $errors = [];

    $actionMode  = trim((string) ($post['action_mode'] ?? 'create'));
    $productId   = trim((string) ($post['productId'] ?? ''));
    $title       = trim((string) ($post['title'] ?? ''));
    $priceRaw    = trim((string) ($post['price'] ?? ''));
    $categoryId  = trim((string) ($post['categoryId'] ?? ''));
    $description = trim((string) ($post['description'] ?? ''));
    $highlights  = trim((string) ($post['highlights'] ?? ''));
    $materials   = trim((string) ($post['materials'] ?? ''));
    $rawPhone    = trim((string) ($post['phone'] ?? ''));
    $cleanedPhone = clean_phone($rawPhone);
    $lineId      = trim((string) ($post['lineId'] ?? ''));
    $facebook    = trim((string) ($post['facebook'] ?? ''));
    $status      = trim((string) ($post['status'] ?? 'published'));
    $image       = trim((string) ($post['image'] ?? ''));

    if (text_length($title) < 3) {
        $errors[] = 'กรุณากรอกชื่อสินค้าอย่างน้อย 3 ตัวอักษร';
    }

    if ($priceRaw === '' || !is_numeric($priceRaw) || (float) $priceRaw <= 0) {
        $errors[] = 'กรุณาระบุราคาสินค้าเป็นตัวเลขที่มากกว่า 0 บาท';
    }

    $allowedCategories = ['food', 'home', 'agriculture', 'textiles', 'community', 'others', 'crafts'];
    if ($categoryId === '' || !in_array($categoryId, $allowedCategories, true)) {
        $errors[] = 'กรุณาเลือกหมวดหมู่สินค้าที่ถูกต้อง';
    }

    if (text_length($description) < 10) {
        $errors[] = 'กรุณากรอกรายละเอียดสินค้าอย่างน้อย 10 ตัวอักษร';
    }

    if ($rawPhone === '' || text_length($rawPhone) < 8 || !preg_match('/^0[0-9]{7,9}$/', $cleanedPhone)) {
        $errors[] = 'กรุณากรอกเบอร์โทรศัพท์ติดต่อที่ถูกต้อง (เช่น 081-234-5678)';
    }

    if (!in_array($status, ['published', 'draft'], true)) {
        $errors[] = 'สถานะการแสดงผลไม่ถูกต้อง';
    }

    if ($image !== '' && !filter_var($image, FILTER_VALIDATE_URL)) {
        $errors[] = 'รูปแบบ URL รูปภาพไม่ถูกต้อง';
    }

    return [
        'valid'  => count($errors) === 0,
        'errors' => $errors,
        'data'   => [
            'actionMode'  => $actionMode === 'edit' ? 'แก้ไขข้อมูลสินค้า' : 'เพิ่มสินค้าใหม่',
            'productId'   => $productId,
            'title'       => $title,
            'price'       => $priceRaw !== '' && is_numeric($priceRaw) ? number_format((float) $priceRaw, 2) : $priceRaw,
            'categoryId'  => $categoryId,
            'category'    => get_category_label($categoryId),
            'description' => $description,
            'highlights'  => $highlights,
            'materials'   => $materials,
            'phone'       => $rawPhone,
            'lineId'      => $lineId,
            'facebook'    => $facebook,
            'status'      => $status === 'draft' ? 'แบบร่าง (ยังไม่แสดง)' : 'เผยแพร่สู่แค็ตตาล็อก',
            'image'       => $image,
        ],
    ];
}

/**
 * 4. ตรวจสอบข้อมูลฟอร์มที่อยู่จัดส่ง (form_type = address)
 */
function validate_address_form(array $post): array
{
    $errors = [];

    $fullname     = trim((string) ($post['fullname'] ?? ''));
    $rawPhone     = trim((string) ($post['phone'] ?? ''));
    $cleanedPhone = clean_phone($rawPhone);
    $detail       = trim((string) ($post['detail'] ?? ''));

    if (text_length($fullname) < 3) {
        $errors[] = 'กรุณากรอกชื่อ-นามสกุลผู้รับอย่างน้อย 3 ตัวอักษร';
    }

    if ($cleanedPhone === '' || !preg_match('/^0[0-9]{8,9}$/', $cleanedPhone)) {
        $errors[] = 'กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง (เช่น 089-765-4321)';
    }

    if (text_length($detail) < 8) {
        $errors[] = 'กรุณากรอกที่อยู่จัดส่งโดยละเอียดอย่างน้อย 8 ตัวอักษร';
    }

    return [
        'valid'  => count($errors) === 0,
        'errors' => $errors,
        'data'   => [
            'fullname' => $fullname,
            'phone'    => $rawPhone,
            'detail'   => $detail,
        ],
    ];
}
