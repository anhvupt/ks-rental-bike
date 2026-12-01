import type { FleetId, Locale } from "./shop";

export type Copy = typeof vi;

const vi = {
  meta: {
    title: "Thuê xe máy Đà Lạt | KS Rental Bike",
    description:
      "Thuê xe máy Đà Lạt, thuê xe tay ga Đà Lạt và thuê xe 50cc Đà Lạt tại KS Rental Bike, 37 Đường Thiện Ý, Xuân Hương. Mở cửa 07:00–20:00 mỗi ngày. Gọi 0868 319 999.",
    ogAlt: "Người chạy xe tay ga trên đường thông sương mù ở Đà Lạt",
  },
  demoBanner:
    "Đây là bản demo. Giá, tiền cọc, phụ kiện đi kèm và liên kết Zalo/WhatsApp trên trang là số liệu tham khảo — chưa phải bảng giá chính thức của cửa hàng.",
  nav: {
    fleet: "Loại xe",
    how: "Cách thuê",
    rides: "Cung đường",
    location: "Cửa hàng",
    faq: "Câu hỏi thường gặp",
    call: "Gọi đặt xe",
    switchLabel: "English",
    switchCode: "EN",
    home: "Trang chủ",
  },
  hero: {
    eyebrow: "Thuê xe máy Đà Lạt",
    title: "Sáng còn sương, xe đã sẵn",
    lead: "Anh/chị cần xe ga đi trong phố, xe 50cc, hay xe côn lên đèo — gọi chúng tôi. Cửa hàng ở 37 Đường Thiện Ý, Xuân Hương, mở cửa 07:00–20:00 mỗi ngày.",
    ctaCall: "Gọi đặt xe",
    ctaFleet: "Xem loại xe",
    hours: "07:00 – 20:00, mở cả tuần",
    imageAlt: "Người chạy xe tay ga trên đường thông ướt, sương mù Đà Lạt — hình minh họa",
    imageNote: "Hình ảnh mang tính chất minh họa.",
  },
  trust: {
    rating: "4,9★ trên Google",
    reviews: "108 đánh giá",
    readReviews: "Đọc đánh giá trên Google",
    hours: "07:00 – 20:00 mỗi ngày",
    address: "37 Đường Thiện Ý, Xuân Hương",
    phone: "0868 319 999",
  },
  fleet: {
    eyebrow: "Bảng giá",
    title: "Chọn loại xe vừa lịch trình",
    lead: "Cửa hàng cho thuê xe ga, xe côn, xe số và xe 50cc. Giá dưới đây là số liệu tham khảo trên bản demo, chưa phải bảng giá chính thức — gọi chúng tôi để hỏi xe còn và giá thật trong ngày.",
    filterAll: "Tất cả",
    sampleLabel: "Giá tham khảo (demo)",
    perDay: "/ ngày",
    ask: "Hỏi xe này",
    filters: {
      scooter: "Xe ga",
      manual: "Xe côn",
      semiauto: "Xe số",
      cc50: "Xe 50cc",
    } satisfies Record<FleetId, string>,
    items: {
      scooter: {
        name: "Xe ga",
        blurb: "Đi phố, hồ, quán cà phê. Dễ điều khiển, hợp người mới.",
      },
      manual: {
        name: "Xe côn",
        blurb: "Lên đèo, đường rừng, đoạn dốc dài. Cần đã chạy côn.",
      },
      semiauto: {
        name: "Xe số",
        blurb: "Gọn, bền, hợp đi gần và đường hỗn hợp trong thành phố.",
      },
      cc50: {
        name: "Xe 50cc",
        blurb: "Xe nhẹ, thường không cần bằng lái. Nên đi trong phố, tránh đèo dài.",
      },
    } satisfies Record<FleetId, { name: string; blurb: string }>,
  },
  how: {
    eyebrow: "Thủ tục",
    title: "Thuê xe trong ba bước",
    steps: [
      {
        n: "01",
        title: "Gọi hoặc nhắn",
        body: "Anh/chị nói ngày thuê, loại xe, và đi một mình hay hai người.",
      },
      {
        n: "02",
        title: "Ra cửa hàng",
        body: "Chúng tôi ở 37 Đường Thiện Ý, Xuân Hương. Xem xe, chạy thử, rồi nhận xe.",
      },
      {
        n: "03",
        title: "Nhận xe rồi đi",
        body: "Giờ mở cửa 07:00–20:00. Cần nhận sớm hay trả muộn thì gọi trước.",
      },
    ],
    depositTitle: "Giấy tờ và cọc (demo)",
    deposit:
      "Trên bản demo, chúng tôi ghi nhận quy trình phổ biến: mang CMND/CCCD hoặc hộ chiếu, có thể cọc tiền mặt hoặc để lại bản sao giấy tờ. Đây chưa phải chính sách chính thức của cửa hàng — hỏi lại khi gọi.",
    gearTitle: "Đi kèm (demo)",
    gear: "Mũ bảo hiểm, giá đỡ điện thoại và áo mưa là những món cửa hàng thuê xe ở Đà Lạt thường cho kèm. Số lượng còn tùy xe — xác nhận với chúng tôi khi đặt.",
    deliveryTitle: "Giao xe (demo)",
    delivery:
      "Bản demo ghi nhận khả năng giao xe trong khu vực trung tâm. Phí và bán kính giao chưa được cửa hàng xác nhận.",
  },
  rides: {
    eyebrow: "Gợi ý chạy xe",
    title: "Ba cung đường quanh Đà Lạt",
    lead: "Đà Lạt dốc và hay sương, nhất là buổi chiều. Chọn xe có lực, bật đèn, và chừa thời gian về trước khi trời tối.",
    items: [
      {
        id: "ta-nung",
        name: "Đèo Tà Nung",
        body: "Cung đèo gần phố, nhiều khúc cua và tầng thông. Nên xe ga khỏe hoặc xe côn, đi chậm khi sương xuống.",
      },
      {
        id: "cau-dat",
        name: "Đồi chè Cầu Đất",
        body: "Ra ngoài thành phố, đường lên có dốc. Hợp xem bình minh, nhớ áo ấm.",
      },
      {
        id: "tuyen-lam",
        name: "Hồ Tuyền Lâm",
        body: "Lòng hồ và rừng thông, đường rộng hơn đèo. Xe ga hay xe 50cc vẫn ổn nếu không vào đường đất.",
      },
    ],
  },
  location: {
    eyebrow: "Vị trí",
    title: "Ghé cửa hàng trên Đường Thiện Ý",
    lead: "Đường Thiện Ý là phố ngắn ở khu Xuân Hương, hai đầu nối Huyền Trân Công Chúa. Anh/chị có thể gọi trước để chúng tôi chỉ đường vào cho dễ.",
    hoursLabel: "Giờ mở cửa",
    hours: "07:00 – 20:00, cả tuần",
    phoneLabel: "Điện thoại",
    directions: "Chỉ đường",
    facebook: "Facebook",
    mapTitle: "Bản đồ KS Rental Bike Đà Lạt",
  },
  faq: {
    eyebrow: "Giải đáp",
    title: "Câu hỏi thường gặp",
    items: [
      {
        q: "Thuê xe 50cc có cần bằng lái không?",
        a: "Xe dưới 50cc thường không cần bằng lái theo quy định hiện hành. Xe ga, xe số và xe côn thì cần bằng đúng hạng. Khi gọi, anh/chị hỏi rõ loại xe mình muốn thuê cho chắc.",
      },
      {
        q: "Trời mưa thì sao?",
        a: "Đà Lạt mưa và sương đến khá nhanh. Áo mưa có thể đi kèm tùy xe — đây là thông tin tham khảo trên bản demo. Gọi chúng tôi để hỏi chắc trước khi đi.",
      },
      {
        q: "Có lên được đèo Tà Nung, Cầu Đất không?",
        a: "Được, nhưng nên chọn xe có lực, nhất là đi hai người. Xe 50cc hợp hơn trong phố. Đi đèo thì bật đèn, tránh xuống dốc khi sương dày.",
      },
      {
        q: "Cần giấy tờ gì, có phải cọc không?",
        a: "Trên bản demo chúng tôi ghi quy trình phổ biến: mang CMND/CCCD hoặc hộ chiếu, có thể cọc hoặc để bản sao giấy tờ. Chính sách thật của cửa hàng sẽ được xác nhận khi anh/chị gọi.",
      },
      {
        q: "Cửa hàng mở cửa lúc nào?",
        a: "07:00 – 20:00 mỗi ngày, kể cả cuối tuần. Cần nhận xe sớm hoặc trả muộn thì gọi 0868 319 999 để hỏi.",
      },
    ],
  },
  footer: {
    tagline: "Thuê xe máy, xe tay ga ở Đà Lạt.",
    demo: "Bản demo — giá và điều khoản trên trang là số liệu tham khảo.",
    imageNote: "Hình ảnh mang tính chất minh họa.",
  },
  sticky: {
    call: "Gọi",
    zalo: "Zalo",
    zaloDemo: "Zalo (demo)",
    whatsapp: "WhatsApp",
    whatsappDemo: "WhatsApp (demo)",
  },
  notFound: {
    title: "Không tìm thấy trang này",
    lead: "Anh/chị vừa đi nhầm đường. Về trang chủ để thuê xe máy Đà Lạt, hoặc gọi chúng tôi.",
    cta: "Về trang chủ",
  },
};

