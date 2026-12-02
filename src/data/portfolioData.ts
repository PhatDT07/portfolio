export type Lang = 'vi' | 'en';

export interface BilingualText {
  vi: string;
  en: string;
}

export interface SkillItem {
  index: string;
  name: string;
  note?: BilingualText;
  iconKey:
    | 'code'
    | 'terminal'
    | 'coffee'
    | 'layout'
    | 'atom'
    | 'triangle'
    | 'server'
    | 'zap'
    | 'leaf'
    | 'wind'
    | 'database'
    | 'table'
    | 'layers'
    | 'container'
    | 'workflow'
    | 'cloud'
    | 'globe'
    | 'rocket'
    | 'send'
    | 'fileCode'
    | 'cloudCog'
    | 'kanban'
    | 'languages';
}

export interface SkillGroup {
  id: string;
  title: BilingualText;
  shortLabel: BilingualText;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: BilingualText;
  scope: 'team' | 'solo';
  category: BilingualText;
  summary: BilingualText;
  details: BilingualText;
  highlights: {
    vi: string[];
    en: string[];
  };
  focus: BilingualText;
  /**
   * Drop your real project image(s) into `public/images/projects/` and set path here
   * e.g. `image: './images/projects/parking-main.jpg'`
   * While empty/undefined, a bespoke architectural preview plate renders automatically.
   */
  image?: string;
  secondaryImage?: string;
  imagePosition?: 'top' | 'center' | 'bottom';
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  visualTheme: 'parking' | 'gas' | 'smartmeet' | 'gallery' | 'birthday';
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  workType: BilingualText;
  role: BilingualText;
  projectTitle: BilingualText;
  bullets: {
    vi: string[];
    en: string[];
  };
}

export interface EducationItem {
  period: string;
  status: BilingualText;
  degree: BilingualText;
  school: BilingualText;
  gpa: string;
  honors: BilingualText;
}

export interface CertificationItem {
  index: string;
  title: string;
  category: BilingualText;
}

export interface FocusCapability {
  index: string;
  featured?: boolean;
  badge?: BilingualText;
  title: BilingualText;
  description: BilingualText;
  deliverable: BilingualText;
}

export interface FaqItem {
  question: BilingualText;
  answer: BilingualText;
}

export interface CaseStudyItem {
  id: string;
  index: string;
  tabLabel: string;
  title: BilingualText;
  context: BilingualText;
  stackSummary: string;
  problem: {
    intro: BilingualText;
    points: {
      vi: string[];
      en: string[];
    };
    goal: BilingualText;
  };
  requirements: {
    roles: {
      actor: BilingualText;
      functions: BilingualText;
    }[];
    rules: {
      vi: string[];
      en: string[];
    };
  };
  architecture: {
    overview: BilingualText;
    nodes: {
      layer: BilingualText;
      title: BilingualText;
      detail: BilingualText;
    }[];
    communication: {
      vi: string[];
      en: string[];
    };
  };
  businessFlow: {
    scenario: BilingualText;
    steps: {
      actor: BilingualText;
      action: BilingualText;
    }[];
  };
  decisions: {
    topic: BilingualText;
    decision: BilingualText;
    reason: BilingualText;
  }[];
}

export const SITE_PROFILE = {
  brand: 'THANHPHAT',
  fullNameLine1: 'ĐẶNG THÀNH',
  fullNameLine2: 'PHÁT',
  fullName: 'Đặng Thành Phát',
  /**
   * Drop your intro portrait into `public/images/avatar.jpg` and change to `'./images/avatar.jpg'`
   */
  avatarImage: './images/avatar.jpg',
  roleLocation: {
    vi: 'Kỹ sư phần mềm Full-Stack · Hồ Chí Minh, Việt Nam',
    en: 'Full-Stack Software Engineer · Ho Chi Minh City, Vietnam',
  },
  headlineLede: {
    vi: 'Tôi làm sản phẩm thật và mang đến cho người dùng trải nghiệm tốt.',
    en: 'I build real products and deliver great experiences for users.',
  },
  contact: {
    phone: '+84 847 427 827',
    phoneHref: 'tel:+84847427827',
    email: 'shiginami2510@gmail.com',
    github: 'https://github.com/PhatDT07',
    githubHandle: 'PhatDT07',
    linkedin: 'https://www.linkedin.com/in/%C4%91%E1%BA%B7ng-th%C3%A0nh-ph%C3%A1t-3b93823b5/',
    facebook: 'https://www.facebook.com/thanhphats.07',
    facebookHandle: '@thanhphats.07',
    address: {
      vi: 'Phường An Nhơn, TP. Hồ Chí Minh, Việt Nam',
      en: 'An Nhon Ward, Ho Chi Minh City, Vietnam',
    },
  },
  stats: [
    {
      label: { vi: 'SẢN PHẨM WEB', en: 'WEB PRODUCTS' },
      value: '10+',
    },
    {
      label: { vi: 'KỸ NĂNG · NHÓM', en: 'SKILLS · GROUPS' },
      value: '24 · 6',
    },
    {
      label: { vi: 'GPA · ĐẠI HỌC FPT', en: 'GPA · FPT UNIVERSITY' },
      value: '8.1/10',
    },
  ],
};

