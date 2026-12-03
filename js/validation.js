/**
 * validation.js
 * จัดการตรวจสอบความถูกต้องของแบบฟอร์ม (Form Validation)
 * และจัดการข้อความแจ้งเตือนโหมดสาธิต Frontend ตามข้อกำหนด
 * "ห้ามสร้างฟังก์ชันที่แสดงว่าบันทึกข้อมูลสำเร็จจริงหากยังไม่มี Backend"
 */

const Validator = {
  // กฎการตรวจสอบ (Regex Patterns)
  patterns: {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^0[0-9]{8,9}$/, // รองรับเบอร์โทรไทย 9-10 หลัก
    price: /^[0-9]+(\.[0-9]{1,2})?$/
  },

  /**
   * แสดงข้อผิดพลาดของฟิลด์
   */
  showFieldError(inputElement, message) {
    if (!inputElement) return;
    const formGroup = inputElement.closest(".form-group");
    if (formGroup) {
      formGroup.classList.add("has-error");
      let errorEl = formGroup.querySelector(".error-message");
      if (!errorEl) {
        errorEl = document.createElement("span");
        errorEl.className = "error-message";
        formGroup.appendChild(errorEl);
      }
      errorEl.textContent = message;
      errorEl.style.display = "block";
    }
  },

  /**
   * ล้างข้อผิดพลาดของฟิลด์
   */
  clearFieldError(inputElement) {
    if (!inputElement) return;
    const formGroup = inputElement.closest(".form-group");
    if (formGroup) {
      formGroup.classList.remove("has-error");
      const errorEl = formGroup.querySelector(".error-message");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.style.display = "none";
      }
    }
  },

  /**
   * ล้างข้อผิดพลาดทั้งหมดในฟอร์ม
   */
  clearAllErrors(formElement) {
    if (!formElement) return;
    formElement.querySelectorAll(".form-group").forEach((group) => {
      group.classList.remove("has-error");
      const errorEl = group.querySelector(".error-message");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.style.display = "none";
      }
    });
  },

  /**
   * ตรวจสอบฟอร์มสมัครสมาชิกผู้ผลิต (Screen 5)
   */
  validateRegister(formData) {
    const errors = {};

    // 1. ชื่อ-นามสกุล
    if (!formData.fullname || formData.fullname.trim().length < 3) {
      errors.fullname = "กรุณากรอกชื่อ-นามสกุลอย่างน้อย 3 ตัวอักษร";
    }

    // 2. ชื่อร้าน / กลุ่มชุมชน
    if (!formData.shopName || formData.shopName.trim().length < 3) {
      errors.shopName = "กรุณากรอกชื่อกลุ่มวิสาหกิจหรือชื่อร้าน";
    }

    // 3. เบอร์โทรศัพท์
    const cleanPhone = (formData.phone || "").replace(/[-\s]/g, "");
    if (!cleanPhone) {
      errors.phone = "กรุณากรอกเบอร์โทรศัพท์สำหรับติดต่อ";
    } else if (!this.patterns.phone.test(cleanPhone)) {
      errors.phone = "กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง (เช่น 0812345678)";
    }

    // 4. อีเมล
    if (!formData.email || !formData.email.trim()) {
      errors.email = "กรุณากรอกอีเมล";
    } else if (!this.patterns.email.test(formData.email.trim())) {
      errors.email = "รูปแบบอีเมลไม่ถูกต้อง (เช่น name@example.com)";
    }

    // 5. รหัสผ่าน
    if (!formData.password || formData.password.length < 6) {
      errors.password = "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร";
    }

    // 6. ยืนยันรหัสผ่าน
    if (!formData.confirmPassword) {
      errors.confirmPassword = "กรุณายืนยันรหัสผ่าน";
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "รหัสผ่านทั้งสองช่องไม่ตรงกัน";
    }

    // 7. ยอมรับเงื่อนไข
    if (!formData.agreeTerms) {
      errors.agreeTerms = "กรุณายอมรับเงื่อนไขการใช้บริการก่อนสมัคร";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors: errors
    };
  },

  /**
   * ตรวจสอบฟอร์มเข้าสู่ระบบ (Screen 6)
   */
  validateLogin(formData) {
    const errors = {};

    if (!formData.username || !formData.username.trim()) {
      errors.username = "กรุณากรอกชื่อผู้ใช้หรืออีเมล";
    }

    if (!formData.password || !formData.password.trim()) {
      errors.password = "กรุณากรอกรหัสผ่าน";
    } else if (formData.password.length < 4) {
      errors.password = "รหัสผ่านสั้นเกินไป";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors: errors
    };
  },

  /**
   * ตรวจสอบฟอร์มเพิ่ม/แก้ไขสินค้า (Screen 8)
   */
  validateProduct(formData) {
    const errors = {};

    // ชื่อสินค้า
    if (!formData.title || formData.title.trim().length < 3) {
      errors.title = "กรุณากรอกชื่อสินค้าอย่างน้อย 3 ตัวอักษร";
    }

    // ราคา
    const numPrice = parseFloat(formData.price);
    if (!formData.price || isNaN(numPrice) || numPrice <= 0) {
      errors.price = "กรุณาระบุราคาสินค้าที่มากกว่า 0 บาท";
    }

    // หมวดหมู่
    if (!formData.categoryId || formData.categoryId === "") {
      errors.categoryId = "กรุณาเลือกหมวดหมู่สินค้า";
    }

    // รายละเอียดสินค้า
    if (!formData.description || formData.description.trim().length < 10) {
      errors.description = "กรุณากรอกรายละเอียดสินค้าอย่างน้อย 10 ตัวอักษร";
    }

    // ช่องทางติดต่อ
    if (!formData.phone || formData.phone.trim().length < 8) {
      errors.phone = "กรุณากรอกเบอร์โทรหรือช่องทางติดต่อสำหรับลูกค้า";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors: errors
    };
  },

  /**
   * แสดงข้อความแจ้งเตือนข้อกำหนดโหมด Frontend Prototype
   * (ปฏิบัติตามข้อกำหนด: ห้ามสร้างฟังก์ชันที่แสดงว่าบันทึกข้อมูลสำเร็จจริงหากยังไม่มี Backend)
   */
  showNoBackendNotice(actionType, extraMsg = "") {
    const modal = document.getElementById("demo-notice-modal");
    if (!modal) return;

    const titleEl = document.getElementById("demo-modal-title");
    const descEl = document.getElementById("demo-modal-desc");
    const badgeEl = document.getElementById("demo-modal-badge");

    badgeEl.textContent = "โหมดสาธิต Frontend (ยังไม่มี Backend)";
    
    if (actionType === "login") {
      titleEl.textContent = "การจำลองการเข้าสู่ระบบ";
      descEl.innerHTML = `
        <p><strong>การตรวจสอบข้อมูล (Form Validation):</strong> ผ่านเกณฑ์ครบถ้วน</p>
        <div class="prototype-alert-box">
          <span class="alert-icon">ℹ️</span>
          <div>
            <strong>ข้อกำหนดโครงงาน:</strong> ระบบนี้เป็น Frontend Prototype ยังไม่มีการเชื่อมต่อกับระบบฐานข้อมูลหรือเซิร์ฟเวอร์ Backend จริง (ไม่มีการตรวจสอบรหัสผ่านจริงบนเซิร์ฟเวอร์)
          </div>
        </div>
        <p class="small-text">ระบบได้จำลองการเข้าสู่ระบบสำเร็จ และนำท่านเข้าสู่ระบบเรียบร้อยแล้ว</p>
      `;
    } else if (actionType === "register") {
      titleEl.textContent = "✓ ตรวจสอบข้อมูลสมัครสมาชิกถูกต้อง";
      descEl.innerHTML = `
        <p><strong>การตรวจสอบฟอร์ม (Form Validation):</strong> ผ่านเกณฑ์ครบถ้วน</p>
        <div class="prototype-alert-box">
          <span class="alert-icon">ℹ️</span>
          <div>
            <strong>ข้อกำหนดโครงงาน:</strong> ระบบนี้ยังไม่มีระบบ Backend (PHP/API) และฐานข้อมูล (Database)
            ข้อมูลที่ท่านกรอก <em>จึงไม่ได้ถูกบันทึกหรือส่งไปยังเซิร์ฟเวอร์จริง</em>
          </div>
        </div>
        <p class="small-text">ท่านสามารถทดสอบเข้าสู่ระบบผ่านปุ่ม "สลับบทบาทบัญชีทดสอบ" ได้ทันที</p>
      `;
    } else if (actionType === "product-save") {
      titleEl.textContent = "✓ ตรวจสอบข้อมูลสินค้าถูกต้อง";
      descEl.innerHTML = `
        <p><strong>การตรวจสอบข้อมูลสินค้า:</strong> ข้อมูลครบถ้วนตามข้อกำหนด</p>
        <div class="prototype-alert-box">
          <span class="alert-icon">ℹ️</span>
          <div>
            <strong>ข้อกำหนดโครงงาน:</strong> ระบบนี้ยังไม่ได้เชื่อมต่อ Backend/Database จริง 
            <em>ไม่มีการบันทึกข้อมูลสินค้าลงฐานข้อมูลถาวร</em> ข้อมูลจะถูกจำลองแสดงผลเฉพาะในหน่วยความจำเบราว์เซอร์ชั่วคราวเท่านั้น
          </div>
        </div>
        ${extraMsg ? `<p class="extra-info">${extraMsg}</p>` : ""}
      `;
    } else if (actionType === "product-delete") {
      titleEl.textContent = "การจำลองการลบสินค้า";
      descEl.innerHTML = `
        <div class="prototype-alert-box">
          <span class="alert-icon">ℹ️</span>
          <div>
            <strong>ข้อกำหนดโครงงาน:</strong> ลบสินค้าออกจากรายการจำลองในหน่วยความจำเบราว์เซอร์แล้ว (ยังไม่มีการส่งคำสั่งลบไปยังฐานข้อมูลจริง)
          </div>
        </div>
      `;
    } else if (actionType === "admin-action") {
      titleEl.textContent = "การจำลองการตรวจสอบโดยผู้ดูแล";
      descEl.innerHTML = `
        <p>สถานะของสินค้าได้รับการอัปเดตในหน่วยความจำจำลองแล้ว</p>
        <div class="prototype-alert-box">
          <span class="alert-icon">ℹ️</span>
          <div>
            <strong>ข้อกำหนดโครงงาน:</strong> ยังไม่มีระบบ Backend สำหรับจัดเก็บประวัติการตรวจสอบลงฐานข้อมูลจริง
          </div>
        </div>
      `;
    } else if (actionType === "profile-save") {
      titleEl.textContent = "✓ ตรวจสอบข้อมูลที่อยู่ถูกต้อง";
      descEl.innerHTML = `
        <p><strong>การตรวจสอบฟอร์ม (Form Validation):</strong> ผ่านเกณฑ์ครบถ้วน</p>
        <div class="prototype-alert-box">
          <span class="alert-icon">ℹ️</span>
          <div>
            <strong>ข้อกำหนดโครงงาน:</strong> ระบบนี้เป็น Frontend Prototype ยังไม่มีการเชื่อมต่อกับระบบฐานข้อมูลหรือเซิร์ฟเวอร์ Backend จริง ข้อมูลที่อยู่จัดส่ง <em>จึงไม่ได้ถูกบันทึกลงฐานข้อมูลจริง</em>
          </div>
        </div>
        ${extraMsg ? `<p class="extra-info">${extraMsg}</p>` : ""}
      `;
    } else if (actionType === "account-action") {
      titleEl.textContent = "การจำลองการจัดการบัญชีผู้ใช้";
      descEl.innerHTML = `
        <div class="prototype-alert-box">
          <span class="alert-icon">ℹ️</span>
          <div>
            <strong>ข้อกำหนดโครงงาน:</strong> ระบบนี้เป็นระบบต้นแบบแค็ตตาล็อกสินค้าชุมชน ยังไม่มีการจัดเก็บข้อมูลส่วนบุคคลหรือประวัติลงเซิร์ฟเวอร์ Backend จริง
          </div>
        </div>
        ${extraMsg ? `<p class="extra-info">${extraMsg}</p>` : ""}
      `;
    }

    modal.classList.add("is-visible");
  },

  /**
   * ส่งข้อมูลฟอร์มไปยัง PHP Form Handler (php/form-handler.php) ด้วย Fetch API
   * และนำผลลัพธ์ HTML ที่ PHP escape ด้วย htmlspecialchars() แล้วมาแสดงใน Modal
   */
  async submitToPhpHandler(formElement, options = {}) {
    if (!formElement) return;

    const modal = document.getElementById("demo-notice-modal");
    const titleEl = document.getElementById("demo-modal-title");
    const descEl = document.getElementById("demo-modal-desc");
    const badgeEl = document.getElementById("demo-modal-badge");

    const formData = new FormData(formElement);
    formData.set("response_mode", "fragment");

    const targetUrl = formElement.getAttribute("action") || "php/form-handler.php";

    try {
      const response = await fetch(targetUrl, {
        method: "POST",
        body: formData
      });
      const responseHtml = await response.text();

      if (modal && titleEl && descEl && badgeEl) {
        if (response.ok) {
          badgeEl.textContent = "ประมวลผลโดย PHP Server (ยังไม่ใช้ฐานข้อมูล)";
          titleEl.textContent = "✓ PHP รับและตรวจสอบข้อมูลเรียบร้อย";
        } else {
          badgeEl.textContent = "การตรวจสอบข้อมูลฝั่ง PHP Server";
          titleEl.textContent = "⚠️ พบข้อผิดพลาดจากฝั่ง Server";
        }
        descEl.innerHTML = responseHtml;
        modal.classList.add("is-visible");

        if (response.ok && typeof options.onModalClose === "function") {
          const modalCloseButtons = modal.querySelectorAll(".modal-close-btn");
          const handleClose = () => {
            options.onModalClose();
            modalCloseButtons.forEach((btn) => btn.removeEventListener("click", handleClose));
          };
          modalCloseButtons.forEach((btn) => btn.addEventListener("click", handleClose, { once: true }));
        }
      }
    } catch (err) {
      // กรณีเปิดผ่าน file:// หรือไม่ได้เปิด Apache ใน XAMPP
      if (modal && titleEl && descEl && badgeEl) {
        badgeEl.textContent = "ไม่สามารถเชื่อมต่อ PHP Server";
        titleEl.textContent = "⚠️ กรุณาเปิดผ่าน XAMPP (http://localhost)";
        descEl.innerHTML = `
          <div class="php-error-box">
            ไม่สามารถส่งข้อมูลไปยัง <code>php/form-handler.php</code> ได้
          </div>
          <div class="prototype-alert-box">
            <span class="alert-icon">ℹ️</span>
            <div>
              <strong>วิธีทดสอบ:</strong> กรุณานำโฟลเดอร์โปรเจคไปวางใน <code>htdocs</code> ของ XAMPP เปิด Apache แล้วเข้าผ่าน <code>http://localhost/...</code> (อย่าเปิดผ่าน <code>file://</code>)
            </div>
          </div>
        `;
        modal.classList.add("is-visible");
      }
    }
  }
};
