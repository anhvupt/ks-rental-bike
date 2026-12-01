# KS Rental Bike Đà Lạt

Bilingual (Vietnamese + English) landing page for **KS RENTAL BIKE - DALAT**, a motorbike and scooter rental shop at 37 Đường Thiện Ý, Xuân Hương, Đà Lạt.

- Vietnamese at `/`
- English at `/en`

This is a **live demo**. Verified shop facts (name, address, hours, phone, Google rating, Facebook) live in `src/data/shop.ts`. Sample rates, deposit notes, delivery, and Zalo/WhatsApp links are also centralized there and labelled in the UI until the owner confirms the official rate card.

## Stack

Next.js App Router, TypeScript, Tailwind CSS, Node 24.

```bash
npm install
npm run dev
npm run build
npm start
```

## Swap in real rates

Edit `src/data/shop.ts` only:

1. Replace `demo.ratesVnd` with the official daily rates.
2. Confirm or remove `demo.whatsappUrl` and `demo.zaloUrl`.
3. Set `demo.enabled` to `false` when every sample label should disappear.