export const MARQUEE_KEYWORDS = [
  'TYPESCRIPT',
  'JAVASCRIPT',
  'JAVA',
  'REACT.JS',
  'NEXT.JS',
  'NODE.JS',
  'EXPRESS.JS',
  'SPRING BOOT',
  'TAILWINDCSS',
  'MONGODB',
  'MYSQL',
  'SQL SERVER',
  'DOCKER',
  'GITHUB ACTIONS',
  'AZURE',
  'VERCEL',
  'NETLIFY',
  'RENDER',
  'SWAGGER / OPENAPI',
  'POSTMAN',
  'JIRA',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: { vi: 'Ngôn ngữ', en: 'Languages' },
    shortLabel: { vi: 'Ngôn ngữ', en: 'Languages' },
    items: [
      { index: '01', name: 'TypeScript', note: { vi: 'Type-safe Full-Stack', en: 'Type-safe Full-Stack' }, iconKey: 'code' },
      { index: '02', name: 'JavaScript', note: { vi: 'ES6+ / Async', en: 'ES6+ / Async' }, iconKey: 'terminal' },
      { index: '03', name: 'Java', note: { vi: 'Core & Enterprise', en: 'Core & Enterprise' }, iconKey: 'coffee' },
      { index: '04', name: 'HTML / CSS', note: { vi: 'Semantic & Responsive', en: 'Semantic & Responsive' }, iconKey: 'layout' },
    ],
  },
  {
    id: 'frameworks',
    title: { vi: 'Framework & Thư viện', en: 'Frameworks & Libraries' },
    shortLabel: { vi: 'Framework', en: 'Frameworks' },
    items: [
      { index: '05', name: 'React.js', note: { vi: 'SPA & Interactive UI', en: 'SPA & Interactive UI' }, iconKey: 'atom' },
      { index: '06', name: 'Next.js', note: { vi: 'SSR / App Router', en: 'SSR / App Router' }, iconKey: 'triangle' },
      { index: '07', name: 'Node.js', note: { vi: 'Runtime & APIs', en: 'Runtime & APIs' }, iconKey: 'server' },
      { index: '08', name: 'Express.js', note: { vi: 'REST Services', en: 'REST Services' }, iconKey: 'zap' },
      { index: '09', name: 'Spring Boot', note: { vi: 'Java Backend / JPA / Security', en: 'Java Backend / JPA / Security' }, iconKey: 'leaf' },
      { index: '10', name: 'TailwindCSS', note: { vi: 'Design Systems', en: 'Design Systems' }, iconKey: 'wind' },
    ],
  },
  {
    id: 'databases',
    title: { vi: 'Cơ sở dữ liệu', en: 'Databases' },
    shortLabel: { vi: 'Cơ sở dữ liệu', en: 'Database' },
    items: [
      { index: '11', name: 'MongoDB', note: { vi: 'NoSQL Document Store', en: 'NoSQL Document Store' }, iconKey: 'database' },
      { index: '12', name: 'MySQL', note: { vi: 'Relational SQL', en: 'Relational SQL' }, iconKey: 'table' },
      { index: '13', name: 'SQL Server', note: { vi: 'Enterprise RDBMS', en: 'Enterprise RDBMS' }, iconKey: 'layers' },
    ],
  },
  {
    id: 'devops',
    title: { vi: 'DevOps & Công cụ', en: 'DevOps & Tooling' },
    shortLabel: { vi: 'DevOps', en: 'DevOps' },
    items: [
      { index: '14', name: 'Docker', note: { vi: 'Container & Compose', en: 'Container & Compose' }, iconKey: 'container' },
      { index: '15', name: 'GitHub Actions', note: { vi: 'CI/CD Automation', en: 'CI/CD Automation' }, iconKey: 'workflow' },
      { index: '16', name: 'Vercel', note: { vi: 'Frontend Edge Deploy', en: 'Frontend Edge Deploy' }, iconKey: 'triangle' },
      { index: '17', name: 'Netlify', note: { vi: 'Static & JAMstack', en: 'Static & JAMstack' }, iconKey: 'globe' },
      { index: '18', name: 'Render', note: { vi: 'Backend Cloud Hosting', en: 'Backend Cloud Hosting' }, iconKey: 'rocket' },
      { index: '19', name: 'Postman', note: { vi: 'API Testing', en: 'API Testing' }, iconKey: 'send' },
      { index: '20', name: 'Swagger / OpenAPI', note: { vi: 'API Documentation', en: 'API Documentation' }, iconKey: 'fileCode' },
      { index: '21', name: 'Azure', note: { vi: 'Cloud Services', en: 'Cloud Services' }, iconKey: 'cloudCog' },
    ],
  },
  {
    id: 'pm',
    title: { vi: 'Quản lý dự án', en: 'Project Management' },
    shortLabel: { vi: 'Quản lý', en: 'Management' },
    items: [
      { index: '22', name: 'Jira', note: { vi: 'Agile / Scrum Sprint', en: 'Agile / Scrum Sprint' }, iconKey: 'kanban' },
    ],
  },
  {
    id: 'foreign',
    title: { vi: 'Ngoại ngữ', en: 'Languages Spoken' },
    shortLabel: { vi: 'Ngoại ngữ', en: 'Spoken' },
    items: [
      { index: '23', name: 'Tiếng Anh (B2)', note: { vi: 'Giao tiếp & đọc tài liệu kỹ thuật', en: 'Upper-Intermediate · Technical fluency' }, iconKey: 'languages' },
      { index: '24', name: 'Tiếng Nhật (N5)', note: { vi: 'Nền tảng sơ cấp · Đang nâng cấp', en: 'JLPT N5 · Actively advancing' }, iconKey: 'languages' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'web-gas',
    number: '01',
    title: 'Web Gas — Gas Thành Nam',
    subtitle: {
      vi: 'Hệ thống đặt gas trực tuyến & điều phối giao nhận đa vai trò',
      en: 'Online Gas Ordering & Multi-Role Delivery Ecosystem',
    },
    scope: 'solo',
    category: { vi: 'Thương mại điện tử · Vận hành đa vai trò', en: 'E-Commerce · Multi-Role Operations' },
    summary: {
      vi: 'Website thương mại và quản trị chuỗi cung ứng gas toàn diện: đặt hàng, đổi vỏ bình, thanh toán trực tuyến và điều phối giao hàng qua 4 cổng vai trò riêng biệt.',
      en: 'Comprehensive gas commerce and distribution web platform covering ordering, cylinder exchange, online payment, and dispatch across four dedicated role portals.',
    },
    details: {
      vi: 'Xây dựng trọn vẹn vòng đời đơn hàng cho đại lý Gas Thành Nam: khách hàng dễ dàng chọn bình/bếp gas và thanh toán qua cổng trực tuyến, quản lý duyệt đơn và kiểm soát tồn kho bình đầy — vỏ rỗng, còn shipper nhận lộ trình giao hàng cập nhật tức thì.',
      en: 'Covers the full order lifecycle for Gas Thanh Nam: customers browse cylinders and appliances with online checkout, managers handle approvals and full/empty cylinder inventory, and shippers coordinate live deliveries.',
    },
    highlights: {
      vi: [
        'Phân tách rõ 4 cổng nghiệp vụ: Khách hàng, Shipper, Quản lý và Quản trị hệ thống.',
        'Quản lý quy trình đổi vỏ bình, tồn kho và hoàn tiền minh bạch.',
        'Tích hợp thanh toán trực tuyến, kiểm soát phân quyền và nhật ký vận hành chặt chẽ.',
      ],
      en: [
        'Four tailored portals for Customers, Shippers, Managers, and System Admins.',
        'End-to-end cylinder exchange, stock tracking, and refund workflows.',
        'Integrated online checkout, strict access ownership, and operational audit trail.',
      ],
    },
    focus: { vi: 'Đặt hàng · Giao vận · Quản lý kho vỏ bình', en: 'Ordering · Dispatch · Cylinder Inventory' },
    image: './images/projects/gas-1.jpg',
    secondaryImage: './images/projects/gas-2.jpg',
    imagePosition: 'top',
    imageFit: 'contain',
    imageBg: '#f8fafc',
    visualTheme: 'gas',
    liveUrl: 'https://gasthanhnam.id.vn/',
    repoUrl: 'https://github.com/PhatDT07',
  },
  {
    id: 'web-parking',
    number: '02',
    title: 'Web Parking — ParkFlow Pro',
    subtitle: {
      vi: 'Nền tảng đặt chỗ & quản lý bãi đỗ xe thông minh',
      en: 'Smart Parking Reservation & Operations Platform',
    },
    scope: 'team',
    category: { vi: 'Web Ứng Dụng · Vận hành thông minh', en: 'Web Application · Smart Operations' },
    summary: {
      vi: 'Giải pháp số hóa quy trình tìm kiếm, giữ chỗ bãi đỗ xe trực tuyến, tự động ước tính chi phí, quản lý tiền cọc và điều phối lượt ra/vào theo thời gian thực.',
      en: 'End-to-end web platform digitizing parking spot discovery, reservation booking, automated fee & deposit estimation, and real-time lot occupancy tracking.',
    },
    details: {
      vi: 'Web Parking giúp tài xế tra cứu vị trí đỗ trống nhanh chóng, đặt chỗ trước với bảng tính phí ước tính & phí cọc minh bạch, đồng thời cung cấp cổng quản trị giúp chủ bãi xe theo dõi công suất, duyệt lịch đặt và tối ưu hóa vận hành hàng ngày.',
      en: 'Web Parking lets drivers locate open bays effortlessly, reserve slots ahead with transparent estimated-fee and deposit calculations, and empowers operators to monitor live capacity, bookings, and daily turnover from a unified portal.',
    },
    highlights: {
      vi: [
        'Đặt chỗ trước theo khung giờ kèm tính toán phí ước tính & phí đặt cọc minh bạch.',
        'Theo dõi trạng thái vị trí đỗ xe trực quan theo thời gian thực.',
        'Phân luồng rõ ràng giữa khách gửi xe và quản trị vận hành bãi.',
      ],
      en: [
        'Time-slot reservation workflow with transparent estimated fee & deposit logic.',
        'Live visual slot status tracking across parking zones.',
        'Dedicated experiences for drivers and parking lot administrators.',
      ],
    },
    focus: { vi: 'Đặt chỗ · Tính phí & Cọc · Quản lý bãi', en: 'Booking · Fee & Deposit · Lot Ops' },
    image: './images/projects/parking.jpg',
    imagePosition: 'bottom',
    imageFit: 'cover',
    visualTheme: 'parking',
    liveUrl: 'https://parking-driver-tau.vercel.app/driver/auth',
    repoUrl: 'https://github.com/PhatDT07',
  },
  {
    id: 'web-smart-meet',
    number: '03',
    title: 'Web Smart Meet',
    subtitle: {
      vi: 'Thu âm cuộc họp đa ngôn ngữ & tạo biên bản tự động bằng Gemini AI',
      en: 'AI Meeting Recorder, Multilingual Transcript & Minutes Generator',
    },
    scope: 'solo',
    category: { vi: 'AI Web App · Trợ lý cuộc họp', en: 'AI Web App · Meeting Copilot' },
    summary: {
      vi: 'Thu âm trực tiếp cả tab Google Meet / Zoom / Teams lẫn micro không cần Bot, chép lời song ngữ Việt + Anh & Tiếng Nhật kèm mốc thời gian và tóm tắt biên bản bằng Gemini AI.',
      en: 'Bot-free browser recorder capturing both Google Meet / Zoom / Teams tab audio and microphone, producing timestamped VI/EN & Japanese transcripts plus Gemini AI meeting minutes.',
    },
    details: {
      vi: 'SmartMeet giải quyết bài toán ghi chép cuộc họp đa ngôn ngữ: bắt trọn âm thanh 2 phía ngay trên trình duyệt, lưu nhật ký theo mốc [MM:SS] có thể tua lại tức thì và tự động trích xuất tóm tắt, quyết định quan trọng cùng Action Items chỉ trong 1–2 giây.',
      en: 'SmartMeet solves multilingual meeting documentation by capturing dual-channel tab + mic audio in-browser, syncing clickable [MM:SS] timelines, and generating structured summaries, decisions, and action items with Gemini AI.',
    },
    highlights: {
      vi: [
        'Thu trực tiếp Tab Google Meet / Zoom / Teams + Micro mà không cần mời Bot vào phòng.',
        'Hỗ trợ nhận diện & chép lời song ngữ Việt + Anh và Tiếng Nhật kèm mốc [MM:SS].',
        'Phân tích & sinh biên bản họp (Summary, Action Items, Decisions) bằng Gemini AI.',
      ],
      en: [
        'Bot-free dual-channel capture combining browser tab audio and microphone.',
        'Multilingual Vietnamese + English and Japanese transcription with [MM:SS] timestamps.',
        'Instant Gemini AI minutes extracting summaries, action items, and key decisions.',
      ],
    },
    focus: { vi: 'Thu âm Tab + Mic · Đa ngôn ngữ · Gemini AI', en: 'Tab + Mic Capture · VI/EN/JP · Gemini AI' },
    image: './images/projects/smartmeet.jpg',
    imagePosition: 'top',
    imageFit: 'contain',
    imageBg: '#070b19',
    visualTheme: 'smartmeet',
    liveUrl: 'https://phatdt07.github.io/SmartMeet/',
    repoUrl: 'https://github.com/PhatDT07',
  },
  {
    id: 'web-ngoc-hien-gallery',
    number: '04',
    title: 'Web Ngoc Hien Gallery',
    subtitle: {
      vi: 'Không gian triển lãm ảnh tương tác & chuyển động nghệ thuật',
      en: 'Interactive Editorial Photo Exhibition & 3D Gallery',
    },
    scope: 'solo',
    category: { vi: 'Creative Web · Trải nghiệm thị giác', en: 'Creative Web · Visual Storytelling' },
    summary: {
      vi: 'Trang trưng bày bộ sưu tập ảnh mang phong cách tạp chí nghệ thuật với hiệu ứng mở rèm theo cuộn trang, thư viện cánh bướm, vòng xoay 3D và trình xem Lightbox mượt mà.',
      en: 'Editorial visual archive featuring scroll-driven curtain reveals, a Butterfly Wings photo layout, an interactive 3D rotating showcase, and a refined lightbox.',
    },
    details: {
      vi: 'Dự án cá nhân chú trọng cảm xúc thị giác và độ mượt chuyển động: kết hợp nhịp cuộn mở rèm (scroll-scrubbed curtain), bố cục trưng bày ảnh tinh tế, vòng xoay 3D tùy chỉnh tốc độ & chiều quay cùng chế độ xem phóng lớn tối ưu cho từng khung hình.',
      en: 'A solo creative frontend showcase built around visual rhythm and motion polish—pairing scroll-scrubbed reveal scenes with an interactive 3D photo carousel and crisp fullscreen lightbox viewing.',
    },
    highlights: {
      vi: [
        'Hiệu ứng mở màn theo nhịp cuộn trang (scroll-driven reveal) đậm chất editorial.',
        'Vòng xoay bộ sưu tập 3D cho phép người xem tương tác đảo chiều & chỉnh tốc độ.',
        'Trình xem ảnh Lightbox hỗ trợ phím tắt ESC và hiệu ứng chuyển cảnh nhẹ nhàng.',
      ],
      en: [
        'Scroll-scrubbed opening curtain reveal with editorial typography.',
        'Interactive 3D rotating gallery with direction and speed controls.',
        'Smooth fullscreen lightbox viewer with keyboard navigation.',
      ],
    },
    focus: { vi: 'Hiệu ứng cuộn · Vòng xoay 3D · Lightbox nghệ thuật', en: 'Scroll Motion · 3D Carousel · Lightbox' },
    image: './images/projects/ngoc-hien-gallery.jpg',
    imagePosition: 'top',
    imageFit: 'contain',
    imageBg: '#fff7fa',
    visualTheme: 'gallery',
    liveUrl: 'https://frontend-design-rose.vercel.app/',
    repoUrl: 'https://github.com/PhatDT07',
  },
  {
    id: 'web-birthday',
    number: '05',
    title: 'Web Birthday',
    subtitle: {
      vi: 'Trải nghiệm web chúc mừng sinh nhật tương tác hiện đại',
      en: 'Modern Interactive Birthday Celebration Experience',
    },
    scope: 'solo',
    category: { vi: 'Interactive Experience · Kể chuyện số', en: 'Interactive Experience · Digital Storytelling' },
    summary: {
      vi: 'Website kỷ niệm sinh nhật đa màn tương tác mang thẩm mỹ sang trọng: hiệu ứng bánh kem, nghi thức thổi nến lấp lánh, lựa chọn quà tặng vui nhộn và màn pháo hoa chúc mừng bùng nổ.',
      en: 'Multi-stage interactive birthday celebration web app combining animated cake choreography, a candle-blowing ritual, playful gift interactions, and a celebratory fireworks finale.',
    },
    details: {
      vi: 'Được sáng tạo mới hoàn toàn theo phong cách hiện đại thay cho lối mòn cũ: dẫn dắt người xem qua chuỗi cảnh tương tác từ khoảnh khắc thổi tắt nến, bùng nổ ánh sáng lấp lánh, mở từng thẻ lời chúc ý nghĩa đến màn pháo hoa kết màn ấn tượng.',
      en: 'Crafted from scratch with a refined modern atmosphere: guiding visitors through an interactive candle-blowing sequence, sparkling wish cards, and a high-energy celebratory climax.',
    },
    highlights: {
      vi: [
        'Kịch bản trải nghiệm nhiều giai đoạn nối tiếp mượt mà từ mở màn đến kết tiệc.',
        'Nghi thức thổi nến tương tác kèm hiệu ứng hạt lấp lánh và pháo hoa rực rỡ.',
        'Tương tác nút chọn thông minh kết hợp hệ thẻ lời chúc trình bày tinh tế.',
      ],
      en: [
        'Multi-scene choreographed flow from opening stage to grand finale.',
        'Interactive candle-blowing sequence with sparkle and fireworks animations.',
        'Playful interactive choices paired with curated milestone wish cards.',
      ],
    },
    focus: { vi: 'Hoạt ảnh đa cảnh · Tương tác thổi nến · Pháo hoa', en: 'Choreographed Scenes · Candle Ritual · Finale' },
    image: './images/projects/birthday.jpg',
    imagePosition: 'center',
    imageFit: 'contain',
    imageBg: '#fffbf5',
    visualTheme: 'birthday',
    liveUrl: 'https://phatdt07.github.io/happy-birthday/',
    repoUrl: 'https://github.com/PhatDT07',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '09/2026 – 12/2026',
    company: 'FPT Software',
    workType: { vi: 'Full-time · Thực tập sinh', en: 'Full-time · Internship' },
    role: {
      vi: 'Intern · Kỹ sư phần mềm Full-Stack',
      en: 'Intern · Full-Stack Software Engineer',
    },
    projectTitle: {
      vi: 'Dự án: Hệ thống quản lý đào tạo & đánh giá năng lực (RBAC System v1.0)',
      en: 'Project: Training & Competency Assessment Management System (RBAC System v1.0)',
    },
    bullets: {
      vi: [
        'Phát triển Full-Stack (Spring Boot, Spring Data JPA, Spring Security JWT/RBAC, React + Vite, Docker) cho phân hệ Budget & Operation Info và Class Activities phục vụ đa vai trò Admin, Trainer và Trainee.',
        'Xây dựng công thức Editable GPA Calculation có kiểm định 2 lớp Frontend & Backend (Topic Mark + Discipline Point = 100%) và bộ cấu hình Topic Assessment Configuration tự động đồng bộ cột điểm động theo trọng số & Quantity sang bảng điểm Topic Mark.',
        'Thiết kế bảng Milestone Configuration tích hợp cơ chế khóa Draft ↔ Baselined, tự động tính lịch học theo Sessions, xuất báo cáo Excel 4 sheet (Budget & Operation Report) và ghi nhật ký Audit Log theo thời gian thực.',
        'Tham gia làm việc toàn thời gian theo quy trình Agile/Scrum, kiểm thử API bằng Swagger/OpenAPI & Postman và hoàn thiện trọn bộ tài liệu đặc tả yêu cầu phần mềm SRS v4.0.',
      ],
      en: [
        'Engineered Full-Stack modules (Spring Boot, Spring Data JPA, JWT/RBAC Security, React + Vite, Docker) for Budget & Operation Info and Class Activities across Admin, Trainer, and Trainee roles.',
        'Built Editable GPA Calculation with two-tier FE/BE validation (Topic Mark + Discipline Point = 100%) and Topic Assessment Configuration dynamically syncing weighted & Quantity-split columns to Topic Mark while preserving trainee scores.',
        'Implemented Milestone Configuration with Draft ↔ Baselined lock controls, session-derived topic schedules, 4-sheet Excel workbook exports, and real-time Audit Log tracking.',
        'Worked full-time in an Agile/Scrum team, documented REST APIs with Swagger/OpenAPI, and authored the complete v4.0 Software Requirements Specification (SRS).',
      ],
    },
  },
];

export const EDUCATION: EducationItem = {
  period: '09/2023 – 09/2026',
  status: { vi: 'Đang theo học · Studying', en: 'Currently Studying' },
  degree: {
    vi: 'Kỹ thuật phần mềm (SE)',
    en: 'Software Engineering (SE)',
  },
  school: {
    vi: 'Đại học FPT · TP. Hồ Chí Minh',
    en: 'FPT University · Ho Chi Minh City',
  },
  gpa: '8.1 / 10',
  honors: {
    vi: 'Xếp loại Giỏi',
    en: 'Good / Distinction Standing',
  },
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: '01',
    title: 'Java Servlet Development',
    category: { vi: 'Java Web Backend', en: 'Java Web Backend' },
  },
  {
    index: '02',
    title: 'Web Design for Everybody',
    category: { vi: 'Frontend & Responsive Web', en: 'Frontend & Responsive Web' },
  },
  {
    index: '03',
    title: 'UX Research and Design',
    category: { vi: 'Trải nghiệm người dùng (UX)', en: 'User Experience (UX)' },
  },
  {
    index: '04',
    title: 'Core Java Specialization',
    category: { vi: 'Lập trình Java cốt lõi', en: 'Core Java Programming' },
  },
  {
    index: '05',
    title: 'Academic Skills for University Success Specialization',
    category: { vi: 'Tư duy học thuật & Nghiên cứu', en: 'Academic & Research Skills' },
  },
];

