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

export const SITE_PROFILE = {
  brand: 'THANHPHAT',
  fullNameLine1: 'ĐẶNG THÀNH',
  fullNameLine2: 'PHÁT',
  fullName: 'Đặng Thành Phát',
  /**
   * Drop your intro portrait into `public/images/avatar.jpg` and change to `'./images/avatar.jpg'`
   */
  avatarImage: '' as string,
  availability: {
    vi: 'ĐANG SẴN SÀNG · DỰ ÁN & CƠ HỘI MỚI',
    en: 'AVAILABLE · OPEN TO NEW OPPORTUNITIES',
  },
  roleLocation: {
    vi: 'Kỹ sư phần mềm Full-Stack · Hồ Chí Minh, Việt Nam',
    en: 'Full-Stack Software Engineer · Ho Chi Minh City, Vietnam',
  },
  headlineLede: {
    vi: 'Tôi thiết kế, xây và ship sản phẩm thật.',
    en: 'I design, engineer, and ship real products.',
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
      value: '05+',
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
    title: { vi: 'Database', en: 'Databases' },
    shortLabel: { vi: 'Database', en: 'Database' },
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
    id: 'web-parking',
    number: '01',
    title: 'Web Parking',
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
    visualTheme: 'parking',
    repoUrl: 'https://github.com/PhatDT07',
  },
  {
    id: 'web-gas',
    number: '02',
    title: 'Web Gas — Gas Thành Nam',
    subtitle: {
      vi: 'Hệ thống đặt gas trực tuyến & điều phối giao nhận đa vai trò',
      en: 'Online Gas Ordering & Multi-Role Delivery Ecosystem',
    },
    scope: 'team',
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
    visualTheme: 'gas',
    repoUrl: 'https://github.com/PhatDT07',
  },
  {
    id: 'web-smart-meet',
    number: '03',
    title: 'Web Smart Meet',
    subtitle: {
      vi: 'Nền tảng đặt lịch & tổ chức cuộc họp thông minh',
      en: 'Intelligent Meeting Scheduling & Collaboration Web App',
    },
    scope: 'team',
    category: { vi: 'Năng suất nhóm · Quản lý lịch trình', en: 'Team Productivity · Scheduling' },
    summary: {
      vi: 'Ứng dụng web hỗ trợ điều phối lịch họp, quản lý phòng/nhóm tham gia và theo dõi tiến độ trao đổi gọn gàng cho đội nhóm làm việc linh hoạt.',
      en: 'Collaborative web application streamlining meeting scheduling, participant coordination, and organized session workflows for modern teams.',
    },
    details: {
      vi: 'Smart Meet tập trung giảm ma sát khi sắp xếp cuộc họp nhóm: tạo lịch nhanh, hạn chế trùng giờ, gom gọn chương trình họp và lịch sử trao đổi vào một không gian trực quan, dễ thao tác.',
      en: 'Smart Meet reduces friction in team scheduling by combining conflict-aware session booking, clean agendas, and structured meeting tracking in one focused workspace.',
    },
    highlights: {
      vi: [
        'Giao diện quản lý lịch họp trực quan theo ngày, tuần và nhóm tham gia.',
        'Tối ưu quy trình mời thành viên, xác nhận tham dự và ghi chú nhanh.',
        'Trải nghiệm mượt mà, responsive tốt trên cả máy tính lẫn thiết bị di động.',
      ],
      en: [
        'Intuitive calendar and meeting-room overview across teams.',
        'Streamlined invites, attendance confirmation, and session agendas.',
        'Responsive interface designed for effortless desktop and mobile use.',
      ],
    },
    focus: { vi: 'Đặt lịch họp · Điều phối nhóm · Không gian cộng tác', en: 'Scheduling · Coordination · Workspace' },
    visualTheme: 'smartmeet',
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
    visualTheme: 'gallery',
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
    visualTheme: 'birthday',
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

export const UI_COPY = {
  nav: {
    about: { vi: 'Giới thiệu', en: 'About' },
    skills: { vi: 'Kỹ năng', en: 'Skills' },
    projects: { vi: 'Dự án', en: 'Projects' },
    journey: { vi: 'Hành trình', en: 'Journey' },
    focus: { vi: 'Thế mạnh', en: 'Focus' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
  },
  hero: {
    ctaProjects: { vi: 'Xem dự án', en: 'View Projects' },
    ctaContact: { vi: 'Liên hệ', en: 'Get in Touch' },
    copyEmail: { vi: 'Sao chép Email', en: 'Copy Email' },
    copied: { vi: 'Đã sao chép!', en: 'Copied!' },
    portraitCaption: { vi: 'CHÂN DUNG · SẼ CẬP NHẬT ẢNH THẬT', en: 'PORTRAIT · READY FOR PHOTO' },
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
    filterAll: { vi: 'Tất cả', en: 'All' },
    filterTeam: { vi: 'Dự án nhóm', en: 'Team Projects' },
    filterSolo: { vi: 'Dự án cá nhân', en: 'Solo Projects' },
    badgeTeam: { vi: 'Dự án nhóm', en: 'Team Project' },
    badgeSolo: { vi: 'Dự án cá nhân', en: 'Solo Project' },
    specScope: { vi: 'HÌNH THỨC', en: 'COLLABORATION' },
    specType: { vi: 'LOẠI SẢN PHẨM', en: 'PRODUCT TYPE' },
    specFocus: { vi: 'TRỌNG TÂM', en: 'CORE FOCUS' },
    viewDetails: { vi: 'Xem chi tiết', en: 'Inspect Overview' },
    visitGithub: { vi: 'Xem trên GitHub', en: 'View on GitHub' },
    drawerHighlights: { vi: 'Điểm nổi bật của sản phẩm', en: 'Key Product Highlights' },
    photoSlotHint: {
      vi: 'Khung minh họa giao diện · Sẵn sàng thay bằng ảnh chụp sản phẩm thật',
      en: 'Architectural UI preview · Ready for live product screenshots',
    },
  },
  journey: {
    eyebrow: { vi: 'HÀNH TRÌNH', en: 'THE JOURNEY' },
    title: { vi: 'Kinh nghiệm', en: 'Experience' },
    educationTitle: { vi: 'Học vấn', en: 'Education' },
    certificationsTitle: { vi: 'Chứng chỉ', en: 'Certifications' },
  },
  focus: {
    eyebrow: { vi: 'NĂNG LỰC CỐT LÕI', en: 'CORE CAPABILITIES' },
    title: { vi: 'Thế mạnh', en: 'What I Build' },
  },
  faq: {
    eyebrow: { vi: 'TRƯỚC KHI NHẮN', en: 'BEFORE WE TALK' },
    title: { vi: 'Hỏi đáp', en: 'FAQ' },
    subtitle: { vi: 'Năm câu hỏi nhanh thường được trao đổi.', en: 'Five quick answers before we connect.' },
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

