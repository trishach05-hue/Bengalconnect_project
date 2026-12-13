/**
 * BengalConnect — West Bengal 23 Districts Local Directory
 * Real-world Hyperlocal Directory covering all 23 Districts of West Bengal.
 */

(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. All 23 Administrative Districts of West Bengal with Metadata
  // ---------------------------------------------------------------------------
  const WEST_BENGAL_DISTRICTS = [
    { name: "Alipurduar", bengali: "আলিপুরদুয়ার", division: "Jalpaiguri", hq: "Alipurduar", specialty: "Dooars, Buxa Tiger Reserve, Organic Tea Estates", icon: "🐘" },
    { name: "Bankura", bengali: "বাঁকুড়া", division: "Medinipur", hq: "Bankura", specialty: "Bishnupur Terracotta Temples, Baluchari Silk, Dokra Craft", icon: "🏺" },
    { name: "Birbhum", bengali: "বীরভূম", division: "Burdwan", hq: "Suri", specialty: "Santiniketan, Visva-Bharati, Baul Culture, Kantha Stitch", icon: "🎨" },
    { name: "Cooch Behar", bengali: "কোচবিহার", division: "Jalpaiguri", hq: "Cooch Behar", specialty: "Koch Royal Palace, Madan Mohan Temple, Sitalpati Mats", icon: "👑" },
    { name: "Dakshin Dinajpur", bengali: "দক্ষিণ দিনাজপুর", division: "Malda", hq: "Balurghat", specialty: "Tulaipanji Aromatic Rice, Tapan Dighi, Handlooms", icon: "🌾" },
    { name: "Darjeeling", bengali: "দার্জিলিং", division: "Jalpaiguri", hq: "Darjeeling", specialty: "World Famous Darjeeling Tea, Toy Train (UNESCO), Himalayas", icon: "🍵" },
    { name: "Hooghly", bengali: "হুগলী", division: "Burdwan", hq: "Chinsurah", specialty: "Chandannagar French Heritage, Dhaniakhali Saree, Bandel", icon: "⛵" },
    { name: "Howrah", bengali: "হাওড়া", division: "Presidency", hq: "Howrah", specialty: "Howrah Bridge, Belur Math, Engineering & Sweets", icon: "🌉" },
    { name: "Jalpaiguri", bengali: "জলপাইগুড়ি", division: "Jalpaiguri", hq: "Jalpaiguri", specialty: "Teesta River, Gorumara National Park, Tea Industry", icon: "🦏" },
    { name: "Jhargram", bengali: "ঝাড়গ্রাম", division: "Medinipur", hq: "Jhargram", specialty: "Chilkigarh Sacred Forest, Tribal Arts, Ecotourism", icon: "🏹" },
    { name: "Kalimpong", bengali: "কালিম্পং", division: "Jalpaiguri", hq: "Kalimpong", specialty: "Himalayan Floriculture, Tibetan Bakeries, Delo Hills", icon: "🌸" },
    { name: "Kolkata", bengali: "কলকাতা", division: "Presidency", hq: "Kolkata", specialty: "City of Joy, College Street, Park Street, Victoria Memorial", icon: "🚖" },
    { name: "Malda", bengali: "মালদা", division: "Malda", hq: "English Bazar", specialty: "Fazli & Himsagar Mangoes, Gour Historical Silk, Lacquer", icon: "🥭" },
    { name: "Murshidabad", bengali: "মুর্শিদাবাদ", division: "Malda", hq: "Berhampore", specialty: "Hazarduari Palace, Murshidabad Silk, Nawabi Heritage", icon: "🏰" },
    { name: "Nadia", bengali: "নদিয়া", division: "Presidency", hq: "Krishnanagar", specialty: "Mayapur ISKCON, Phulia Taant Sarees, Ghurni Clay Dolls", icon: "🪔" },
    { name: "North 24 Parganas", bengali: "উত্তর ২৪ পরগনা", division: "Presidency", hq: "Barasat", specialty: "Barrackpore Heritage, Mangroves gateway, Commerce", icon: "🏙️" },
    { name: "Paschim Bardhaman", bengali: "পশ্চিম বর্ধমান", division: "Burdwan", hq: "Asansol", specialty: "Durgapur Steel City, Asansol Commercial Hub, Mining", icon: "⚙️" },
    { name: "Paschim Medinipur", bengali: "পশ্চিম মেদিনীপুর", division: "Medinipur", hq: "Medinipur", specialty: "IIT Kharagpur Tech Hub, Brassware, Vidyasagar Heritage", icon: "🎓" },
    { name: "Purba Bardhaman", bengali: "পূর্ব বর্ধমান", division: "Burdwan", hq: "Bardhaman", specialty: "Sitabhog & Mihidana (GI Sweets), Rice Bowl of Bengal", icon: "🍛" },
    { name: "Purba Medinipur", bengali: "পূর্ব মেদিনীপুর", division: "Medinipur", hq: "Tamluk", specialty: "Digha & Mandarmani Beaches, Haldia Port, Cashews", icon: "🏖️" },
    { name: "Purulia", bengali: "পুরুলিয়া", division: "Medinipur", hq: "Purulia", specialty: "Ayodhya Hills, Charida Chhau Dance Masks (GI), Lacquer", icon: "🎭" },
    { name: "South 24 Parganas", bengali: "দক্ষিণ ২৪ পরগনা", division: "Presidency", hq: "Alipore", specialty: "Sundarbans National Park (Royal Bengal Tiger), Joynagar Moa", icon: "🐅" },
    { name: "Uttar Dinajpur", bengali: "উত্তর দিনাজপুর", division: "Malda", hq: "Raiganj", specialty: "Raiganj Kulik Bird Sanctuary, Terracotta & Jute Crafts", icon: "🦆" }
  ];

  // ---------------------------------------------------------------------------
  // 2. Comprehensive Curated Businesses for ALL 23 Districts
  // ---------------------------------------------------------------------------
  const INITIAL_BUSINESSES = [
    // 1. Kolkata (Presidency)
    {
      id: "kol-1",
      name: "Flurys Heritage Tearoom & Confectionery",
      bengaliName: "ফ্লুরিস কনফেকশনারি ও টি-রুম",
      category: "Dining & Sweets",
      district: "Kolkata",
      division: "Presidency",
      area: "Park Street",
      address: "18A Park Street, Park Street Area, Kolkata - 700016",
      pincode: "700016",
      phone: "+91 98300 12341",
      whatsapp: "919830012341",
      open: "07:30",
      close: "23:00",
      closedDays: [],
      priceRange: "₹₹₹",
      ratings: [5, 5, 5, 4, 5],
      verified: true,
      featured: true,
      established: "1927",
      desc: "Legendary European-style tearoom founded in 1927. Renowned for authentic English breakfast, rum balls, chocolate cubes, and specialty Darjeeling tea.",
      amenities: ["Air Conditioned", "Card Payment", "UPI Accepted", "Free Wi-Fi", "Wheelchair Accessible"],
      icon: "☕",
      color: "linear-gradient(135deg, #f59e0b, #d97706)",
      reviews: [
        { name: "Suman Sengupta", date: "2 days ago", stars: 5, text: "The English breakfast and heritage aura of Park Street are unmatched." },
        { name: "Priyanka Roy", date: "1 week ago", stars: 5, text: "Best chocolate rum balls and Darjeeling tea in Eastern India." }
      ]
    },
    {
      id: "kol-2",
      name: "Dasgupta & Co. 1886 Heritage Booksellers",
      bengaliName: "দাশগুপ্ত অ্যান্ড কোং বুকসেলার্স",
      category: "Education & Books",
      district: "Kolkata",
      division: "Presidency",
      area: "College Street (Boi Para)",
      address: "54/3 College Street, Kolkata - 700073",
      pincode: "700073",
      phone: "+91 98311 44552",
      whatsapp: "919831144552",
      open: "10:30",
      close: "19:30",
      closedDays: ["Sunday"],
      priceRange: "₹",
      ratings: [5, 5, 5, 5, 4],
      verified: true,
      featured: false,
      established: "1886",
      desc: "One of India's oldest surviving bookstores, operating since 1886 in the heart of Kolkata's Boi Para. Enormous repository of academic, literature, and rare Bengal titles.",
      amenities: ["UPI Accepted", "Card Payment", "Home Delivery", "Rare Books Sourcing"],
      icon: "📚",
      color: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
      reviews: [
        { name: "Prof. Anirban Bose", date: "3 weeks ago", stars: 5, text: "Treasure trove for researchers. The staff knows every corner of literature." }
      ]
    },
    {
      id: "kol-3",
      name: "CloudTech & Coworking Hub",
      bengaliName: "ক্লাউডটেক কো-ওয়ার্কিং হাফ",
      category: "Automobile & Tech",
      district: "Kolkata",
      division: "Presidency",
      area: "Salt Lake Sector V",
      address: "Block EP & GP, Sector V, Bidhannagar, Kolkata - 700091",
      pincode: "700091",
      phone: "+91 98305 67890",
      whatsapp: "919830567890",
      open: "08:00",
      close: "22:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [4, 5, 5, 4],
      verified: true,
      featured: false,
      established: "2018",
      desc: "Premier shared office and cloud services lab catering to startups, software engineers, and digital consultants in Kolkata's IT silicon corridor.",
      amenities: ["Air Conditioned", "High Speed Wi-Fi", "Free Parking", "UPI Accepted"],
      icon: "💻",
      color: "linear-gradient(135deg, #0284c7, #0369a1)",
      reviews: [
        { name: "Debojyoti Ghosh", date: "1 month ago", stars: 4, text: "Fast optical fiber, reliable power backup, and great coffee on tap." }
      ]
    },

    // 2. Darjeeling (Jalpaiguri)
    {
      id: "dar-1",
      name: "Glenary's Bakery, Restaurant & Pub",
      bengaliName: "গ্লেনারিজ বেকারি ও রেস্তোরাঁ",
      category: "Dining & Sweets",
      district: "Darjeeling",
      division: "Jalpaiguri",
      area: "Mall Road / Nehru Road",
      address: "Nehru Road, Near The Mall, Darjeeling - 734101",
      pincode: "734101",
      phone: "+91 98320 89012",
      whatsapp: "919832089012",
      open: "07:00",
      close: "21:30",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 5, 5, 5, 5],
      verified: true,
      featured: true,
      established: "1910",
      desc: "Iconic landmark bakery established over 100 years ago. Famous for freshly baked cinnamon buns, apple pies, chocolate eclairs, and rooftop mountain views of Kanchenjunga.",
      amenities: ["Air Conditioned", "Card Payment", "UPI Accepted", "Free Wi-Fi", "Mountain View"],
      icon: "🥧",
      color: "linear-gradient(135deg, #ea580c, #c2410c)",
      reviews: [
        { name: "Tenzing Sherpa", date: "4 days ago", stars: 5, text: "A visit to Darjeeling is incomplete without Glenary's morning tea and fresh pastries." }
      ]
    },
    {
      id: "dar-2",
      name: "Happy Valley Organic Tea Estate Tour & Teahouse",
      bengaliName: "হ্যাপি ভ্যালি অর্গানিক চা বাগান",
      category: "Tourism & Stays",
      district: "Darjeeling",
      division: "Jalpaiguri",
      area: "Lebong Cart Road",
      address: "Lebong Cart Road, Near Central Jail, Darjeeling - 734101",
      pincode: "734101",
      phone: "+91 98322 34567",
      whatsapp: "919832234567",
      open: "08:30",
      close: "17:00",
      closedDays: ["Sunday"],
      priceRange: "₹₹",
      ratings: [5, 4, 5, 5],
      verified: true,
      featured: false,
      established: "1854",
      desc: "Second oldest tea estate in Darjeeling. Offers authentic factory guided tours, tea plucking experiences, and direct tasting of first & second flush Muscatel orthodox tea.",
      amenities: ["UPI Accepted", "Card Payment", "Tea Tasting Sessions", "GI Tag Certified"],
      icon: "🍵",
      color: "linear-gradient(135deg, #16a34a, #15803d)",
      reviews: [
        { name: "Rohit Majumdar", date: "2 weeks ago", stars: 5, text: "Phenomenal tea tasting session with genuine 100% Muscatel Darjeeling tea." }
      ]
    },

    // 3. Kalimpong (Jalpaiguri)
    {
      id: "kal-1",
      name: "Gompu's Himalayan Diner & Bar",
      bengaliName: "গোম্পুজ হিমালয়ান ডাইনার",
      category: "Dining & Sweets",
      district: "Kalimpong",
      division: "Jalpaiguri",
      area: "D.B. Giri Road",
      address: "D.B. Giri Road, Main Market, Kalimpong - 734301",
      pincode: "734301",
      phone: "+91 98324 11223",
      whatsapp: "919832411223",
      open: "09:00",
      close: "21:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 4, 5, 4],
      verified: true,
      featured: false,
      established: "1972",
      desc: "Kalimpong's most cherished spot for authentic steaming momos, thukpa, Tibetan pork roast, and homemade Kalimpong cheese delights.",
      amenities: ["UPI Accepted", "Card Payment", "Authentic Local Cuisine"],
      icon: "🥟",
      color: "linear-gradient(135deg, #f97316, #ea580c)",
      reviews: [
        { name: "Kiran Chettri", date: "1 week ago", stars: 5, text: "The beef momos and clear soups are legends in Kalimpong." }
      ]
    },
    {
      id: "kal-2",
      name: "Pine View Exotic Cactus & Orchids Nursery",
      bengaliName: "পাইন ভিউ ক্যাকটাস ও অর্কিড নার্সারি",
      category: "Culture & Art",
      district: "Kalimpong",
      division: "Jalpaiguri",
      area: "Atisha Road",
      address: "Atisha Road, Kalimpong - 734301",
      pincode: "734301",
      phone: "+91 98326 55443",
      whatsapp: "919832655443",
      open: "08:30",
      close: "17:30",
      closedDays: [],
      priceRange: "₹",
      ratings: [5, 5, 4, 5],
      verified: true,
      featured: false,
      established: "1975",
      desc: "One of Asia's premier private cactus & succulent nurseries, housing over 1,500 rare species from Central and South America alongside Himalayan orchids.",
      amenities: ["UPI Accepted", "Plant Courier Shipping", "Guided Garden Walk"],
      icon: "🌵",
      color: "linear-gradient(135deg, #059669, #047857)",
      reviews: [
        { name: "Dr. Arundhati Das", date: "3 weeks ago", stars: 5, text: "Incredible botanical wonderland. Bought rare blooming succulents." }
      ]
    },

    // 4. Jalpaiguri (Jalpaiguri)
    {
      id: "jal-1",
      name: "Teesta Valley Forest Resort & Riverfront Diner",
      bengaliName: "তিস্তা ভ্যালি ফরেস্ট রিসর্ট",
      category: "Tourism & Stays",
      district: "Jalpaiguri",
      division: "Jalpaiguri",
      area: "Malbazar / NH 31D",
      address: "Near Teesta Barrage, NH 31D, Jalpaiguri - 735221",
      pincode: "735221",
      phone: "+91 98327 99881",
      whatsapp: "919832799881",
      open: "06:00",
      close: "22:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [4, 5, 4, 5],
      verified: true,
      featured: false,
      established: "2014",
      desc: "Serene ecotourism resort on the banks of the Teesta River with direct safari bookings to Gorumara and Murti forests.",
      amenities: ["Air Conditioned", "Free Parking", "UPI Accepted", "Jungle Safari Desk"],
      icon: "🏕️",
      color: "linear-gradient(135deg, #0d9488, #0f766e)",
      reviews: [
        { name: "Subrata Paul", date: "2 weeks ago", stars: 5, text: "Great stop before entering Dooars forests. Excellent river fish curry." }
      ]
    },

    // 5. Alipurduar (Jalpaiguri)
    {
      id: "ali-1",
      name: "Buxa Tiger Trail Safari & Ecoresort",
      bengaliName: "বক্সা টাইগার সাফারি ও ইকো-স্টে",
      category: "Tourism & Stays",
      district: "Alipurduar",
      division: "Jalpaiguri",
      area: "Rajabhatkhawa",
      address: "Near Forest Gate, Rajabhatkhawa, Alipurduar - 736123",
      pincode: "736123",
      phone: "+91 98328 12349",
      whatsapp: "919832812349",
      open: "06:00",
      close: "21:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 4, 5, 5],
      verified: true,
      featured: true,
      established: "2016",
      desc: "Licensed eco-resort organizing certified Buxa Tiger Reserve treks, birdwatching expeditions, and authentic Rava tribal cultural experiences.",
      amenities: ["Free Parking", "UPI Accepted", "Trekking Guides", "Home Cooked Meals"],
      icon: "🐅",
      color: "linear-gradient(135deg, #f59e0b, #b45309)",
      reviews: [
        { name: "Debabrata Mitra", date: "5 days ago", stars: 5, text: "Saw hornbills and wild elephants right near the forest boundary! Unforgettable." }
      ]
    },
    {
      id: "ali-2",
      name: "Dooars Orthodox Tea & Spices Emporium",
      bengaliName: "ডুয়ার্স অর্থোডক্স টি ও মশলা ভাণ্ডার",
      category: "Retail & Shopping",
      district: "Alipurduar",
      division: "Jalpaiguri",
      area: "Alipurduar Junction",
      address: "Station Road, Alipurduar Junction - 736123",
      pincode: "736123",
      phone: "+91 98328 88771",
      whatsapp: "919832888771",
      open: "09:00",
      close: "20:30",
      closedDays: [],
      priceRange: "₹",
      ratings: [4, 5, 5],
      verified: true,
      featured: false,
      established: "2005",
      desc: "Direct-from-garden Dooars CTC, green tea, and wild black cardamoms sourced directly from local cooperatives in Alipurduar and Kalchini.",
      amenities: ["UPI Accepted", "Courier Delivery", "Pure Organic"],
      icon: "🍃",
      color: "linear-gradient(135deg, #15803d, #14532d)",
      reviews: [
        { name: "Amit Sarkar", date: "2 weeks ago", stars: 5, text: "Strong aroma CTC tea at wholesale factory price." }
      ]
    },

    // 6. Cooch Behar (Jalpaiguri)
    {
      id: "coo-1",
      name: "Rajbari Sweets & Royal Mishti Hub",
      bengaliName: "রাজবাড়ি মিষ্টি ও রয়্যাল ভোগ",
      category: "Dining & Sweets",
      district: "Cooch Behar",
      division: "Jalpaiguri",
      area: "Keshab Road",
      address: "Near Cooch Behar Palace Main Gate, Keshab Road, Cooch Behar - 736101",
      pincode: "736101",
      phone: "+91 98329 22334",
      whatsapp: "919832922334",
      open: "07:30",
      close: "21:30",
      closedDays: [],
      priceRange: "₹",
      ratings: [5, 4, 5, 5],
      verified: true,
      featured: false,
      established: "1968",
      desc: "Famous for traditional North Bengal Rajbhog, Kacha Golla, and local Chenabora recipes handed down from the royal palace kitchens of Maharaja Nripendra Narayan.",
      amenities: ["UPI Accepted", "Air Conditioned", "Special Gift Packaging"],
      icon: "🍧",
      color: "linear-gradient(135deg, #e11d48, #be123c)",
      reviews: [
        { name: "Nabanita Barman", date: "1 month ago", stars: 5, text: "Authentic Rajbari Mishti. Pure chhena and divine taste." }
      ]
    },
    {
      id: "coo-2",
      name: "Cooch Behar Sitalpati Mats & Cane Craft Guild",
      bengaliName: "শীতলপাটি ও বেতের হস্তশিল্প সমবায়",
      category: "Handloom & Crafts",
      district: "Cooch Behar",
      division: "Jalpaiguri",
      area: "Ghughumari",
      address: "Ghughumari Artisan Hub, Cooch Behar - 736170",
      pincode: "736170",
      phone: "+91 98329 77889",
      whatsapp: "919832977889",
      open: "09:30",
      close: "19:00",
      closedDays: ["Sunday"],
      priceRange: "₹₹",
      ratings: [5, 5, 5],
      verified: true,
      featured: true,
      established: "1982",
      desc: "GI certified traditional Sitalpati (cool mats) woven from Maranta arundinacea (Murta plants). Acclaimed worldwide for their natural cooling properties.",
      amenities: ["UPI Accepted", "GI Tag Certified", "National Awardee Weavers", "Home Delivery"],
      icon: "🌾",
      color: "linear-gradient(135deg, #ca8a04, #a16207)",
      reviews: [
        { name: "Sharmila Sen", date: "3 weeks ago", stars: 5, text: "Keeps the bed naturally cool during humid summer months. Genuine master craft." }
      ]
    },

    // 7. Uttar Dinajpur (Malda)
    {
      id: "utd-1",
      name: "Raiganj Kulik Bird Sanctuary Forest Lodge",
      bengaliName: "রায়গঞ্জ কুলিক পক্ষীনিবাস ইকো-লজ",
      category: "Tourism & Stays",
      district: "Uttar Dinajpur",
      division: "Malda",
      area: "Karnajora / Raiganj",
      address: "Near Kulik Bird Sanctuary, Raiganj, Uttar Dinajpur - 733134",
      pincode: "733134",
      phone: "+91 98330 33445",
      whatsapp: "919833033445",
      open: "06:00",
      close: "21:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [4, 5, 4, 5],
      verified: true,
      featured: false,
      established: "2011",
      desc: "Eco-lodge situated near Asia's largest open heronry bird sanctuary. Prime hotspot to observe openbill storks, egrets, and kingfishers.",
      amenities: ["Free Parking", "Binocular Rentals", "UPI Accepted", "Local Dining"],
      icon: "🦆",
      color: "linear-gradient(135deg, #0284c7, #075985)",
      reviews: [
        { name: "Prasenjit Kundu", date: "2 weeks ago", stars: 5, text: "Tens of thousands of migratory birds right from the balcony during monsoon." }
      ]
    },

    // 8. Dakshin Dinajpur (Malda)
    {
      id: "dkd-1",
      name: "Balurghat Tulaipanji Aromatic Rice Consortium",
      bengaliName: "তুলাইপাঞ্জি সুগন্ধি চাল বিপণি",
      category: "Retail & Shopping",
      district: "Dakshin Dinajpur",
      division: "Malda",
      area: "R.N. Tagore Road",
      address: "R.N. Tagore Road, Balurghat, Dakshin Dinajpur - 733101",
      pincode: "733101",
      phone: "+91 98331 44556",
      whatsapp: "919833144556",
      open: "09:00",
      close: "20:00",
      closedDays: ["Sunday"],
      priceRange: "₹",
      ratings: [5, 5, 5, 4],
      verified: true,
      featured: false,
      established: "1994",
      desc: "Certified source for West Bengal's GI-tagged indigenous Tulaipanji aromatic rice, famed for non-sticky grains, delicious aroma, and pulao preparation.",
      amenities: ["UPI Accepted", "Bulk Shipping", "GI Tag Certified"],
      icon: "🍚",
      color: "linear-gradient(135deg, #84cc16, #4d7c0f)",
      reviews: [
        { name: "Moumita Bhattacharya", date: "1 month ago", stars: 5, text: "The aroma of this rice filled our whole kitchen. Unbelievable fragrance." }
      ]
    },
    {
      id: "dkd-2",
      name: "Mangaldweep Health & Diagnostics Center",
      bengaliName: "মঙ্গলদ্বীপ হেলথ ও ডায়াগনস্টিক",
      category: "Health & Diagnostics",
      district: "Dakshin Dinajpur",
      division: "Malda",
      area: "Hospital More",
      address: "Hospital More, Balurghat, Dakshin Dinajpur - 733101",
      pincode: "733101",
      phone: "+91 98331 88990",
      whatsapp: "919833188990",
      open: "07:00",
      close: "21:30",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [4, 5, 4],
      verified: true,
      featured: false,
      established: "2015",
      desc: "Trusted polyclinic offering digital X-ray, 4D ultrasound, path labs, and specialist consultations with doctors visiting from Kolkata and Siliguri.",
      amenities: ["Air Conditioned", "Emergency Sample Pickup", "Card Payment", "UPI Accepted"],
      icon: "🩺",
      color: "linear-gradient(135deg, #06b6d4, #0891b2)",
      reviews: [
        { name: "Tapas Das", date: "3 weeks ago", stars: 4, text: "Accurate reports and gentle staff. A blessing for Balurghat residents." }
      ]
    },

    // 9. Malda (Malda)
    {
      id: "mal-1",
      name: "Malda Fazli & Himsagar Mango Consortium",
      bengaliName: "মালদা আম উৎপাদক সমবায় সমিতি",
      category: "Retail & Shopping",
      district: "Malda",
      division: "Malda",
      area: "English Bazar",
      address: "NH 34 Bypass, English Bazar, Malda - 732101",
      pincode: "732101",
      phone: "+91 98332 55667",
      whatsapp: "919833255667",
      open: "08:00",
      close: "20:00",
      closedDays: [],
      priceRange: "₹",
      ratings: [5, 5, 5, 5],
      verified: true,
      featured: true,
      established: "1988",
      desc: "Official farmers' cooperative delivering GI-certified Fazli, Himsagar, Lakshmanbhog, and Langra mangoes, alongside natural mango pulp and preserves.",
      amenities: ["UPI Accepted", "Pan-India Courier", "GI Tag Certified", "Wholesale Lots"],
      icon: "🥭",
      color: "linear-gradient(135deg, #f59e0b, #d97706)",
      reviews: [
        { name: "Anupam Mukherjee", date: "1 week ago", stars: 5, text: "Sweetest Himsagar and enormous Fazli mangoes straight from Malda orchards." }
      ]
    },
    {
      id: "mal-2",
      name: "Gour Heritage Silk & Khadi Weavers",
      bengaliName: "গৌড় সিল্ক ও খাদি তাঁতি সমবায়",
      category: "Handloom & Crafts",
      district: "Malda",
      division: "Malda",
      area: "Old Malda",
      address: "Sujapur Handloom Cluster, Malda - 732206",
      pincode: "732206",
      phone: "+91 98332 99001",
      whatsapp: "919833299001",
      open: "09:30",
      close: "19:00",
      closedDays: ["Sunday"],
      priceRange: "₹₹",
      ratings: [5, 4, 5],
      verified: true,
      featured: false,
      established: "1978",
      desc: "Direct loom outlet of Sujapur mulberry silk weavers. Specializes in pure silk yardage, traditional kurtas, and lightweight Malda silk drapes.",
      amenities: ["UPI Accepted", "Custom Tailoring", "Pure Silk Mark Certified"],
      icon: "🧵",
      color: "linear-gradient(135deg, #ec4899, #be185d)",
      reviews: [
        { name: "Kakoli Sen", date: "2 months ago", stars: 5, text: "100% genuine silk at genuine weaver prices." }
      ]
    },

    // 10. Murshidabad (Malda)
    {
      id: "mur-1",
      name: "Hazarduari Royal Murshidabad Silk & Baluchari",
      bengaliName: "হাজারদুয়ারি রয়্যাল সিল্ক ভবন",
      category: "Handloom & Crafts",
      district: "Murshidabad",
      division: "Malda",
      area: "Lalbagh / Hazarduari",
      address: "Opposite Hazarduari Palace Gate, Lalbagh, Murshidabad - 742149",
      pincode: "742149",
      phone: "+91 98333 66778",
      whatsapp: "919833366778",
      open: "09:00",
      close: "20:30",
      closedDays: [],
      priceRange: "₹₹₹",
      ratings: [5, 5, 5, 4, 5],
      verified: true,
      featured: true,
      established: "1954",
      desc: "Prestigious silk emporium featuring world-renowned Murshidabad pure mulberry silks, authentic Swarnachari and Baluchari sarees with mythological pallu art.",
      amenities: ["Air Conditioned", "Card Payment", "UPI Accepted", "Silk Mark Certified", "Worldwide Delivery"],
      icon: "👘",
      color: "linear-gradient(135deg, #9333ea, #7e22ce)",
      reviews: [
        { name: "Barnali Ganguly", date: "6 days ago", stars: 5, text: "The Swarnachari saree I purchased here is an heirloom piece. Remarkable detailing." }
      ]
    },
    {
      id: "mur-2",
      name: "Nawabi Murshidabad Biryani & Chanabora",
      bengaliName: "নওয়াবি বিরিয়ানি ও ছানাবড়া হাউস",
      category: "Dining & Sweets",
      district: "Murshidabad",
      division: "Malda",
      area: "Berhampore",
      address: "Panchanantala, Berhampore, Murshidabad - 742101",
      pincode: "742101",
      phone: "+91 98333 11229",
      whatsapp: "919833311229",
      open: "11:30",
      close: "22:30",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 5, 4, 5],
      verified: true,
      featured: false,
      established: "1980",
      desc: "Authentic Nawabi cuisine prepared according to historic Murshidabad royal recipes. Famous for saffron-infused mutton biryani and hot Berhampore Chanabora sweets.",
      amenities: ["Air Conditioned", "UPI Accepted", "Home Delivery", "Family Dining"],
      icon: "🍲",
      color: "linear-gradient(135deg, #d97706, #b45309)",
      reviews: [
        { name: "Kallol Ghosh", date: "2 weeks ago", stars: 5, text: "Chanabora here melts in your mouth! Rich aromatic biryani." }
      ]
    },

    // 11. Nadia (Presidency)
    {
      id: "nad-1",
      name: "Phulia Handloom Taant Weavers Cooperative",
      bengaliName: "ফুলিয়া তাঁতি সমবায় সমিতি",
      category: "Handloom & Crafts",
      district: "Nadia",
      division: "Presidency",
      area: "Phulia",
      address: "Station Road, Phulia Handloom Cluster, Nadia - 741402",
      pincode: "741402",
      phone: "+91 98334 77889",
      whatsapp: "91983477889",
      open: "08:30",
      close: "19:30",
      closedDays: ["Thursday"],
      priceRange: "₹₹",
      ratings: [5, 5, 5, 5],
      verified: true,
      featured: true,
      established: "1962",
      desc: "Apex handloom society producing Bengal's celebrated Phulia and Santipur fine cotton Taant, Jamdani, and linen sarees directly from master artisan looms.",
      amenities: ["UPI Accepted", "Direct From Looms", "Handloom Mark", "Nationwide Courier"],
      icon: "🧵",
      color: "linear-gradient(135deg, #0284c7, #0369a1)",
      reviews: [
        { name: "Swati Chakraborty", date: "1 week ago", stars: 5, text: "Direct price from weavers with zero middlemen. The Jamdani quality is majestic." }
      ]
    },
    {
      id: "nad-2",
      name: "Krishnanagar Ghurni Clay Doll Emporium",
      bengaliName: "কৃষ্ণনগর ঘূর্ণি মাটির পুতুল বিপণি",
      category: "Culture & Art",
      district: "Nadia",
      division: "Presidency",
      area: "Ghurni / Krishnanagar",
      address: "Ghurni Artists Village, Krishnanagar, Nadia - 741101",
      pincode: "741101",
      phone: "+91 98334 22330",
      whatsapp: "919833422330",
      open: "09:30",
      close: "20:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 5, 4, 5],
      verified: true,
      featured: false,
      established: "1948",
      desc: "Hyper-realistic clay figurines created by state and national award-winning clay sculptors of Ghurni. Includes miniature vendors, folk musicians, and deity idols.",
      amenities: ["UPI Accepted", "Custom Orders", "Safe Thermocol Packaging"],
      icon: "🏺",
      color: "linear-gradient(135deg, #c2410c, #9a3412)",
      reviews: [
        { name: "Aloke Chatterjee", date: "3 weeks ago", stars: 5, text: "The detail on the clay figurines is so realistic you have to touch to believe it's clay." }
      ]
    },
    {
      id: "nad-3",
      name: "Govinda's Pure Veg & Guest House",
      bengaliName: "গোবিন্দাস নিরামিষ ভোজনালয়",
      category: "Dining & Sweets",
      district: "Nadia",
      division: "Presidency",
      area: "Mayapur",
      address: "Near ISKCON Temple Main Gate, Mayapur, Nadia - 741313",
      pincode: "741313",
      phone: "+91 98334 99009",
      whatsapp: "919833499009",
      open: "07:00",
      close: "21:30",
      closedDays: [],
      priceRange: "₹",
      ratings: [5, 5, 5],
      verified: true,
      featured: false,
      established: "1998",
      desc: "Pure sattvic vegetarian thalis, paneer specialties, fresh fruit juices, and sweets prepared with pure ghee for spiritual travelers in Mayapur.",
      amenities: ["Air Conditioned", "Pure Vegetarian", "UPI Accepted", "Temple Proximity"],
      icon: "🥗",
      color: "linear-gradient(135deg, #16a34a, #15803d)",
      reviews: [
        { name: "Sunil Sharma", date: "4 days ago", stars: 5, text: "Sacred atmosphere, extremely hygienic food, and friendly staff." }
      ]
    },

    // 12. Birbhum (Burdwan)
    {
      id: "bir-1",
      name: "Amar Kutir Artisan Society & Leather Crafts",
      bengaliName: "আমার কুটির সোসাইটি ফর রুরাল ডেভেলপমেন্ট",
      category: "Handloom & Crafts",
      district: "Birbhum",
      division: "Burdwan",
      area: "Santiniketan / Bolpur",
      address: "Amar Kutir Road, Near Kopai River, Santiniketan, Bolpur - 731236",
      pincode: "731236",
      phone: "+91 98335 88990",
      whatsapp: "919833588990",
      open: "09:00",
      close: "18:00",
      closedDays: ["Wednesday"],
      priceRange: "₹₹",
      ratings: [5, 5, 5, 5],
      verified: true,
      featured: true,
      established: "1927",
      desc: "Famed cooperative society founded during the freedom movement. Pioneer of Santiniketan embossed batik leather bags, Kantha stitch sarees, and bamboo crafts.",
      amenities: ["UPI Accepted", "Card Payment", "Fair Trade Certified", "Parking Available"],
      icon: "👜",
      color: "linear-gradient(135deg, #9f1239, #881337)",
      reviews: [
        { name: "Rituparna Sengupta", date: "5 days ago", stars: 5, text: "The embossed leather handbags and Kantha dupattas are world class." }
      ]
    },
    {
      id: "bir-2",
      name: "Sonajhuri Baul Folk Cafe & Haat Kendra",
      bengaliName: "সোনাঝুরি বাউল ফোক কাফে",
      category: "Dining & Sweets",
      district: "Birbhum",
      division: "Burdwan",
      area: "Khowai / Bolpur",
      address: "Khowai Forest Road, Sonajhuri, Santiniketan - 731204",
      pincode: "731204",
      phone: "+91 98335 44551",
      whatsapp: "919833544551",
      open: "08:00",
      close: "21:00",
      closedDays: [],
      priceRange: "₹",
      ratings: [4, 5, 5, 4],
      verified: true,
      featured: false,
      established: "2015",
      desc: "Folk music open-air courtyard restaurant serving aromatic Govindobhog rice, Postor Bora (poppy seed fritters), and tea while Bauls perform live Ektara songs.",
      amenities: ["Live Folk Music", "Outdoor Seating", "UPI Accepted", "Traditional Bengali Thali"],
      icon: "🪕",
      color: "linear-gradient(135deg, #d97706, #78350f)",
      reviews: [
        { name: "Arka Sen", date: "2 weeks ago", stars: 5, text: "Listening to Baul songs under Sonajhuri trees with Postor Bora and tea is heaven." }
      ]
    },

    // 13. Bankura (Medinipur)
    {
      id: "ban-1",
      name: "Bishnupur Terracotta & Baluchari Silk Bhavan",
      bengaliName: "বিষ্ণুপুর পোড়ামাটি ও বালুচরি ভবন",
      category: "Handloom & Crafts",
      district: "Bankura",
      division: "Medinipur",
      area: "Rasmancha Road / Bishnupur",
      address: "Near Rasmancha Heritage Site, Bishnupur, Bankura - 722122",
      pincode: "722122",
      phone: "+91 98336 12345",
      whatsapp: "919833612345",
      open: "09:00",
      close: "20:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 5, 5, 5, 5],
      verified: true,
      featured: true,
      established: "1960",
      desc: "Authentic source for iconic Bankura Terracotta Horses, Panchmura terracotta pottery, Dokra metal castings, and original Baluchari sarees depicting epics.",
      amenities: ["UPI Accepted", "Card Payment", "GI Tag Certified", "National Award Artisans", "Safe Delivery"],
      icon: "🐎",
      color: "linear-gradient(135deg, #b45309, #78350f)",
      reviews: [
        { name: "Dr. Sumit Karmakar", date: "1 week ago", stars: 5, text: "Purchased a pair of authentic long-eared Bankura horses. Exceptional craftsmanship." }
      ]
    },
    {
      id: "ban-2",
      name: "Mukutmanipur Lake View Ecoresort",
      bengaliName: "মুকুটমণিপুর লেক ভিউ ইকো-রিসর্ট",
      category: "Tourism & Stays",
      district: "Bankura",
      division: "Medinipur",
      area: "Mukutmanipur Dam",
      address: "Hilltop Road, Overlooking Kangsabati Dam, Mukutmanipur - 722135",
      pincode: "722135",
      phone: "+91 98336 66778",
      whatsapp: "919833666778",
      open: "06:00",
      close: "22:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 4, 5, 4],
      verified: true,
      featured: false,
      established: "2012",
      desc: "Lakefront resort near India's second largest earthen dam. Offers boating packages, bonfire evenings, and guided visits to deer park and tribal settlements.",
      amenities: ["Air Conditioned", "Free Parking", "UPI Accepted", "Lake View Dining", "Boat Safari Booking"],
      icon: "⛵",
      color: "linear-gradient(135deg, #0284c7, #0f766e)",
      reviews: [
        { name: "Jayanta Mondal", date: "3 weeks ago", stars: 5, text: "Panoramic view of the lake sunset from the room terrace." }
      ]
    },

    // 14. Purulia (Medinipur)
    {
      id: "pur-1",
      name: "Charida Chhau Mask Artists Guild",
      bengaliName: "চড়িদা ছৌ মুখোশ শিল্পী কেন্দ্র",
      category: "Culture & Art",
      district: "Purulia",
      division: "Medinipur",
      area: "Charida / Baghmundi",
      address: "Chhau Mask Artist Village, Charida, Baghmundi, Purulia - 723152",
      pincode: "723152",
      phone: "+91 98337 22334",
      whatsapp: "919833722334",
      open: "08:30",
      close: "19:30",
      closedDays: [],
      priceRange: "₹",
      ratings: [5, 5, 5, 5],
      verified: true,
      featured: true,
      established: "1950",
      desc: "The heart of Bengal's GI-tagged Chhau dance masks. Watch master craftsmen sculpt clay, paper-mache, and decorate magnificent masks of Goddess Durga and demons.",
      amenities: ["UPI Accepted", "GI Tag Certified", "Custom Mask Orders", "Live Workshop Demos"],
      icon: "🎭",
      color: "linear-gradient(135deg, #ea580c, #991b1b)",
      reviews: [
        { name: "Debalina Banerjee", date: "2 weeks ago", stars: 5, text: "The entire village makes art! Bought a magnificent Durga mask for our drawing room." }
      ]
    },
    {
      id: "pur-2",
      name: "Ayodhya Hilltop Ecoresort & Camp",
      bengaliName: "অযোধ্যা পাহাড় ইকো ক্যাম্প ও কটেজ",
      category: "Tourism & Stays",
      district: "Purulia",
      division: "Medinipur",
      area: "Ayodhya Pahar",
      address: "Near Turga Falls & Upper Dam, Ayodhya Hills, Purulia - 723143",
      pincode: "723143",
      phone: "+91 98337 77889",
      whatsapp: "919833777889",
      open: "06:00",
      close: "21:30",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 4, 5, 5],
      verified: true,
      featured: false,
      established: "2017",
      desc: "Nature retreat nestled among the rugged granite hills of Ayodhya. Organizes guided treks to Bamni Falls, rock climbing sessions, and tribal Chhau night performances.",
      amenities: ["Free Parking", "Trek Guides", "UPI Accepted", "Campfire", "Traditional Bengal Cuisine"],
      icon: "⛰️",
      color: "linear-gradient(135deg, #059669, #065f46)",
      reviews: [
        { name: "Tanmoy Dutta", date: "1 month ago", stars: 5, text: "Serene mountain views, red soil, Palash blooms in spring, and clean tents." }
      ]
    },

    // 15. Jhargram (Medinipur)
    {
      id: "jha-1",
      name: "Chilkigarh Heritage Forest Retreat",
      bengaliName: "চিলকিগড় হেরিটেজ ফরেস্ট রিট্রিট",
      category: "Tourism & Stays",
      district: "Jhargram",
      division: "Medinipur",
      area: "Chilkigarh / Jamboni",
      address: "Near Kanak Durga Temple, Chilkigarh, Jhargram - 721501",
      pincode: "721501",
      phone: "+91 98338 33445",
      whatsapp: "919833833445",
      open: "07:00",
      close: "21:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [4, 5, 5, 4],
      verified: true,
      featured: false,
      established: "2019",
      desc: "Tranquil forest eco-resort situated adjacent to the Dulung River and the historic medicinal sacred grove of Chilkigarh Kanak Durga Temple.",
      amenities: ["Free Parking", "UPI Accepted", "Forest Trails", "Authentic Jangalmahal Meals"],
      icon: "🌳",
      color: "linear-gradient(135deg, #15803d, #166534)",
      reviews: [
        { name: "Anindya Roy", date: "3 weeks ago", stars: 5, text: "Peaceful escape into the Sal and Mahua forests of Jangalmahal." }
      ]
    },
    {
      id: "jha-2",
      name: "Jhargram Tribal Dokra & Sal Leaf Handicrafts",
      bengaliName: "ঝাড়গ্রাম ট্রাইবাল ডোকরা ও শালপাতা শিল্প",
      category: "Handloom & Crafts",
      district: "Jhargram",
      division: "Medinipur",
      area: "Jhargram Town",
      address: "Artisan Complex, Court Road, Jhargram - 721507",
      pincode: "721507",
      phone: "+91 98338 88990",
      whatsapp: "919833888990",
      open: "09:30",
      close: "19:30",
      closedDays: ["Sunday"],
      priceRange: "₹",
      ratings: [5, 4, 5],
      verified: true,
      featured: false,
      established: "2008",
      desc: "Direct artisan sales for lost-wax cast Dokra metal figurines, organic pressed Sal leaf dinnerware, and hand-embroidered tribal jackets.",
      amenities: ["UPI Accepted", "Eco Friendly Products", "Direct Weaver Sales"],
      icon: "🪵",
      color: "linear-gradient(135deg, #a16207, #713f12)",
      reviews: [
        { name: "Chandana Murmu", date: "1 month ago", stars: 5, text: "High quality authentic Dokra statuettes directly supporting Santhal artisans." }
      ]
    },

    // 16. Purba Bardhaman (Burdwan)
    {
      id: "pbd-1",
      name: "Ganesh Sweets — Famous Sitabhog & Mihidana",
      bengaliName: "গণেশ সুইটস — খাঁটি সীতাভোগ ও মিহিদানার আদি বিপণি",
      category: "Dining & Sweets",
      district: "Purba Bardhaman",
      division: "Burdwan",
      area: "B.C. Road / Burdwan Town",
      address: "12/A B.C. Road, Near Curzon Gate, Bardhaman - 713101",
      pincode: "713101",
      phone: "+91 98339 11223",
      whatsapp: "919833911223",
      open: "06:30",
      close: "22:00",
      closedDays: [],
      priceRange: "₹",
      ratings: [5, 5, 5, 5, 5],
      verified: true,
      featured: true,
      established: "1904",
      desc: "The authentic home of West Bengal's GI-tagged Sitabhog and Mihidana sweets, prepared with genuine pure cow ghee, Gobindobhog rice flour, and high-grade chhena.",
      amenities: ["UPI Accepted", "Air Conditioned", "Special Gift Tin Packaging", "GI Tag Certified"],
      icon: "🍯",
      color: "linear-gradient(135deg, #f59e0b, #b45309)",
      reviews: [
        { name: "Pradip Sen", date: "3 days ago", stars: 5, text: "Nothing compares to the original Burdwan Curzon Gate Sitabhog with tiny Gulab Jamuns." }
      ]
    },
    {
      id: "pbd-2",
      name: "Burdwan Agro Inputs & Hybrid Seed Depot",
      bengaliName: "বর্ধমান এগ্রো সিড ও কৃষি সরঞ্জাম",
      category: "Retail & Shopping",
      district: "Purba Bardhaman",
      division: "Burdwan",
      area: "Station Bazar",
      address: "Station Bazar Main Road, Bardhaman - 713101",
      pincode: "713101",
      phone: "+91 98339 66778",
      whatsapp: "919833966778",
      open: "08:30",
      close: "19:30",
      closedDays: ["Sunday"],
      priceRange: "₹",
      ratings: [4, 5, 4],
      verified: true,
      featured: false,
      established: "1996",
      desc: "Agricultural supply supercenter serving farmers of the Rice Bowl of Bengal with government certified paddy seeds, micro-nutrients, and solar spray pumps.",
      amenities: ["UPI Accepted", "Soil Testing Support", "Agronomist Advice"],
      icon: "🌱",
      color: "linear-gradient(135deg, #65a30d, #4d7c0f)",
      reviews: [
        { name: "Ratan Bagdi", date: "2 weeks ago", stars: 5, text: "Quality seeds with high germination rate. Knowledgeable shopkeeper." }
      ]
    },

    // 17. Paschim Bardhaman (Burdwan)
    {
      id: "pwb-1",
      name: "City Centre Electronics & Computer World",
      bengaliName: "সিটি সেন্টার ইলেকট্রনিক্স ও টেক মল",
      category: "Automobile & Tech",
      district: "Paschim Bardhaman",
      division: "Burdwan",
      area: "Durgapur City Centre",
      address: "Commercial Complex, City Centre, Durgapur - 713216",
      pincode: "713216",
      phone: "+91 98340 22334",
      whatsapp: "919834022334",
      open: "10:00",
      close: "21:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [4, 4, 5, 5],
      verified: true,
      featured: false,
      established: "2006",
      desc: "Premier computer hardware, gaming rigs, CCTV solutions, and authorized repair center catering to engineering students, colleges, and IT firms in Durgapur.",
      amenities: ["Air Conditioned", "Card Payment", "UPI Accepted", "Free Parking", "Same Day Service"],
      icon: "🖥️",
      color: "linear-gradient(135deg, #2563eb, #1d4ed8)",
      reviews: [
        { name: "Avik Roy", date: "1 month ago", stars: 5, text: "Fixed my laptop screen within 2 hours. Very professional staff." }
      ]
    },
    {
      id: "pwb-2",
      name: "Asansol Industrial Tools & Hardware Mart",
      bengaliName: "আসানসোল হার্ডওয়্যার ও ইন্ডাস্ট্রিয়াল মার্টার",
      category: "Automobile & Tech",
      district: "Paschim Bardhaman",
      division: "Burdwan",
      area: "Burnpur Road / Asansol",
      address: "Burnpur Road, Near Asansol Station, Asansol - 713304",
      pincode: "713304",
      phone: "+91 98340 77889",
      whatsapp: "919834077889",
      open: "09:00",
      close: "20:00",
      closedDays: ["Sunday"],
      priceRange: "₹₹",
      ratings: [5, 4, 4],
      verified: true,
      featured: false,
      established: "1984",
      desc: "Supplying industrial machinery parts, welding consumables, power tools, and bearings to heavy industries, railways, and coal engineering units.",
      amenities: ["Card Payment", "UPI Accepted", "Wholesale Supply", "GST Invoicing"],
      icon: "🔧",
      color: "linear-gradient(135deg, #475569, #334155)",
      reviews: [
        { name: "S. K. Mukherjee", date: "3 weeks ago", stars: 4, text: "All standard industrial grades available in stock." }
      ]
    },

    // 18. Hooghly (Burdwan)
    {
      id: "hoo-1",
      name: "Grand Cafe & French Bakery",
      bengaliName: "গ্র্যান্ড কাফে ও ফ্রেঞ্চ বেকারি",
      category: "Dining & Sweets",
      district: "Hooghly",
      division: "Burdwan",
      area: "The Strand / Chandannagar",
      address: "The Strand Promenade, Chandannagar, Hooghly - 712136",
      pincode: "712136",
      phone: "+91 98341 33445",
      whatsapp: "919834133445",
      open: "08:00",
      close: "22:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 5, 4, 5],
      verified: true,
      featured: true,
      established: "1992",
      desc: "Charming riverside cafe facing the historic French colonial Strand on the Hooghly river. Renowned for French croissants, jalbhara talshwas sweets, and gourmet espresso.",
      amenities: ["Riverfront View", "Air Conditioned", "Free Wi-Fi", "UPI Accepted", "Outdoor Patio"],
      icon: "🥐",
      color: "linear-gradient(135deg, #f59e0b, #ea580c)",
      reviews: [
        { name: "Madhumita Das", date: "4 days ago", stars: 5, text: "Sitting along Chandannagar Strand watching boats with coffee and fresh croissants." }
      ]
    },
    {
      id: "hoo-2",
      name: "Dhaniakhali Traditional Taant Saree Emporium",
      bengaliName: "ধনেখালি তাঁত শাড়ি বিপণি",
      category: "Handloom & Crafts",
      district: "Hooghly",
      division: "Burdwan",
      area: "Dhaniakhali",
      address: "Dhaniakhali Weavers Society Road, Hooghly - 712302",
      pincode: "712302",
      phone: "+91 98341 88990",
      whatsapp: "919834188990",
      open: "09:30",
      close: "19:30",
      closedDays: ["Thursday"],
      priceRange: "₹",
      ratings: [5, 5, 5, 4],
      verified: true,
      featured: false,
      established: "1970",
      desc: "Birthplace of the legendary Dhaniakhali Taant Saree with its signature broad fish-motif and temple borders made from sturdy 100 count cotton threads.",
      amenities: ["UPI Accepted", "GI Tag Certified", "Direct Loom Pricing"],
      icon: "🧵",
      color: "linear-gradient(135deg, #0284c7, #075985)",
      reviews: [
        { name: "Jayashree Roy", date: "2 weeks ago", stars: 5, text: "Extremely comfortable summer sarees that last for decades." }
      ]
    },

    // 19. Howrah (Presidency)
    {
      id: "how-1",
      name: "Howrah Sweets & Golabari Jolbhora Bhavan",
      bengaliName: "হাওড়া গোলবাড়ি জলভরা ভবন",
      category: "Dining & Sweets",
      district: "Howrah",
      division: "Presidency",
      area: "Golabari / Howrah Station",
      address: "14 Dobson Road, Near Howrah AC Market, Howrah - 711101",
      pincode: "711101",
      phone: "+91 98342 11223",
      whatsapp: "919834211223",
      open: "06:30",
      close: "22:30",
      closedDays: [],
      priceRange: "₹",
      ratings: [5, 4, 5, 5],
      verified: true,
      featured: false,
      established: "1935",
      desc: "Celebrated sweetshop near Howrah terminal. Famous for Jolbhora Sandesh filled with liquid Nolen Gur (date palm syrup), Langcha, and authentic Radhaballabhi with Chholar Dal.",
      amenities: ["UPI Accepted", "Takeaway Packing", "Breakfast Counter"],
      icon: "🍮",
      color: "linear-gradient(135deg, #d97706, #92400e)",
      reviews: [
        { name: "Bikash Halder", date: "1 week ago", stars: 5, text: "Morning breakfast of Radhaballabhi here is mandatory before taking any train from Howrah." }
      ]
    },
    {
      id: "how-2",
      name: "Belur Polyclinic & Diagnostic Lab",
      bengaliName: "বেলুড় পলিক্লিনিক ও ডায়াগনস্টিক",
      category: "Health & Diagnostics",
      district: "Howrah",
      division: "Presidency",
      area: "Belur / G.T. Road",
      address: "G.T. Road, Near Belur Math Crossing, Howrah - 711202",
      pincode: "711202",
      phone: "+91 98342 66778",
      whatsapp: "919834266778",
      open: "07:00",
      close: "22:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 4, 4, 5],
      verified: true,
      featured: false,
      established: "2010",
      desc: "Full-service diagnostic center and polyclinic providing digital pathology, ECG, cardiology, pediatric, and general medicine consultations.",
      amenities: ["Air Conditioned", "UPI Accepted", "Card Payment", "Home Blood Collection"],
      icon: "🩺",
      color: "linear-gradient(135deg, #059669, #047857)",
      reviews: [
        { name: "Srabanti Ghosh", date: "3 weeks ago", stars: 4, text: "Fast reporting system and very gentle phlebotomists for senior citizens." }
      ]
    },

    // 20. Paschim Medinipur (Medinipur)
    {
      id: "pwm-1",
      name: "Kharagpur Tech Innovators Lab & 3D Print",
      bengaliName: "খড়গপুর টেক ইনোভেটরস ল্যাব",
      category: "Automobile & Tech",
      district: "Paschim Medinipur",
      division: "Medinipur",
      area: "IIT Kharagpur Gate Area",
      address: "Tech Market, IIT Main Gate Road, Kharagpur - 721302",
      pincode: "721302",
      phone: "+91 98343 22334",
      whatsapp: "919834322334",
      open: "09:00",
      close: "21:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 5, 5, 4],
      verified: true,
      featured: true,
      established: "2016",
      desc: "Hardware prototyping, CNC machining, rapid 3D printing, and electronics component supplies catering to IIT researchers, student robotics teams, and local startups.",
      amenities: ["Card Payment", "UPI Accepted", "High Speed Wi-Fi", "Student Discounts"],
      icon: "🔬",
      color: "linear-gradient(135deg, #7c3aed, #6d28d9)",
      reviews: [
        { name: "Sayantan Paul", date: "2 weeks ago", stars: 5, text: "Lifesaver for final year engineering prototypes and precision 3D resin prints." }
      ]
    },
    {
      id: "pwm-2",
      name: "Vidyasagar Heritage Book Depot & Stationery",
      bengaliName: "বিদ্যাসাগর হেরিটেজ বুক হাউস",
      category: "Education & Books",
      district: "Paschim Medinipur",
      division: "Medinipur",
      area: "Midnapore Town",
      address: "Keranitola, Midnapore Town, Paschim Medinipur - 721101",
      pincode: "721101",
      phone: "+91 98343 77889",
      whatsapp: "919834377889",
      open: "09:30",
      close: "20:30",
      closedDays: ["Sunday"],
      priceRange: "₹",
      ratings: [4, 5, 5],
      verified: true,
      featured: false,
      established: "1965",
      desc: "Historical bookstore stocking university textbooks, competitive examination modules (WBCS, NET/SET), and rich regional literature of Medinipur.",
      amenities: ["UPI Accepted", "Discount on Textbooks", "Home Delivery"],
      icon: "📖",
      color: "linear-gradient(135deg, #0284c7, #0369a1)",
      reviews: [
        { name: "Debabrata Patra", date: "1 month ago", stars: 5, text: "Every college and competitive exam book is readily available here." }
      ]
    },

    // 21. Purba Medinipur (Medinipur)
    {
      id: "pme-1",
      name: "Hotel Sea Hawk Beachfront Diner & Rooms",
      bengaliName: "হোটেল সি হক ও সমুদ্র ভোজনালয়",
      category: "Tourism & Stays",
      district: "Purba Medinipur",
      division: "Medinipur",
      area: "Sea Beach Road / Old Digha",
      address: "Sea Beach Road, Old Digha, Purba Medinipur - 721428",
      pincode: "721428",
      phone: "+91 98344 33445",
      whatsapp: "919834433445",
      open: "06:00",
      close: "23:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 4, 5, 4],
      verified: true,
      featured: true,
      established: "1983",
      desc: "One of Digha's most iconic beach hotels. Direct sea frontage, swimming pool, and a celebrated multi-cuisine restaurant serving fresh pomfret, prawn, and bhetki fish curries.",
      amenities: ["Direct Beach Access", "Air Conditioned", "Free Parking", "UPI Accepted", "Card Payment"],
      icon: "🏖️",
      color: "linear-gradient(135deg, #0284c7, #0ea5e9)",
      reviews: [
        { name: "Subhasish Das", date: "5 days ago", stars: 5, text: "Waking up to the sea waves crashing on the shore is paradise. Fresh jumbo prawns!" }
      ]
    },
    {
      id: "pme-2",
      name: "Tamluk Bell Metal & Brass Craft House",
      bengaliName: "তমলুক কাঁসা ও পিতল শিল্পালয়",
      category: "Handloom & Crafts",
      district: "Purba Medinipur",
      division: "Medinipur",
      area: "Tamluk Town",
      address: "Bargabhima Temple Road, Tamluk, Purba Medinipur - 721636",
      pincode: "721636",
      phone: "+91 98344 88990",
      whatsapp: "919834488990",
      open: "09:30",
      close: "19:30",
      closedDays: ["Sunday"],
      priceRange: "₹₹",
      ratings: [5, 5, 4],
      verified: true,
      featured: false,
      established: "1952",
      desc: "Specializing in handcrafted Bell Metal (Kansa) dinnerware, heavy brass temple lamps, and Tamralipta historical decorative artifacts.",
      amenities: ["UPI Accepted", "Card Payment", "Traditional Craft Certification"],
      icon: "🔔",
      color: "linear-gradient(135deg, #ca8a04, #854d0e)",
      reviews: [
        { name: "Gita Samanta", date: "3 weeks ago", stars: 5, text: "Kansa plates keep food healthy. Pure bronze and heavy weight craftsmanship." }
      ]
    },

    // 22. North 24 Parganas (Presidency)
    {
      id: "n24-1",
      name: "Jessore Road PolyClinic & Imaging",
      bengaliName: "যশোর রোড পলিক্লিনিক ও ইমেজিং",
      category: "Health & Diagnostics",
      district: "North 24 Parganas",
      division: "Presidency",
      area: "Barasat",
      address: "Dakbungalow More, Jessore Road, Barasat - 700124",
      pincode: "700124",
      phone: "+91 98345 11223",
      whatsapp: "919834511223",
      open: "07:30",
      close: "21:30",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [4, 5, 5, 4],
      verified: true,
      featured: false,
      established: "2013",
      desc: "Comprehensive outpatient clinic featuring multi-specialty OPD chambers, computerized lab tests, digital ultrasonography, and pharmacy counter.",
      amenities: ["Air Conditioned", "Wheelchair Accessible", "UPI Accepted", "Card Payment"],
      icon: "🏥",
      color: "linear-gradient(135deg, #0284c7, #0369a1)",
      reviews: [
        { name: "Debabrata Nandi", date: "1 week ago", stars: 5, text: "Minimal waiting time and verified reports sent directly to WhatsApp." }
      ]
    },
    {
      id: "n24-2",
      name: "Barrackpore Riverfront Heritage Cafe",
      bengaliName: "ব্যারাকপুর রিভারফ্রন্ট হেরিটেজ কাফে",
      category: "Dining & Sweets",
      district: "North 24 Parganas",
      division: "Presidency",
      area: "Barrackpore",
      address: "Near Mangal Pandey Ghat, Riverside Road, Barrackpore - 700120",
      pincode: "700120",
      phone: "+91 98345 66778",
      whatsapp: "919834566778",
      open: "11:00",
      close: "22:00",
      closedDays: [],
      priceRange: "₹₹",
      ratings: [5, 4, 5, 5],
      verified: true,
      featured: true,
      established: "2018",
      desc: "Riverside open-air dining offering picturesque sunset views of the Ganges, delicious Bengali fish fry, kebabs, and colonial mocktails.",
      amenities: ["Riverfront View", "UPI Accepted", "Card Payment", "Free Wi-Fi", "Pet Friendly"],
      icon: "☕",
      color: "linear-gradient(135deg, #ea580c, #c2410c)",
      reviews: [
        { name: "Rimi Das", date: "6 days ago", stars: 5, text: "The evening sunset over the Ganges with crispy fish fry is sheer bliss." }
      ]
    },

    // 23. South 24 Parganas (Presidency)
    {
      id: "s24-1",
      name: "Sundarban Eco Tiger Safari & Cruise Hub",
      bengaliName: "সুন্দরবন ইকো টাইগার সাফারি ও ক্রুজ",
      category: "Tourism & Stays",
      district: "South 24 Parganas",
      division: "Presidency",
      area: "Godkhali / Gosaba",
      address: "Godkhali Ferry Ghat, Gosaba Gateway, South 24 Parganas - 743370",
      pincode: "743370",
      phone: "+91 98346 22334",
      whatsapp: "919834622334",
      open: "06:00",
      close: "21:00",
      closedDays: [],
      priceRange: "₹₹₹",
      ratings: [5, 5, 5, 4, 5],
      verified: true,
      featured: true,
      established: "2010",
      desc: "Licensed eco-tourism boat cruises across the UNESCO World Heritage Sundarbans mangrove forest. Watchtowers at Sajnekhali, Sudhanyakhali, and Dobanki with naturalist guides.",
      amenities: ["Motorboat Cruises", "Forest Permits Included", "UPI Accepted", "Local Seafood Cuisine"],
      icon: "🐅",
      color: "linear-gradient(135deg, #f59e0b, #d97706)",
      reviews: [
        { name: "Indranil Mukherjee", date: "1 week ago", stars: 5, text: "Saw saltwater crocodiles, spotted deer, and a swimming Royal Bengal Tiger! Thrill of a lifetime." }
      ]
    },
    {
      id: "s24-2",
      name: "Joynagar Moa & Nolen Gur Heritage Confectioners",
      bengaliName: "জয়নগরের মোয়া ও নলেন গুড় আদি বিপণি",
      category: "Dining & Sweets",
      district: "South 24 Parganas",
      division: "Presidency",
      area: "Joynagar Majilpur",
      address: "Station Road, Joynagar, South 24 Parganas - 743337",
      pincode: "743337",
      phone: "+91 98346 77889",
      whatsapp: "919834677889",
      open: "07:00",
      close: "21:00",
      closedDays: [],
      priceRange: "₹",
      ratings: [5, 5, 5, 5],
      verified: true,
      featured: false,
      established: "1929",
      desc: "GI-tagged authentic Joynagar Moa prepared using Kanakchur paddy popped rice, pure date palm liquid Nolen Gur, cardamom, and fresh Kheer.",
      amenities: ["UPI Accepted", "GI Tag Certified", "Winter Delivery", "Pure Cow Ghee"],
      icon: "🍬",
      color: "linear-gradient(135deg, #b45309, #78350f)",
      reviews: [
        { name: "Sandip Mondal", date: "2 months ago", stars: 5, text: "The soft fragrance of Nolen Gur and Kanakchur khoi makes this unbeatable." }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. Application State & Storage
  // ---------------------------------------------------------------------------
  let businesses = loadBusinesses();
  let favorites = loadFavorites();
  let currentTheme = localStorage.getItem("wb_dir_theme") || "light";
  let activeDivision = "all";
  let activeDistrict = "";
  let activeCategory = "";
  let searchQuery = "";
  let priceFilter = "";
  let sortOption = "rating";
  let openNowOnly = false;
  let verifiedOnly = false;
  let topRatedOnly = false;
  let favoritesOnly = false;
  let isGridView = true;

  function loadBusinesses() {
    try {
      const stored = localStorage.getItem("wb_businesses_v2");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error("Error loading businesses from storage:", e);
    }
    return INITIAL_BUSINESSES;
  }

  function saveBusinesses() {
    try {
      localStorage.setItem("wb_businesses_v2", JSON.stringify(businesses));
    } catch (e) {
      console.error("Storage save error:", e);
    }
  }

  function loadFavorites() {
    try {
      return JSON.parse(localStorage.getItem("wb_favs_v2") || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem("wb_favs_v2", JSON.stringify(favorites));
    } catch (e) {
      console.error("Favorites storage error:", e);
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Utility Functions
  // ---------------------------------------------------------------------------
  const $ = selector => document.querySelector(selector);
  const $$ = selector => document.querySelectorAll(selector);

  function escapeHtml(str) {
    if (!str) return "";
    return String(str).replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));
  }

  function calculateAverageRating(ratingsArray) {
    if (!ratingsArray || ratingsArray.length === 0) return 0;
    const sum = ratingsArray.reduce((acc, curr) => acc + curr, 0);
    return sum / ratingsArray.length;
  }

  function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating - fullStars >= 0.5;
    let starsStr = "★".repeat(fullStars);
    if (hasHalf) starsStr += "½";
    const emptyCount = 5 - fullStars - (hasHalf ? 1 : 0);
    starsStr += "☆".repeat(Math.max(0, emptyCount));
    return starsStr;
  }

  function isBusinessCurrentlyOpen(biz) {
    if (!biz.open || !biz.close) return true;
    const now = new Date();
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const currentDay = daysOfWeek[now.getDay()];

    if (biz.closedDays && Array.isArray(biz.closedDays) && biz.closedDays.includes(currentDay)) {
      return false;
    }

    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const [openH, openM] = biz.open.split(":").map(Number);
    const [closeH, closeM] = biz.close.split(":").map(Number);
    const openMinutes = openH * 60 + openM;
    const closeMinutes = closeH * 60 + closeM;

    if (closeMinutes < openMinutes) {
      // Overnight hours (e.g. 18:00 to 02:00)
      return currentMinutes >= openMinutes || currentMinutes < closeMinutes;
    }
    return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  }

  function showToast(message, icon = "ℹ️") {
    const container = $("#toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span>${icon}</span> <span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // ---------------------------------------------------------------------------
  // 5. Initializing Selectors & Badges
  // ---------------------------------------------------------------------------
  function populateDistrictsDropdowns() {
    const sortedDistricts = [...WEST_BENGAL_DISTRICTS].sort((a, b) => a.name.localeCompare(b.name));

    // Nav District Select
    const navSelect = $("#navDistrictSelect");
    if (navSelect) {
      navSelect.innerHTML = `<option value="">All 23 Districts of West Bengal</option>` +
        sortedDistricts.map(d => `<option value="${escapeHtml(d.name)}">${d.icon} ${escapeHtml(d.name)} (${d.division})</option>`).join("");
    }

    // Hero District Select
    const heroSelect = $("#heroDistrictSelect");
    if (heroSelect) {
      heroSelect.innerHTML = `<option value="">All Districts (23)</option>` +
        sortedDistricts.map(d => `<option value="${escapeHtml(d.name)}">${d.icon} ${escapeHtml(d.name)}</option>`).join("");
    }

    // Filter Controls District Select
    const filterSelect = $("#districtFilter");
    if (filterSelect) {
      filterSelect.innerHTML = `<option value="">All 23 Districts</option>` +
        sortedDistricts.map(d => `<option value="${escapeHtml(d.name)}">${escapeHtml(d.name)}</option>`).join("");
    }

    // Add Modal District Select
    const addSelect = $("#addDistrict");
    if (addSelect) {
      addSelect.innerHTML = `<option value="">Select District (All 23 Districts)</option>` +
        sortedDistricts.map(d => `<option value="${escapeHtml(d.name)}">${d.icon} ${escapeHtml(d.name)} — ${d.division} Division</option>`).join("");
    }
  }

  function populateCategoriesDropdown() {
    const categories = [...new Set(businesses.map(b => b.category))].sort();
    const catSelect = $("#categoryFilter");
    if (catSelect) {
      const current = catSelect.value;
      catSelect.innerHTML = `<option value="">All Categories (${categories.length})</option>` +
        categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
      catSelect.value = current;
    }
  }

  function renderDistrictChips() {
    const bar = $("#districtChipsBar");
    if (!bar) return;

    // Filter districts by active division if set
    let districtsToShow = WEST_BENGAL_DISTRICTS;
    if (activeDivision !== "all") {
      districtsToShow = WEST_BENGAL_DISTRICTS.filter(d => d.division === activeDivision);
    }

    // Calculate count per district
    const counts = {};
    businesses.forEach(b => {
      counts[b.district] = (counts[b.district] || 0) + 1;
    });

    bar.innerHTML = `<button class="dist-chip ${!activeDistrict ? "active" : ""}" data-district="">
      <span>🏛️ All Districts</span>
      <span class="chip-count">${businesses.length}</span>
    </button>` +
      districtsToShow.map(d => {
        const count = counts[d.name] || 0;
        const isActive = activeDistrict === d.name;
        return `<button class="dist-chip ${isActive ? "active" : ""}" data-district="${escapeHtml(d.name)}">
          <span>${d.icon} ${escapeHtml(d.name)}</span>
          <span class="chip-count">${count}</span>
        </button>`;
      }).join("");
  }

  function updateCounters() {
    const favBadge = $("#favNavBadge");
    if (favBadge) favBadge.textContent = favorites.length;

    const statCount = $("#statBizCount");
    if (statCount) statCount.textContent = businesses.length + "+";
  }

  // ---------------------------------------------------------------------------
  // 6. Filtering, Sorting & Rendering Business Listings
  // ---------------------------------------------------------------------------
  function getFilteredBusinesses() {
    return businesses.filter(b => {
      // 1. Text Search query
      if (searchQuery) {
        const q = searchQuery.toLowerCase().trim();
        const combined = [
          b.name,
          b.bengaliName,
          b.category,
          b.district,
          b.division,
          b.area,
          b.address,
          b.desc,
          ...(b.amenities || [])
        ].join(" ").toLowerCase();
        if (!combined.includes(q)) return false;
      }

      // 2. Division Filter
      if (activeDivision !== "all") {
        if (b.division !== activeDivision) return false;
      }

      // 3. District Filter
      if (activeDistrict) {
        if (b.district !== activeDistrict) return false;
      }

      // 4. Category Filter
      if (activeCategory) {
        if (b.category !== activeCategory) return false;
      }

      // 5. Price Filter
      if (priceFilter) {
        if (b.priceRange !== priceFilter) return false;
      }

      // 6. Open Now toggle
      if (openNowOnly && !isBusinessCurrentlyOpen(b)) {
        return false;
      }

      // 7. Verified Only
      if (verifiedOnly && !b.verified) {
        return false;
      }

      // 8. 4.5+ Rating Only
      if (topRatedOnly) {
        const score = calculateAverageRating(b.ratings);
        if (score < 4.5) return false;
      }

      // 9. Favorites Only
      if (favoritesOnly && !favorites.includes(b.id)) {
        return false;
      }

      return true;
    });
  }

  function renderBusinessListings() {
    const list = getFilteredBusinesses();

    // Sort listings
    list.sort((a, b) => {
      if (sortOption === "rating") {
        return calculateAverageRating(b.ratings) - calculateAverageRating(a.ratings);
      } else if (sortOption === "reviews") {
        return (b.reviews?.length || 0) - (a.reviews?.length || 0);
      } else if (sortOption === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortOption === "district") {
        return a.district.localeCompare(b.district);
      } else if (sortOption === "new") {
        return String(b.id).localeCompare(String(a.id));
      }
      return 0;
    });

    // Update Heading & Count Pill
    const countPill = $("#resultsCountPill");
    if (countPill) countPill.textContent = `${list.length} Listings Found`;

    const resultsHeading = $("#resultsHeading");
    if (resultsHeading) {
      if (activeDistrict) {
        resultsHeading.textContent = `Businesses in ${activeDistrict}`;
      } else if (activeDivision !== "all") {
        resultsHeading.textContent = `${activeDivision} Division Businesses`;
      } else if (favoritesOnly) {
        resultsHeading.textContent = `Saved Bookmarks`;
      } else {
        resultsHeading.textContent = `All West Bengal Listings`;
      }
    }

    // Render Active Filters tags
    renderActiveFilterTags();

    // Render Grid Cards
    const grid = $("#businessGrid");
    const emptyState = $("#emptyState");

    if (list.length === 0) {
      if (grid) grid.innerHTML = "";
      if (emptyState) emptyState.style.display = "block";
      return;
    }

    if (emptyState) emptyState.style.display = "none";
    if (!grid) return;

    grid.innerHTML = list.map(b => {
      const avgScore = calculateAverageRating(b.ratings);
      const isSaved = favorites.includes(b.id);
      const isOpen = isBusinessCurrentlyOpen(b);
      const reviewCount = (b.reviews ? b.reviews.length : 0) + (b.ratings ? b.ratings.length : 0);

      // WhatsApp sanitized text
      const waMsg = encodeURIComponent(`Hello! I found ${b.name} on BengalConnect directory and would like to inquire about your services.`);
      const waLink = `https://wa.me/${b.whatsapp || b.phone?.replace(/[^0-9]/g, "")}?text=${waMsg}`;
      const telLink = `tel:${b.phone?.replace(/\s+/g, "")}`;

      return `
        <article class="biz-card" data-biz-id="${escapeHtml(b.id)}">
          <div class="card-thumb" style="background: ${b.color || '#e2e8f0'};">
            <span>${b.icon || '🏪'}</span>
            
            <button class="card-favorite-btn ${isSaved ? 'saved' : ''}" data-fav-id="${escapeHtml(b.id)}" title="${isSaved ? 'Remove from saved' : 'Save business'}" aria-label="Favorite">
              ${isSaved ? '❤️' : '🤍'}
            </button>

            <span class="card-district-badge">📍 ${escapeHtml(b.district)}</span>
            ${b.verified ? `<span class="card-verified-badge">🛡️ Verified</span>` : ''}
          </div>

          <div class="card-body">
            <div class="card-category-row">
              <span class="category-tag">${escapeHtml(b.category)}</span>
              <span class="price-indicator">${escapeHtml(b.priceRange || '₹₹')}</span>
            </div>

            <h3 class="card-name">${escapeHtml(b.name)}</h3>
            ${b.bengaliName ? `<div class="card-bengali-name">${escapeHtml(b.bengaliName)}</div>` : ''}

            <div class="card-rating-row">
              <span class="stars-visual">${renderStars(avgScore)}</span>
              <span class="rating-score">${avgScore > 0 ? avgScore.toFixed(1) : 'New'}</span>
              <span class="rating-count">(${reviewCount} reviews)</span>
            </div>

            <div class="card-location">
              <span>📍</span>
              <span>${escapeHtml(b.area)}, ${escapeHtml(b.district)}</span>
            </div>

            <div class="card-status-row">
              <span class="status-pill ${isOpen ? 'open' : 'closed'}">
                <span class="chip-status-dot ${isOpen ? 'open' : 'closed'}"></span>
                ${isOpen ? 'Open Now' : 'Closed'}
              </span>
              <span class="card-hours-sub">${escapeHtml(b.open || '09:00')} - ${escapeHtml(b.close || '21:00')}</span>
            </div>

            <div class="card-amenities">
              ${(b.amenities || []).slice(0, 3).map(a => `<span class="amenity-chip">${escapeHtml(a)}</span>`).join("")}
            </div>

            <div class="card-actions">
              <a href="${telLink}" class="card-btn" title="Call directly" onclick="event.stopPropagation();">
                📞 Call
              </a>
              <a href="${waLink}" target="_blank" rel="noopener" class="card-btn wa-btn" title="Chat on WhatsApp" onclick="event.stopPropagation();">
                💬 WhatsApp
              </a>
              <button class="card-btn details-btn" data-detail-id="${escapeHtml(b.id)}">
                Details ➔
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderActiveFilterTags() {
    const container = $("#activeTagsContainer");
    if (!container) return;

    const tags = [];
    if (searchQuery) tags.push({ label: `Search: "${searchQuery}"`, clear: () => { searchQuery = ""; $("#searchInput").value = ""; $("#clearSearchBtn").style.display = "none"; } });
    if (activeDivision !== "all") tags.push({ label: `Division: ${activeDivision}`, clear: () => { activeDivision = "all"; updateDivisionTabsUI(); } });
    if (activeDistrict) tags.push({ label: `District: ${activeDistrict}`, clear: () => { activeDistrict = ""; syncDistrictPickers(""); } });
    if (activeCategory) tags.push({ label: `Category: ${activeCategory}`, clear: () => { activeCategory = ""; $("#categoryFilter").value = ""; } });
    if (priceFilter) tags.push({ label: `Price: ${priceFilter}`, clear: () => { priceFilter = ""; $("#priceFilter").value = ""; } });
    if (openNowOnly) tags.push({ label: `Open Now`, clear: () => { openNowOnly = false; $("#openNowCheckbox").checked = false; } });
    if (verifiedOnly) tags.push({ label: `Verified Only`, clear: () => { verifiedOnly = false; $("#verifiedCheckbox").checked = false; } });
    if (topRatedOnly) tags.push({ label: `4.5+ Stars`, clear: () => { topRatedOnly = false; $("#topRatedCheckbox").checked = false; } });
    if (favoritesOnly) tags.push({ label: `Favorites Only`, clear: () => { favoritesOnly = false; $("#favoritesCheckbox").checked = false; } });

    if (tags.length === 0) {
      container.innerHTML = "";
      return;
    }

    container.innerHTML = tags.map((t, idx) => `
      <span class="active-filter-tag">
        <span>${escapeHtml(t.label)}</span>
        <button data-tag-idx="${idx}" aria-label="Remove filter">&times;</button>
      </span>
    `).join("");

    container.querySelectorAll("button").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.tagIdx);
        if (tags[idx]) {
          tags[idx].clear();
          renderDistrictChips();
          renderBusinessListings();
        }
      };
    });
  }

  // ---------------------------------------------------------------------------
  // 7. Modals: Business Detail, Add Business, District Guide, Helplines
  // ---------------------------------------------------------------------------
  function openModal(modalId) {
    const dialog = $("#" + modalId);
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeModal(modalId) {
    const dialog = $("#" + modalId);
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  function showBusinessDetail(bizId) {
    const b = businesses.find(x => x.id === bizId);
    if (!b) return;

    const modalBox = $("#detailModalBox");
    if (!modalBox) return;

    const avgScore = calculateAverageRating(b.ratings);
    const isOpen = isBusinessCurrentlyOpen(b);
    const isSaved = favorites.includes(b.id);
    const waMsg = encodeURIComponent(`Hello! I saw ${b.name} on the BengalConnect directory and would like to know more about your services.`);
    const waLink = `https://wa.me/${b.whatsapp || b.phone?.replace(/[^0-9]/g, "")}?text=${waMsg}`;
    const telLink = `tel:${b.phone?.replace(/\s+/g, "")}`;
    const mapQuery = encodeURIComponent(`${b.name}, ${b.address}, ${b.district}, West Bengal`);
    const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

    modalBox.innerHTML = `
      <div class="modal-header">
        <div>
          <div class="detail-head-meta">
            <span class="category-tag">${escapeHtml(b.category)}</span>
            <span>•</span>
            <span>📍 ${escapeHtml(b.district)} (${escapeHtml(b.division)} Div)</span>
            ${b.verified ? `<span class="card-verified-badge" style="position:static;">🛡️ Verified Partner</span>` : ''}
          </div>
          <h2 class="modal-title">${escapeHtml(b.name)}</h2>
          ${b.bengaliName ? `<div class="card-bengali-name" style="font-size:1.05rem;">${escapeHtml(b.bengaliName)}</div>` : ''}
        </div>
        <button class="modal-close-btn" data-close-modal="businessDetailModal">&times;</button>
      </div>

      <div class="modal-body">
        <div class="detail-banner" style="background:${b.color || '#e2e8f0'};">
          <span>${b.icon || '🏪'}</span>
        </div>

        <div class="card-rating-row" style="font-size: 1.1rem; margin-bottom: 14px;">
          <span class="stars-visual">${renderStars(avgScore)}</span>
          <span class="rating-score">${avgScore.toFixed(1)}</span>
          <span class="rating-count">(${b.ratings ? b.ratings.length : 0} ratings • ${b.reviews ? b.reviews.length : 0} written reviews)</span>
        </div>

        <div class="detail-actions-hub">
          <a href="${telLink}" class="action-cta-btn call">
            <span>📞</span> Call ${escapeHtml(b.phone)}
          </a>
          <a href="${waLink}" target="_blank" rel="noopener" class="action-cta-btn whatsapp">
            <span>💬</span> WhatsApp Inquiry
          </a>
          <a href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener" class="action-cta-btn directions">
            <span>🗺️</span> Get Directions
          </a>
          <button id="detailShareBtn" class="action-cta-btn share">
            <span>🔗</span> Share Link
          </button>
        </div>

        <div class="detail-info-grid">
          <div class="info-box">
            <div class="info-box-title">Operating Hours</div>
            <div style="font-size:1rem; font-weight:700; margin-bottom:4px;">
              ${escapeHtml(b.open || '09:00')} — ${escapeHtml(b.close || '21:00')}
            </div>
            <span class="status-pill ${isOpen ? 'open' : 'closed'}">
              ${isOpen ? '🟢 Open Now' : '🔴 Closed'}
            </span>
            ${b.closedDays && b.closedDays.length > 0 ? `<div style="font-size:0.8rem; color:var(--text-muted); margin-top:4px;">Closed on: ${b.closedDays.join(", ")}</div>` : `<div style="font-size:0.8rem; color:var(--text-muted); margin-top:4px;">Open 7 Days a Week</div>`}
          </div>

          <div class="info-box">
            <div class="info-box-title">Location & Pin</div>
            <div style="font-weight:600; font-size:0.95rem;">${escapeHtml(b.address)}</div>
            <div style="color:var(--text-muted); font-size:0.85rem; margin-top:2px;">
              Locality: ${escapeHtml(b.area)} • PIN: ${escapeHtml(b.pincode || 'N/A')}
            </div>
          </div>
        </div>

        <div style="margin-bottom:20px;">
          <h4 style="font-family:var(--font-display); font-size:1.1rem; margin-bottom:8px;">About This Institution</h4>
          <p style="color:var(--text-muted); line-height:1.6;">${escapeHtml(b.desc)}</p>
          ${b.established ? `<p style="font-size:0.85rem; color:var(--text-muted); margin-top:6px;">⏳ <strong>Established:</strong> ${escapeHtml(b.established)}</p>` : ''}
        </div>

        <div style="margin-bottom:20px;">
          <h4 style="font-family:var(--font-display); font-size:1rem; margin-bottom:8px;">Highlights & Amenities</h4>
          <div class="card-amenities" style="gap:8px;">
            ${(b.amenities || []).map(a => `<span class="amenity-chip" style="font-size:0.82rem; padding:4px 10px;">${escapeHtml(a)}</span>`).join("")}
          </div>
        </div>

        <div>
          <h4 style="font-family:var(--font-display); font-size:1rem; margin-bottom:6px;">Live Location Map</h4>
          <iframe class="detail-map-frame" src="${mapEmbedUrl}" title="Google Map Preview" loading="lazy"></iframe>
        </div>

        <!-- Reviews & Rating System -->
        <section class="reviews-section">
          <div class="reviews-header">
            <div>
              <h3 style="font-family:var(--font-display); font-size:1.25rem;">Customer Reviews (${(b.reviews || []).length})</h3>
              <p style="font-size:0.85rem; color:var(--text-muted);">Verified feedback from patrons across West Bengal</p>
            </div>
          </div>

          <div id="reviewsList">
            ${(b.reviews && b.reviews.length > 0) ? b.reviews.map(r => `
              <div class="review-item">
                <div class="review-author-row">
                  <div class="review-avatar-wrap">
                    <div class="avatar-circle">${escapeHtml((r.name || 'G')[0].toUpperCase())}</div>
                    <div>
                      <strong>${escapeHtml(r.name || 'Anonymous Visitor')}</strong>
                      <div style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(r.date || 'Recent')}</div>
                    </div>
                  </div>
                  <span class="stars-visual">${renderStars(r.stars || 5)}</span>
                </div>
                <p style="font-size:0.9rem; color:var(--text-main); margin-top:6px;">${escapeHtml(r.text)}</p>
              </div>
            `).join("") : `<p style="color:var(--text-muted); font-size:0.9rem;">No written reviews yet. Be the first to review!</p>`}
          </div>

          <!-- Add Review Form -->
          <div class="review-form-box">
            <h4 style="font-family:var(--font-display); font-size:1.05rem; margin-bottom:6px;">Write a Review</h4>
            <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:12px;">Share your experience with other locals & travelers</p>
            
            <div class="star-rating-picker" id="starPicker">
              <span data-star="1" class="active">★</span>
              <span data-star="2" class="active">★</span>
              <span data-star="3" class="active">★</span>
              <span data-star="4" class="active">★</span>
              <span data-star="5" class="active">★</span>
            </div>

            <div class="form-group" style="margin-bottom:10px;">
              <label for="reviewAuthorInput">Your Name</label>
              <input type="text" id="reviewAuthorInput" placeholder="e.g. Sourav Mukherjee" class="form-input">
            </div>

            <div class="form-group" style="margin-bottom:12px;">
              <label for="reviewTextInput">Your Review</label>
              <textarea id="reviewTextInput" rows="3" placeholder="How was the food, service, craftsmanship, or atmosphere?" class="form-textarea"></textarea>
            </div>

            <button id="submitReviewBtn" class="btn primary-btn">Submit Review</button>
          </div>
        </section>
      </div>
    `;

    openModal("businessDetailModal");

    // Share Button Event
    const shareBtn = $("#detailShareBtn");
    if (shareBtn) {
      shareBtn.onclick = async () => {
        const shareData = {
          title: `${b.name} - BengalConnect`,
          text: `Check out ${b.name} in ${b.district}, West Bengal on BengalConnect!`,
          url: window.location.href
        };
        if (navigator.share) {
          try {
            await navigator.share(shareData);
          } catch (e) {
            console.log("Share skipped");
          }
        } else {
          navigator.clipboard.writeText(window.location.href);
          showToast("Listing link copied to clipboard!", "📋");
        }
      };
    }

    // Star Picker in Review Form
    let selectedStars = 5;
    const starPicker = $("#starPicker");
    if (starPicker) {
      starPicker.onclick = e => {
        const starEl = e.target.closest("[data-star]");
        if (!starEl) return;
        selectedStars = Number(starEl.dataset.star);
        starPicker.querySelectorAll("span").forEach(s => {
          const val = Number(s.dataset.star);
          s.classList.toggle("active", val <= selectedStars);
        });
      };
    }

    // Submit Review Event
    const submitReviewBtn = $("#submitReviewBtn");
    if (submitReviewBtn) {
      submitReviewBtn.onclick = () => {
        const nameVal = $("#reviewAuthorInput").value.trim() || "Guest Reviewer";
        const textVal = $("#reviewTextInput").value.trim();
        if (!textVal) {
          showToast("Please write a few words for your review.", "⚠️");
          return;
        }

        if (!b.reviews) b.reviews = [];
        if (!b.ratings) b.ratings = [];

        b.ratings.push(selectedStars);
        b.reviews.unshift({
          name: nameVal,
          date: "Just now",
          stars: selectedStars,
          text: textVal
        });

        saveBusinesses();
        showToast("Review submitted successfully! Thank you.", "⭐");
        showBusinessDetail(bizId);
        renderBusinessListings();
      };
    }
  }

  function showDistrictGuide() {
    const grid = $("#districtGuideGrid");
    if (!grid) return;

    const renderGrid = (filterTxt = "") => {
      const q = filterTxt.toLowerCase();
      const filtered = WEST_BENGAL_DISTRICTS.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.division.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q)
      );

      const counts = {};
      businesses.forEach(b => {
        counts[b.district] = (counts[b.district] || 0) + 1;
      });

      grid.innerHTML = filtered.map(d => `
        <div class="dg-card">
          <div class="dg-card-head">
            <h4>${d.icon} ${escapeHtml(d.name)}</h4>
            <span class="dg-badge">${escapeHtml(d.division)}</span>
          </div>
          <div class="dg-info"><strong>Headquarters:</strong> ${escapeHtml(d.hq)}</div>
          <div class="dg-info"><strong>Specialty:</strong> ${escapeHtml(d.specialty)}</div>
          <div class="dg-info" style="color:var(--primary); font-weight:700;">
            ${counts[d.name] || 0} Businesses Registered
          </div>
          <button class="dg-filter-btn" data-guide-district="${escapeHtml(d.name)}">
            Explore ${escapeHtml(d.name)} Listings ➔
          </button>
        </div>
      `).join("");

      grid.querySelectorAll("[data-guide-district]").forEach(btn => {
        btn.onclick = () => {
          const dist = btn.dataset.guideDistrict;
          syncDistrictPickers(dist);
          closeModal("districtGuideModal");
        };
      });
    };

    renderGrid();

    const guideFilter = $("#districtGuideFilter");
    if (guideFilter) {
      guideFilter.value = "";
      guideFilter.oninput = e => renderGrid(e.target.value);
    }

    openModal("districtGuideModal");
  }

  function showSavedBusinesses() {
    const listEl = $("#savedBusinessesList");
    if (!listEl) return;

    const savedBizs = businesses.filter(b => favorites.includes(b.id));

    if (savedBizs.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state" style="padding:30px 10px; border:none;">
          <div class="empty-icon">🤍</div>
          <h3>No saved businesses</h3>
          <p>Click the heart icon on any business card to bookmark your favorite places across West Bengal.</p>
        </div>
      `;
    } else {
      listEl.innerHTML = savedBizs.map(b => `
        <div class="emergency-item" style="cursor:pointer;" data-open-biz="${escapeHtml(b.id)}">
          <div class="em-icon" style="background:${b.color}; width:44px; height:44px; border-radius:8px; display:grid; place-items:center; font-size:1.6rem;">
            ${b.icon}
          </div>
          <div class="em-details">
            <strong>${escapeHtml(b.name)}</strong>
            <span>📍 ${escapeHtml(b.area)}, ${escapeHtml(b.district)} • ★ ${calculateAverageRating(b.ratings).toFixed(1)}</span>
          </div>
          <button class="btn ghost-btn" style="padding:6px 10px; font-size:0.8rem;" data-remove-fav="${escapeHtml(b.id)}">
            Remove
          </button>
        </div>
      `).join("");

      listEl.querySelectorAll("[data-open-biz]").forEach(item => {
        item.onclick = e => {
          if (e.target.closest("[data-remove-fav]")) return;
          closeModal("savedBusinessesModal");
          showBusinessDetail(item.dataset.openBiz);
        };
      });

      listEl.querySelectorAll("[data-remove-fav]").forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          const id = btn.dataset.removeFav;
          favorites = favorites.filter(x => x !== id);
          saveFavorites();
          updateCounters();
          showSavedBusinesses();
          renderBusinessListings();
          showToast("Removed from bookmarks", "💔");
        };
      });
    }

    openModal("savedBusinessesModal");
  }

  function syncDistrictPickers(districtName) {
    activeDistrict = districtName;

    // Sync all selects
    const navSelect = $("#navDistrictSelect");
    if (navSelect) navSelect.value = districtName;

    const heroSelect = $("#heroDistrictSelect");
    if (heroSelect) heroSelect.value = districtName;

    const filterSelect = $("#districtFilter");
    if (filterSelect) filterSelect.value = districtName;

    renderDistrictChips();
    renderBusinessListings();
  }

  function updateDivisionTabsUI() {
    $$(".div-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.div === activeDivision);
    });
  }

  // ---------------------------------------------------------------------------
  // 8. Event Listeners & Binding
  // ---------------------------------------------------------------------------
  function initEventListeners() {
    // Brand Home click
    const brandHome = $("#brandHome");
    if (brandHome) {
      brandHome.onclick = e => {
        e.preventDefault();
        activeDivision = "all";
        activeDistrict = "";
        activeCategory = "";
        searchQuery = "";
        priceFilter = "";
        openNowOnly = false;
        verifiedOnly = false;
        topRatedOnly = false;
        favoritesOnly = false;
        $("#searchInput").value = "";
        $("#categoryFilter").value = "";
        $("#priceFilter").value = "";
        $("#openNowCheckbox").checked = false;
        $("#verifiedCheckbox").checked = false;
        $("#topRatedCheckbox").checked = false;
        $("#favoritesCheckbox").checked = false;
        updateDivisionTabsUI();
        syncDistrictPickers("");
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    // Top buttons
    const topEmergency = $("#topEmergencyBtn");
    if (topEmergency) topEmergency.onclick = () => openModal("emergencyModal");
    const topDistricts = $("#topDistrictsBtn");
    if (topDistricts) topDistricts.onclick = showDistrictGuide;
    const footerEmergency = $("#footerEmergencyBtn");
    if (footerEmergency) footerEmergency.onclick = () => openModal("emergencyModal");
    const footerDistricts = $("#footerDistrictsBtn");
    if (footerDistricts) footerDistricts.onclick = showDistrictGuide;

    // Saved bookmarks button
    const favModalBtn = $("#favModalBtn");
    if (favModalBtn) favModalBtn.onclick = showSavedBusinesses;

    // Add business button
    const addBizBtn = $("#addBizBtn");
    if (addBizBtn) addBizBtn.onclick = () => openModal("addBusinessModal");
    const footerAddBtn = $("#footerAddBtn");
    if (footerAddBtn) footerAddBtn.onclick = () => openModal("addBusinessModal");

    // Theme Toggle
    const themeToggleBtn = $("#themeToggleBtn");
    if (themeToggleBtn) {
      themeToggleBtn.onclick = () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = currentTheme;
        localStorage.setItem("wb_dir_theme", currentTheme);
        themeToggleBtn.querySelector(".theme-icon").textContent = currentTheme === "dark" ? "☀️" : "🌙";
        showToast(`Switched to ${currentTheme} mode`, currentTheme === "dark" ? "🌙" : "☀️");
      };
    }

    // Search Input & Clear Button
    const searchInput = $("#searchInput");
    const clearSearchBtn = $("#clearSearchBtn");
    const heroSearchBtn = $("#heroSearchBtn");

    if (searchInput) {
      searchInput.oninput = () => {
        searchQuery = searchInput.value.trim();
        if (clearSearchBtn) {
          clearSearchBtn.style.display = searchQuery ? "block" : "none";
        }
        renderBusinessListings();
      };
      searchInput.onkeydown = e => {
        if (e.key === "Enter") {
          e.preventDefault();
          renderBusinessListings();
        }
      };
    }

    if (clearSearchBtn) {
      clearSearchBtn.onclick = () => {
        searchInput.value = "";
        searchQuery = "";
        clearSearchBtn.style.display = "none";
        renderBusinessListings();
      };
    }

    if (heroSearchBtn) {
      heroSearchBtn.onclick = () => {
        renderBusinessListings();
        const main = $(".main-layout");
        if (main) main.scrollIntoView({ behavior: "smooth" });
      };
    }

    // Nav and Hero District selects
    const navSelect = $("#navDistrictSelect");
    if (navSelect) {
      navSelect.onchange = () => syncDistrictPickers(navSelect.value);
    }
    const heroSelect = $("#heroDistrictSelect");
    if (heroSelect) {
      heroSelect.onchange = () => syncDistrictPickers(heroSelect.value);
    }
    const filterSelect = $("#districtFilter");
    if (filterSelect) {
      filterSelect.onchange = () => syncDistrictPickers(filterSelect.value);
    }

    // Category & Price selects
    const catFilter = $("#categoryFilter");
    if (catFilter) {
      catFilter.onchange = () => {
        activeCategory = catFilter.value;
        renderBusinessListings();
      };
    }
    const priceSelect = $("#priceFilter");
    if (priceSelect) {
      priceSelect.onchange = () => {
        priceFilter = priceSelect.value;
        renderBusinessListings();
      };
    }
    const sortSelect = $("#sortFilter");
    if (sortSelect) {
      sortSelect.onchange = () => {
        sortOption = sortSelect.value;
        renderBusinessListings();
      };
    }

    // Checkboxes
    const openCheck = $("#openNowCheckbox");
    if (openCheck) {
      openCheck.onchange = () => {
        openNowOnly = openCheck.checked;
        renderBusinessListings();
      };
    }
    const verifiedCheck = $("#verifiedCheckbox");
    if (verifiedCheck) {
      verifiedCheck.onchange = () => {
        verifiedOnly = verifiedCheck.checked;
        renderBusinessListings();
      };
    }
    const topRatedCheck = $("#topRatedCheckbox");
    if (topRatedCheck) {
      topRatedCheck.onchange = () => {
        topRatedOnly = topRatedCheck.checked;
        renderBusinessListings();
      };
    }
    const favCheck = $("#favoritesCheckbox");
    if (favCheck) {
      favCheck.onchange = () => {
        favoritesOnly = favCheck.checked;
        renderBusinessListings();
      };
    }

    // Reset Filters
    const resetBtn = $("#resetFiltersBtn");
    const emptyResetBtn = $("#emptyResetBtn");
    const resetAllFilters = () => {
      activeDivision = "all";
      activeDistrict = "";
      activeCategory = "";
      searchQuery = "";
      priceFilter = "";
      sortOption = "rating";
      openNowOnly = false;
      verifiedOnly = false;
      topRatedOnly = false;
      favoritesOnly = false;

      if (searchInput) searchInput.value = "";
      if (clearSearchBtn) clearSearchBtn.style.display = "none";
      if (catFilter) catFilter.value = "";
      if (priceSelect) priceSelect.value = "";
      if (sortSelect) sortSelect.value = "rating";
      if (openCheck) openCheck.checked = false;
      if (verifiedCheck) verifiedCheck.checked = false;
      if (topRatedCheck) topRatedCheck.checked = false;
      if (favCheck) favCheck.checked = false;

      updateDivisionTabsUI();
      syncDistrictPickers("");
      showToast("All filters reset", "🔄");
    };

    if (resetBtn) resetBtn.onclick = resetAllFilters;
    if (emptyResetBtn) emptyResetBtn.onclick = resetAllFilters;

    // Division Tabs Click
    const divTabs = $("#divisionTabs");
    if (divTabs) {
      divTabs.onclick = e => {
        const tab = e.target.closest(".div-tab");
        if (!tab) return;
        activeDivision = tab.dataset.div;
        updateDivisionTabsUI();
        renderDistrictChips();
        renderBusinessListings();
      };
    }

    // District Chips Bar Click
    const distChipsBar = $("#districtChipsBar");
    if (distChipsBar) {
      distChipsBar.onclick = e => {
        const chip = e.target.closest(".dist-chip");
        if (!chip) return;
        syncDistrictPickers(chip.dataset.district || "");
      };
    }

    // Quick Search Tag Pills in Hero
    $$(".tag-pill").forEach(pill => {
      pill.onclick = () => {
        const term = pill.dataset.search;
        if (searchInput) searchInput.value = term;
        searchQuery = term;
        if (clearSearchBtn) clearSearchBtn.style.display = "block";
        renderBusinessListings();
        const main = $(".main-layout");
        if (main) main.scrollIntoView({ behavior: "smooth" });
      };
    });

    // View Mode Toggle (Grid vs List)
    const viewGridBtn = $("#viewGridBtn");
    const viewCompactBtn = $("#viewCompactBtn");
    const bizGrid = $("#businessGrid");

    if (viewGridBtn && viewCompactBtn && bizGrid) {
      viewGridBtn.onclick = () => {
        isGridView = true;
        viewGridBtn.classList.add("active");
        viewCompactBtn.classList.remove("active");
        bizGrid.classList.remove("list-view");
      };
      viewCompactBtn.onclick = () => {
        isGridView = false;
        viewCompactBtn.classList.add("active");
        viewGridBtn.classList.remove("active");
        bizGrid.classList.add("list-view");
      };
    }

    // Business Card Clicks & Delegation
    if (bizGrid) {
      bizGrid.onclick = e => {
        // Favorite Button toggle
        const favBtn = e.target.closest(".card-favorite-btn");
        if (favBtn) {
          e.stopPropagation();
          const id = favBtn.dataset.favId;
          if (favorites.includes(id)) {
            favorites = favorites.filter(x => x !== id);
            showToast("Removed from saved bookmarks", "💔");
          } else {
            favorites.push(id);
            showToast("Added to saved bookmarks!", "❤️");
          }
          saveFavorites();
          updateCounters();
          renderBusinessListings();
          return;
        }

        // Details Button or Card click
        const card = e.target.closest(".biz-card");
        if (card) {
          const id = card.dataset.bizId;
          showBusinessDetail(id);
        }
      };
    }

    // Close Modals by buttons or click outside
    document.addEventListener("click", e => {
      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (e.target.tagName === "DIALOG") {
        closeModal(e.target.id);
      }
    });

    // Esc key close
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        $$("dialog[open]").forEach(d => closeModal(d.id));
      }
    });

    // Add Business Form Submission
    const addForm = $("#addBusinessForm");
    if (addForm) {
      addForm.onsubmit = e => {
        e.preventDefault();
        const formData = new FormData(addForm);
        const name = formData.get("name")?.trim();
        const category = formData.get("category");
        const district = formData.get("district");
        const area = formData.get("area")?.trim();
        const address = formData.get("address")?.trim();
        const phone = formData.get("phone")?.trim();
        const pincode = formData.get("pincode")?.trim();
        const desc = formData.get("desc")?.trim();

        if (!name || !category || !district || !area || !address || !phone || !desc) {
          showToast("Please fill in all required fields (*)", "⚠️");
          return;
        }

        const selectedAmenities = [];
        addForm.querySelectorAll("input[name='amenity']:checked").forEach(cb => {
          selectedAmenities.push(cb.value);
        });

        const distObj = WEST_BENGAL_DISTRICTS.find(d => d.name === district) || { division: "Presidency", icon: "🏪" };

        const newBiz = {
          id: "custom-" + Date.now(),
          name: name,
          bengaliName: formData.get("bengaliName")?.trim() || "",
          category: category,
          district: district,
          division: distObj.division,
          area: area,
          address: address,
          pincode: pincode || "700001",
          phone: phone.startsWith("+91") ? phone : "+91 " + phone,
          whatsapp: formData.get("whatsapp")?.replace(/[^0-9]/g, "") || phone.replace(/[^0-9]/g, ""),
          open: formData.get("open") || "09:00",
          close: formData.get("close") || "21:00",
          closedDays: [],
          priceRange: formData.get("priceRange") || "₹₹",
          ratings: [5],
          reviews: [],
          verified: true,
          featured: true,
          established: "2026",
          desc: desc,
          amenities: selectedAmenities,
          icon: distObj.icon || "🏪",
          color: "linear-gradient(135deg, #c93b1d, #f28e2b)"
        };

        businesses.unshift(newBiz);
        saveBusinesses();
        addForm.reset();
        closeModal("addBusinessModal");
        populateCategoriesDropdown();
        renderDistrictChips();
        updateCounters();
        renderBusinessListings();
        showToast(`Congratulations! "${newBiz.name}" has been registered.`, "🎉");
      };
    }

    // Reset default seed data
    const resetDataBtn = $("#resetDataBtn");
    if (resetDataBtn) {
      resetDataBtn.onclick = () => {
        if (confirm("Reset directory to initial verified seed data across all 23 districts of West Bengal?")) {
          localStorage.removeItem("wb_businesses_v2");
          localStorage.removeItem("wb_favs_v2");
          businesses = INITIAL_BUSINESSES;
          favorites = [];
          populateCategoriesDropdown();
          renderDistrictChips();
          updateCounters();
          renderBusinessListings();
          showToast("Default dataset restored for all 23 districts.", "✅");
        }
      };
    }

    // Footer filter buttons
    $$("[data-filter-div]").forEach(btn => {
      btn.onclick = () => {
        activeDivision = btn.dataset.filterDiv;
        activeDistrict = "";
        updateDivisionTabsUI();
        syncDistrictPickers("");
        const main = $(".main-layout");
        if (main) main.scrollIntoView({ behavior: "smooth" });
      };
    });

    $$("[data-filter-search]").forEach(btn => {
      btn.onclick = () => {
        const term = btn.dataset.filterSearch;
        if (searchInput) searchInput.value = term;
        searchQuery = term;
        if (clearSearchBtn) clearSearchBtn.style.display = "block";
        renderBusinessListings();
        const main = $(".main-layout");
        if (main) main.scrollIntoView({ behavior: "smooth" });
      };
    });
  }

  // ---------------------------------------------------------------------------
  // 9. Bootstrapping
  // ---------------------------------------------------------------------------
  function init() {
    // Theme Setup
    document.documentElement.dataset.theme = currentTheme;
    const themeIcon = $("#themeToggleBtn .theme-icon");
    if (themeIcon) themeIcon.textContent = currentTheme === "dark" ? "☀️" : "🌙";

    populateDistrictsDropdowns();
    populateCategoriesDropdown();
    renderDistrictChips();
    updateCounters();
    initEventListeners();
    renderBusinessListings();

    // Check every minute to update open/closed statuses accurately
    setInterval(renderBusinessListings, 60000);
  }

  // Run on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