export const CORE_FOCUS: FocusCapability[] = [
  {
    index: '01',
    featured: true,
    badge: { vi: 'TRỌNG TÂM', en: 'PRIMARY FOCUS' },
    title: {
      vi: 'Phát triển Web Full-Stack',
      en: 'Full-Stack Web Engineering',
    },
    description: {
      vi: 'Xây dựng ứng dụng web hoàn chỉnh từ giao diện React/Next.js sắc nét đến hệ thống Backend Node.js / Express / Spring Boot ổn định, sẵn sàng vận hành thực tế.',
      en: 'End-to-end web products pairing responsive React/Next.js interfaces with reliable Node.js, Express, and Spring Boot backends ready for real users.',
    },
    deliverable: { vi: 'UI · API · Database · Deploy', en: 'UI · API · Database · Deploy' },
  },
  {
    index: '02',
    title: {
      vi: 'Kiến trúc Backend & Phân quyền RBAC',
      en: 'Backend Architecture & RBAC Security',
    },
    description: {
      vi: 'Thiết kế RESTful API chuẩn hóa Swagger/OpenAPI, mô hình hóa dữ liệu MongoDB, MySQL, SQL Server cùng phân quyền JWT/RBAC và Audit Log chặt chẽ.',
      en: 'Structured RESTful APIs documented via Swagger/OpenAPI, MongoDB/MySQL/SQL Server data modeling, and robust JWT/RBAC access control.',
    },
    deliverable: { vi: 'Spring Boot · Node.js · SQL / NoSQL', en: 'Spring Boot · Node.js · SQL / NoSQL' },
  },
  {
    index: '03',
    title: {
      vi: 'Giao diện Tương tác & Tư duy UX',
      en: 'Interactive UI & UX Craft',
    },
    description: {
      vi: 'Kết hợp nền tảng UX Research & Design với TailwindCSS và chuyển động tinh tế để mỗi sản phẩm vừa dễ dùng, vừa mang bản sắc thị giác riêng.',
      en: 'Blending UX Research principles with TailwindCSS and thoughtful micro-interactions so products feel intuitive and visually distinctive.',
    },
    deliverable: { vi: 'Design System · Motion · Responsive', en: 'Design System · Motion · Responsive' },
  },
  {
    index: '04',
    title: {
      vi: 'Đóng gói Docker & Tự động hóa CI/CD',
      en: 'Dockerization & CI/CD Delivery',
    },
    description: {
      vi: 'Thiết lập môi trường Docker, pipeline GitHub Actions, kiểm thử Postman và triển khai gọn gàng lên Vercel, Netlify, Render hoặc Azure.',
      en: 'Containerized environments with Docker, automated GitHub Actions workflows, Postman verification, and smooth cloud deployments.',
    },
    deliverable: { vi: 'Docker · GitHub Actions · Azure / Vercel', en: 'Docker · GitHub Actions · Azure / Vercel' },
  },
];

