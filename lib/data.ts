export const siteSettings = {
  brandAr: "خُمرة",
  brandEn: "Khumra",
  tagline: "حيث تلتقي القهوة بالأناقة",
  shortAbout:
    "مقهى مختص في قلب المدينة، يجمع بين دفء الأجواء الخارجية تحت الفوانيس وجودة القهوة المختصة. هنا نحتفي بكل رشفة، وكل حديث، وكل لحظة هدوء.",
  addressAr: "اشرفية صحنايا مقابل السندباد، دمشق",
  addressEn: "Ashrafieh, Sahnaya, opposite Sinbad, Damascus",
  hours: [
    { day: "يومياً", time: "٨:٠٠ ص — ١٢:٠٠ م" },
  ],
  hoursNote: "نفتح أبوابنا يومياً من الثامنة صباحاً حتى الثانية عشرة منتصف الليل",
  phone: "+963 000 000 000",
  whatsapp: "https://wa.me/963000000000",
  mapUrl: "https://maps.app.goo.gl/yqyot5gJBqnBV4BLA",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.6878765091515!2d36.2295069!3d33.4313809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1519210033a687e9%3A0xe460ba6599e59d9d!2z2K7Zj9mF2LHYqSDZg9in2YHZitip!5e0!3m2!1sar!2snl!4v1776375376619!5m2!1sar!2snl",
  socials: {
    instagram: "https://www.instagram.com/kumrah.1?igsh=MTR4aDcwcmNmc3hvMg==",
    whatsapp: "https://wa.me/963000000000",
  },
}

export type MenuItem = {
  name: string
  price?: string
  note?: string
}

export type MenuCategory = {
  id: string
  title: string
  subtitle?: string
  items: MenuItem[]
}

export const menu: MenuCategory[] = [
  {
    id: "hot",
    title: "القهوة الساخنة",
    subtitle: "Hot Coffee",
    items: [
      { name: "القهوة المقطرة V60", price: "٣٥٬٠٠٠" },
      { name: "لاتيه", price: "٢٧٬٠٠٠" },
      { name: "موكا", price: "٢٧٬٠٠٠" },
      { name: "اسبريسو", price: "١٠٬٠٠٠" },
      { name: "كابتشينو", price: "٢٧٬٠٠٠" },
      { name: "كورتادو", price: "٢٧٬٠٠٠" },
      { name: "فلات وايت", price: "٢٧٬٠٠٠" },
      { name: "قهوة اليوم", price: "٢٣٬٠٠٠" },
      { name: "سولتد كارميل", price: "٣٠٬٠٠٠" },
      { name: "سبانش لاتيه", price: "٣٠٬٠٠٠" },
      { name: "قهوة فرنسية", price: "٢٧٬٠٠٠" },
      { name: "هوت شوكلت", price: "٢٧٬٠٠٠" },
      { name: "دوبيو", price: "١٨٬٠٠٠" },
      { name: "مكياتو", price: "٣٠٬٠٠٠" },
    ],
  },
  {
    id: "cold",
    title: "القهوة الباردة",
    subtitle: "Cold Coffee",
    items: [
      { name: "القهوة المقطرة V60", price: "٣٥٬٠٠٠" },
      { name: "قهوة اليوم", price: "٢٧٬٠٠٠" },
      { name: "ايس سبانش لاتيه", price: "٣٨٬٠٠٠" },
      { name: "ايس كراميل مكياتو", price: "٣٨٬٠٠٠" },
      { name: "ايس سولتد كارميل", price: "٣٨٬٠٠٠" },
      { name: "ايس لوتس لاتيه", price: "٣٨٬٠٠٠" },
      { name: "ايس شيكن موكا", price: "٣٨٬٠٠٠" },
      { name: "ايس موكا", price: "٣٨٬٠٠٠" },
      { name: "ايس سبانش بستاشيو", price: "٣٨٬٠٠٠" },
      { name: "ايس امريكانو", price: "٣٠٬٠٠٠" },
      { name: "ايس لاتيه", price: "٣٠٬٠٠٠" },
    ],
  },
  {
    id: "drinks",
    title: "المشروبات الباردة",
    subtitle: "Cold Drinks",
    items: [
      { name: "سقنتشر خُمرة", price: "٣٥٬٠٠٠" },
      { name: "بلو بيري موهيتو", price: "٣٠٬٠٠٠" },
      { name: "باشن فروت موهيتو", price: "٣٠٬٠٠٠" },
      { name: "ستروبيري موهيتو", price: "٣٠٬٠٠٠" },
      { name: "ريدبول", price: "٢٥٬٠٠٠" },
      { name: "كركديه", price: "٣٥٬٠٠٠" },
    ],
  },
  {
    id: "desserts",
    title: "الحلا",
    subtitle: "Desserts",
    items: [
      { name: "كوكيز", note: "حسب التوفّر" },
      { name: "براونيز", note: "حسب التوفّر" },
      { name: "تشيز كيك توت", price: "١٨٬٠٠٠" },
      { name: "تشيز كيك مانجو", price: "١٨٬٠٠٠" },
      { name: "ترامسيو", price: "٢٨٬٠٠٠" },
      { name: "ميني بان كيك (١٠ قطع)", price: "٣٣٬٠٠٠" },
    ],
  },
]

export const trustPoints = [
  {
    title: "قهوة مختصة",
    description: "حبوب منتقاة وتحضير دقيق على يد باريستا متمرّس.",
    icon: "coffee",
  },
  {
    title: "أجواء دافئة",
    description: "ضوء فوانيس، موسيقى هادئة، ومساحة تدعوك للهدوء.",
    icon: "flame",
  },
  {
    title: "جلسات خارجية",
    description: "تراس مظلّل بين الأشجار، مثالي لصباحك أو أمسياتك.",
    icon: "trees",
  },
]

export const gallery = [
  {
    src: "/images/terrace.jpg",
    alt: "تراس مقهى خُمرة الخارجي مع الطاولات والفوانيس",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/latte-art.jpg",
    alt: "فنجان كابتشينو مع رسمة لاتيه",
    span: "",
  },
  {
    src: "/images/lanterns.jpg",
    alt: "فوانيس مضيئة على شجرة السرو",
    span: "",
  },
  {
    src: "/images/terrace-walkway.jpg",
    alt: "ممشى خشبي بين الطاولات داخل تراس المقهى",
    span: "col-span-2",
  },
  {
    src: "/images/pour-over.jpg",
    alt: "تحضير قهوة V60 بالتقطير",
    span: "col-span-2",
  },
  {
    src: "/images/dessert.jpg",
    alt: "حلويات ترامسيو وبراونيز بجانب فنجان اسبريسو",
    span: "",
  },
  {
    src: "/images/iced-drinks.jpg",
    alt: "مشروبات باردة على طاولة المقهى",
    span: "",
  },
]
