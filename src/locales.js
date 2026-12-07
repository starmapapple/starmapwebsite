const origin = "https://www.starmap.id";

export const languages = [
  { code: "en", label: "English", flag: "/assets/flag-gb.svg", path: "/" },
  { code: "zh-CN", label: "简体中文", flag: "/assets/flag-cn.svg", path: "/zh/" },
  { code: "id", label: "Bahasa Indonesia", flag: "/assets/flag-id.svg", path: "/id/" },
];

export function getLanguage(pathname) {
  const path = pathname.replace(/\/$/, "");
  return languages.find((language) => language.path.replace(/\/$/, "") === path) ?? languages[0];
}

export function getLanguageUrl(path) {
  return new URL(path, origin).href;
}

export const messages = {
  en: {
    title: "StarMap — Ecommerce, Production, Talent & Events",
    description: "StarMap connects ecommerce, production, talent management and events to help brands grow across Indonesia's digital landscape.",
    language: "Language",
    home: "StarMap home",
    skip: "Skip to main content",
    intro: "StarMap introduction",
    watchVideo: "Watch video",
    closeVideo: "Close video",
    companyVideo: "StarMap company video",
    tagline: "Innovating Retail and Advertising with Content",
    ecommerce: {
      title: "Ecommerce",
      copy: "Managing your ecommerce platforms with expertise and precision. From TikTok to Shopee, Tokopedia, and Lazada, we handle every detail to boost your online presence and sales.",
    },
    services: {
      marketing: {
        title: "E-commerce marketing",
        copy: "Official partner with local e-commerce platform, faster start up your sales and lowcost.",
      },
      talent: {
        title: "Talent Management",
        copy: "Managing thousants of influencers since 2014, scirpt writers, actor/actress, production house, event organizing etc.",
      },
      community: {
        title: "Community Group Buying",
        copy: "We organizing different kinds of chat group, based on location, hobbies and interests.",
      },
    },
    grupbeli: {
      tagline: "An affiliate ecommerce platform powered by AI",
      imageAlt: "GrupBeli commerce intelligence dashboard",
      paragraphs: [
        "Grupbeli is an AI-driven e-commerce and supply chain platform. Using advanced algorithms and big data, we deliver smart product selection, precise recommendations, and efficient matching for merchants, brands, and channel partners.",
        "Our AI decision engine tracks market trends, consumer preferences, price shifts, and competitor moves in real time. It identifies potential bestsellers and generates personalized assortments for different customer groups, improving accuracy while cutting trial-and-error costs.",
        "By integrating data from e-commerce platforms and social media, Grupbeli builds a full product lifecycle system—from selection and listing to promotion, conversion, and repurchase. With continuous AI learning and optimization, we help partners achieve higher conversions and sustainable growth.",
      ],
    },
    agriculture: {
      title: "Agricultural Commodities Trading",
      tagline: "Connecting reliable agricultural supply with regional and global demand",
      imageAlt: "Bulk corn and rice commodities at a grain export facility",
      paragraphs: [
        "We facilitate large-scale agricultural commodity trading by connecting qualified producers, processors, and buyers through a dependable regional supply network. Our focus includes staple commodities such as rice, corn, soybeans, and other essential agricultural products.",
        "From supplier verification and quality coordination to pricing, documentation, and logistics planning, we support each stage of the transaction with clear processes and responsive communication.",
        "By combining local market knowledge with efficient supply-chain execution, we help partners secure consistent volumes, manage delivery requirements, and build sustainable long-term trading relationships.",
      ],
    },
    production: {
      title: "Production Studio",
      copy: "Crafting visual masterpieces with cutting-edge technology and unparalleled artistry. From film to digital media, we bring visionary stories to life.",
      synopses: {
        rahasia: "This is an emotionally rich and plot-twisting modern urban romance drama. The story revolves around the emotional entanglements between the female lead, Jessica Hermawan, and the male lead, Michael Sanjaya, depicting their journey from strangers to confidants and from misunderstandings to falling in love in a romantic tale.",
        pernikahan: "This is an urban romance drama centered around Wenny and Ivan Narendra. Wenny, an independent woman, unexpectedly marries Ivan Narendra, a CEO, through a series of misunderstandings and coincidences. Their married life is filled with ups and downs, evolving from mutual misunderstanding to deep affection. Ivan Narendra's family, especially his mother, has a complicated process of accepting Wenny, while Wenny's past is gradually unveiled, including her complex relationship with Bima Wijaya and her experience of a past miscarriage.",
        pengantin: "This is an urban emotional drama centered around the love and professional lives of Lidya and Andrew. Lidya, a straightforward and self-reliant woman, accidentally spends the night with the domineering CEO Andrew after a drunken incident. Their relationship evolves from an awkward one-night stand to a complex emotional entanglement. After discovering Lidya's true identity, Andrew decides to take responsibility, leading to a unique love story.",
      },
    },
    talent: {
      title: "Talent Management",
      copy: "Empowering creators with premium resources and unparalleled support. Our network nurtures talent, driving innovation and growth in the digital space.",
    },
    events: {
      title: "Events",
      copy: "Creating unforgettable moments with bespoke events that captivate and enchant. From intimate gatherings to grand galas, we turn every occasion into a spectacular celebration.",
    },
    clients: "Our Clients",
    contact: "Contact Us",
    email: "Email:",
    send: "Send",
    map: "StarMap office location",
    gallery: {
      previous: (label) => `Previous ${label} image`,
      next: (label) => `Next ${label} image`,
      open: (label, number) => `Open ${label} image ${number}`,
      image: (label, number) => `${label} ${number}`,
      details: (label) => `${label} image, detailed view`,
      close: "Close image",
      previousImage: "Previous image",
      nextImage: "Next image",
      zoomIn: "Zoom in image",
      zoomOut: "Zoom out image",
    },
  },
  "zh-CN": {
    title: "StarMap — 电商、影视制作、达人经纪与活动策划",
    description: "StarMap 提供电商运营、影视制作、达人经纪和活动策划服务，助力品牌在印尼数字市场实现增长。",
    language: "选择语言",
    home: "StarMap 首页",
    skip: "跳转到主要内容",
    intro: "StarMap 简介",
    watchVideo: "观看视频",
    closeVideo: "关闭视频",
    companyVideo: "StarMap 企业宣传片",
    tagline: "以内容创新零售与广告",
    ecommerce: {
      title: "电商业务",
      copy: "我们为品牌提供专业的电商运营服务，覆盖 TikTok、Shopee、Tokopedia 和 Lazada，协助打理运营细节，提升品牌在线曝光和销售表现。",
    },
    services: {
      marketing: {
        title: "电商营销",
        copy: "作为本地电商平台的官方合作伙伴，我们帮助品牌加快销售起步，降低运营成本。",
      },
      talent: {
        title: "达人经纪",
        copy: "自 2014 年起，我们已管理数千名达人，业务涵盖编剧、演员、制作团队对接及活动组织。",
      },
      community: {
        title: "社群团购",
        copy: "我们按地域、爱好和兴趣组织各类线上社群，开展社群团购。",
      },
    },
    grupbeli: {
      tagline: "AI 驱动的联盟电商平台",
      imageAlt: "GrupBeli 电商数据分析仪表板",
      paragraphs: [
        "GrupBeli 是一个由 AI 驱动的电商和供应链平台。我们运用算法和大数据，为商家、品牌及渠道伙伴提供智能选品、精准推荐和高效匹配。",
        "AI 决策引擎实时追踪市场趋势、消费者偏好、价格变化和竞争对手动态，识别潜力热销商品，并为不同客群推荐合适的商品组合，提高选品准确度，降低试错成本。",
        "GrupBeli 整合电商平台和社交媒体数据，覆盖从选品、上架到推广、转化和复购的商品全周期。通过持续学习和优化，帮助合作伙伴提高转化率，实现长期增长。",
      ],
    },
    agriculture: {
      title: "农产品大宗贸易",
      tagline: "对接稳定的农产品供应与区域及全球采购需求",
      imageAlt: "谷物出口设施中的散装玉米和大米",
      paragraphs: [
        "我们通过可靠的区域供应网络，对接符合要求的生产商、加工商和采购方，促进大宗农产品交易，重点品类包括大米、玉米、大豆等基础农产品。",
        "从供应商核验、质量协调到定价、单证和物流规划，我们以清晰的流程和及时的沟通支持交易的各个环节。",
        "凭借对当地市场的了解和高效的供应链执行，我们帮助合作伙伴获得稳定货量、满足交付要求，并建立长期贸易关系。",
      ],
    },
    production: {
      title: "影视制作",
      copy: "我们结合制作技术与创意，从影视到数字媒体，把故事呈现在观众面前。",
      synopses: {
        rahasia: "这是一部情感丰富、情节多变的现代都市爱情剧。Jessica Hermawan 与 Michael Sanjaya 从陌生人变为知己，在一次次误会中逐渐靠近，最终坠入爱河。",
        pernikahan: "独立女性 Wenny 因一系列误会和巧合，意外与企业高管 Ivan Narendra 结婚。婚后两人从彼此误解走向相知相爱，Ivan 的家人也逐渐尝试接纳 Wenny。与此同时，她和 Bima Wijaya 的复杂关系以及曾经流产的经历慢慢浮出水面。",
        pengantin: "这部都市情感剧围绕 Lidya 和 Andrew 的感情与职场生活展开。坦率独立的 Lidya 酒后意外与强势的企业高管 Andrew 共度一夜，两人的关系从尴尬的偶遇演变为复杂的情感纠葛。得知 Lidya 的真实身份后，Andrew 决定承担责任，一段特别的爱情故事由此展开。",
      },
    },
    talent: {
      title: "达人经纪",
      copy: "我们为内容创作者提供优质资源与专业支持，帮助他们发挥潜力，在数字内容领域持续创新和成长。",
    },
    events: {
      title: "活动策划",
      copy: "从小型聚会到大型庆典，我们为不同场合量身策划活动，打造令人难忘的现场体验。",
    },
    clients: "合作客户",
    contact: "联系我们",
    email: "邮箱：",
    send: "发送邮件",
    map: "StarMap 办公地点",
    gallery: {
      previous: (label) => `${label}：上一张图片`,
      next: (label) => `${label}：下一张图片`,
      open: (label, number) => `打开${label}第 ${number} 张图片`,
      image: (label, number) => `${label}第 ${number} 张图片`,
      details: (label) => `${label}图片详情`,
      close: "关闭图片",
      previousImage: "上一张图片",
      nextImage: "下一张图片",
      zoomIn: "放大图片",
      zoomOut: "缩小图片",
    },
  },
  id: {
    title: "StarMap — E-commerce, Produksi, Manajemen Talenta & Acara",
    description: "StarMap membantu merek berkembang di pasar digital Indonesia melalui layanan e-commerce, produksi, manajemen talenta, dan penyelenggaraan acara.",
    language: "Pilih bahasa",
    home: "Beranda StarMap",
    skip: "Lewati ke konten utama",
    intro: "Perkenalan StarMap",
    watchVideo: "Tonton video",
    closeVideo: "Tutup video",
    companyVideo: "Video profil StarMap",
    tagline: "Menghadirkan Inovasi dalam Ritel dan Periklanan melalui Konten",
    ecommerce: {
      title: "E-commerce",
      copy: "Kami mengelola kanal e-commerce Anda, mulai dari TikTok hingga Shopee, Tokopedia, dan Lazada, untuk memperkuat kehadiran merek dan meningkatkan penjualan online.",
    },
    services: {
      marketing: {
        title: "Pemasaran E-commerce",
        copy: "Sebagai mitra resmi platform e-commerce lokal, kami membantu Anda mulai berjualan lebih cepat dengan biaya yang lebih efisien.",
      },
      talent: {
        title: "Manajemen Talenta",
        copy: "Sejak 2014, kami telah mengelola ribuan influencer dan bekerja sama dengan penulis naskah, aktor, aktris, rumah produksi, dan penyelenggara acara.",
      },
      community: {
        title: "Belanja Bareng Komunitas",
        copy: "Kami membentuk berbagai grup percakapan berdasarkan lokasi, hobi, dan minat untuk mendukung kegiatan belanja bareng.",
      },
    },
    grupbeli: {
      tagline: "Platform e-commerce afiliasi berbasis AI",
      imageAlt: "Dasbor analitik perdagangan GrupBeli",
      paragraphs: [
        "GrupBeli adalah platform e-commerce dan rantai pasok berbasis AI. Kami menggunakan algoritme dan data berskala besar untuk membantu penjual, merek, dan mitra kanal memilih produk, memperoleh rekomendasi yang relevan, dan menemukan mitra yang sesuai.",
        "Sistem AI kami memantau tren pasar, preferensi konsumen, perubahan harga, dan aktivitas pesaing secara real time. Sistem ini mengidentifikasi calon produk terlaris dan menyusun pilihan produk untuk setiap segmen pelanggan, sehingga pemilihan lebih tepat dan biaya uji coba berkurang.",
        "Dengan menggabungkan data dari platform e-commerce dan media sosial, GrupBeli mendukung seluruh siklus produk, dari pemilihan dan penayangan hingga promosi, konversi, dan pembelian ulang. Dengan AI yang terus belajar dan dioptimalkan, kami membantu mitra meningkatkan konversi dan bertumbuh secara berkelanjutan.",
      ],
    },
    agriculture: {
      title: "Perdagangan Komoditas Pertanian",
      tagline: "Menghubungkan pasokan pertanian yang andal dengan permintaan regional dan global",
      imageAlt: "Komoditas jagung dan beras curah di fasilitas ekspor biji-bijian",
      paragraphs: [
        "Kami memfasilitasi perdagangan komoditas pertanian berskala besar melalui jaringan pasok regional yang andal, dengan mempertemukan produsen, pengolah, dan pembeli yang memenuhi kriteria. Fokus kami mencakup beras, jagung, kedelai, dan komoditas pertanian pokok lainnya.",
        "Mulai dari verifikasi pemasok dan koordinasi mutu hingga penetapan harga, dokumentasi, dan perencanaan logistik, kami mendukung setiap tahap transaksi dengan proses yang jelas dan komunikasi yang responsif.",
        "Dengan memadukan pemahaman pasar lokal dan pengelolaan rantai pasok yang efisien, kami membantu mitra mendapatkan volume pasokan yang konsisten, memenuhi persyaratan pengiriman, dan membangun hubungan dagang jangka panjang.",
      ],
    },
    production: {
      title: "Studio Produksi",
      copy: "Kami memadukan teknologi produksi dan kreativitas untuk menghidupkan cerita melalui film dan media digital.",
      synopses: {
        rahasia: "Drama romantis perkotaan ini mengisahkan Jessica Hermawan dan Michael Sanjaya. Keduanya berawal sebagai orang asing, lalu menjadi tempat berbagi cerita satu sama lain. Di tengah berbagai kesalahpahaman, hubungan mereka berkembang menjadi cinta.",
        pernikahan: "Serangkaian kesalahpahaman dan kebetulan membuat Wenny, seorang perempuan mandiri, tiba-tiba menikah dengan Ivan Narendra, seorang CEO. Seiring naik turunnya kehidupan rumah tangga, keduanya mulai saling memahami dan menyayangi. Keluarga Ivan, terutama ibunya, perlahan belajar menerima Wenny. Sementara itu, masa lalu Wenny pun terungkap, termasuk hubungannya yang rumit dengan Bima Wijaya dan pengalaman keguguran yang pernah ia alami.",
        pengantin: "Drama perkotaan ini mengikuti kehidupan asmara dan karier Lidya dan Andrew. Setelah sebuah insiden saat mabuk, Lidya, perempuan yang mandiri dan terus terang, tanpa sengaja menghabiskan malam bersama Andrew, seorang CEO yang dominan. Pertemuan canggung itu berkembang menjadi hubungan yang rumit. Setelah mengetahui identitas Lidya, Andrew memutuskan untuk bertanggung jawab, dan kisah cinta mereka pun dimulai.",
      },
    },
    talent: {
      title: "Manajemen Talenta",
      copy: "Kami menyediakan sumber daya berkualitas dan dukungan profesional bagi kreator. Melalui jaringan kami, para talenta dapat berinovasi dan berkembang di dunia digital.",
    },
    events: {
      title: "Penyelenggaraan Acara",
      copy: "Dari pertemuan kecil hingga gala besar, kami merancang setiap acara sesuai kebutuhan untuk menciptakan pengalaman yang berkesan.",
    },
    clients: "Klien Kami",
    contact: "Hubungi Kami",
    email: "Email:",
    send: "Kirim email",
    map: "Lokasi kantor StarMap",
    gallery: {
      previous: (label) => `Gambar sebelumnya dalam galeri ${label}`,
      next: (label) => `Gambar berikutnya dalam galeri ${label}`,
      open: (label, number) => `Buka gambar ${number} dalam galeri ${label}`,
      image: (label, number) => `${label}, gambar ${number}`,
      details: (label) => `Tampilan detail gambar ${label}`,
      close: "Tutup gambar",
      previousImage: "Gambar sebelumnya",
      nextImage: "Gambar berikutnya",
      zoomIn: "Perbesar gambar",
      zoomOut: "Perkecil gambar",
    },
  },
};