export const FAQS: FaqItem[] = [
  {
    question: {
      vi: 'Hiện tại Phát đang tìm kiếm cơ hội công việc hay dự án như thế nào?',
      en: 'What roles or collaborations are you currently open to?',
    },
    answer: {
      vi: 'Mình đang mở đón các vị trí Full-Stack / Backend / Frontend Engineer (Fresher / Junior) tại TP. Hồ Chí Minh hoặc làm việc Remote, cũng như các dự án xây dựng sản phẩm web thực tế có yêu cầu cao về chất lượng giao diện và hệ thống.',
      en: 'I am open to Full-Stack, Backend, or Frontend Engineer opportunities (Fresher / Junior) in Ho Chi Minh City or Remote, as well as hands-on product collaborations.',
    },
  },
  {
    question: {
      vi: 'Kinh nghiệm thực tập tại FPT Software đã rèn luyện cho bạn những gì nổi bật nhất?',
      en: 'What were your biggest takeaways from interning at FPT Software?',
    },
    answer: {
      vi: 'Trong giai đoạn thực tập full-time (09/2026 – 12/2026) với dự án RBAC System v1.0, mình làm việc trực tiếp cả Spring Boot Backend lẫn React Frontend, xử lý các nghiệp vụ liên module phức tạp (công thức GPA, khóa Milestone Draft/Baselined, đồng bộ cột điểm động, xuất Excel 4 sheet) và rèn thói quen viết đặc tả SRS lẫn kiểm soát chất lượng API bài bản.',
      en: 'During my full-time internship (09/2026 – 12/2026) on RBAC System v1.0, I owned end-to-end Spring Boot & React features with strict cross-module business rules (editable GPA validation, Draft/Baselined locks, dynamic gradebook syncing, 4-sheet Excel exports) and authored the full v4.0 SRS.',
    },
  },
  {
    question: {
      vi: 'Bạn mạnh hơn về Frontend hay Backend?',
      en: 'Do you lean stronger toward Frontend or Backend?',
    },
    answer: {
      vi: 'Mình theo hướng Full-Stack cân bằng: đủ sâu ở Backend (Java Spring Boot, Node.js/Express, thiết kế DB & bảo mật RBAC) để hệ thống vận hành bền vững, đồng thời rất chăm chút phần Frontend (React, Next.js, TailwindCSS, UX & chuyển động) để người dùng cuối có trải nghiệm mượt mà nhất.',
      en: 'I maintain a balanced Full-Stack profile: solid Backend engineering (Java Spring Boot, Node.js/Express, database design, RBAC) paired with careful Frontend & UX execution (React, Next.js, TailwindCSS, motion).',
    },
  },
  {
    question: {
      vi: 'Bạn có thể làm việc với đội nhóm quốc tế bằng tiếng Anh hoặc tiếng Nhật không?',
      en: 'Can you collaborate in English or Japanese?',
    },
    answer: {
      vi: 'Mình đạt trình độ Tiếng Anh B2 (đọc hiểu tài liệu kỹ thuật, viết SRS tiếng Anh và trao đổi công việc tự tin) và Tiếng Nhật N5 (đang tiếp tục trau dồi thêm để hướng đến môi trường công nghệ Việt – Nhật).',
      en: 'Yes — I hold B2 English proficiency (comfortable with technical docs, English SRS authoring, and team communication) alongside JLPT N5 Japanese, which I am actively advancing.',
    },
  },
  {
    question: {
      vi: 'Cách nhanh nhất để liên hệ trao đổi với Phát là gì?',
      en: 'What is the fastest way to reach you?',
    },
    answer: {
      vi: 'Bạn có thể gửi email trực tiếp tới shiginami2510@gmail.com, gọi hoặc nhắn qua số +84 847 427 827, hoặc kết nối ngay qua LinkedIn / Facebook ở mục Liên hệ bên dưới — mình luôn phản hồi sớm nhất trong ngày.',
      en: 'Feel free to email shiginami2510@gmail.com, call +84 847 427 827, or message me directly on LinkedIn or Facebook below — I typically respond within the same day.',
    },
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-gas',
    index: '01',
    tabLabel: 'Gas Thành Nam',
    title: {
      vi: 'Web Gas — Hệ thống đặt gas trực tuyến & điều phối giao nhận',
      en: 'Web Gas — Online Gas Ordering & Delivery Dispatch System',
    },
    context: {
      vi: 'Dự án cá nhân Full-Stack · Thương mại & Giao vận đa vai trò',
      en: 'Solo Full-Stack Project · Multi-Role Commerce & Delivery',
    },
    stackSummary: 'React · Spring Boot · REST API · JWT · MongoDB · PayOS',
    problem: {
      intro: {
        vi: 'Hệ thống được xây dựng để số hóa toàn bộ quy trình bán hàng, đổi vỏ bình và giao gas tận nhà thay cho cách ghi chép sổ sách rời rạc.',
        en: 'Built to digitize gas cylinder ordering, shell exchange, and home delivery workflows, replacing error-prone manual spreadsheets.',
      },
      points: {
        vi: [
          'Khách hàng muốn đặt bình gas trực tuyến nhanh chóng thay vì gọi điện thủ công.',
          'Cửa hàng khó quản lý đơn hàng thủ công, dễ nhầm lẫn khi cao điểm.',
          'Không theo dõi được trạng thái giao hàng và tiến độ của nhân viên giao nhận.',
          'Khó quản lý tồn kho bình đầy — vỏ rỗng và các chương trình khuyến mãi, voucher.',
        ],
        en: [
          'Customers need to order gas cylinders online quickly instead of placing manual phone calls.',
          'Store operators struggle to track manual orders accurately during peak hours.',
          'No real-time visibility into delivery status or driver progress.',
          'Difficult to track full/empty cylinder inventory alongside promotions and vouchers.',
        ],
      },
      goal: {
        vi: 'Số hóa trọn vẹn từ bước khách đặt hàng, thanh toán đến điều phối giao nhận và quản lý kho minh bạch trên một hệ thống thống nhất.',
        en: 'Unify customer ordering, online checkout, delivery dispatch, and transparent cylinder inventory on a single platform.',
      },
    },
    requirements: {
      roles: [
        {
          actor: { vi: 'Khách hàng', en: 'Customer' },
          functions: {
            vi: 'Đăng ký/đăng nhập, chọn bình gas, áp dụng voucher, đặt hàng và thanh toán trực tuyến.',
            en: 'Register/login, browse gas cylinders, apply vouchers, place orders, and pay online.',
          },
        },
        {
          actor: { vi: 'Quản trị viên', en: 'Admin' },
          functions: {
            vi: 'Quản lý danh mục sản phẩm, tồn kho bình/vỏ, chương trình voucher và phân quyền tài khoản.',
            en: 'Manage product catalog, cylinder stock, voucher campaigns, and user roles.',
          },
        },
        {
          actor: { vi: 'Quản lý & Giao hàng', en: 'Staff & Shipper' },
          functions: {
            vi: 'Duyệt đơn hàng, phân công chuyến giao, cập nhật trạng thái giao nhận và thu hồi vỏ bình.',
            en: 'Approve orders, assign delivery batches, update delivery status, and collect empty shells.',
          },
        },
        {
          actor: { vi: 'Hệ thống', en: 'System' },
          functions: {
            vi: 'Tự động tính tổng tiền, kiểm tra điều kiện voucher, lưu lịch sử giá mua và kiểm soát quyền sở hữu.',
            en: 'Calculate totals, validate voucher rules, store price snapshots, and enforce ownership checks.',
          },
        },
      ],
      rules: {
        vi: [
          'Đơn hàng bắt buộc phải có ít nhất một sản phẩm hợp lệ và số lượng dương.',
          'Không thể xác nhận hoặc chuyển giao đối với đơn hàng đã bị hủy.',
          'Voucher phải còn hạn sử dụng, còn lượt dùng và đáp ứng giá trị đơn tối thiểu mới được áp dụng.',
          'Chỉ chủ sở hữu đơn hàng hoặc tài khoản đúng vai trò mới được xem chi tiết thanh toán và giao nhận.',
        ],
        en: [
          'Every order must contain at least one valid product with a positive quantity.',
          'Canceled orders cannot be confirmed or dispatched for delivery.',
          'Vouchers must be active, within usage limits, and meet minimum spend thresholds.',
          'Only the order owner or authorized roles can inspect payment and delivery records.',
        ],
      },
    },
    architecture: {
      overview: {
        vi: 'Tách biệt giao diện React với tầng REST API trên Spring Boot, xác thực qua JWT và kiểm soát dữ liệu tập trung bằng DTO trước khi lưu vào MongoDB.',
        en: 'Clean separation between the React client and Spring Boot REST APIs, secured via JWT and strict DTO validation before persisting to MongoDB.',
      },
      nodes: [
        {
          layer: { vi: 'GIAO DIỆN NGƯỜI DÙNG', en: 'CLIENT INTERFACE' },
          title: { vi: 'React Frontend', en: 'React Frontend' },
          detail: {
            vi: '4 cổng vai trò: Khách hàng, Giao hàng, Quản lý, Quản trị',
            en: '4 role portals: Customer, Shipper, Manager, Admin',
          },
        },
        {
          layer: { vi: 'GIAO TIẾP & BẢO MẬT', en: 'API & SECURITY' },
          title: { vi: 'REST API & JWT', en: 'REST API & JWT' },
          detail: {
            vi: 'Xác thực token JWT, kiểm tra DTO và quyền sở hữu',
            en: 'JWT authentication, DTO validation & ownership guards',
          },
        },
        {
          layer: { vi: 'XỬ LÝ NGHIỆP VỤ', en: 'BUSINESS LOGIC' },
          title: { vi: 'Spring Boot Services', en: 'Spring Boot Services' },
          detail: {
            vi: 'Xử lý đơn hàng, tồn kho vỏ bình, voucher & thanh toán',
            en: 'Order lifecycle, cylinder stock, vouchers & checkout',
          },
        },
        {
          layer: { vi: 'LƯU TRỮ DỮ LIỆU', en: 'DATA & PAYMENT' },
          title: { vi: 'MongoDB & PayOS', en: 'MongoDB & PayOS' },
          detail: {
            vi: 'Lưu chứng từ đơn hàng, snapshot giá & cổng thanh toán',
            en: 'Persist order records, price snapshots & PayOS gateway',
          },
        },
      ],
      communication: {
        vi: [
          'Giao diện React gửi yêu cầu kèm mã JWT và dữ liệu đầu vào tới REST API trên Spring Boot.',
          'Tầng điều phối xác thực danh tính, kiểm tra quyền sở hữu (chống xem chéo đơn hàng) rồi chuyển vào tầng xử lý nghiệp vụ.',
          'Tầng dịch vụ gom truy vấn theo lô (Batch Query) thay vì lặp từng dòng, đồng bộ trạng thái thanh toán PayOS và lưu vào MongoDB.',
        ],
        en: [
          'The React client sends authenticated requests with JWT headers and validated payloads to Spring Boot REST endpoints.',
          'The API layer verifies identity and resource ownership before delegating to domain services.',
          'Services execute batched MongoDB queries to avoid N+1 bottlenecks and synchronize payment states with PayOS.',
        ],
      },
    },
    businessFlow: {
      scenario: {
        vi: 'Khách hàng đặt một bình gas',
        en: 'Customer places a gas cylinder order',
      },
      steps: [
        {
          actor: { vi: 'Khách hàng', en: 'Customer' },
          action: {
            vi: 'Chọn bình gas, nhập địa chỉ giao hàng, áp dụng mã voucher (nếu có) và bấm đặt hàng.',
            en: 'Select gas cylinder, enter delivery address, apply an optional voucher, and submit order.',
          },
        },
        {
          actor: { vi: 'Backend xử lý', en: 'Backend Validation' },
          action: {
            vi: 'Kiểm tra tồn kho sản phẩm, tính lại tổng tiền, xác thực điều kiện voucher và khởi tạo thanh toán.',
            en: 'Verify product stock, recalculate pricing, validate voucher eligibility, and initiate checkout.',
          },
        },
        {
          actor: { vi: 'Cơ sở dữ liệu', en: 'Database Persistence' },
          action: {
            vi: 'Lưu đơn hàng kèm giá tại thời điểm mua (Snapshot) vào MongoDB và cập nhật số lượng kho.',
            en: 'Persist order with immutable price snapshots in MongoDB and deduct inventory counts.',
          },
        },
        {
          actor: { vi: 'Tạo đơn thành công', en: 'Order Created' },
          action: {
            vi: 'Đơn hàng được tạo thành công, gửi điều phối tới nhân viên giao hàng và cập nhật trạng thái từng chặng.',
            en: 'Order confirmed, dispatched to delivery staff, and tracked across every fulfillment stage.',
          },
        },
      ],
    },
    decisions: [
      {
        topic: { vi: 'Backend', en: 'Backend Framework' },
        decision: { vi: 'Spring Boot', en: 'Spring Boot' },
        reason: {
          vi: 'Hệ sinh thái Java ổn định, phân tầng rõ ràng và hỗ trợ bảo mật chặt chẽ.',
          en: 'Mature Java ecosystem with clean layered architecture and strong security support.',
        },
      },
      {
        topic: { vi: 'Giao tiếp API', en: 'API Design' },
        decision: { vi: 'REST API + DTO', en: 'REST API + DTO' },
        reason: {
          vi: 'Dễ tích hợp frontend và ẩn hoàn toàn trường nhạy cảm khỏi Entity thô.',
          en: 'Clean frontend integration while preventing sensitive Entity fields from leaking.',
        },
      },
      {
        topic: { vi: 'Xác thực & Phân quyền', en: 'Auth & Security' },
        decision: { vi: 'JWT + Kiểm tra chủ sở hữu', en: 'JWT + Ownership Guard' },
        reason: {
          vi: 'Xác thực từng request và chặn truy cập chéo dữ liệu đơn hàng/thanh toán.',
          en: 'Stateless request verification and strict protection against IDOR access.',
        },
      },
      {
        topic: { vi: 'Cơ sở dữ liệu', en: 'Database' },
        decision: { vi: 'MongoDB + Truy vấn theo lô', en: 'MongoDB + Batch Loading' },
        reason: {
          vi: 'Linh hoạt với cấu trúc dữ liệu đơn hàng hiện tại và giảm truy vấn N+1 khi tải danh sách.',
          en: 'Flexible schema for evolving order catalogs paired with batched lookups to curb N+1.',
        },
      },
      {
        topic: { vi: 'Toàn vẹn hóa đơn', en: 'Price Integrity' },
        decision: { vi: 'Lưu Snapshot giá mua', en: 'Order Price Snapshots' },
        reason: {
          vi: 'Giữ lịch sử hóa đơn chính xác tuyệt đối kể cả khi giá bán gas thay đổi sau này.',
          en: 'Keeps historical invoices immutable even when catalog gas prices change later.',
        },
      },
    ],
  },
  {
    id: 'cs-parking',
    index: '02',
    tabLabel: 'Web Parking',
    title: {
      vi: 'Web Parking — Nền tảng đặt chỗ & vận hành bãi đỗ xe thông minh',
      en: 'Web Parking — Smart Parking Reservation & Operations Platform',
    },
    context: {
      vi: 'Dự án nhóm Ứng dụng Web · Đặt chỗ & Vận hành bãi đỗ xe',
      en: 'Team Web Application · Smart Parking Reservation & Operations',
    },
    stackSummary: 'React · TypeScript · REST API · JWT · Cơ sở dữ liệu SQL',
    problem: {
      intro: {
        vi: 'Hệ thống giải quyết tình trạng ùn tắc khi tìm chỗ đỗ giờ cao điểm và thiếu minh bạch trong tính phí, đặt cọc tại các bãi giữ xe truyền thống.',
        en: 'Solves peak-hour spot hunting delays and inconsistent fee/deposit handling in traditional parking operations.',
      },
      points: {
        vi: [
          'Tài xế mất nhiều thời gian chạy vòng tìm chỗ trống vào khung giờ cao điểm.',
          'Chủ bãi xe thường gặp tình trạng giữ chỗ ảo (khách đặt nhưng không tới).',
          'Cách tính phí gửi xe và khoản tiền cọc thủ công dễ gây nhầm lẫn, thiếu minh bạch.',
          'Khó theo dõi công suất khu vực Zone A/B và lịch sử xe ra vào theo thời gian thực.',
        ],
        en: [
          'Drivers waste time circling parking lots searching for open spots at peak hours.',
          'Lot operators face frequent no-shows from unverified spot reservations.',
          'Manual fee and deposit estimates lack transparency and consistency.',
          'Hard to track live Zone A/B capacity and entry/exit logs in real time.',
        ],
      },
      goal: {
        vi: 'Giúp tài xế xem sơ đồ ô trống trực quan, biết trước chi phí & tiền cọc, đồng thời hỗ trợ chủ bãi kiểm soát lịch đặt và lượt ra vào chính xác.',
        en: 'Provide live slot maps with transparent fee/deposit previews for drivers while giving operators accurate gate and occupancy control.',
      },
    },
    requirements: {
      roles: [
        {
          actor: { vi: 'Tài xế', en: 'Driver' },
          functions: {
            vi: 'Tìm bãi đỗ, xem ô trống Zone A/B, chọn khung giờ, đặt chỗ và thanh toán tiền cọc.',
            en: 'Search lots, view live Zone A/B availability, choose time windows, book spots, and pay deposits.',
          },
        },
        {
          actor: { vi: 'Quản trị bãi xe', en: 'Lot Admin' },
          functions: {
            vi: 'Cấu hình sơ đồ ô đỗ, đơn giá theo giờ, theo dõi công suất bãi và doanh thu.',
            en: 'Configure parking bay maps, hourly pricing tiers, live occupancy, and revenue metrics.',
          },
        },
        {
          actor: { vi: 'Nhân viên cổng bãi', en: 'Gate Staff' },
          functions: {
            vi: 'Quét mã check-in khi xe vào, đối soát tiền cọc và xác nhận xe rời bãi.',
            en: 'Scan check-in passes at entry, reconcile deposits, and confirm vehicle exit.',
          },
        },
        {
          actor: { vi: 'Hệ thống', en: 'System' },
          functions: {
            vi: 'Khóa trùng khung giờ đặt chỗ, tự động tính phí ước tính + cọc 50% và giải phóng ô khi hoàn tất.',
            en: 'Lock conflicting time slots, compute estimated fee + 50% deposit, and release bays upon checkout.',
          },
        },
      ],
      rules: {
        vi: [
          'Không cho phép hai tài xế đặt cùng một vị trí ô đỗ trong khung giờ giao nhau.',
          'Đơn đặt chỗ chỉ chuyển sang trạng thái Đã đặt sau khi tính đủ phí ước tính và khoản cọc 50%.',
          'Không thể check-in đối với đơn đặt chỗ đã hủy hoặc đã quá thời gian giữ chỗ quy định.',
          'Khi xe rời bãi, tiền cọc được khấu trừ trực tiếp vào tổng hóa đơn và ô đỗ tự động chuyển về Trống.',
        ],
        en: [
          'Two drivers cannot reserve the same bay across overlapping time windows.',
          'Reservations transition to Reserved only after estimated fee and 50% deposit confirmation.',
          'Canceled or expired reservations cannot be checked in at the gate.',
          'On vehicle exit, the upfront deposit deducts from total checkout fees and frees the bay.',
        ],
      },
    },
    architecture: {
      overview: {
        vi: 'Kiến trúc client-server rõ ràng giữa ứng dụng React + TypeScript và dịch vụ REST API quản lý khóa trạng thái ô đỗ cùng bộ tính phí đặt cọc.',
        en: 'Clear client-server architecture connecting a React + TypeScript UI to REST API services handling slot state locking and pricing rules.',
      },
      nodes: [
        {
          layer: { vi: 'GIAO DIỆN ĐẶT CHỖ', en: 'BOOKING INTERFACE' },
          title: { vi: 'React + TypeScript', en: 'React + TypeScript' },
          detail: {
            vi: 'Sơ đồ ô đỗ Zone A/B & bảng ước tính chi phí trực quan',
            en: 'Visual Zone A/B bay map & real-time fee estimator',
          },
        },
        {
          layer: { vi: 'CỔNG API & XÁC THỰC', en: 'API & AUTH' },
          title: { vi: 'REST API & JWT', en: 'REST API & JWT' },
          detail: {
            vi: 'Phân tách luồng Tài xế, Nhân viên cổng và Quản trị bãi',
            en: 'Separates Driver, Gate Staff, and Admin permissions',
          },
        },
        {
          layer: { vi: 'ĐIỀU PHỐI & TÍNH PHÍ', en: 'BOOKING ENGINE' },
          title: { vi: 'Quản lý khóa ô & Phí', en: 'Slot Lock & Pricing' },
          detail: {
            vi: 'Kiểm tra xung đột khung giờ & trích cọc 50% minh bạch',
            en: 'Time-window conflict checks & transparent 50% deposits',
          },
        },
        {
          layer: { vi: 'LƯU TRỮ & ĐỐI SOÁT', en: 'STORAGE & GATE' },
          title: { vi: 'Cơ sở dữ liệu SQL', en: 'Relational SQL DB' },
          detail: {
            vi: 'Lưu trạng thái ô đỗ, mã check-in & nhật ký ra/vào',
            en: 'Stores bay states, check-in passes & gate logs',
          },
        },
      ],
      communication: {
        vi: [
          'Giao diện gửi truy vấn trạng thái ô đỗ theo khung giờ để cập nhật sơ đồ Zone A/B chính xác.',
          'Khi tài xế xác nhận đặt chỗ, API kiểm tra giao nhau khung giờ và tính toán phí ước tính cùng tiền cọc.',
          'Cơ sở dữ liệu khóa trạng thái ô sang Đã đặt (Reserved), sinh mã check-in và đồng bộ tức thì cho nhân viên cổng.',
        ],
        en: [
          'The UI queries bay availability by time window to render accurate Zone A/B occupancy maps.',
          'On submission, APIs validate non-overlapping time windows and calculate estimated fees plus deposits.',
          'Database locks the bay as Reserved, issues a gate pass, and updates operator dashboards immediately.',
        ],
      },
    },
    businessFlow: {
      scenario: {
        vi: 'Tài xế đặt trước một vị trí đỗ xe',
        en: 'Driver reserves a parking bay ahead of time',
      },
      steps: [
        {
          actor: { vi: 'Tài xế', en: 'Driver' },
          action: {
            vi: 'Xem sơ đồ Zone A/B, chọn ô còn trống cùng khung giờ dự kiến gửi xe và nhấn đặt chỗ.',
            en: 'Inspect Zone A/B map, pick an open bay and time window, and submit reservation.',
          },
        },
        {
          actor: { vi: 'Backend xử lý', en: 'Backend Check' },
          action: {
            vi: 'Kiểm tra xung đột lịch đặt cùng khung giờ, tính tổng phí ước tính và mức cọc 50%.',
            en: 'Validate against overlapping bookings and compute estimated total fee plus 50% deposit.',
          },
        },
        {
          actor: { vi: 'Cơ sở dữ liệu', en: 'Database Lock' },
          action: {
            vi: 'Lưu đơn đặt chỗ, khóa trạng thái ô đỗ sang Đã đặt và cấp mã xác nhận check-in.',
            en: 'Persist reservation, lock bay status to Reserved, and generate a gate check-in pass.',
          },
        },
        {
          actor: { vi: 'Check-in & Hoàn tất', en: 'Check-in & Exit' },
          action: {
            vi: 'Nhân viên cổng xác nhận xe vào bãi, khấu trừ tiền cọc khi thanh toán và giải phóng ô về Trống.',
            en: 'Gate staff verifies vehicle arrival, deducts deposit at exit, and releases the bay.',
          },
        },
      ],
    },
    decisions: [
      {
        topic: { vi: 'Giao diện người dùng', en: 'Frontend Stack' },
        decision: { vi: 'React + TypeScript', en: 'React + TypeScript' },
        reason: {
          vi: 'Cập nhật trạng thái sơ đồ ô đỗ mượt mà và kiểm soát chặt chẽ kiểu dữ liệu đặt chỗ.',
          en: 'Responsive visual map updates paired with strict reservation type safety.',
        },
      },
      {
        topic: { vi: 'Giao tiếp hệ thống', en: 'API Protocol' },
        decision: { vi: 'REST API', en: 'REST API' },
        reason: {
          vi: 'Chuẩn hóa luồng đặt chỗ, check-in cổng bãi và thống kê công suất bãi xe.',
          en: 'Standardizes endpoints across booking, gate check-in, and capacity reporting.',
        },
      },
      {
        topic: { vi: 'Chống đặt trùng ô', en: 'Concurrency Guard' },
        decision: { vi: 'Khóa theo khung giờ', en: 'Time-Slot State Lock' },
        reason: {
          vi: 'Đảm bảo hai tài xế không bao giờ giữ cùng một vị trí đỗ vào khung giờ giao nhau.',
          en: 'Prevents double-booking the same physical bay during overlapping windows.',
        },
      },
      {
        topic: { vi: 'Chính sách cọc', en: 'Pricing Engine' },
        decision: { vi: 'Phí ước tính + Cọc 50%', en: 'Fee Estimate + 50% Deposit' },
        reason: {
          vi: 'Giảm tỷ lệ giữ chỗ ảo, minh bạch chi phí từ đầu và trừ thẳng vào hóa đơn cuối.',
          en: 'Minimizes no-shows, clarifies upfront cost, and deducts cleanly at checkout.',
        },
      },
      {
        topic: { vi: 'Cơ sở dữ liệu', en: 'Database' },
        decision: { vi: 'Cơ sở dữ liệu quan hệ (SQL)', en: 'Relational SQL DB' },
        reason: {
          vi: 'Bảo đảm tính nhất quán giao dịch khi khóa ô đỗ và đối soát hóa đơn ra vào bãi.',
          en: 'Guarantees transactional consistency for slot locks and financial reconciliation.',
        },
      },
    ],
  },
];

