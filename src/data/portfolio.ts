export type Language = 'id' | 'en';
export type ProjectCategory = 'all' | 'web' | 'ml' | 'iot';
export type CvTrack = 'web' | 'iot';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  year: string;
  track: CvTrack;
  image: string;
  summary: LocalizedText;
  description: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  techStack: string[];
  githubUrl?: string;
  journalUrl?: string;
  metrics?: {
    label: LocalizedText;
    value: string;
  };
}

export interface ServiceItem {
  id: string;
  icon: 'code' | 'cpu' | 'sparkles' | 'layers';
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

export const PROFILE = {
  name: 'Muhammad Hanif Hilmi',
  firstName: 'Hanif',
  location: 'Klaten, Jawa Tengah',
  locationShort: 'Klaten, Indonesia',
  phone: '+62 882-2425-0991',
  whatsapp: '6288224250991',
  email: 'hanifhilmi2225@gmail.com',
  university: 'Universitas Duta Bangsa',
  universityFull: 'Universitas Duta Bangsa Surakarta',
  degree: 'S1 Teknik Informatika',
  semester: 6,
  gpa: '3.78',
  gpaMax: '4.00',
  heroRoles: {
    id: [
      'Web Developer',
      'IoT & Embedded Engineer',
      'AI / ML Enthusiast',
      'Software Engineering Student',
    ],
    en: [
      'Web Developer',
      'IoT & Embedded Engineer',
      'AI / ML Enthusiast',
      'Software Engineering Student',
    ],
  },
  availability: {
    id: 'Tersedia untuk magang & proyek freelance',
    en: 'Available for internship & freelance work',
  },
  heroIntro: {
    id: 'Mahasiswa S1 Teknik Informatika di Universitas Duta Bangsa (IPK 3.78/4.00) yang menggabungkan pengembangan web modern, AI/Machine Learning, dan sistem IoT berbasis ESP32 untuk menghadirkan solusi digital yang fungsional, rapi, dan berdampak nyata.',
    en: 'Informatics Engineering student at Universitas Duta Bangsa (GPA 3.78/4.00) blending modern web development, AI/Machine Learning, and ESP32-based IoT systems into clean, functional, and impactful digital solutions.',
  },
  aboutSummary: {
    id: [
      'Saya adalah mahasiswa S1 Teknik Informatika semester 6 yang memiliki ketertarikan kuat pada dua dunia yang saling melengkapi: Software Engineering (Web & AI/Machine Learning) serta Internet of Things (IoT) & Embedded Systems.',
      'Di sisi perangkat lunak, saya membangun aplikasi web responsif menggunakan PHP/CodeIgniter 3, Python (Flask), Java, JavaScript, Bootstrap, dan MySQL, serta mengeksplorasi pemodelan Machine Learning menggunakan Scikit-Learn. Di sisi perangkat keras, saya merancang sistem otomasi dan monitoring real-time menggunakan ESP32, Arduino, sensor-aktuator, dan platform Blynk IoT.',
    ],
    en: [
      'I am a 6th-semester Informatics Engineering student passionate about bridging two complementary worlds: Software Engineering (Web & AI/Machine Learning) and Internet of Things (IoT) & Embedded Systems.',
      'On the software side, I build responsive web applications using PHP/CodeIgniter 3, Python (Flask), Java, JavaScript, Bootstrap, and MySQL, alongside Machine Learning pipelines with Scikit-Learn. On the hardware side, I engineer real-time automation and monitoring systems using ESP32, Arduino, sensors, actuators, and Blynk IoT.',
    ],
  },
  coursework: {
    software: [
      'Pemrograman Mobile',
      'Pemrograman Visual',
      'Pemrograman Python',
      'Sistem Rekomendasi',
      'Data Mining',
    ],
    iot: [
      'Pengantar Internet of Things',
      'Elektronika',
      'Sistem Kendali',
      'Jaringan Komputer',
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prediksi-jagung-ml',
    title: 'Prediksi Produksi Jagung — Random Forest Regression',
    shortTitle: 'Prediksi Produksi Jagung',
    category: 'ml',
    categoryLabel: { id: 'AI / Machine Learning', en: 'AI / Machine Learning' },
    year: '2025',
    track: 'web',
    image: '/images/proj-corn-ml.jpg',
    githubUrl: 'https://github.com/hanifhii/Prediksi-Produksi-Jagung-Menggunakan-Random-Forest-Regression',
    journalUrl: 'https://www.ojs.udb.ac.id/Senatib/article/view/5297',
    summary: {
      id: 'Model prediksi panen jagung dengan akurasi R² 0,98 yang terintegrasi ke aplikasi web pertanian cerdas.',
      en: 'Corn yield forecasting model achieving R² = 0.98, deployed inside a smart-agriculture web app.',
    },
    description: {
      id: 'Mengembangkan pipeline Machine Learning end-to-end menggunakan algoritma Random Forest Regression untuk memprediksi produksi jagung secara akurat dan mendukung pengambilan keputusan di sektor pertanian cerdas.',
      en: 'Developed an end-to-end Machine Learning pipeline using Random Forest Regression to forecast corn production accurately and support data-driven smart agriculture decisions.',
    },
    highlights: {
      id: [
        'Mengembangkan model prediksi produksi jagung menggunakan algoritma Random Forest Regression.',
        'Melakukan preprocessing data, Exploratory Data Analysis (EDA), dan evaluasi model dengan nilai R² sebesar 0,98.',
        'Mengintegrasikan model Machine Learning ke dalam aplikasi web (Flask/Streamlit) untuk mendukung pengambilan keputusan pertanian cerdas.',
      ],
      en: [
        'Built a corn production forecasting model using the Random Forest Regression algorithm.',
        'Conducted data preprocessing, Exploratory Data Analysis (EDA), and evaluation achieving R² = 0.98.',
        'Integrated the trained ML model into a Flask/Streamlit web application for smart agriculture insights.',
      ],
    },
    techStack: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Flask/Streamlit', 'Machine Learning'],
    metrics: {
      label: { id: 'Evaluasi Model', en: 'Model Score' },
      value: 'R² 0.98',
    },
  },
  {
    id: 'keuanganku',
    title: 'Keuanganku — Aplikasi Pencatat Keuangan Pribadi',
    shortTitle: 'Keuanganku',
    category: 'web',
    categoryLabel: { id: 'Web Development', en: 'Web Development' },
    year: '2025',
    track: 'web',
    image: '/images/proj-web-finance.jpg',
    githubUrl: 'https://github.com/hanifhii/money_tracker-main',
    summary: {
      id: 'Aplikasi money tracker berbasis Flask & MySQL untuk pencatatan pemasukan, pengeluaran, dan laporan keuangan.',
      en: 'Flask & MySQL personal money tracker for recording income, expenses, and clean financial summaries.',
    },
    description: {
      id: 'Aplikasi web pencatatan keuangan pribadi yang membantu pengguna memantau arus kas harian secara rapi melalui antarmuka sederhana, operasi CRUD lengkap, dan laporan keuangan ringkas.',
      en: 'A personal finance tracking web app designed to help users monitor daily cash flow cleanly through a streamlined interface, full CRUD operations, and concise financial reports.',
    },
    highlights: {
      id: [
        'Mengembangkan aplikasi web untuk pencatatan pemasukan dan pengeluaran keuangan pribadi.',
        'Mengimplementasikan fitur CRUD data transaksi dan laporan keuangan sederhana.',
        'Menggunakan Flask sebagai backend dan MySQL sebagai database relasional.',
      ],
      en: [
        'Developed a web application to track personal income and expense records.',
        'Implemented full transaction CRUD features and concise financial reporting.',
        'Engineered using Flask as the backend framework and MySQL as the relational database.',
      ],
    },
    techStack: ['Flask', 'Python', 'MySQL', 'HTML', 'CSS'],
    metrics: {
      label: { id: 'Arsitektur', en: 'Architecture' },
      value: 'CRUD + Report',
    },
  },
  {
    id: 'rental-kamera',
    title: 'Sistem Aplikasi Manajemen Rental Kamera',
    shortTitle: 'Manajemen Rental Kamera',
    category: 'web',
    categoryLabel: { id: 'Web Development', en: 'Web Development' },
    year: '2024',
    track: 'web',
    image: '/images/proj-camera.jpg',
    githubUrl: 'https://github.com/hanifhii/rental_camera',
    summary: {
      id: 'Sistem web berbasis CodeIgniter 3 & MySQL untuk manajemen unit kamera, pelanggan, dan transaksi penyewaan.',
      en: 'CodeIgniter 3 & MySQL web system for managing camera inventory, customers, and rental transactions.',
    },
    description: {
      id: 'Platform administrasi rental kamera berbasis web yang mempermudah pengelolaan inventaris perangkat, data pelanggan, alur transaksi sewa, serta kontrol akses admin secara terstruktur.',
      en: 'A web-based camera rental administration platform streamlining inventory tracking, customer profiles, rental transactions, and authenticated admin workflows.',
    },
    highlights: {
      id: [
        'Mengembangkan sistem manajemen rental kamera berbasis web.',
        'Membuat fitur pengelolaan data kamera, transaksi penyewaan, dan data pelanggan.',
        'Mengimplementasikan autentikasi admin dan operasi CRUD lengkap.',
      ],
      en: [
        'Built an end-to-end web-based camera rental management system.',
        'Implemented camera catalog management, rental transactions, and customer data records.',
        'Added secure admin authentication and complete CRUD workflows.',
      ],
    },
    techStack: ['PHP', 'CodeIgniter 3', 'Bootstrap', 'MySQL'],
    metrics: {
      label: { id: 'Framework', en: 'Framework' },
      value: 'CI3 MVC',
    },
  },
  {
    id: 'smart-home-esp32',
    title: 'Kontrol dan Monitoring Rumah Pintar (Smart Home)',
    shortTitle: 'Smart Home ESP32',
    category: 'iot',
    categoryLabel: { id: 'IoT & Embedded', en: 'IoT & Embedded' },
    year: '2025',
    track: 'iot',
    image: '/images/proj-smart-home.jpg',
    githubUrl: 'https://github.com/hanifhii/projeck_IoT_KontroldanMonitoringRumahPintarMenggunakanESP32DevkitV1',
    journalUrl: 'https://jurnalmahasiswa.com/index.php/biikma/article/view/3999',
    summary: {
      id: 'Sistem smart home real-time berbasis ESP32 DevKit V1 & Blynk IoT untuk integrasi sensor dan aktuator.',
      en: 'Real-time smart home monitoring and control powered by ESP32 DevKit V1 and Blynk IoT.',
    },
    description: {
      id: 'Sistem rumah pintar berbasis Internet of Things yang memungkinkan pengguna memantau kondisi lingkungan dan mengontrol perangkat rumah secara jarak jauh melalui smartphone dengan latensi rendah.',
      en: 'An IoT-powered smart home platform enabling real-time environmental monitoring and remote appliance control from a smartphone with low latency.',
    },
    highlights: {
      id: [
        'Mengembangkan sistem smart home berbasis IoT untuk monitoring dan kontrol perangkat secara real-time melalui aplikasi Blynk.',
        'Mengintegrasikan sensor dan aktuator menggunakan ESP32 DevKit V1.',
      ],
      en: [
        'Engineered a real-time IoT smart home system controlled and monitored via Blynk.',
        'Integrated sensors and actuators on the ESP32 DevKit V1 microcontroller.',
      ],
    },
    techStack: ['ESP32', 'DevKit V1', 'Arduino IDE', 'Blynk IoT', 'Sensor IoT'],
    metrics: {
      label: { id: 'Kontrol', en: 'Control' },
      value: 'Real-time IoT',
    },
  },
  {
    id: 'keamanan-pintu-joglo',
    title: 'Sistem Keamanan Pintu Rumah Joglo — Fingerprint',
    shortTitle: 'Pintu Keamanan Joglo',
    category: 'iot',
    categoryLabel: { id: 'IoT & Embedded', en: 'IoT & Embedded' },
    year: '2024',
    track: 'iot',
    image: '/images/proj-joglo-lock.jpg',
    journalUrl: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=2o-xIAEAAAAJ&cstart=20&pagesize=80&citation_for_view=2o-xIAEAAAAJ:CHSYGLWDkRkC',
    summary: {
      id: 'Prototipe pengunci pintu otomatis dengan autentikasi sidik jari berbasis ESP32/Arduino untuk rumah tradisional Joglo.',
      en: 'Automated door-lock prototype combining fingerprint biometric authentication with ESP32/Arduino.',
    },
    description: {
      id: 'Rancangan sistem keamanan akses pintu yang memadukan estetika arsitektur tradisional rumah Joglo dengan teknologi autentikasi biometrik sidik jari berbasis mikrokontroler.',
      en: 'An access-security prototype bridging traditional Javanese Joglo door architecture with microcontroller-based biometric fingerprint authentication.',
    },
    highlights: {
      id: [
        'Merancang sistem keamanan pintu otomatis menggunakan autentikasi sidik jari berbasis mikrokontroler.',
        'Mengintegrasikan sensor fingerprint untuk meningkatkan keamanan akses rumah.',
      ],
      en: [
        'Designed an automated door security mechanism powered by microcontroller fingerprint authentication.',
        'Integrated a biometric fingerprint sensor to strengthen home access protection.',
      ],
    },
    techStack: ['ESP32', 'Arduino', 'Sensor Fingerprint', 'Embedded C++'],
    metrics: {
      label: { id: 'Autentikasi', en: 'Security' },
      value: 'Biometric',
    },
  },
  {
    id: 'pakan-ikan-otomatis',
    title: 'Alat Pemberi Pakan Ikan Otomatis — Blynk IoT',
    shortTitle: 'Pakan Ikan Otomatis',
    category: 'iot',
    categoryLabel: { id: 'IoT & Embedded', en: 'IoT & Embedded' },
    year: '2024',
    track: 'iot',
    image: '/images/proj-fish-feeder.jpg',
    journalUrl: 'https://www.gamasti.my.id/blog/0fpBoKCsN8QflLLn6C2W',
    summary: {
      id: 'Perangkat pemberi pakan ikan otomatis terjadwal menggunakan ESP32, servo motor, dan kontrol smartphone Blynk.',
      en: 'Scheduled automated fish feeder driven by ESP32, servo actuation, and remote Blynk smartphone control.',
    },
    description: {
      id: 'Solusi otomatisasi akuarium/kolam berbasis IoT yang mengatur jadwal pemberian pakan ikan secara presisi dan dapat dipicu atau dipantau kapan saja langsung dari aplikasi smartphone.',
      en: 'An IoT automation device for fish care that schedules precise feeding intervals and allows instant remote triggering and monitoring via smartphone.',
    },
    highlights: {
      id: [
        'Mengembangkan alat pemberi pakan ikan otomatis berbasis IoT dengan fitur penjadwalan melalui aplikasi Blynk.',
        'Mengimplementasikan kontrol dan monitoring jarak jauh menggunakan smartphone.',
      ],
      en: [
        'Built an automated IoT fish feeder featuring scheduled dispensing via the Blynk app.',
        'Implemented remote control and monitoring directly from a smartphone.',
      ],
    },
    techStack: ['ESP32', 'Blynk IoT', 'Arduino IDE', 'Servo Motor'],
    metrics: {
      label: { id: 'Otomasi', en: 'Automation' },
      value: 'Scheduled',
    },
  },
  {
    id: 'laundryku',
    title: 'Laundryku — Sistem Manajemen Laundry',
    shortTitle: 'Laundryku',
    category: 'web',
    categoryLabel: { id: 'Web Development', en: 'Web Development' },
    year: '2024',
    track: 'web',
    image: '/images/proj-web-finance.jpg',
    githubUrl: 'https://github.com/hanifhii/laundryku_hanif_php',
    summary: {
      id: 'Aplikasi manajemen laundry berbasis PHP untuk pengelolaan layanan, pelanggan, dan transaksi.',
      en: 'A PHP-based laundry management application for services, customers, and transactions.',
    },
    description: {
      id: 'Aplikasi web laundry untuk mendukung pencatatan layanan dan transaksi secara terstruktur.',
      en: 'A laundry web application supporting structured service and transaction records.',
    },
    highlights: {
      id: ['Mengelola data layanan dan transaksi laundry.', 'Mengimplementasikan alur operasional administrasi laundry.'],
      en: ['Managed laundry service and transaction data.', 'Implemented laundry administration workflows.'],
    },
    techStack: ['PHP', 'MySQL', 'HTML', 'CSS'],
  },
  {
    id: 'sistem-akademik',
    title: 'Sistem Akademik',
    shortTitle: 'Sistem Akademik',
    category: 'web',
    categoryLabel: { id: 'Web Development', en: 'Web Development' },
    year: '2024',
    track: 'web',
    image: '/images/proj-camera.jpg',
    githubUrl: 'https://github.com/hanifhii/SISTEM_AKADEMIK',
    summary: {
      id: 'Aplikasi akademik untuk pengelolaan data akademik dan proses administrasi.',
      en: 'An academic application for academic data and administration workflows.',
    },
    description: {
      id: 'Sistem informasi akademik untuk mendukung pengelolaan data akademik secara terorganisasi.',
      en: 'An academic information system supporting organized academic data management.',
    },
    highlights: {
      id: ['Mengelola data akademik.', 'Menyediakan operasi administrasi berbasis web.'],
      en: ['Managed academic records.', 'Provided web-based administrative operations.'],
    },
    techStack: ['Web', 'Database', 'CRUD'],
  },
  {
    id: 'student-performance-tracker',
    title: 'Studi Performance Tracker',
    shortTitle: 'Studi Performance Tracker',
    category: 'ml',
    categoryLabel: { id: 'AI / Machine Learning', en: 'AI / Machine Learning' },
    year: '2024',
    track: 'web',
    image: '/images/student-performance-logo.svg',
    githubUrl: 'https://github.com/hanifhii/student_performance_tracker',
    summary: {
      id: 'Aplikasi pelacak performa siswa untuk pengelolaan dan analisis data akademik.',
      en: 'A student performance tracking application for academic data management and analysis.',
    },
    description: {
      id: 'Aplikasi yang membantu pencatatan dan pemantauan performa akademik siswa.',
      en: 'An application for recording and monitoring student academic performance.',
    },
    highlights: {
      id: ['Melacak perkembangan performa siswa.', 'Mengelola data akademik untuk analisis.'],
      en: ['Tracked student performance trends.', 'Managed academic data for analysis.'],
    },
    techStack: ['Python', 'Data Analysis', 'Machine Learning'],
  },
  {
    id: 'game-tebak-angka',
    title: 'Game Tebak Angka — Python',
    shortTitle: 'Game Tebak Angka',
    category: 'web',
    categoryLabel: { id: 'Web Development', en: 'Web Development' },
    year: '2023',
    track: 'web',
    image: '/images/proj-web-finance.jpg',
    githubUrl: 'https://github.com/hanifhii/game_tebakangka_python',
    summary: {
      id: 'Permainan tebak angka berbasis Python sebagai implementasi logika pemrograman.',
      en: 'A Python number guessing game demonstrating programming logic.',
    },
    description: {
      id: 'Permainan sederhana berbasis Python untuk melatih logika dan pengambilan keputusan.',
      en: 'A simple Python game for practicing logic and decision-making.',
    },
    highlights: {
      id: ['Mengimplementasikan logika permainan.', 'Menggunakan input pengguna untuk menentukan hasil.'],
      en: ['Implemented game logic.', 'Used user input to determine outcomes.'],
    },
    techStack: ['Python'],
  },
  {
    id: 'kuliner-kulinero',
    title: 'KuliNero — Pemrograman Web 1',
    shortTitle: 'KuliNero',
    category: 'web',
    categoryLabel: { id: 'Web Development', en: 'Web Development' },
    year: '2023',
    track: 'web',
    image: '/images/proj-camera.jpg',
    githubUrl: 'https://github.com/hanifhii/KuliNero_pemogramanweb1_hanif_html',
    summary: {
      id: 'Proyek website statis HTML sebagai implementasi materi Pemrograman Web 1.',
      en: 'A static HTML website project for Web Programming 1 coursework.',
    },
    description: {
      id: 'Website statis yang membangun fondasi struktur HTML, styling, dan tata letak halaman web.',
      en: 'A static website covering foundational HTML structure, styling, and page layout.',
    },
    highlights: {
      id: ['Membangun struktur halaman HTML.', 'Mengimplementasikan styling dan tata letak responsif.'],
      en: ['Built HTML page structure.', 'Implemented styling and responsive layout.'],
    },
    techStack: ['HTML', 'CSS'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    icon: 'code',
    title: {
      id: 'Web Development',
      en: 'Web Development',
    },
    description: {
      id: 'Pengembangan website responsif dan sistem informasi berbasis PHP/CodeIgniter 3, Python Flask, JavaScript, Bootstrap, dan MySQL dengan fitur CRUD serta autentikasi yang rapi.',
      en: 'Responsive websites and management systems built with PHP/CodeIgniter 3, Python Flask, JavaScript, Bootstrap, and MySQL featuring clean CRUD workflows and authentication.',
    },
    tags: ['PHP / CI3', 'Flask', 'Bootstrap', 'MySQL'],
  },
  {
    id: 'iot-embedded',
    icon: 'cpu',
    title: {
      id: 'IoT & Embedded Systems',
      en: 'IoT & Embedded Systems',
    },
    description: {
      id: 'Perancangan prototipe monitoring dan otomasi perangkat secara real-time menggunakan ESP32, Arduino, integrasi sensor/aktuator, servo, dan dashboard Blynk IoT.',
      en: 'Real-time monitoring and hardware automation prototypes engineered with ESP32, Arduino, sensors, servo actuators, biometric modules, and Blynk IoT dashboards.',
    },
    tags: ['ESP32', 'Arduino IDE', 'Blynk IoT', 'Sensors'],
  },
  {
    id: 'ai-ml',
    icon: 'sparkles',
    title: {
      id: 'AI & Machine Learning',
      en: 'AI & Machine Learning',
    },
    description: {
      id: 'Preprocessing data, Exploratory Data Analysis (EDA), pelatihan model regresi/prediksi menggunakan Scikit-Learn, serta integrasi model ke antarmuka web Flask atau Streamlit.',
      en: 'Data preprocessing, Exploratory Data Analysis (EDA), predictive modeling with Scikit-Learn, and seamless deployment into Flask or Streamlit web applications.',
    },
    tags: ['Python', 'Scikit-Learn', 'Pandas', 'Streamlit'],
  },
  {
    id: 'software-eng',
    icon: 'layers',
    title: {
      id: 'Responsive UI & Workflow',
      en: 'Responsive UI & Workflow',
    },
    description: {
      id: 'Fokus pada struktur kode bersih, antarmuka bersih yang ramah pengguna di desktop maupun mobile, pengelolaan versi dengan Git/GitHub, dan pemecahan masalah terukur.',
      en: 'Clean code architecture, mobile-first user interfaces across devices, disciplined Git/GitHub version control, and thoughtful problem-solving.',
    },
    tags: ['HTML / CSS', 'Git / GitHub', 'Java', 'Problem Solving'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    items: ['Python', 'PHP', 'JavaScript', 'Java'],
  },
  {
    id: 'web',
    title: { id: 'Web & Framework', en: 'Web & Frameworks' },
    items: ['CodeIgniter 3', 'Flask', 'Streamlit', 'Bootstrap', 'HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    id: 'iot',
    title: { id: 'IoT & Embedded', en: 'IoT & Embedded' },
    items: ['ESP32 DevKit V1', 'Arduino IDE', 'Blynk IoT', 'Sensor Fingerprint', 'Servo & Actuator'],
  },
  {
    id: 'data',
    title: { id: 'Database & ML', en: 'Database & ML' },
    items: ['MySQL', 'Scikit-Learn', 'Pandas', 'NumPy', 'Random Forest', 'EDA'],
  },
  {
    id: 'tools',
    title: { id: 'Tools & Kolaborasi', en: 'Tools & Soft Skills' },
    items: ['Git / GitHub', 'Microsoft Office', 'Problem Solving', 'Komunikasi', 'Kerja Sama Tim', 'Manajemen Waktu'],
  },
];

export const CV_DATA = {
  web: {
    label: { id: 'CV Web Dev & AI/ML', en: 'Web Dev & AI/ML CV' },
    summary: {
      id: 'Mahasiswa S1 Teknik Informatika yang memiliki minat pada bidang Web Development dan Software Engineering dengan ketertarikan pada AI/Machine Learning. Memiliki kemampuan dalam pengembangan aplikasi menggunakan PHP/CodeIgniter, Python, dan Java, serta pengelolaan database MySQL. Menguasai HTML, CSS, JavaScript, dan Bootstrap untuk pengembangan antarmuka web responsif. Terbiasa menggunakan Git/GitHub dalam pengelolaan project.',
      en: 'Informatics Engineering undergraduate passionate about Web Development, Software Engineering, and AI/Machine Learning. Skilled in building applications with PHP/CodeIgniter, Python, Java, and MySQL, plus responsive front-end interfaces with HTML, CSS, JavaScript, and Bootstrap using Git/GitHub workflows.',
    },
    coursework: [
      'Pemrograman Mobile',
      'Pemrograman Visual',
      'Pemrograman Python',
      'Sistem Rekomendasi',
      'Data Mining',
    ],
    projectIds: ['keuanganku', 'rental-kamera', 'prediksi-jagung-ml'],
    skills: [
      { label: 'Bahasa Pemrograman', value: 'PHP, Python, Java, JavaScript' },
      { label: 'Framework & Tools', value: 'CodeIgniter 3, Flask, Streamlit, Bootstrap, Git/GitHub' },
      { label: 'Pengembangan Web', value: 'HTML, CSS, Desain Web Responsif' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Soft Skills', value: 'Pemecahan Masalah, Komunikasi, Kerja Sama Tim, Manajemen Waktu' },
    ],
  },
  iot: {
    label: { id: 'CV IoT & Embedded', en: 'IoT & Embedded CV' },
    summary: {
      id: 'Mahasiswa S1 Teknik Informatika yang memiliki minat pada bidang Internet of Things (IoT), Embedded System, dan Software Development. Memiliki pengalaman dalam pengembangan sistem berbasis ESP32 dan Arduino untuk monitoring, kontrol, dan otomatisasi perangkat menggunakan platform Blynk IoT. Menguasai pemrograman Python, PHP, Java, serta pengembangan antarmuka web menggunakan HTML, CSS, dan Bootstrap.',
      en: 'Informatics Engineering undergraduate focused on Internet of Things (IoT), Embedded Systems, and Software Development. Experienced in building ESP32 and Arduino systems for real-time monitoring, control, and device automation with Blynk IoT alongside Python, PHP, Java, and responsive web skills.',
    },
    coursework: [
      'Pengantar Internet of Things',
      'Elektronika',
      'Sistem Kendali',
      'Jaringan Komputer',
      'Pemrograman Python',
    ],
    projectIds: ['smart-home-esp32', 'keamanan-pintu-joglo', 'pakan-ikan-otomatis'],
    skills: [
      { label: 'Pemrograman', value: 'Python, PHP, Java, JavaScript' },
      { label: 'IoT & Embedded System', value: 'ESP32, Arduino, Blynk IoT' },
      { label: 'Pengembangan Web', value: 'HTML, CSS, Bootstrap' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Tools', value: 'Git/GitHub, Arduino IDE, Microsoft Office' },
      { label: 'Soft Skills', value: 'Problem Solving, Komunikasi, Kerja Sama Tim, Manajemen Waktu' },
    ],
  },
};
