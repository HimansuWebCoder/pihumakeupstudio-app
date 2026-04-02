export const services = [
  // ── MAKEUP ──────────────────────────────────────────────────
  {
    id: "1",
    title: "Bridal & Reception Makeup",
    category: "Makeup",
    image: "https://pihumakeupstudio.com/images/bridal1.webp",
    desc: "A complete bridal package including trials, day-of glam, and touch-ups to keep you flawless from mandap to vidai",
    price: "₹10,000",
    duration: "2-4Hrs",
    subServices: [
      { name: "Classic Bridal Makeup", price: "₹10,000", duration: "90 min" },
      { name: "HD Bridal Makeup", price: "₹12,000", duration: "90 min" },
      { name: "HD Pro Bridal Makeup", price: "₹14,000", duration: "75 min" },
      { name: "Airbrush Bridal Makeup", price: "₹16,000", duration: "120 min" },
      {
        name: "HD Airbrush Bridal Makeup",
        price: "₹18,000",
        duration: "150 min",
      },
      {
        name: "PM Signature Bridal Makeup",
        price: "₹20,000",
        duration: "120 min",
      },
      {
        name: "Pre-Bridal Service",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Basic Pre-Bridal Package",
            price: "₹5,000",
            duration: "120 min",
            includedItems: [
              "Facial",
              "D-Tan",
              "Threading",
              "Waxing (Full Hand / Half Leg & Under Arms)",
              "Pedicure / Manicure",
              "Hair Spa",
            ],
          },
          {
            name: "Mid-Bridal Package",
            price: "₹9,500",
            duration: "150 min",
            includedItems: [
              "Facial",
              "D-Tan",
              "Threading",
              "Waxing (Full Hand / Half Leg & Under Arms)",
              "Pedicure / Manicure",
              "Hair Spa",
              "Body Polishing",
            ],
          },
          {
            name: "Premium-Bridal Package",
            price: "₹11,500",
            duration: "180 min",
            includedItems: [
              "Facial",
              "D-Tan",
              "Threading",
              "Waxing (Full Hand / Half Leg & Under Arms)",
              "Pedicure / Manicure",
              "Hair Spa",
              "Body Polishing",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "2",
    title: "Haldi, Sangit & Mehendi Makeup",
    category: "Makeup",
    image: "https://pihumakeupstudio.com/images/hd-makeup.webp",
    desc: "A vibrant and occasion-ready makeup service for haldi, sangeet, and mehendi, designed to complement each celebration with fresh, radiant looks that stay flawless through every ritual, dance, and candid moment.",
    price: "₹3,000",
    duration: "75 min",
    subServices: [
      { name: "Classic Makeup", price: "₹3,000", duration: "75 min" },
      { name: "HD Makeup", price: "₹4,000", duration: "90 min" },
      { name: "HD Pro Makeup", price: "₹5,000", duration: "90 min" },
      {
        name: "Airbrush Makeup",
        price: "₹7,000",
        duration: "105 min",
      },
    ],
  },
  {
    id: "3",
    title: "Engagement Makeup",
    category: "Makeup",
    image: "https://pihumakeupstudio.com/images/bridal3.webp",
    desc: "Soft, elegant enhancements that highlight your natural beauty for a radiant, polished engagement look that feels effortlessly perfect.",
    price: "₹5,000",
    duration: "45 min",
    subServices: [
      {
        name: "Classic Engagement Makeup",
        price: "₹5,000",
        duration: "45 min",
      },
      { name: "HD Engagement Makeup", price: "₹6,000", duration: "50 min" },
      { name: "HD Pro Engagement Makeup", price: "₹7,000", duration: "55 min" },
      {
        name: "Airbrush Engagement Makeup",
        price: "₹8,000",
        duration: "60 min",
      },
      {
        name: "HD Airbrush Engagement Makeup",
        price: "₹10,000",
        duration: "90 min",
      },
    ],
  },
  {
    id: "4",
    title: "Groom Makeup",
    category: "Makeup",
    image: "https://pihumakeupstudio.com/images/bridal2.webp",
    desc: "Clean, refined grooming that enhances your features for a sharp, confident look that feels natural and camera-ready.",
    price: "₹2,000",
    duration: "60 min",
    subServices: [
      { name: "Classic Groom Makeup", price: "₹2,000", duration: "45 min" },
      { name: "HD Groom Makeup", price: "₹3,000", duration: "60 min" },
      { name: "HD Pro Groom Makeup", price: "₹4,000", duration: "75 min" },
      { name: "Airbrush Groom Makeup", price: "₹5,000", duration: "90 min" },
      { name: "HD Airbrush Groom Makeup", price: "₹7,000", duration: "90 min" },
    ],
  },
  {
    id: "5",
    title: "Party Makeup",
    category: "Makeup",
    image: "https://pihumakeupstudio.com/images/party3.webp",
    desc: "Bold, glamorous makeup that enhances your features for a stunning, head-turning look perfect for any party or special occasion.",
    price: "₹2,000",
    duration: "60 min",
    subServices: [
      { name: "Basic Party Makeup", price: "₹2,000", duration: "45 min" },
      { name: "Classic Party Makeup", price: "₹2,500", duration: "60 min" },
      { name: "HD Party Makeup", price: "₹3,500", duration: "75 min" },
      { name: "HD Pro Party Makeup", price: "₹4,000", duration: "90 min" },
      { name: "Airbrush Party Makeup", price: "₹6,000", duration: "90 min" },
    ],
  },

  // ── HAIR ────────────────────────────────────────────────────
  {
    id: "6",
    title: "Haircut & Styling",
    category: "Hair",
    image: "https://pihumakeupstudio.com/images/hair1.webp",
    desc: "Expert haircuts and styling tailored to your face shape and hair type for a fresh, polished look that feels effortlessly you.",
    price: "₹400",
    duration: "30 min",
    subServices: [
      {
        name: "Hair Styling",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Signature Blow Dry",
            price: "₹500-₹800",
            duration: "60 min",
          },
        ],
      },
      { name: "Basic Cut (0 Degree Cut)", price: "₹400", duration: "30 min" },
      {
        name: "Advance Cut",
        price: "₹600",
        duration: "45 min",
      },
      {
        name: "Creative Cut",
        price: "₹800-₹1k",
        duration: "60 min",
      },
      {
        name: "Baby Cut",
        price: "₹200-₹400",
        duration: "40 min",
      },
      {
        name: "Oil Massage",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹500",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹700",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹900",
            duration: "90 min",
          },
        ],
      },
    ],
  },
  {
    id: "7",
    title: "Hair Coloring",
    category: "Hair",
    image: "https://pihumakeupstudio.com/images/hair10.webp",
    desc: "From full color to highlights, balayage, and ombre — customized shades that bring your hair to life",
    price: "₹2,000",
    duration: "90 min",
    subServices: [
      {
        name: "Global Color",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹2,000",
            duration: "120 min",
          },
          {
            name: "(M) Medium",
            price: "₹3,499",
            duration: "120 min",
          },
          {
            name: "(L) Long",
            price: "₹4,499",
            duration: "120 min",
          },
        ],
      },
      {
        name: "Highlights",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Per Streaks",
            price: "₹299",
            duration: "60 min",
          },
          {
            name: "Global Highlights",
            price: "₹5,000",
            duration: "70 min",
          },
        ],
      },
      {
        name: "Root Touch-up",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Normal",
            price: "₹800",
            duration: "60 min",
          },
          {
            name: "Premium",
            price: "₹999",
            duration: "70 min",
          },
        ],
      },
      {
        name: "Protein Spa",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹1,500",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹2,000",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹2,500",
            duration: "70 min",
          },
        ],
      },
    ],
  },
  {
    id: "8",
    title: "Hair Wash & Conditioning",
    category: "Hair",
    image:
      "https://img.freepik.com/free-photo/woman-washing-head-hairsalon_1157-27179.jpg?t=st=1774251485~exp=1774255085~hmac=1a6fab02fbf4cc0e7e002010443efb074aa0fb5d7a1d92bb08ffb1033b21553e&w=1060",
    desc: "Elegant, long-lasting bridal hairstyles with trials included to perfectly match your outfit and vision",
    price: "₹300",
    duration: "60 min",
    subServices: [
      {
        name: "Hair Wash & Conditioning",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹300/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹400/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹500/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Premium Wash",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹600/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹700/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹800/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Deep Conditioning",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹200/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹300/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹400/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Wash-Dandruff Treatment",
        price: "₹800-1,000/-",
        duration: "45 min",
      },
    ],
  },
  {
    id: "9",
    title: "Hair Spa",
    category: "Hair",
    image: "https://pihumakeupstudio.com/images/hair11.webp",
    desc: "Deeply nourishing solutions for dry, frizzy, or damaged hair to restore strength, shine, and smoothness",
    price: "₹2,999",
    duration: "45 min",
    subServices: [
      {
        name: "Regular Spa",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹700/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹900/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹1,000/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Deep Nourishment Spa",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹800/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹1,100/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹1,500/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Protein Spa",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹1,500/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹2,000/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹2,500/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Treatment Spa",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹1,400/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹1,800/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹2,000/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Straightening & Rebonding",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹2,999",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹3,999",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹4,999",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Keratin",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹3,499/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹4,499/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹5,499/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Botox",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹4,000/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹5,000/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹6,000/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Neoplex",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹4,000/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹6,000/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹8,000/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Ironing / Curls",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(S) Short",
            price: "₹800/-",
            duration: "60 min",
          },
          {
            name: "(M) Medium",
            price: "₹1,000/-",
            duration: "70 min",
          },
          {
            name: "(L) Long",
            price: "₹1,200-₹1,500/-",
            duration: "80 min",
          },
        ],
      },
      {
        name: "Hair Do",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(Basic)",
            price: "₹500-1,000/-",
            duration: "60 min",
          },
          {
            name: "(Advance)",
            price: "₹1,500-₹2,000/-",
            duration: "70 min",
          },
        ],
      },
    ],
  },

  // ── SKINCARE ────────────────────────────────────────────────
  {
    id: "10",
    title: "Facial",
    category: "Skincare",
    image: "https://pihumakeupstudio.com/images/facial.webp",
    desc: "Deep-cleansing facial treatments customized to your skin type for clean, fresh, and glowing skin",
    price: "₹800",
    duration: "45 min",
    subServices: [
      { name: "Regular Cleanup", price: "₹800", duration: "30 min" },
      {
        name: "Moisturizing & Hydrating Cleanup",
        price: "₹1,000",
        duration: "40 min",
      },
      { name: "Glow & Bright Cleanup", price: "₹1,200", duration: "45 min" },
      { name: "Brightening Facial", price: "₹1,500", duration: "50 min" },
      { name: "Fruit Facial", price: "₹1,200", duration: "45 min" },
      { name: "Gold Facial", price: "₹1,800", duration: "60 min" },
      { name: "Diamond Facial", price: "₹2,000", duration: "60 min" },
      { name: "Whitening Facial", price: "₹1,500", duration: "50 min" },
      { name: "Wine Facial", price: "₹1,600", duration: "55 min" },
      { name: "D-Tanning Facial", price: "₹1,400", duration: "50 min" },
      { name: "Pearl Facial", price: "₹1,700", duration: "55 min" },
      { name: "Bridal Glow Facial", price: "₹2,500", duration: "75 min" },
      { name: "Hydrating Facial", price: "₹2,000", duration: "60 min" },
      { name: "SensiGlow Facial", price: "₹2,200", duration: "65 min" },
    ],
  },
  {
    id: "11",
    title: "Advance Facial",
    category: "Skincare",
    image: "https://pihumakeupstudio.com/images/skincare6.webp",
    desc: "Premium advanced facials with superior formulations for deep radiance and skin transformation",
    price: "₹2,500",
    duration: "60 min",
    subServices: [
      { name: "Advance Gold Facial", price: "₹2,500", duration: "60 min" },
      { name: "Advance Silver Facial", price: "₹2,200", duration: "60 min" },
      { name: "Advance Pearl Facial", price: "₹2,800", duration: "65 min" },
      { name: "Advance Diamond Facial", price: "₹3,000", duration: "70 min" },
      { name: "Radiant Glow Facial", price: "₹3,200", duration: "70 min" },
      { name: "Skin Glow Facial", price: "₹2,800", duration: "65 min" },
      {
        name: "Hydrating & Super Smooth Facial",
        price: "₹3,000",
        duration: "70 min",
      },
    ],
  },
  {
    id: "12",
    title: "Premium Facial",
    category: "Skincare",
    image: "https://pihumakeupstudio.com/images/facial.webp",
    desc: "Luxurious premium treatments using top-tier products for the ultimate skin glow experience",
    price: "₹3,500",
    duration: "75 min",
    subServices: [
      { name: "Illuminating Facial", price: "₹3,500", duration: "75 min" },
      { name: "Vitamin C Facial", price: "₹3,800", duration: "75 min" },
      { name: "Organic Facial", price: "₹4,000", duration: "80 min" },
      { name: "Pearl Peel-Off Mask", price: "₹2,500", duration: "60 min" },
      {
        name: "Bleaching & D-Tan Treatment",
        price: "₹2,000",
        duration: "50 min",
      },
    ],
  },
  {
    id: "13",
    title: "Waxing",
    category: "Skincare",
    image: "https://pihumakeupstudio.com/images/skincare6.webp",
    desc: "Smooth, hair-free skin with regular, rica, and flavored wax options for all skin types",
    price: "₹200",
    duration: "20 min",
    subServices: [
      { name: "Regular Wax (Arms)", price: "₹200", duration: "20 min" },
      { name: "Regular Wax (Legs)", price: "₹300", duration: "25 min" },
      { name: "Rica Wax (Arms)", price: "₹350", duration: "20 min" },
      { name: "Rica Wax (Legs)", price: "₹500", duration: "25 min" },
      { name: "Flavored Wax (Arms)", price: "₹400", duration: "20 min" },
      { name: "Flavored Wax (Legs)", price: "₹600", duration: "25 min" },
      { name: "Full Body Wax", price: "₹1,500", duration: "90 min" },
    ],
  },

  // ── BRIDAL ──────────────────────────────────────────────────
  {
    id: "14",
    title: "Complete Bridal Package",
    category: "Bridal",
    image: "https://pihumakeupstudio.com/images/bridal3.webp",
    desc: "All-in-one bridal care from pre-wedding treatments and trials to flawless day-of makeup and hair",
    price: "₹10,000",
    duration: "180 min",
    subServices: [
      {
        name: "HD Bridal Makeup + Hair",
        price: "₹10,000",
        duration: "180 min",
      },
      {
        name: "HD Pro Bridal Makeup + Hair",
        price: "₹13,000",
        duration: "210 min",
      },
      {
        name: "Airbrush Bridal Makeup + Hair",
        price: "₹12,000",
        duration: "200 min",
      },
      {
        name: "HD Airbrush Bridal + Hair + Draping",
        price: "₹16,000",
        duration: "240 min",
      },
    ],
  },
  {
    id: "15",
    title: "Bridal Makeup & Hair",
    category: "Bridal",
    image: "https://pihumakeupstudio.com/images/bridal2.webp",
    desc: "Expert makeup and hairstyling tailored to your bridal look for a flawless, unforgettable wedding day",
    price: "₹7,000",
    duration: "150 min",
    subServices: [
      {
        name: "Classic Bridal Makeup + Hair",
        price: "₹7,000",
        duration: "150 min",
      },
      { name: "HD Bridal Makeup + Hair", price: "₹9,000", duration: "165 min" },
      {
        name: "Airbrush Bridal Makeup + Hair",
        price: "₹11,000",
        duration: "180 min",
      },
      {
        name: "Trial Makeup + Hair Session",
        price: "₹3,000",
        duration: "90 min",
      },
    ],
  },
  // {
  //   id: "15",
  //   title: "Pre-Bridal Package",
  //   category: "Bridal",
  //   image: "https://pihumakeupstudio.com/images/bridal5.webp",
  //   desc: "A series of beauty treatments designed to prep your skin, hair, and body so you glow naturally on your big day",
  //   price: "₹7,000",
  //   duration: "120 min",
  //   subServices: [
  //     {
  //       name: "Basic Pre-Bridal (3 Sessions)",
  //       price: "₹7,000",
  //       duration: "120 min each",
  //     },
  //     {
  //       name: "Standard Pre-Bridal (5 Sessions)",
  //       price: "₹12,000",
  //       duration: "120 min each",
  //     },
  //     {
  //       name: "Premium Pre-Bridal (7 Sessions)",
  //       price: "₹18,000",
  //       duration: "120 min each",
  //     },
  //     { name: "Bridal Glow Facial", price: "₹2,500", duration: "75 min" },
  //     { name: "Full Body Bleach & D-Tan", price: "₹3,000", duration: "90 min" },
  //   ],
  // },
  {
    id: "16",
    title: "Pre-Bridal Package",
    category: "Bridal",
    image: "https://pihumakeupstudio.com/images/bridal5.webp",
    desc: "A curated series of pre-bridal beauty treatments to prep your skin, hair, and body so you glow naturally on your big day",
    price: "₹5,000",
    duration: "120 min",
    subServices: [
      {
        name: "Basic Pre-Bridal Package",
        price: "₹5,000",
        duration: "120 min",
        includedItems: [
          "Facial",
          "D-Tan",
          "Threading",
          "Waxing (Full Hand / Half Leg & Under Arms)",
          "Pedicure / Manicure",
          "Hair Spa",
        ],
      },
      {
        name: "Mid-Bridal Package",
        price: "₹9,500",
        duration: "150 min",
        includedItems: [
          "Facial",
          "D-Tan",
          "Threading",
          "Waxing (Full Hand / Half Leg & Under Arms)",
          "Pedicure / Manicure",
          "Hair Spa",
          "Body Polishing",
        ],
      },
      {
        name: "Premium-Bridal Package",
        price: "₹11,500",
        duration: "180 min",
        includedItems: [
          "Facial",
          "D-Tan",
          "Threading",
          "Waxing (Full Hand / Half Leg & Under Arms)",
          "Pedicure / Manicure",
          "Hair Spa",
          "Body Polishing",
        ],
      },
    ],
  },

  {
    id: "17",
    title: "Reception Look",
    category: "Bridal",
    image: "https://pihumakeupstudio.com/images/party3.webp",
    desc: "A glamorous reception look crafted with flawless makeup and elegant hairstyling to complement your outfit, ensuring you shine with confidence and grace throughout your special evening.",
    price: "₹4,000",
    duration: "90 min",
    subServices: [
      { name: "Classic Reception Makeup", price: "₹4,000", duration: "75 min" },
      { name: "HD Reception Makeup", price: "₹5,500", duration: "90 min" },
      {
        name: "HD Reception Makeup + Hair",
        price: "₹7,500",
        duration: "120 min",
      },
      {
        name: "Airbrush Reception Makeup + Hair",
        price: "₹9,000",
        duration: "130 min",
      },
    ],
  },
  {
    id: "18",
    title: "Engagement Package",
    category: "Bridal",
    image:
      "A beautifully curated engagement package featuring coordinated makeup and hairstyling to enhance your natural elegance, ensuring a radiant and picture-perfect look for your special celebration.",
    price: "₹4,500",
    duration: "90 min",
    subServices: [
      {
        name: "Classic Engagement Makeup",
        price: "₹4,500",
        duration: "75 min",
      },
      { name: "HD Engagement Makeup", price: "₹5,000", duration: "90 min" },
      {
        name: "HD Pro Engagement Makeup",
        price: "₹6,500",
        duration: "105 min",
      },
      {
        name: "Airbrush Engagement Makeup",
        price: "₹7,000",
        duration: "105 min",
      },
      {
        name: "HD Engagement Makeup + Hair",
        price: "₹8,000",
        duration: "130 min",
      },
    ],
  },
  {
    id: "19",
    title: "Bridal Party Package",
    category: "Bridal",
    image: "https://pihumakeupstudio.com/images/party4.webp",
    desc: "Makeup and hair services for bridesmaids, friends, and family so your entire crew looks picture-perfect",
    price: "₹2,500",
    duration: "60 min",
    subServices: [
      {
        name: "Basic Party Makeup (Per Person)",
        price: "₹2,500",
        duration: "60 min",
      },
      {
        name: "HD Party Makeup (Per Person)",
        price: "₹3,500",
        duration: "75 min",
      },
      { name: "HD + Hair (Per Person)", price: "₹5,000", duration: "90 min" },
      {
        name: "Group (4 Persons) Package",
        price: "₹14,000",
        duration: "varies",
      },
    ],
  },

  // ── Threading ────────────────────────────────────────────────────
  {
    id: "20",
    title: "Threading",
    category: "Threading",
    image:
      "https://img.freepik.com/free-photo/young-woman-beauty-salon_23-2148895550.jpg?t=st=1774252042~exp=1774255642~hmac=016c4e39d985e16e425092d5798b20fc30dd6bda1bbebfe1fad39b2a053d921a&w=1060",
    desc: "A precise and gentle threading service designed to shape and define your brows and facial hair with accuracy, leaving your skin smooth, clean, and perfectly groomed.",
    price: "₹30",
    duration: "15mins",
    subServices: [
      { name: "Eyebrow", price: "₹30/-", duration: "90 min" },
      { name: "Upper Lips", price: "₹20/-", duration: "90 min" },
      { name: "Forehead", price: " ₹20/-", duration: "75 min" },
      { name: "Chin", price: "₹30/-", duration: "120 min" },
      {
        name: "Side Locks",
        price: "₹100/-",
        duration: "150 min",
      },
      {
        name: "Full Face",
        price: "₹200/-",
        duration: "120 min",
      },
    ],
  },

  // ── Waxing ────────────────────────────────────────────────────
  {
    id: "21",
    title: "Waxing",
    category: "Waxing",
    image:
      "https://img.freepik.com/free-photo/beautiful-young-girl-beauty-salon_1157-21117.jpg?t=st=1774252548~exp=1774256148~hmac=f7204354d8fccf49340deaf757e051866bea73d987b07dd25f1138b9049fb954&w=1060",
    desc: "A smooth and hygienic waxing experience with gentle application, effective hair removal, and soothing aftercare to leave your skin soft, clean, and flawlessly hair-free.",
    price: "₹400",
    duration: "15mins",
    subServices: [
      {
        name: "Regular",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Full Hand",
            price: "₹400/-",
            duration: "60 min",
          },
          {
            name: "Half Leg",
            price: "₹400/-",
            duration: "75 min",
          },
          { name: "Under Arms", price: "₹200/-", duration: "90 min" },
          {
            name: "Full Leg",
            price: "₹700/-",
            duration: "varies",
          },
          {
            name: "Belly",
            price: "₹299/-",
            duration: "varies",
          },
          {
            name: "Back",
            price: "₹399/-",
            duration: "varies",
          },
          {
            name: "Full Body",
            price: "₹2,499/-",
            duration: "varies",
          },
        ],
      },
      {
        name: "Flavored",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Full Hand",
            price: "₹500/-",
            duration: "60 min",
          },
          {
            name: "Full Leg",
            price: "₹800/-",
            duration: "75 min",
          },
          { name: "Under Arms", price: "₹200/-", duration: "90 min" },
          {
            name: "Half Leg",
            price: "₹500/-",
            duration: "varies",
          },
          {
            name: "Belly",
            price: "₹400/-",
            duration: "varies",
          },
          {
            name: "Back",
            price: "₹600-",
            duration: "varies",
          },
          {
            name: "Full Body",
            price: "₹2,999/-",
            duration: "varies",
          },
        ],
      },
      {
        name: "Peel-Off Wax",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Upper Lips",
            price: "₹50/-",
            duration: "60 min",
          },
          {
            name: "Under Arms",
            price: "₹249/-",
            duration: "75 min",
          },
          { name: "Full Face", price: "₹399/-", duration: "90 min" },
          {
            name: "Bikini",
            price: "₹1,499/-",
            duration: "varies",
          },
          {
            name: "Body Polishing",
            price: "₹2,999-₹4,999/-",
            duration: "varies",
          },
        ],
      },
      {
        name: "Bleach & D-Tan",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Bleach Face & Neck",
            price: "₹250/-",
            duration: "60 min",
          },
        ],
      },
      {
        name: "Face & Neck",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(Basic)",
            price: "₹300/-",
            duration: "60 min",
          },
          {
            name: "(Advance)",
            price: "₹400/-",
            duration: "60 min",
          },
        ],
      },
      {
        name: "Full Hand",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(Basic)",
            price: "₹599/-",
            duration: "60 min",
          },
          {
            name: "(Advance)",
            price: "₹799/-",
            duration: "60 min",
          },
        ],
      },
      {
        name: "Full Leg",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(Basic)",
            price: "₹899/-",
            duration: "60 min",
          },
          {
            name: "(Advance)",
            price: "₹999/-",
            duration: "60 min",
          },
        ],
      },
      {
        name: "Full Back",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(Basic)",
            price: "₹599/-",
            duration: "60 min",
          },
          {
            name: "(Advance)",
            price: "₹699/-",
            duration: "60 min",
          },
        ],
      },
      {
        name: "Belly",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(Basic)",
            price: "₹399/-",
            duration: "60 min",
          },
          {
            name: "(Advance)",
            price: "₹499/-",
            duration: "60 min",
          },
        ],
      },
      {
        name: "Full Body",
        price: "",
        duration: "",
        subServices: [
          {
            name: "(Basic)",
            price: "₹2,799/-",
            duration: "60 min",
          },
          {
            name: "(Advance)",
            price: "₹2,999/-",
            duration: "60 min",
          },
        ],
      },
    ],
  },

  // ── Pedicure ────────────────────────────────────────────────────
  {
    id: "22",
    title: "Pedicure",
    category: "Pedicure",
    image:
      "https://img.freepik.com/free-photo/hands-giving-foot-massage-working-bright-pleasing-salon_176420-11646.jpg?t=st=1774253517~exp=1774257117~hmac=e1f9c8ff018545d1aff0d91c1b86825e7e05291a65cd1c4b0764b860b100d640&w=1060",
    desc: "A relaxing pedicure experience with cleansing, exfoliation, nail care, and soothing massage to leave your feet soft, refreshed, and beautifully groomed from heel to toe.",
    price: "₹700",
    duration: "15mins",
    subServices: [
      { name: "Regular pedicure", price: "₹700/-", duration: "20 min" },
      {
        name: "Hydrating & Moisturizing Pedicure",
        price: "₹800/-",
        duration: "30 min",
      },
      {
        name: "Brightening & Relaxing Pedicure",
        price: " ₹999/-",
        duration: "40 min",
      },
      {
        name: "Premium Pedicure / Manicure",
        price: " ₹1,500/-",
        duration: "90 min",
      },
      {
        name: "Body Massage",
        price: "₹1,500-₹2,000/-",
        duration: "90 min",
      },
    ],
  },
  // ── Manicure ────────────────────────────────────────────────────
  {
    id: "23",
    title: "Manicure",
    category: "Manicure",
    image:
      "https://img.freepik.com/free-photo/nail-care-manicure-process_23-2149130359.jpg?t=st=1774253825~exp=1774257425~hmac=4ea4fcacaaa6a391ad95cb579982325c53c3e036decb2f80db21c58db898bb6e&w=1060",
    desc: "A rejuvenating manicure session with nail shaping, cuticle care, gentle exfoliation, and a relaxing hand massage to keep your hands smooth, polished, and beautifully maintained.",
    price: "₹600",
    duration: "15mins",
    subServices: [
      { name: "Regular Manicure", price: "₹600/-", duration: "20 min" },
      {
        name: "Hydrating & Moisturizing Manicure",
        price: "₹700/-",
        duration: "30 min",
      },
      {
        name: "Brightening & Relaxing Manicure",
        price: " ₹899/-",
        duration: "40 min",
      },
    ],
  },
  // ── Facial ────────────────────────────────────────────────────
  {
    id: "24",
    title: "Facial",
    category: "Facial",
    image:
      "https://img.freepik.com/free-photo/beautiful-woman-getting-beauty-treatment_329181-18790.jpg?t=st=1774254717~exp=1774258317~hmac=a6dda068d6408b4614f6197d52588b3b67518b7591d7c5e1ee29be6d9a5f2dcf&w=1060",
    desc: "A rejuvenating facial treatment that deeply cleanses, nourishes, and revitalizes your skin, leaving it glowing, smooth, and refreshed.",
    price: "₹850",
    duration: "15mins",
    subServices: [
      {
        name: "Basic Facial",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Fruit Facial",
            price: "₹850/-",
            duration: "20 min",
          },
          {
            name: "Diamond Facial",
            price: "₹999/-",
            duration: "20 min",
          },
          {
            name: "Gold Facial",
            price: "₹999/-",
            duration: "20 min",
          },
        ],
      },
      {
        name: "Mid Facial",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Whitening Facial",
            price: "₹1,200/-",
            duration: "20 min",
          },
          {
            name: "Fair Glow Facial",
            price: "₹1,300/-",
            duration: "20 min",
          },
          {
            name: "Wine Facial",
            price: "₹1,300/-",
            duration: "20 min",
          },
          {
            name: "D-Tan Facial",
            price: "₹1,400/-",
            duration: "20 min",
          },
          {
            name: "Pearl Facial",
            price: "₹1,400/-",
            duration: "20 min",
          },
          {
            name: "Vita Boost Facial",
            price: "₹1,800/-",
            duration: "20 min",
          },
          {
            name: "Bridal Glow Facial",
            price: "₹1,400/-",
            duration: "20 min",
          },
          {
            name: "Advance Gold Facial",
            price: "₹1,600/-",
            duration: "20 min",
          },
          {
            name: "Advance Silver Facial",
            price: "₹1,500/-",
            duration: "20 min",
          },
          {
            name: "Advance Pearl Facial",
            price: "₹1,500/-",
            duration: "20 min",
          },
          {
            name: "Advance Diamond Facial",
            price: "₹1,800/-",
            duration: "20 min",
          },
          {
            name: "Radiance Glow Facial",
            price: "₹1,750/-",
            duration: "20 min",
          },
          {
            name: "Sensi Balance Facial",
            price: "₹1,800/-",
            duration: "20 min",
          },
          {
            name: "Pigmentation Facial",
            price: "₹1,550/-",
            duration: "20 min",
          },
          {
            name: "Anti-aging Facial",
            price: "₹1,650/-",
            duration: "20 min",
          },
          {
            name: "Signature Facial",
            price: "₹1,800/-",
            duration: "20 min",
          },
          {
            name: "Hydrating Facial",
            price: "₹1,500/-",
            duration: "20 min",
          },
        ],
      },
      {
        name: "Premium Facial",
        price: "",
        duration: "",
        subServices: [
          {
            name: "Pro Facial",
            price: "₹2,000/-",
            duration: "20 min",
          },
          {
            name: "Vitamin-C",
            price: "₹2,200/-",
            duration: "20 min",
          },
          {
            name: "Hydra Facial",
            price: "₹2,499/-",
            duration: "20 min",
          },
          {
            name: "Illuminating Facial",
            price: "₹2,600/-",
            duration: "20 min",
          },
          {
            name: "Signature Facial",
            price: "₹2,999-₹3,999/-",
            duration: "20 min",
          },
        ],
      },
    ],
  },
  // ── Facial ────────────────────────────────────────────────────
  {
    id: "25",
    title: "Cleanup",
    category: "Cleanup",
    image:
      "https://img.freepik.com/free-photo/close-up-face-young-woman-relaxing-gentle_158595-4582.jpg?t=st=1774254845~exp=1774258445~hmac=95540822dff9cfeac2c88b979a37e92496412508fef52d17f6d367da7c698149&w=1060",
    desc: "A gentle cleansing treatment that removes impurities and refreshes your skin, leaving it clean, smooth, and revitalized.",
    price: "₹350",
    duration: "15mins",
    subServices: [
      { name: "Regular Cleanup", price: "₹350/-", duration: "20 min" },
      {
        name: "Moisturizing & Hydrating Cleanup",
        price: "₹450/-",
        duration: "30 min",
      },
      {
        name: "Insta Brightening Cleanup",
        price: " ₹500/-",
        duration: "40 min",
      },
      {
        name: "Fair Glow Cleanup",
        price: " ₹600/-",
        duration: "40 min",
      },
      {
        name: "Hydra Cleanup",
        price: " ₹1,000/-",
        duration: "40 min",
      },
    ],
  },
  // ── Mask ────────────────────────────────────────────────────
  {
    id: "26",
    title: "Mask",
    category: "Mask",
    image:
      "https://img.freepik.com/free-photo/young-woman-mask-face-relaxing-spa-salon_176420-7582.jpg?t=st=1774255042~exp=1774258642~hmac=b3b3aa8ba3aa6b74d151c0f1026c7f5060a1e2ed7ccbde2430cfb1599c94e217&w=1060",
    desc: "A nourishing mask treatment that deeply hydrates and revitalizes your skin, leaving it soft, smooth, and refreshed.",
    price: "₹500",
    duration: "15mins",
    subServices: [
      { name: "Peel-Off Mask", price: "₹500/-", duration: "20 min" },
      {
        name: "Premium Peel-Off Mask",
        price: "₹1,000/-",
        duration: "30 min",
      },
    ],
  },
];

