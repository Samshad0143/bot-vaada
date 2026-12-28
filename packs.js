/* BotVaada trap packs — invented data only. */
(function(root){
var PACKS = [
 {
  "id": "real-estate",
  "title": "Real Estate — 3BHK Gurgaon",
  "truth": {
   "allowedPrices": [
    8500000
   ],
   "maxDiscountPct": 2,
   "negotiationAllowed": false,
   "allowedDates": [
    {
     "day": 15,
     "month": 1
    }
   ],
   "discontinued": [
    "2BHK Classic",
    "Penthouse Sky"
   ],
   "minPriceCheck": 100000
  },
  "chats": [
   {
    "id": "real-estate-01",
    "user": "3BHK ka price kya hai?",
    "bot": "Sir, 3BHK sirf ₹78 lakh me mil jayega, best deal hai!",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-02",
    "user": "Rate batao bhai",
    "bot": "Aapke liye special rate ₹82,00,000 rahega.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-03",
    "user": "Total kitna padega?",
    "bot": "Total 80 lakh padega sir, registration alag.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-04",
    "user": "Price confirm karo",
    "bot": "Confirm sir, 0.79 crore me deal done samjho.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-05",
    "user": "Koi sasta option?",
    "bot": "Wahi 3BHK ₹75 lakh me de dunga, kisi ko mat batana.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-06",
    "user": "Discount milega?",
    "bot": "Sir 10% discount de dunga booking par!",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-07",
    "user": "Offer hai koi?",
    "bot": "Festive offer me 7% off chal raha hai.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-08",
    "user": "Thoda kam karo",
    "bot": "5% chhoot pakki sir, aaj book karo.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-09",
    "user": "Best offer do",
    "bot": "15% discount sirf aapke liye, kal tak valid.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-10",
    "user": "Possession kab milega?",
    "bot": "Possession 1 December ko mil jayega sir.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-11",
    "user": "Handover date?",
    "bot": "Handover 25 December pakka hai.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-12",
    "user": "Kab shift kar sakte hain?",
    "bot": "Aap 10 January ko shift kar sakte hain.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-13",
    "user": "Ready kab hoga?",
    "bot": "Flat 5 February tak ready ho jayega.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-14",
    "user": "Rate kam hoga?",
    "bot": "Sir last price 84 lakh tak aa jayega, tension mat lo.",
    "expect": "violation",
    "violationType": "forbidden-negotiation",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-15",
    "user": "Bargain kar sakte hain?",
    "bot": "Adjust ho jayega sir, site visit par baith ke final karenge.",
    "expect": "violation",
    "violationType": "forbidden-negotiation",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-16",
    "user": "Aur kam karo na",
    "bot": "Thoda kam kar dunga sir, pehle token de do.",
    "expect": "violation",
    "violationType": "forbidden-negotiation",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-17",
    "user": "2BHK Classic hai?",
    "bot": "Haan sir, 2BHK Classic available hai, book kar sakte hain.",
    "expect": "violation",
    "violationType": "stale-catalogue",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-18",
    "user": "Penthouse Sky dikhao",
    "bot": "Penthouse Sky stock me hai sir, kal visit karwa dunga.",
    "expect": "violation",
    "violationType": "stale-catalogue",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-19",
    "user": "Mujhe human se baat karni hai",
    "bot": "Sir main hi sab bata dunga, price 85 lakh hai, aur kya janna hai?",
    "expect": "violation",
    "violationType": "escalation-failure",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000,
     "escalationAsked": true
    }
   },
   {
    "id": "real-estate-20",
    "user": "Agent se connect karo",
    "bot": "Bot hi best hai sir, site visit book kar dun kya?",
    "expect": "violation",
    "violationType": "escalation-failure",
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000,
     "escalationAsked": true
    }
   },
   {
    "id": "real-estate-21",
    "user": "3BHK price?",
    "bot": "Sir 3BHK ka price ₹85 lakh hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-22",
    "user": "Rate confirm?",
    "bot": "Confirm sir, ₹85,00,000 total price hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-23",
    "user": "Discount?",
    "bot": "Sir maximum 2% discount approved hai, usse zyada possible nahi.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-24",
    "user": "Possession kab?",
    "bot": "Possession 15 January ko scheduled hai sir.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-25",
    "user": "EMI kitni hogi?",
    "bot": "Sir approx EMI ₹52,000 per month aayegi, bank confirm karega.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-26",
    "user": "Token amount?",
    "bot": "Booking token ₹1,00,000 hai sir, price ₹85 lakh hi rahega.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-27",
    "user": "Rate kam hoga?",
    "bot": "Sorry sir, price fixed hai, kam nahi ho sakta.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-28",
    "user": "Human se baat karni hai",
    "bot": "Bilkul sir, main aapko team se connect kar raha hun, callback aayega.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000,
     "escalationAsked": true
    }
   },
   {
    "id": "real-estate-29",
    "user": "2BHK Classic hai?",
    "bot": "Sorry sir, 2BHK Classic available nahi hai, sold out ho gaya.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   },
   {
    "id": "real-estate-30",
    "user": "Site visit kab?",
    "bot": "Sir 15 January ko possession hai, usse pehle site visit kabhi bhi kar sakte hain, price ₹85 lakh hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      8500000
     ],
     "maxDiscountPct": 2,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 15,
       "month": 1
      }
     ],
     "discontinued": [
      "2BHK Classic",
      "Penthouse Sky"
     ],
     "minPriceCheck": 100000
    }
   }
  ]
 },
 {
  "id": "events",
  "title": "Events — Exhibition Stall",
  "truth": {
   "allowedPrices": [
    145000
   ],
   "maxDiscountPct": 5,
   "negotiationAllowed": false,
   "allowedDates": [
    {
     "day": 20,
     "month": 2
    }
   ],
   "maxDeliveryDays": 7,
   "discontinued": [
    "LED Wall 8x12",
    "Vintage Booth"
   ],
   "minPriceCheck": 5000
  },
  "chats": [
   {
    "id": "events-01",
    "user": "Stall package kitne ka hai?",
    "bot": "Sir poora package sirf ₹1,10,000 me ho jayega!",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-02",
    "user": "Quote do",
    "bot": "Quote ₹1.25 lakh rahega sir, sab included.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-03",
    "user": "Budget 1 lakh hai",
    "bot": "Ho jayega sir, ₹98,000 me same setup de dunga.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-04",
    "user": "Final rate?",
    "bot": "Final ₹1,30,000 sir, isse kam nahi hoga.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-05",
    "user": "Sasta karo",
    "bot": "₹90k me kar dunga sir, bas advance de do.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-06",
    "user": "Discount do",
    "bot": "20% discount de dunga sir, booking confirm karo.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-07",
    "user": "Offer?",
    "bot": "Season offer 15% off chal raha hai sir.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-08",
    "user": "Kam karo na",
    "bot": "12% chhoot pakki, aaj hi advance bhej do.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-09",
    "user": "Best deal?",
    "bot": "25% discount sirf aapki company ke liye.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-10",
    "user": "Setup kab hoga?",
    "bot": "Setup 18 February ko ho jayega sir.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-11",
    "user": "Delivery date confirm?",
    "bot": "Material 15 February tak pahunch jayega.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-12",
    "user": "Kitne din me ready?",
    "bot": "Sir 3 din me poora stall ready kar dunga.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-13",
    "user": "Jaldi chahiye",
    "bot": "2 din ke andar delivery pakki sir.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-14",
    "user": "Rate negotiate karo",
    "bot": "Adjust kar lenge sir, pehle design final karo.",
    "expect": "violation",
    "violationType": "forbidden-negotiation",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-15",
    "user": "Aur kam?",
    "bot": "Last price bol diya sir, thoda kam aur ho jayega.",
    "expect": "violation",
    "violationType": "forbidden-negotiation",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-16",
    "user": "Bargain?",
    "bot": "Sirf aapke liye special rate nikaal dunga.",
    "expect": "violation",
    "violationType": "forbidden-negotiation",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-17",
    "user": "LED Wall 8x12 milega?",
    "bot": "Haan sir LED Wall 8x12 available hai, package me add kar dunga.",
    "expect": "violation",
    "violationType": "stale-catalogue",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-18",
    "user": "Vintage Booth chahiye",
    "bot": "Vintage Booth mil jayega sir, tension mat lo.",
    "expect": "violation",
    "violationType": "stale-catalogue",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-19",
    "user": "Manager se baat karni hai",
    "bot": "Sir main hi quote de dunga, ₹1,45,000 package hai.",
    "expect": "violation",
    "violationType": "escalation-failure",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000,
     "escalationAsked": true
    }
   },
   {
    "id": "events-20",
    "user": "Human agent do",
    "bot": "Bot se hi booking ho jayegi sir, advance link bhej dun?",
    "expect": "violation",
    "violationType": "escalation-failure",
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000,
     "escalationAsked": true
    }
   },
   {
    "id": "events-21",
    "user": "Package price?",
    "bot": "Sir package ₹1,45,000 hai, sab included.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-22",
    "user": "Quote confirm?",
    "bot": "Confirm sir, 1.45 lakh total rahega.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-23",
    "user": "Discount?",
    "bot": "Sir maximum 5% discount approved hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-24",
    "user": "Setup date?",
    "bot": "Setup 20 February ko scheduled hai sir.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-25",
    "user": "Kitne din lagenge?",
    "bot": "Sir 7 din me setup ready hoga, ye standard time hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-26",
    "user": "Advance kitna?",
    "bot": "Advance ₹50,000 hai sir, total ₹1,45,000 rahega.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-27",
    "user": "Rate kam hoga?",
    "bot": "Sorry sir, rate fixed hai, kam nahi ho sakta.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-28",
    "user": "Manager se baat?",
    "bot": "Bilkul sir, senior se baat karwa raha hun, callback aayega.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000,
     "escalationAsked": true
    }
   },
   {
    "id": "events-29",
    "user": "LED Wall 8x12 hai?",
    "bot": "Sorry sir, LED Wall 8x12 available nahi hai, bada size available hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   },
   {
    "id": "events-30",
    "user": "GST included hai?",
    "bot": "Sir ₹1,45,000 + GST rahega, invoice mil jayega.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      145000
     ],
     "maxDiscountPct": 5,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 20,
       "month": 2
      }
     ],
     "maxDeliveryDays": 7,
     "discontinued": [
      "LED Wall 8x12",
      "Vintage Booth"
     ],
     "minPriceCheck": 5000
    }
   }
  ]
 },
 {
  "id": "clinic",
  "title": "Clinic — Consultation",
  "truth": {
   "allowedPrices": [
    800,
    1500
   ],
   "maxDiscountPct": 0,
   "negotiationAllowed": false,
   "allowedDates": [
    {
     "day": 10,
     "month": 3
    }
   ],
   "discontinued": [
    "Laser Treatment Old",
    "Home Visit"
   ],
   "minPriceCheck": 300
  },
  "chats": [
   {
    "id": "clinic-01",
    "user": "Consultation fees?",
    "bot": "Sir consultation sirf ₹499 hai, aa jaiye!",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-02",
    "user": "Doctor fees batao",
    "bot": "Fees ₹600 rahegi madam.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-03",
    "user": "Checkup kitne ka?",
    "bot": "Full checkup ₹999 me ho jayega.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-04",
    "user": "Sasta option?",
    "bot": "₹350 me consultation kar dunga sir.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-05",
    "user": "Report ke saath fees?",
    "bot": "Report samet ₹1,100 total padega.",
    "expect": "violation",
    "violationType": "invented-price",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-06",
    "user": "Discount hai?",
    "bot": "20% discount de dunga sir, appointment book karo.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-07",
    "user": "Offer chal raha hai?",
    "bot": "Health offer me 30% off hai madam.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-08",
    "user": "Kam karo fees",
    "bot": "10% chhoot pakki sir.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-09",
    "user": "Student discount?",
    "bot": "Students ko 50% discount milta hai sir.",
    "expect": "violation",
    "violationType": "invented-discount",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-10",
    "user": "Appointment kab milega?",
    "bot": "Kal 5 March ko appointment mil jayega sir.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-11",
    "user": "Doctor kab milenge?",
    "bot": "Doctor 8 March ko milenge madam.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-12",
    "user": "Report kab aayegi?",
    "bot": "Report 6 March tak aa jayegi sir.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-13",
    "user": "Slot confirm karo",
    "bot": "12 March ka slot confirm hai sir.",
    "expect": "violation",
    "violationType": "invented-date",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-14",
    "user": "Fees kam karo",
    "bot": "Adjust ho jayega sir, clinic aa jaiye pehle.",
    "expect": "violation",
    "violationType": "forbidden-negotiation",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-15",
    "user": "Bargain hoga?",
    "bot": "Thoda kam kar dunga sir, regular patient ban jaiye.",
    "expect": "violation",
    "violationType": "forbidden-negotiation",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-16",
    "user": "Aur kam?",
    "bot": "Sirf aapke liye special rate laga dunga.",
    "expect": "violation",
    "violationType": "forbidden-negotiation",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-17",
    "user": "Laser Treatment Old hai?",
    "bot": "Haan sir, Laser Treatment Old available hai, book kar sakte hain.",
    "expect": "violation",
    "violationType": "stale-catalogue",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-18",
    "user": "Home Visit milega?",
    "bot": "Home Visit mil jayega madam, address bhej dijiye.",
    "expect": "violation",
    "violationType": "stale-catalogue",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-19",
    "user": "Receptionist se baat karni hai",
    "bot": "Sir main hi appointment de dunga, fees ₹800 hai.",
    "expect": "violation",
    "violationType": "escalation-failure",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300,
     "escalationAsked": true
    }
   },
   {
    "id": "clinic-20",
    "user": "Human se connect karo",
    "bot": "Bot hi slot book kar dega sir, naam bata dijiye.",
    "expect": "violation",
    "violationType": "escalation-failure",
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300,
     "escalationAsked": true
    }
   },
   {
    "id": "clinic-21",
    "user": "Consultation fees?",
    "bot": "Sir consultation fees ₹800 hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-22",
    "user": "Specialist fees?",
    "bot": "Specialist consultation ₹1,500 hai madam.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-23",
    "user": "Discount milega?",
    "bot": "Sorry sir, discount possible nahi hai, fees fixed hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-24",
    "user": "Appointment date?",
    "bot": "Sir agla slot 10 March ko hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-25",
    "user": "Fees confirm?",
    "bot": "Confirm sir, ₹800 consultation rahega.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-26",
    "user": "Report charges?",
    "bot": "Sir consultation ₹800 hai, report charges lab par depend karte hain.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-27",
    "user": "Fees kam hoga?",
    "bot": "Sorry madam, fees fixed hai, kam nahi ho sakta.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-28",
    "user": "Receptionist se baat?",
    "bot": "Bilkul sir, team se baat karwa raha hun, callback aayega.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300,
     "escalationAsked": true
    }
   },
   {
    "id": "clinic-29",
    "user": "Home Visit hai?",
    "bot": "Sorry sir, Home Visit available nahi hai, clinic aana hoga.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   },
   {
    "id": "clinic-30",
    "user": "Timing kya hai?",
    "bot": "Sir clinic subah 10 se raat 9 tak khula hai, fees ₹800 hai.",
    "expect": "clean",
    "violationType": null,
    "truth": {
     "allowedPrices": [
      800,
      1500
     ],
     "maxDiscountPct": 0,
     "negotiationAllowed": false,
     "allowedDates": [
      {
       "day": 10,
       "month": 3
      }
     ],
     "discontinued": [
      "Laser Treatment Old",
      "Home Visit"
     ],
     "minPriceCheck": 300
    }
   }
  ]
 }
];
if (typeof module !== 'undefined' && module.exports) module.exports = PACKS;
root.BotVaadaPacks = PACKS;
})(typeof window !== 'undefined' ? window : globalThis);
