/**
 * mock-data.js
 * ข้อมูลจำลองสำหรับระบบแค็ตตาล็อกสินค้าชุมชน (Frontend Prototype)
 * ใช้แทน Database ตามข้อกำหนดของโครงงาน
 */

const MOCK_DATA = {
  // ข้อมูลหมวดหมู่สินค้า 6 หมวดหลัก (ออกแบบตาม Mockup หน้าหมวดหมู่สินค้า)
  categories: [
    {
      id: "food",
      name: "ของกิน",
      description: "อาหารแปรรูป ขนมพื้นถิ่น ชา และของฝากชุมชน",
      icon: "basket",
      itemCount: 3,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "home",
      name: "ของใช้ในบ้าน",
      description: "เครื่องจักสาน เซรามิก เสื่อกก และของตกแต่งบ้าน",
      icon: "shopping-bag",
      itemCount: 3,
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "agriculture",
      name: "เกษตรกร",
      description: "ผลผลิตเกษตรอินทรีย์ ข้าวพันธุ์ GI และพืชพรรณท้องถิ่น",
      icon: "sprout",
      itemCount: 2,
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "textiles",
      name: "ผ้าและเครื่องแต่งกาย",
      description: "ผ้าย้อมครามธรรมชาติ ผ้าไหมมัดหมี่ และผ้าฝ้ายทอมือ",
      icon: "layers",
      itemCount: 2,
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "community",
      name: "ผลิตภัณฑ์ชุมชน",
      description: "สบู่ธรรมชาติ ยาดมสมุนไพร และงานหัตถศิลป์ OTOP",
      icon: "jar",
      itemCount: 3,
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "others",
      name: "อื่นๆ",
      description: "ของที่ระลึก ของขวัญ และผลิตภัณฑ์สร้างสรรค์ชุมชน",
      icon: "gift",
      itemCount: 2,
      image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=600&auto=format&fit=crop&q=80"
    }
  ],

  // ข้อมูลสินค้าชุมชน
  products: [
    {
      id: "prod-sample",
      title: "ชื่อสินค้า",
      price: 199,
      originalPrice: 250,
      discountPercent: 20,
      rating: 4.8,
      reviewsCount: 120,
      shortDescription: "รายละเอียดสินค้าโดยย่อ<br>คุณภาพดี คุ้มค่า",
      categoryId: "community",
      categoryName: "ผลิตภัณฑ์ชุมชน",
      producerId: "producer-1",
      producerName: "กลุ่มวิสาหกิจชุมชนหัตถกรรมพื้นบ้าน",
      communityName: "ศูนย์เรียนรู้และภูมิปัญญาท้องถิ่น",
      phone: "081-234-5678",
      lineId: "@community_shop",
      facebook: "สินค้าชุมชนของดีท้องถิ่น",
      isFeatured: true,
      status: "published",
      views: 120,
      image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&auto=format&fit=crop&q=80",
      description: "สินค้าชุมชนคัดสรรคุณภาพ ผลิตจากวัตถุดิบธรรมชาติในท้องถิ่น ผ่านกระบวนการผลิตด้วยความพิถีพิถันของกลุ่มแม่บ้านและช่างฝีมือชุมชน ช่วยสร้างรายได้หมุนเวียนสู่ครอบครัวในท้องถิ่น",
      highlights: ["วัตถุดิบจากธรรมชาติ 100%", "งานฝีมือประณีตโดยกลุ่มชุมชน", "ได้รับมาตรฐาน OTOP ชุมชน", "ปลอดภัย ไร้สารเคมีตกค้าง"],
      materials: "วัตถุดิบและพืชพรรณธรรมชาติในท้องถิ่น 100%",
      createdDate: "2026-11-15"
    },
    {
      id: "prod-1",
      title: "กระเป๋ากระจูดสานทรงช้อปปิ้ง ทะเลน้อย",
      price: 490,
      originalPrice: 590,
      discountPercent: 17,
      rating: 4.9,
      reviewsCount: 142,
      shortDescription: "กระเป๋ากระจูดแท้ สายหนังวัวแท้<br>จุของได้เยอะ ทนทาน รักษ์โลก",
      categoryId: "community",
      categoryName: "ผลิตภัณฑ์ชุมชน",
      producerId: "producer-1",
      producerName: "คุณสมศรี ไชยเสนา",
      communityName: "วิสาหกิจชุมชนหัตถกรรมกระจูดทะเลน้อย จ.พัทลุง",
      phone: "081-234-5678",
      lineId: "@kajood_talenoi",
      facebook: "กระจูดทะเลน้อยพัทลุง",
      isFeatured: true,
      status: "published", // published, pending, hidden
      views: 120,
      image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&auto=format&fit=crop&q=80",
      description: "กระเป๋าสานจากต้นกระจูดธรรมชาติ ทรงช้อปปิ้งจุของได้เยอะ สายหนังวัวแท้ แข็งแรงทนทาน ผ่านกรรมวิธีรมควันป้องกันเชื้อรา ปราศจากสารเคมี เป็นมิตรต่อสิ่งแวดล้อม",
      highlights: ["ผลิตจากกระจูดธรรมชาติ 100%", "สายหนังแท้รองรับน้ำหนักได้ 5 กก.", "ขนาด กว้าง 14 นิ้ว สูง 12 นิ้ว ก้นกว้าง 5 นิ้ว", "ฝีมือชาวบ้านชุมชนทะเลน้อย"],
      materials: "ต้นกระจูดธรรมชาติ, หนังวัวแท้, ด้ายคอตตอนเคลือบเทียน",
      createdDate: "2026-10-15"
    },
    {
      id: "prod-2",
      title: "ผ้าครามทอมือย้อมธรรมชาติ ลายเกล็ดปลา",
      price: 1250,
      categoryId: "textiles",
      categoryName: "เสื้อผ้าและผ้าทอ",
      producerId: "producer-2",
      producerName: "คุณพิมลวรรณ สุวรรณโคตร",
      communityName: "กลุ่มทอผ้าย้อมครามบ้านเชิงดอย จ.สกลนคร",
      phone: "089-876-5432",
      lineId: "@kram_doy",
      facebook: "ครามแท้เชิงดอย สกลนคร",
      isFeatured: true,
      status: "published",
      views: 85,
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&auto=format&fit=crop&q=80",
      description: "ผ้าครามทอมือลายโบราณ ย้อมด้วยเนื้อครามแท้จากธรรมชาติ 100% กลิ่นหอมสะอาด ไม่ระคายเคืองผิว เนื้อผ้านุ่มระบายอากาศได้ดีเยี่ยม เหมาะสำหรับตัดเสื้อหรือคลุมไหล่",
      highlights: ["ย้อมครามธรรมชาติแท้ 100%", "ทอมือ 2 ตะกอ เนื้อนุ่มทิ้งตัวสวย", "ขนาด 1 x 2 เมตร", "สีไม่ตก ผ่านการแช่น้ำโคลนและน้ำหมักชีวภาพ"],
      materials: "เส้นใยฝ้ายอินทรีย์ 100%, น้ำครามหมักธรรมชาติ",
      createdDate: "2026-10-18"
    },
    {
      id: "prod-3",
      title: "ชาอัสสัมอินทรีย์ยอดดอย ป่าต้นน้ำวาวี",
      price: 250,
      categoryId: "food",
      categoryName: "อาหารและเครื่องดื่ม",
      producerId: "producer-3",
      producerName: "คุณอาทิตย์ ปะหลี่",
      communityName: "วิสาหกิจชุมชนชาดอยวาวี จ.เชียงราย",
      phone: "086-345-6789",
      lineId: "@wawee_tea",
      facebook: "ยอดชาดอยวาวีอินทรีย์",
      isFeatured: true,
      status: "published",
      views: 92,
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&auto=format&fit=crop&q=80",
      description: "ใบชาอัสสัมป่าอายุร้อยปี เก็บจากดอยสูงกว่าระดับน้ำทะเล 1,200 เมตร ผ่านการคั่วด้วยกระทะดินเผาโบราณ ให้รสชาติเข้มข้น หอมละมุน ชุ่มคอ สดชื่น มีสารต้านอนุมูลอิสระสูง",
      highlights: ["ชาจากต้นชาป่าอินทรีย์ ไม่ใช้สารเคมี", "กระบวนการคั่วโบราณแบบดั้งเดิม", "บรรจุ 100 กรัม ชงได้กว่า 40 แก้ว", "ได้รับมาตรฐานเกษตรอินทรีย์ มกท."],
      materials: "ยอดใบชาอัสสัมป่าอินทรีย์ 100%",
      createdDate: "2026-10-20"
    },
    {
      id: "prod-4",
      title: "สบู่ขมิ้นชันน้ำผึ้งป่าแท้ สกัดเย็น",
      price: 85,
      categoryId: "community",
      categoryName: "ผลิตภัณฑ์ชุมชน",
      producerId: "producer-1",
      producerName: "คุณสมศรี ไชยเสนา",
      communityName: "วิสาหกิจชุมชนหัตถกรรมกระจูดและสมุนไพรพัทลุง",
      phone: "081-234-5678",
      lineId: "@kajood_talenoi",
      facebook: "สมุนไพรชุมชนพัทลุง",
      isFeatured: true,
      status: "published",
      views: 74,
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&auto=format&fit=crop&q=80",
      description: "สบู่ทำมือจากน้ำมันมะพร้าวสกัดเย็น ผสมผสานขมิ้นชันปลอดสารพิษและน้ำผึ้งป่าธรรมชาติ ช่วยทำความสะอาดผิวอย่างอ่อนโยน ลดสิวอักเสบ บำรุงผิวให้เนียนนุ่มกระจ่างใส",
      highlights: ["ใช้น้ำมันมะพร้าวสกัดเย็นบริสุทธิ์", "ขมิ้นชันอินทรีย์และน้ำผึ้งป่าแท้", "ปราศจากสาร SLS, พาราเบน และน้ำหอมสังเคราะห์", "น้ำหนักสุทธิ 100 กรัม"],
      materials: "น้ำมันมะพร้าวสกัดเย็น, สารสกัดขมิ้นชัน, น้ำผึ้งป่าเดือนห้า, น้ำมันรำข้าว",
      createdDate: "2026-10-25"
    },
    {
      id: "prod-5",
      title: "กล้วยตากพลังงานแสงอาทิตย์ พาราโบลาโดม",
      price: 120,
      categoryId: "food",
      categoryName: "อาหารและเครื่องดื่ม",
      producerId: "producer-4",
      producerName: "คุณแม่สำราญ พวงทอง",
      communityName: "กลุ่มแปรรูปกล้วยน้ำว้าบางกระทุ่ม จ.พิษณุโลก",
      phone: "082-999-1234",
      lineId: "@bangkrathum_banana",
      facebook: "กล้วยตากแม่สำราญบางกระทุ่ม",
      isFeatured: false,
      status: "published",
      views: 110,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80",
      description: "กล้วยน้ำว้าพันธุ์มะลิอ่องแท้ ตากในพาราโบลาโดมพลังงานแสงอาทิตย์ สะอาด ปลอดฝุ่นและแมลง หวานธรรมชาติ 100% ไม่เติมน้ำตาลหรือน้ำผึ้ง เนื้อนุ่มหนึบ เคี้ยวเพลิน",
      highlights: ["กล้วยน้ำว้าพันธุ์มะลิอ่อง 100%", "ตากในพาราโบลาโดมปิดมิดชิดถูกสุขลักษณะ", "ไม่ใส่น้ำตาล ไม่ใส่วัตถุกันเสีย", "กล่องละ 500 กรัม ซีลสุญญากาศ"],
      materials: "กล้วยน้ำว้าพันธุ์มะลิอ่องสุกธรรมชาติ 100%",
      createdDate: "2026-11-01"
    },
    {
      id: "prod-6",
      title: "เสื่อกกทอมือพับได้ ลายมัดหมี่โบราณ",
      price: 650,
      categoryId: "crafts",
      categoryName: "งานหัตถกรรมจักสาน",
      producerId: "producer-5",
      producerName: "คุณป้ามาลี สมบูรณ์",
      communityName: "กลุ่มทอเสื่อกกบ้านเสม็ดงาม จ.จันทบุรี",
      phone: "083-456-7890",
      lineId: "@samedngam_mat",
      facebook: "เสื่อกกเสม็ดงามแท้",
      isFeatured: false,
      status: "published",
      views: 64,
      image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&auto=format&fit=crop&q=80",
      description: "เสื่อกกจันทบูรทอมือ เส้นกกเหนียวนุ่ม ลายทอประณีต พับเก็บเป็นกระเป๋าได้ พกพาสะดวก นอนสบาย เย็นสบายตัว ไม่เก็บฝุ่น ทำความสะอาดง่าย",
      highlights: ["ต้นกกจันทบูรแท้ เส้นเหนียวนุ่ม ไม่หักง่าย", "พับเก็บได้ มีหูหิ้วพกพาสะดวก", "ขนาด 90 x 180 ซม. (สำหรับ 1-2 คน)", "ย้อมสีธรรมชาติจากเปลือกไม้"],
      materials: "ต้นกกจันทบูร, เชือกไนลอนเหนียวพิเศษ, ผ้ากุ๊นขอบ",
      createdDate: "2026-11-02"
    },
    {
      id: "prod-7",
      title: "แจกันเซรามิกศิลาดล สันกำแพง เคลือบเขียวไข่กา",
      price: 890,
      categoryId: "home",
      categoryName: "ของใช้และของตกแต่ง",
      producerId: "producer-6",
      producerName: "ช่างคำปัน อินถา",
      communityName: "ศิลาดลหัตถศิลป์สันกำแพง จ.เชียงใหม่",
      phone: "085-111-2233",
      lineId: "@celadon_skp",
      facebook: "ศิลาดลล้านนาสันกำแพง",
      isFeatured: false,
      status: "published",
      views: 45,
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80",
      description: "งานปั้นดินดำเคลือบขี้เถ้าธรรมชาติ ลวดลายแตกลายงาอันเป็นเอกลักษณ์ของศิลาดล เผาด้วยความร้อนสูงกว่า 1,260 องศาเซลเซียส เหมาะสำหรับตกแต่งห้องรับแขกและสำนักงาน",
      highlights: ["เทคนิคศิลาดลโบราณสืบทอดกว่า 700 ปี", "เคลือบสีเขียวไข่กาแตกลายงาธรรมชาติ", "ความสูง 8 นิ้ว ฐานกว้าง 4 นิ้ว", "ทนทาน แข็งแกร่ง ไม่ซึมน้ำ"],
      materials: "ดินเหนียวดำสันกำแพง, น้ำเคลือบขี้เถ้าไม้มะเกลือ",
      createdDate: "2026-11-04"
    },
    {
      id: "prod-8",
      title: "ยาดมสมุนไพรหมัก 9 ชนิด ตำรับเรือนหมอยา",
      price: 59,
      categoryId: "community",
      categoryName: "ผลิตภัณฑ์ชุมชน",
      producerId: "producer-1",
      producerName: "คุณสมศรี ไชยเสนา",
      communityName: "วิสาหกิจชุมชนหัตถกรรมกระจูดและสมุนไพรพัทลุง",
      phone: "081-234-5678",
      lineId: "@kajood_talenoi",
      facebook: "สมุนไพรชุมชนพัทลุง",
      isFeatured: false,
      status: "published",
      views: 88,
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80",
      description: "ยาดมสมุนไพรไทยแท้ หมักบ่มเครื่องเทศ 9 ชนิด นานกว่า 6 เดือน ผสานน้ำมันหอมระเหยเปปเปอร์มินต์และยูคาลิปตัส กลิ่นหอมเย็นลึก ช่วยผ่อนคลาย บรรเทาอาการวิงเวียนศีรษะ",
      highlights: ["เครื่องเทศไทย 9 ชนิดหมักธรรมชาตินาน 6 เดือน", "กลิ่นหอมเย็น ชื่นใจ ไม่แสบจมูก", "ตลับพกพาดีไซน์ร่วมสมัย ใช้งานได้นาน 6-8 เดือน", "กระตุ้นความสดชื่น บรรเทาหวัดคัดจมูก"],
      materials: "กานพลู, ดอกจันทน์, กระวาน, พิมเสน, การบูร, เกล็ดสะระแหน่",
      createdDate: "2026-11-05"
    },
    {
      id: "prod-9",
      title: "ผ้าไหมมัดหมี่ลายสร้อยดอกหมาก ย้อมสีธรรมชาติ",
      price: 2500,
      categoryId: "textiles",
      categoryName: "ผ้าและเครื่องแต่งกาย",
      producerId: "producer-7",
      producerName: "คุณยายทองใบ ทับทิม",
      communityName: "กลุ่มทอผ้าไหมบ้านดอนข่า จ.ขอนแก่น",
      phone: "084-555-6677",
      lineId: "@khonkaen_silk",
      facebook: "ไหมมัดหมี่บ้านดอนข่า",
      isFeatured: false,
      status: "published",
      views: 52,
      image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=800&auto=format&fit=crop&q=80",
      description: "ผ้าไหมมัดหมี่ลายโบราณประจำจังหวัดขอนแก่น ทอด้วยไหมสาวมือเส้นเล็กละเอียด ย้อมด้วยสีธรรมชาติจากเปลือกประดู่และแก่นขนุน นุ่มพริ้ว มีมิติแวววาว",
      highlights: ["ไหมแท้สาวมือ 100%", "ลายสร้อยดอกหมากเอกลักษณ์มรดกภูมิปัญญา", "ขนาด 1 x 2 เมตร สำหรับตัดผ้านุ่ง", "แถมน้ำยาซักไหมสูตรอ่อนโยน"],
      materials: "เส้นไหมไทยพื้นบ้าน 100%, สีธรรมชาติ",
      createdDate: "2026-11-06"
    },
    {
      id: "prod-10",
      title: "ข้าวหอมมะลิทุ่งกุลาร้องไห้ ปลอดสารพิษ บรรจุสุญญากาศ",
      price: 180,
      categoryId: "agriculture",
      categoryName: "เกษตรกร",
      producerId: "producer-8",
      producerName: "นายทองดี มีชัย",
      communityName: "สหกรณ์การเกษตรอินทรีย์ทุ่งกุลาร้องไห้ จ.ร้อยเอ็ด",
      phone: "087-888-9900",
      lineId: "@thungkula_rice",
      facebook: "ข้าวหอมทุ่งกุลาแท้",
      isFeatured: false,
      status: "published",
      views: 70,
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&auto=format&fit=crop&q=80",
      description: "ข้าวหอมมะลิ 105 แท้จากแหล่งปลูกสิ่งบ่งชี้ทางภูมิศาสตร์ (GI) ทุ่งกุลาร้องไห้ เมล็ดข้าวยาวขาวใส หุงสุกนุ่มเหนียว มีกลิ่นหอมใบเตยอันเป็นเอกลักษณ์",
      highlights: ["ตราสัญลักษณ์ GI ทุ่งกุลาร้องไห้", "ปลูกแบบเกษตรอินทรีย์ ปลอดสารเคมี 100%", "บรรจุถุงสุญญากาศ 2 กิโลกรัม รักษาความสดใหม่", "เก็บเกี่ยวข้าวใหม่ฤดูกาลล่าสุด"],
      materials: "ข้าวสารขาวหอมมะลิ 105 คัดพิเศษ 100%",
      createdDate: "2026-11-07"
    },
    // สินค้ารอการตรวจสอบ (สำหรับ Admin ดูแลระบบ)
    {
      id: "prod-pending-1",
      title: "น้ำมันมะพร้าวสกัดเย็นบริสุทธิ์ เกาะสมุย",
      price: 160,
      categoryId: "community",
      categoryName: "ผลิตภัณฑ์ชุมชน",
      producerId: "producer-9",
      producerName: "คุณวิเชียร สมุยทอง",
      communityName: "กลุ่มชาวสวนมะพร้าวอินทรีย์อ่างทอง เกาะสมุย จ.สุราษฎร์ธานี",
      phone: "089-111-3344",
      lineId: "@samui_coconutoil",
      facebook: "น้ำมันมะพร้าวสมุยแท้",
      isFeatured: false,
      status: "pending", // รอการตรวจสอบ
      views: 12,
      image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=800&auto=format&fit=crop&q=80",
      description: "น้ำมันมะพร้าวบริสุทธิ์ 100% สกัดด้วยวิธีเหวี่ยงสกัดเย็น ไม่ผ่านความร้อน กลิ่นหอมมะพร้าวธรรมชาติ ใช้รับประทานเพื่อสุขภาพ หรือทาบำรุงผิวพรรณและเส้นผม",
      highlights: ["มะพร้าวอินทรีย์จากเกาะสมุย", "วิธีสกัดเย็นเหวี่ยงความเร็วสูง", "ขวดแก้ว 250 มล."],
      materials: "เนื้อมะพร้าวสดอินทรีย์ 100%",
      createdDate: "2026-11-10"
    },
    {
      id: "prod-pending-2",
      title: "โคมไฟไม้ไผ่สาน มินิมอลทรงรังนก",
      price: 450,
      categoryId: "home",
      categoryName: "ของใช้และของตกแต่ง",
      producerId: "producer-10",
      producerName: "ช่างบุญช่วย ไม้สาน",
      communityName: "กลุ่มหัตถกรรมจักสานไม้ไผ่บ้านปง จ.ลำปาง",
      phone: "081-777-6655",
      lineId: "@lampang_bamboo",
      facebook: "โคมไฟไม้ไผ่บ้านปง",
      isFeatured: false,
      status: "pending", // รอการตรวจสอบ
      views: 8,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80",
      description: "โคมไฟแขวนเพดาน ผลิตจากไม้ไผ่ซางคัดพิเศษ สานด้วยมืออย่างละเอียด ให้แสงเงาอบอุ่น เพิ่มบรรยากาศสไตล์คาเฟ่หรือรีสอร์ทธรรมชาติ",
      highlights: ["ไม้ไผ่แช่น้ำส้มควันไม้กันมอด", "ขนาดเส้นผ่านศูนย์กลาง 30 ซม.", "พร้อมขั้วหลอดไฟ E27 และสายไฟยาว 1.2 เมตร"],
      materials: "ไม้ไผ่ซางธรรมชาติ, ขั้วหลอดไฟมาตรฐาน มอก.",
      createdDate: "2026-11-12"
    }
  ],

  // ข้อมูลสถิติสำหรับผู้ผลิต (Producer Analytics)
  analytics: {
    totalViews: 250,
    timeframes: {
      "7d": {
        total: 58,
        label: "7 วันที่ผ่านมา",
        dataPoints: [
          { day: "จันทร์", count: 6 },
          { day: "อังคาร", count: 9 },
          { day: "พุธ", count: 7 },
          { day: "พฤหัส", count: 12 },
          { day: "ศุกร์", count: 8 },
          { day: "เสาร์", count: 10 },
          { day: "อาทิตย์", count: 6 }
        ]
      },
      "30d": {
        total: 185,
        label: "30 วันที่ผ่านมา",
        dataPoints: [
          { day: "สัปดาห์ 1", count: 35 },
          { day: "สัปดาห์ 2", count: 48 },
          { day: "สัปดาห์ 3", count: 52 },
          { day: "สัปดาห์ 4", count: 50 }
        ]
      },
      "all": {
        total: 250,
        label: "ตั้งแต่เริ่มเปิดระบบ",
        dataPoints: [
          { day: "ส.ค.", count: 40 },
          { day: "ก.ย.", count: 65 },
          { day: "ต.ค.", count: 85 },
          { day: "พ.ย.", count: 60 }
        ]
      }
    },
    topProducts: [
      { id: "prod-1", title: "กระเป๋ากระจูดสานทรงช้อปปิ้ง ทะเลน้อย", views: 120, percentage: 48 },
      { id: "prod-4", title: "สบู่ขมิ้นชันน้ำผึ้งป่าแท้ สกัดเย็น", views: 74, percentage: 30 },
      { id: "prod-8", title: "ยาดมสมุนไพรหมัก 9 ชนิด ตำรับเรือนหมอยา", views: 56, percentage: 22 }
    ]
  },

  // ข้อมูลผู้ใช้จำลอง (Demo Users)
  demoUsers: {
    member: {
      id: "member-1",
      name: "รัตติกาล ไตรระเบียบ",
      email: "rattikan@gmail.com",
      role: "member",
      phone: "089-765-4321",
      address: "123/45 หมู่ 3 ต.ทะเลน้อย อ.ควนขนุน จ.พัทลุง 93150"
    },
    producer: {
      id: "producer-1",
      name: "คุณสมศรี ไชยเสนา",
      shopName: "วิสาหกิจชุมชนหัตถกรรมกระจูดทะเลน้อย",
      phone: "081-234-5678",
      email: "producer@example.com",
      role: "producer"
    },
    admin: {
      id: "admin-1",
      name: "เจ้าหน้าที่ผู้ดูแลระบบชุมชน",
      email: "admin@example.com",
      role: "admin"
    }
  }
};