const en: Copy = {
  meta: {
    title: "Motorbike rental in Da Lat | KS Rental Bike",
    description:
      "Motorbike rental and scooter rental in Da Lat, including 50cc bikes, from KS Rental Bike at 37 Thien Y Street, Xuan Huong. Open 07:00–20:00 every day. Call +84 868 319 999.",
    ogAlt: "A scooter rider on a misty pine road in Da Lat",
  },
  demoBanner:
    "This is a live demo. Rates, deposits, included gear and Zalo/WhatsApp links on this page are sample data — not the shop’s official price list.",
  nav: {
    fleet: "Fleet",
    how: "How to rent",
    rides: "Rides",
    location: "The shop",
    faq: "FAQ",
    call: "Call to book",
    switchLabel: "Tiếng Việt",
    switchCode: "VI",
    home: "Home",
  },
  hero: {
    eyebrow: "Motorbike rental in Da Lat",
    title: "The fog is still low. The bike is ready.",
    lead: "Scooters for town, 50cc bikes, and manuals for the passes. Our shop is at 37 Thien Y Street, Xuan Huong. Open 07:00–20:00 every day.",
    ctaCall: "Call to book",
    ctaFleet: "See the fleet",
    hours: "07:00 – 20:00, every day",
    imageAlt: "A scooter rider on a wet pine road in the Da Lat mist — illustrative",
    imageNote: "Images are illustrative.",
  },
  trust: {
    rating: "4.9★ on Google",
    reviews: "108 reviews",
    readReviews: "Read Google reviews",
    hours: "07:00 – 20:00 every day",
    address: "37 Thien Y Street, Xuan Huong",
    phone: "+84 868 319 999",
  },
  fleet: {
    eyebrow: "The fleet",
    title: "Pick the bike that fits the day",
    lead: "We rent scooters, manuals, semi-autos and 50cc bikes. The rates below are sample demo figures, not the shop’s official list — call us for today’s bikes and prices.",
    filterAll: "All",
    sampleLabel: "Sample demo rate",
    perDay: "/ day",
    ask: "Ask about this bike",
    filters: {
      scooter: "Scooters",
      manual: "Manual",
      semiauto: "Semi-auto",
      cc50: "50cc",
    },
    items: {
      scooter: {
        name: "Scooters",
        blurb: "For town, the lakes and café hops. Easy to ride if you are new to it.",
      },
      manual: {
        name: "Manual / clutch",
        blurb: "For the passes, forest roads and long climbs. You should already ride a clutch.",
      },
      semiauto: {
        name: "Semi-auto",
        blurb: "Compact and sturdy, a good fit for short hops and mixed city roads.",
      },
      cc50: {
        name: "50cc",
        blurb: "Light bikes that usually need no licence. Best around town, not on long passes.",
      },
    },
  },
  how: {
    eyebrow: "The process",
    title: "Renting takes three steps",
    steps: [
      {
        n: "01",
        title: "Call or message",
        body: "Tell us the dates, the kind of bike, and whether one or two of you are riding.",
      },
      {
        n: "02",
        title: "Come to the shop",
        body: "We’re at 37 Thien Y Street, Xuan Huong. Look over the bike, take a short test ride, then head out.",
      },
      {
        n: "03",
        title: "Ride out",
        body: "We’re open 07:00–20:00. If you need an early pickup or a late return, call first.",
      },
    ],
    depositTitle: "Papers and deposit (demo)",
    deposit:
      "On this demo we note a common practice in Da Lat: bring your ID card or passport; a cash deposit or a copy of your papers may be asked for. This is not yet the shop’s confirmed policy — please ask when you call.",
    gearTitle: "What’s included (demo)",
    gear: "A helmet, phone holder and raincoat are what Da Lat rental shops often send out with a bike. What you actually get depends on the bike — confirm with us when you book.",
    deliveryTitle: "Delivery (demo)",
    delivery:
      "This demo notes that hotel delivery in the centre may be possible. Fees and range have not been confirmed by the shop.",
  },
  rides: {
    eyebrow: "Where to ride",
    title: "Three rides around Da Lat",
    lead: "Da Lat is hilly and the mist comes in fast, especially in the afternoon. Take a bike with enough power, keep the headlight on, and leave time to get back before dark.",
    items: [
      {
        id: "ta-nung",
        name: "Ta Nung Pass",
        body: "A close pass with tight bends and pine stands. Take a stronger scooter or a manual, and slow down when the fog drops.",
      },
      {
        id: "cau-dat",
        name: "Cau Dat tea hills",
        body: "Out of town, with a climb on the way up. Good for sunrise — bring a warm layer.",
      },
      {
        id: "tuyen-lam",
        name: "Tuyen Lam Lake",
        body: "A wide lakeside road through the pines, gentler than the passes. A scooter or 50cc is fine if you stay off dirt tracks.",
      },
    ],
  },
  location: {
    eyebrow: "Find us",
    title: "The shop on Thien Y Street",
    lead: "Thien Y is a short street in Xuan Huong, with both ends joining Huyen Tran Cong Chua. Call ahead and we’ll talk you in.",
    hoursLabel: "Hours",
    hours: "07:00 – 20:00, every day",
    phoneLabel: "Phone",
    directions: "Directions",
    facebook: "Facebook",
    mapTitle: "Map of KS Rental Bike in Da Lat",
  },
  faq: {
    eyebrow: "Good to know",
    title: "Questions we hear often",
    items: [
      {
        q: "Do I need a licence for a 50cc bike?",
        a: "Bikes under 50cc usually do not need a licence under current rules. Scooters, semi-autos and manuals do need the right licence. When you call, ask us which bike you would be taking.",
      },
      {
        q: "What if it rains?",
        a: "Rain and mist come in quickly in Da Lat. A raincoat may come with the bike, depending on the model — that note is sample demo information. Call us to confirm before you set off.",
      },
      {
        q: "Can I ride Ta Nung Pass or Cau Dat?",
        a: "Yes, but take a bike with enough power, especially with a passenger. A 50cc is better around town. On the passes, keep the headlight on and avoid long descents in thick fog.",
      },
      {
        q: "What papers do I need, and is there a deposit?",
        a: "On this demo we describe a common practice: bring your ID card or passport; a deposit or a copy of your papers may be asked for. The shop will confirm the real policy when you call.",
      },
      {
        q: "When is the shop open?",
        a: "07:00 – 20:00 every day, including weekends. If you need an early pickup or a late return, call +84 868 319 999 and ask.",
      },
    ],
  },
  footer: {
    tagline: "Motorbike and scooter rental in Da Lat.",
    demo: "This is a demo — rates and terms on the page are sample data.",
    imageNote: "Images are illustrative.",
  },
  sticky: {
    call: "Call",
    zalo: "Zalo",
    zaloDemo: "Zalo (demo)",
    whatsapp: "WhatsApp",
    whatsappDemo: "WhatsApp (demo)",
  },
  notFound: {
    title: "This page isn’t here",
    lead: "You may have taken a wrong turn. Head home to rent a bike in Da Lat, or give us a call.",
    cta: "Back to the homepage",
  },
};

export const copy: Record<Locale, Copy> = { vi, en };

export function getCopy(locale: Locale): Copy {
  return copy[locale];
}