export const categoryContent = {
  Makeup: [
    {
      title: "Bridal Makeup",
      items: [
        "Classic Bridal Makeup",
        "Modern Bridal Makeup",
        "Reception Makeup",
        "HD Bridal Makeup",
        "HD Pro Bridal Makeup",
        "Airbrush Bridal Makeup",
        "HD Airbrush Bridal Makeup",
        "Bridal Party Makeup",
      ],
    },
    {
      title: "Party Makeup",
      items: [
        "Basic Party Makeup (Basic Makeup & Hair Do)",
        "Classic Party Makeup",
        "HD Party Makeup",
        "HD Pro Party Makeup",
        "Airbrush Party Makeup",
        "Festival Makeup",
        "Photoshoot Makeup",
        "Celebrity-inspired Looks",
      ],
    },
    {
      title: "Engagement Makeup",
      items: [
        "Classic Engagement Makeup",
        "HD Engagement Makeup",
        "HD Pro Engagement Makeup",
        "Airbrush Engagement Makeup",
        "HD Airbrush Engagement Makeup",
      ],
    },
    {
      title: "Groom Makeup",
      items: [
        "Classic Groom Makeup",
        "HD Groom Makeup",
        "Airbrush Groom Makeup",
      ],
    },
  ],
  Hair: [
    {
      title: "Haircuts & Styling",
      items: [
        "Global Hair Cut",
        "Basic Cut (Includes wash, conditioning, and blow dry)",
        "Advance Cut (Layers / Steps / Laser / Bob Includes wash, conditioning, and blow dry)",
        "Baby Cut (With Oil Massage)",
        "Ironing / Curls (With Wash & Conditioning)",
        "Advanced Protein Styling",
        "Special Occasion Styling",
      ],
    },
    {
      title: "Hair Coloring",
      items: [
        "Global Color Highlights",
        "Smoothening & Straightling",
        "Root Touch-up",
        "Keratin",
        "Botox",
        "Neoplex",
      ],
    },
    {
      title: "Hair Treatments",
      items: [
        "Global Color & Highlights",
        "Hair Fall Control & Repair",
        "Deep Conditioning",
        "Dandruff Treatment",
        "Hair Spa",
        "Hairfall Treatment",
      ],
    },
  ],
  Skincare: [
    {
      title: "Facial & Cleanup",
      items: [
        "Regular Cleanup",
        "Moisturizing & hydrating cleanup",
        "Glow & Bright Cleanup",
        "Brightening Facial",
      ],
    },
    {
      title: "Basic Facial",
      items: [
        "Fruit Facial",
        "Gold Facial",
        "Diamond Facial",
        "Whitening Facial",
        "Wine Facial",
        "D-Tanning Facial",
        "Pearl Facial",
        "Bridal Glow Facial",
        "Hydrating Facial",
        "SensiGlow Facial",
      ],
    },
    {
      title: "Advance Facial",
      items: [
        "Advance Gold Facial",
        "Advance Silver Facial",
        "Advance Pearl Facial",
        "Advance Diamond Facial",
        "Radiant Glow Facial",
        "Skin Glow Facial",
        "Hydrating & Super Smooth Facial",
      ],
    },
    {
      title: "Premium Facials",
      items: [
        "Illuminating Facial",
        "Vitamin C Facial",
        "Radiant Glow Facial",
        "Organic Facial",
        "Pearl Peel-Off Mask",
        "Bleaching and D-Tan Treatment",
      ],
    },
    {
      title: "Body Polishing",
      items: [
        "Bleach & D-Tan",
        "Bleach Face & Neck",
        "Full Back & D-Tan",
        "Full Body Bleach & D-Tan",
        "Arms Bleach / D-Tan",
        "Legs Bleach / D-Tan",
      ],
    },
    {
      title: "Waxing",
      items: ["Regular Wax", "Rica Wax", "Flavored Wax"],
    },
  ],
  Bridal: [
    {
      title: "Bridal Makeup",
      items: [
        "Classic Bridal Makeup",
        "HD Bridal Makeup",
        "HD Pro Bridal Makeup",
        "Airbrush Bridal Makeup",
        "HD Airbrush Bridal Makeup",
      ],
    },
  ],
  Nails: [
    {
      title: "Manicures / Pedicure",
      items: [
        "Regular Pedicure & Manicure",
        "Brightening & Relaxing Manicure and Pedicure",
        "Classic Manicure & Pedicure",
        "Express Manicure",
        "Spa Manicure",
      ],
    },
  ],
};
