import { Wish, WeddingDetails } from '../types';

export const INITIAL_WEDDING_DETAILS: WeddingDetails = {
  coupleNames: "Wanwisa & Adisorn",
  thaiNames: "คุณ Wanwisa และคุณ Adisorn",
  date: "จันทร์ที่ 7 ธันวาคม 2569",
  location: "241 บ้านโคกสี หมู่ 16 ต.บ้านค้อ อ.เมือง จ.ขอนแก่น",
  schedules: [
    { time: "08.09 น.", title: "แห่ขันหมาก" },
    { time: "08.29 น.", title: "บายศรีสู่ขวัญและผูกข้อมือ" },
    { time: "09.09 น.", title: "รับประทานอาหาร" }
  ],
  themeColors: [
    { color: "#5D9CEC", name: "Sky Blue" },
    { color: "#8D6E63", name: "Warm Taupe" },
    { color: "#81C784", name: "Sage Green" },
    { color: "#D4AF37", name: "Champagne Gold" },
    { color: "#FFAB91", name: "Soft Coral" },
    { color: "#F48FB1", name: "Blush Pink" }
  ]
};

export const INITIAL_WISHES: Wish[] = [
  {
    id: "wish-1",
    sender: "Auntie May",
    relationship: "Family",
    message: "รักทั้งสองคนมากๆ (Love you both so much). Wishing you both a lifetime of happiness, harmony, and eternal joy!",
    photoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDV54Jw9QMT05V-NPPO_jlcCcXdMJ8tvAjmYKvPG10AtGDRU2hc1tFmSFnMPYq2Gfzo62flt0sv9Vfb746lM8mWv01sfQslCRdoVPAh_PPECdc3Bn97C4A1v3RHQhEbtUna3_xBVLNcIZbkFYhItxdl6iSAMmltOXfPIwfDsJzCPG1bIKBM1v1Gh_HZfMl1_OZZubeeuoiu-yRvyWa338dJ28ydkBvW23YF1aG2mCckce1y89wdXv50kw",
    createdAt: "10 mins ago",
    likes: 24,
    isPinned: true,
    avatarLetter: "A",
    avatarBgColor: "#FED65B"
  },
  {
    id: "wish-2",
    sender: "Natcha & Pawat",
    relationship: "Friends",
    message: "ขอให้ความรักของทั้งสองคนงดงามและเบ่งบานตลอดไป ยินดีด้วยมากๆ นะคะ! Wishing you a lifetime of joy and beautiful moments together.",
    photoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8KrCci9FhSFii2q9n4nEXFMCIHqU_o5z48mte6euFIKF7oLDvKdevUG7E9hwIkDlMmjqcRz3BmGvkrxg5e-W-zY375tfSduHtyQpoYFNkb1kqCMkQ-HrSiwGGsLNzMU8JTdKdauKc2ljWGS648uVw5iSVgJI_xjuWncj1y0Meyfwg_Wqo_hlLI-RNqOqgalJv2MQO1hazzubmGzAb1Aox4HeGvPgNtoI-LAnI4ZQHq6h0mgrSHIzGYA",
    createdAt: "2 mins ago",
    likes: 18,
    avatarLetter: "N",
    avatarBgColor: "#fce4ec"
  },
  {
    id: "wish-3",
    sender: "The Smiths",
    relationship: "Loved Ones",
    message: "To love, laughter, and a happily ever after. The most beautiful wedding for the most beautiful couple! Cheers to Wanwisa & Adisorn!",
    createdAt: "25 mins ago",
    likes: 31,
    avatarLetter: "S",
    avatarBgColor: "#e7e2db"
  },
  {
    id: "wish-4",
    sender: "Uncle Somchai & Family",
    relationship: "Family",
    message: "ขอให้คู่สมรสมีความสุข ครองคู่กันด้วยความเข้าใจและรอยยิ้มตลอดไปครับ ยินดีด้วยอย่างยิ่งจากครอบครัวลุงสมชาย",
    photoUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    createdAt: "45 mins ago",
    likes: 12,
    avatarLetter: "S",
    avatarBgColor: "#d7c1c8"
  },
  {
    id: "wish-5",
    sender: "Kanya & Teerapat",
    relationship: "Colleague",
    message: "Congratulations on your special day! So happy to celebrate this monumental milestone with both of you. Wishing you endless bliss!",
    photoUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    createdAt: "1 hour ago",
    likes: 15,
    avatarLetter: "K",
    avatarBgColor: "#FED65B"
  },
  {
    id: "wish-6",
    sender: "Best Friends Crew (KKU)",
    relationship: "VIP",
    message: "เพื่อนร่วมก๊วนขออวยพรให้แอดและหวานมีความสุขมากๆ รักกันหวานชื่นเหมือนชื่อ Wanwisa เลยน้า! รอดูตัวเล็กไวๆ ฮ่าๆ",
    photoUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    createdAt: "2 hours ago",
    likes: 42,
    isPinned: true,
    avatarLetter: "B",
    avatarBgColor: "#fce4ec"
  },
  {
    id: "wish-7",
    sender: "Preecha & Somsri",
    relationship: "Family",
    message: "ยินดีกับทั้งสองครอบครัวด้วยครับ ขอให้มีความสุข มีความเข้าใจ และรักกันยั่งยืนตลอดไป",
    createdAt: "3 hours ago",
    likes: 19,
    avatarLetter: "P",
    avatarBgColor: "#FFE088"
  },
  {
    id: "wish-8",
    sender: "Golf & Tangmo",
    relationship: "Friends",
    message: "Happy Wedding Day Wanwisa & Adisorn! May your love grow stronger with each passing day. So glad we could share this magic moment!",
    photoUrl: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
    createdAt: "4 hours ago",
    likes: 28,
    avatarLetter: "G",
    avatarBgColor: "#fce4ec"
  }
];

export const PRESET_BLESSINGS = [
  "ขอให้ทั้งคู่มีความสุข ครองรักกันยาวนานจนแก่เฒ่า ❤️",
  "Wishing you a lifetime of laughter, harmony, and infinite love!",
  "ขอให้ชีวิตคู่เต็มไปด้วยความเข้าใจ รอยยิ้ม และความอบอุ่นเสมอครับ",
  "To love, laughter, and a happily ever after! Congratulations! ✨",
  "ขอให้ความรักงดงาม เบ่งบาน และเป็นกำลังใจให้กันตลอดไปนะคะ 💕"
];
