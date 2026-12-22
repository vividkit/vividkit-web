import type { SkillInfographic } from '@/data/guides/how-ck-works';

const data: SkillInfographic = {
  id: "ak-design-system",
  command: "/ak:design-system",
  kit: 'marketer',
  header: {
    titleEn: '/ak:design-system — Token architecture and slide system',
    titleVi: '/ak:design-system — Kiến trúc token và hệ thống slide',
    taglineEn: "Builds three-layer design tokens, CSS variables, component specs, Tailwind handoff, and brand-compliant slide presentations with token validation.",
    taglineVi: "Xây design token ba lớp, biến CSS, đặc tả component, handoff Tailwind và slide đúng brand có kiểm tra token.",
  },
  hardGate: {
    type: "critical",
    titleEn: "A token recommendation is not a safe migration by itself",
    titleVi: "Đề xuất token tự nó chưa phải là migration an toàn",
    contentEn: "Generated output can overwrite the selected file, and a broad token migration can change every consuming surface. Review the diff, themes, contrast, and component states before accepting it. Keep package installation, hosted fonts, CDN scripts, image fetching, publication, and deployment as separate approvals. The skill says HTML slides must import the generated design-token CSS, use CSS variables, draw charts with the project's supported chart renderer, include navigation, and use verified data instead of invented persuasive results.",
    contentVi: "Output được tạo có thể ghi đè file đã chọn, và một lần migration token diện rộng có thể thay đổi mọi nơi đang dùng token đó. Hãy review diff, theme, độ tương phản và các trạng thái component trước khi chấp nhận. Giữ việc cài package, font host bên ngoài, script CDN, tải ảnh, xuất bản và deploy thành các phê duyệt riêng. Skill yêu cầu slide HTML phải import CSS design token đã tạo, dùng biến CSS, vẽ chart bằng thư viện chart mà project hỗ trợ, có điều hướng và dùng dữ liệu đã kiểm chứng thay vì bịa kết quả để thuyết phục.",
  },
  processFlow: [
    { number: 1, titleEn: "Identify surface", titleVi: "Xác định bề mặt", descEn: "Decide whether the request is tokens, component specs, Tailwind handoff, or slide generation. Tailwind handoff uses ui-styling from the Engineer kit, and only when that skill is installed.", descVi: "Xác định yêu cầu là token, đặc tả component, handoff Tailwind hay tạo slide. Handoff Tailwind dùng ui-styling của Engineer kit, và chỉ khi skill đó đã được cài." },
    { number: 2, titleEn: "Load token architecture", titleVi: "Tải kiến trúc token", descEn: "Use the three-layer structure: primitive raw values, semantic purpose aliases, then component-specific tokens.", descVi: "Dùng cấu trúc ba lớp: primitive là giá trị gốc, semantic là alias theo mục đích, rồi token riêng cho component." },
    { number: 3, titleEn: "Generate CSS", titleVi: "Tạo CSS", descEn: "Generate CSS variables from token JSON so components and slides share one source of truth.", descVi: "Tạo biến CSS từ JSON token để component và slide dùng chung một nguồn sự thật." },
    { number: 4, titleEn: "Specify components", titleVi: "Đặc tả component", descEn: "Document default, hover, active, disabled, border, shadow, text, and background behavior.", descVi: "Ghi rõ trạng thái default, hover, active, disabled, border, shadow, text và background." },
    { number: 5, titleEn: "Plan slides", titleVi: "Lập kế hoạch slide", descEn: "For decks, first settle HTML versus PPTX and keep the project's established brand template. For an HTML deck, search slide strategies to pick structure, emotion beats, and Duarte-style pattern breaks.", descVi: "Với deck, trước hết chốt HTML hay PPTX và giữ brand template sẵn có của project. Với deck HTML, tìm slide strategy để chọn cấu trúc, nhịp cảm xúc và pattern break kiểu Duarte." },
    { number: 6, titleEn: "Resolve each slide", titleVi: "Giải từng slide", descEn: "For each slide, query layout logic, typography, color emotion, background need, copy formula, chart type, and animation.", descVi: "Với từng slide, tra layout logic, typography, màu theo cảm xúc, nhu cầu background, công thức copy, loại chart và animation." },
    { number: 7, titleEn: "Build HTML", titleVi: "Dựng HTML", descEn: "Generate brand-compliant HTML that imports token CSS, uses var() values, draws charts with the project's supported chart renderer (Chart.js is one option), and supports navigation.", descVi: "Tạo HTML đúng brand, import CSS token, dùng var(), vẽ chart bằng thư viện chart mà project hỗ trợ (Chart.js là một lựa chọn) và hỗ trợ điều hướng." },
    { number: 8, titleEn: "Validate tokens", titleVi: "Kiểm token", descEn: "Run the slide token validator or token validator to catch hardcoded values and non-compliant slides.", descVi: "Chạy validator cho slide hoặc token để bắt giá trị hardcode và slide không tuân thủ." },
  ],
  corePrinciplesEn: [
    "Primitive → semantic → component tokens keep design flexible and themeable.",
    "Generated CSS variables are the single source of truth for implementation and slides.",
    "Slides are persuasion systems: strategy, emotion, copy, layout, charting, animation, and navigation must work together.",
  ],
  corePrinciplesVi: [
    "Token primitive → semantic → component giúp thiết kế linh hoạt và đổi theme được.",
    "Biến CSS sinh ra là nguồn sự thật duy nhất cho triển khai và slide.",
    "Slide là hệ thống thuyết phục: strategy, cảm xúc, copy, layout, chart, animation và navigation phải phối hợp với nhau.",
  ],
  expertiseAreasEn: ["Primitive tokens", "Semantic tokens", "Component tokens", "CSS variables", "Component states", "Tailwind integration", "Slide strategies", "Chart.js decks", "Token validation"],
  expertiseAreasVi: ["Token primitive", "Token semantic", "Token component", "Biến CSS", "Trạng thái component", "Tích hợp Tailwind", "Chiến lược slide", "Deck Chart.js", "Kiểm tra token"],
  promptExamples: [
    { labelEn: "Token system", labelVi: "Hệ token", command: "/ak:design-system button tokens for SaaS dashboard",
      commandVi: '/ak:design-system token nút cho bảng điều khiển SaaS', whenEn: "Use when component styling needs reusable token layers.", whenVi: "Dùng khi styling component cần các lớp token tái sử dụng được.", expectedEn: "Primitive, semantic, and component token guidance with state specs explains each token layer and the required component states.", expectedVi: "Hướng dẫn token primitive, semantic, component kèm đặc tả state giải thích từng lớp token và các state bắt buộc của component.", recommended: true },
    { labelEn: "CSS variables", labelVi: "Biến CSS", command: "/ak:design-system CSS variables for brand colors and typography",
      commandVi: '/ak:design-system biến CSS cho màu thương hiệu và typography', whenEn: "Use when a design system needs implementation-ready variables.", whenVi: "Dùng khi design system cần biến sẵn sàng để triển khai.", expectedEn: "The token-to-CSS variable structure and validation approach map tokens onto CSS variables and check that mapping.", expectedVi: "Cấu trúc chuyển token sang biến CSS và cách kiểm tra cho biết token được ánh xạ thành biến CSS rồi được kiểm tra." },
    { labelEn: "Slide deck", labelVi: "Deck slide", command: "/ak:design-system 10-slide investor pitch for AgentKit Marketing",
      commandVi: '/ak:design-system bài thuyết trình nhà đầu tư 10 slide cho AgentKit Marketing', whenEn: "Use when presentation generation must stay brand-compliant and persuasive.", whenVi: "Dùng khi cần tạo presentation vừa đúng brand vừa có tính thuyết phục.", expectedEn: "Strategy, emotion arc, layouts, token-compliant HTML, charts from verified data, and navigation are included as parts of the same delivery.", expectedVi: "Strategy, cung cảm xúc, layout, HTML đúng token, chart từ dữ liệu đã kiểm chứng và điều hướng." },
  ],
  skillStack: [
    { name: "brand", type: "skill" },
    { name: "ui-ux-designer", type: "agent" },
    { name: "frontend-developer", type: "agent" },
    { name: "Chart.js", type: "tool" },
  ],
  guardrails: [
    { thoughtEn: "A hardcoded hex is fine for one slide.", thoughtVi: "Một mã màu hardcode trong slide cũng được.", realityEn: "Token compliance requires CSS variables as the single source of truth.", realityVi: "Tuân thủ token nghĩa là dùng biến CSS làm nguồn sự thật duy nhất.", accent: "red" },
    { thoughtEn: "Placeholder numbers are fine if the chart looks convincing.", thoughtVi: "Số liệu tạm cũng được, miễn chart trông thuyết phục.", realityEn: "The slide requirements say to source all chart data and use verified data; do not invent persuasive results.", realityVi: "Yêu cầu slide ghi rõ mọi dữ liệu chart phải có nguồn và đã kiểm chứng; không bịa kết quả để thuyết phục.", accent: "amber" },
  ],
};

export default data;