export const UI_COPY = {
  nav: {
    about: { vi: 'Giới thiệu', en: 'About' },
    skills: { vi: 'Kỹ năng', en: 'Skills' },
    projects: { vi: 'Dự án', en: 'Projects' },
    caseStudies: { vi: 'Phân tích dự án', en: 'Case Studies' },
    experience: { vi: 'Kinh nghiệm', en: 'Experience' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
  },
  hero: {
    ctaProjects: { vi: 'Xem dự án', en: 'View Projects' },
    ctaContact: { vi: 'Liên hệ', en: 'Get in Touch' },
    copyEmail: { vi: 'Sao chép Email', en: 'Copy Email' },
    copied: { vi: 'Đã sao chép!', en: 'Copied!' },
    portraitCaption: { vi: 'CHÂN DUNG · SẼ CẬP NHẬT ẢNH THẬT', en: 'PORTRAIT · READY FOR PHOTO' },
    lanyardHint: {
      vi: 'Kéo để đung đưa · Click 1 lần để lật thẻ',
      en: 'Drag to swing · Click once to flip',
    },
    flipBadge: { vi: 'Lật thẻ', en: 'Flip pass' },
    backHeadline: { vi: 'THÔNG TIN KỸ SƯ', en: 'ENGINEER CREDENTIALS' },
  },
  skills: {
    eyebrow: { vi: 'BỘ KỸ NĂNG', en: 'CAPABILITY MATRIX' },
    title: { vi: 'Kỹ năng', en: 'Skills' },
    allFilter: { vi: 'Tất cả', en: 'All' },
    summaryUnit: { vi: 'mục · 6 nhóm', en: 'items · 6 groups' },
  },
  projects: {
    eyebrow: { vi: 'DỰ ÁN TIÊU BIỂU', en: 'SELECTED WORKS' },
    title: { vi: 'Kiến tạo sản phẩm', en: 'Building Products' },
    badgeTeam: { vi: 'Dự án nhóm', en: 'Team Project' },
    badgeSolo: { vi: 'Dự án cá nhân', en: 'Solo Project' },
    specScope: { vi: 'HÌNH THỨC', en: 'COLLABORATION' },
    specType: { vi: 'LOẠI SẢN PHẨM', en: 'PRODUCT TYPE' },
    specFocus: { vi: 'TRỌNG TÂM', en: 'CORE FOCUS' },
    viewDetails: { vi: 'Xem chi tiết', en: 'Inspect Overview' },
    visitLive: { vi: 'Truy cập Web', en: 'Open Live Site' },
    visitGithub: { vi: 'Xem trên GitHub', en: 'View on GitHub' },
    drawerHighlights: { vi: 'Điểm nổi bật của sản phẩm', en: 'Key Product Highlights' },
  },
  caseStudies: {
    eyebrow: { vi: 'PHÂN TÍCH HỆ THỐNG', en: 'SYSTEM DEEP DIVES' },
    title: { vi: 'Phân tích dự án', en: 'Case Studies' },
    subtitle: {
      vi: 'Chọn dự án và từng mục bên dưới để xem rõ bài toán, phân tích yêu cầu, kiến trúc hệ thống, luồng nghiệp vụ và quyết định kỹ thuật.',
      en: 'Select a project and section tab below to inspect the problem statement, requirements, system architecture, business flow, and technical decisions.',
    },
    caseBadge: { vi: 'DỰ ÁN', en: 'CASE' },
    tabProblem: { vi: 'Bài toán', en: 'Problem Statement' },
    tabRequirements: { vi: 'Phân tích yêu cầu', en: 'Requirements' },
    tabArchitecture: { vi: 'Kiến trúc hệ thống', en: 'Architecture' },
    tabFlow: { vi: 'Luồng nghiệp vụ', en: 'Business Flow' },
    tabDecisions: { vi: 'Quyết định kỹ thuật', en: 'Technical Decisions' },
    problemGoal: { vi: 'MỤC TIÊU HỆ THỐNG', en: 'SYSTEM GOAL' },
    rolesHeading: { vi: 'PHÂN TÁCH CHỨC NĂNG THEO ĐỐI TƯỢNG', en: 'ROLE & CAPABILITY MATRIX' },
    colActor: { vi: 'Đối tượng', en: 'Actor' },
    colFunctions: { vi: 'Chức năng chính', en: 'Core Functions' },
    businessRules: { vi: 'QUY TẮC NGHIỆP VỤ', en: 'BUSINESS RULES' },
    commTitle: { vi: 'CÁCH CÁC THÀNH PHẦN GIAO TIẾP', en: 'COMPONENT COMMUNICATION' },
    scenarioLabel: { vi: 'KỊCH BẢN MINH HỌA', en: 'EXAMPLE SCENARIO' },
    colTopic: { vi: 'Vấn đề', en: 'Concern' },
    colDecision: { vi: 'Quyết định', en: 'Decision' },
    colReason: { vi: 'Lý do', en: 'Rationale' },
    prevPart: { vi: 'Phần trước', en: 'Previous' },
    nextPart: { vi: 'Phần tiếp theo', en: 'Next' },
  },
  journey: {
    eyebrow: { vi: 'HÀNH TRÌNH', en: 'THE JOURNEY' },
    title: { vi: 'Kinh nghiệm', en: 'Experience' },
    educationTitle: { vi: 'Học vấn', en: 'Education' },
    certificationsTitle: { vi: 'Chứng chỉ', en: 'Certifications' },
  },
  contact: {
    eyebrow: { vi: 'BƯỚC TIẾP THEO', en: 'NEXT STEP' },
    title: { vi: 'Liên hệ', en: 'Contact' },
    lede: {
      vi: 'Đang mở đón cơ hội Full-Stack và những dự án sản phẩm thú vị tại TP. Hồ Chí Minh & Remote.',
      en: 'Open to Full-Stack roles and meaningful product collaborations in Ho Chi Minh City & Remote.',
    },
    emailLabel: { vi: 'EMAIL TRỰC TIẾP', en: 'DIRECT EMAIL' },
    phoneLabel: { vi: 'ĐIỆN THOẠI', en: 'PHONE' },
    locationLabel: { vi: 'KHU VỰC', en: 'LOCATION' },
    ctaLinkedin: { vi: 'Nhắn qua LinkedIn', en: 'Message on LinkedIn' },
    ctaFacebook: { vi: 'Facebook · @thanhphats.07', en: 'Facebook · @thanhphats.07' },
    ctaGithub: { vi: 'GitHub · PhatDT07', en: 'GitHub · PhatDT07' },
    copyHint: { vi: 'Sao chép', en: 'Copy' },
  },
  palette: {
    placeholder: { vi: 'Tìm mục, chuyển giao diện, sao chép liên hệ...', en: 'Jump to section, toggle theme, copy contact...' },
    empty: { vi: 'Không tìm thấy lệnh phù hợp.', en: 'No matching commands.' },
    hint: { vi: 'Lệnh nhanh', en: 'Quick Actions' },
  },
};

