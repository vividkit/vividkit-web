import type { SkillInfographic } from '@/data/guides/how-ck-works';

const data: SkillInfographic = {
  id: 'ak-markdown-novel-viewer',
  command: '/ak:markdown-novel-viewer',
  kit: 'engineer',
  header: {
    titleEn: '/ak:markdown-novel-viewer — Calm Markdown reader',
    titleVi: '/ak:markdown-novel-viewer — Trình đọc Markdown nhẹ mắt',
    taglineEn: 'Serve Markdown files and directories as a calm browser reader with warm themes, progress, plan navigation, keyboard shortcuts, and live Mermaid diagrams.',
    taglineVi: 'Mở file Markdown và thư mục trong trình đọc browser nhẹ mắt, có theme ấm, thanh tiến độ, điều hướng plan, phím tắt và Mermaid trực tiếp.',
  },
  hardGate: { type: 'warning', titleEn: 'Localhost is the safe default', titleVi: 'Localhost là mặc định an toàn', contentEn: 'Binding to `0.0.0.0` makes the directory browser, rendered Markdown, and allowed local files reachable from other devices that can connect to the machine. Use it only for a reviewed directory on a trusted network and stop the server immediately after use. `--stop` terminates every viewer represented by discovered PID files, not only the current document.', contentVi: 'Bind vào `0.0.0.0` khiến trình duyệt thư mục, Markdown đã render và các file local được phép có thể truy cập từ những thiết bị khác kết nối được tới máy. Chỉ dùng cách này cho một thư mục đã rà soát trên mạng tin cậy và tắt server ngay sau khi dùng xong. `--stop` dừng mọi viewer có PID file được tìm thấy, không chỉ tài liệu hiện tại.' },
  processFlow: [
    { number: 1, titleEn: 'Install dependencies', titleVi: 'Cài phụ thuộc', descEn: 'Ensure the skill directory has npm dependencies installed: marked, highlight.js, and gray-matter.', descVi: 'Đảm bảo thư mục skill đã cài các gói npm: marked, highlight.js và gray-matter.' },
    { number: 2, titleEn: 'Choose input path', titleVi: 'Chọn đường dẫn', descEn: 'Accept any Markdown file for reader mode or any directory for the clickable browser view.', descVi: 'Nhận file Markdown để đọc hoặc thư mục để mở dạng danh sách có liên kết.' },
    { number: 3, titleEn: 'Start viewer server', titleVi: 'Khởi động máy chủ xem', descEn: 'Run the Node server with file or directory routing, using dynamic ports when the default is busy.', descVi: 'Chạy server Node theo chế độ file hoặc thư mục, tự đổi cổng khi cổng mặc định bị chiếm.' },
    { number: 4, titleEn: 'Render reading UI', titleVi: 'Render giao diện đọc', descEn: 'Convert Markdown into a warm serif reader with syntax highlighting, narrow content width, and theme toggle. Reading works offline, but web fonts and highlight.js themes load from public CDNs: without internet, text uses fallback fonts, code is unstyled, and Mermaid blocks that need the CDN stay as source.', descVi: 'Chuyển Markdown thành giao diện đọc nền ấm, font dễ đọc, highlight code, chiều rộng vừa phải và đổi sáng/tối. Vẫn đọc được khi offline, nhưng web font và theme highlight.js tải từ CDN công cộng: không có mạng thì chữ dùng font dự phòng, code không có màu và block Mermaid cần CDN sẽ giữ nguyên dạng nguồn.' },
    { number: 5, titleEn: 'Enhance navigation', titleVi: 'Tăng cường điều hướng', descEn: 'For plan folders, detect plan structure and expose sidebar accordions, status badges, previous/next buttons, and mobile bottom sheet.', descVi: 'Với thư mục plan, nhận diện cấu trúc rồi hiển thị sidebar, badge trạng thái, nút trước/sau và bottom sheet trên mobile.' },
    { number: 6, titleEn: 'Render diagrams', titleVi: 'Render sơ đồ', descEn: 'Auto-render mermaid code blocks, let readers expand diagrams full width, and show parse errors with source preview.', descVi: 'Tự render block Mermaid, cho phóng rộng sơ đồ và hiển thị lỗi parse kèm đoạn nguồn để sửa.' },
    { number: 7, titleEn: 'Support reading controls', titleVi: 'Hỗ trợ thao tác đọc', descEn: 'Expose progress bar, auto-hide header, shortcuts for help, theme, sidebar, phase navigation, and modal close.', descVi: 'Có thanh tiến độ, header tự ẩn, phím tắt xem trợ giúp, đổi theme, bật sidebar, chuyển phase và đóng modal.' },
    { number: 8, titleEn: 'Troubleshoot access', titleVi: 'Xử lý truy cập', descEn: 'Report install errors, stale PID files, image-path problems, remote host binding, or Mermaid syntax fixes clearly.', descVi: 'Báo rõ lỗi cài đặt, PID cũ, đường dẫn ảnh, cấu hình host truy cập từ xa hoặc lỗi cú pháp Mermaid.' },
  ],
  corePrinciplesEn: [
    'A distraction-free reader for long-form Markdown, not a self-contained HTML generator',
    'One path works for both files and directories',
    'Mermaid failures should reveal the source and the fix path',
    'Plan navigation must stay comfortable on desktop and mobile',
  ],
  corePrinciplesVi: [
    'Đây là trình đọc Markdown tập trung, không phải bộ tạo HTML độc lập',
    'Một đường dẫn dùng được cho cả file lẫn thư mục',
    'Khi Mermaid lỗi, phải cho thấy nguồn lỗi và hướng sửa',
    'Điều hướng plan phải dễ dùng trên cả desktop và mobile',
  ],
  invocation: {
    syntax: '/ak:markdown-novel-viewer [file-or-directory]',
    arguments: [
      { token: '[file-or-directory]', titleEn: 'Markdown file or directory', titleVi: 'File Markdown hoặc thư mục', descEn: 'Path to one Markdown file for reader mode or one directory for browsing. Relative paths resolve from the current working directory; omit when stopping running viewers.', descVi: 'Đường dẫn tới một file Markdown để đọc hoặc một thư mục để duyệt. Đường dẫn tương đối resolve từ current working directory; bỏ qua khi dừng viewer đang chạy.', required: false },
    ],
    options: [],
  },
  expertiseAreasEn: ['Long-form Markdown review', 'Plan folder navigation', 'Live Mermaid rendering', 'Responsive reader UI', 'Local HTTP file browsing'],
  expertiseAreasVi: ['Đọc Markdown dài', 'Điều hướng thư mục plan', 'Render Mermaid trực tiếp', 'Giao diện đọc responsive', 'Duyệt file qua HTTP nội bộ'],
  promptExamples: [
    { labelEn: 'Read a long Markdown file', labelVi: 'Đọc file Markdown dài', command: '/ak:markdown-novel-viewer plans/feature-auth/plan.md',
      commandVi: '/ak:markdown-novel-viewer plans/feature-auth/plan.md', whenEn: 'Use when long Markdown is easier to review in a distraction-free browser reader.', whenVi: 'Dùng khi Markdown dài dễ review hơn trong trình đọc browser ít nhiễu.', expectedEn: 'The skill serves the file in reader mode with warm light/dark themes, reading progress, auto-hiding header, syntax highlighting, and Mermaid blocks rendered live.', expectedVi: 'Skill mở file ở chế độ đọc với theme sáng/tối ấm, thanh tiến độ, header tự ẩn, highlight code và render Mermaid trực tiếp.', recommended: true },
    { labelEn: 'Browse a directory', labelVi: 'Duyệt thư mục', command: '/ak:markdown-novel-viewer plans/feature-auth',
      commandVi: '/ak:markdown-novel-viewer plans/feature-auth', whenEn: 'Use when you need a clickable browser view for a folder of Markdown files and subfolders.', whenVi: 'Dùng khi cần xem thư mục Markdown và thư mục con bằng danh sách liên kết trong browser.', expectedEn: 'The skill serves a directory browser with parent navigation, folder links, Markdown links that open in the reader, and matching light/dark styling.', expectedVi: 'Skill mở trình duyệt thư mục có điều hướng lên cấp cha, link thư mục, link Markdown mở bằng chế độ đọc và giao diện sáng/tối đồng bộ.' },
    { labelEn: 'Review a plan folder', labelVi: 'Review thư mục plan', command: '/ak:markdown-novel-viewer plans/feature-auth',
      commandVi: '/ak:markdown-novel-viewer plans/feature-auth', whenEn: 'Use when a plan directory has phase files and you want structured navigation while reading.', whenVi: 'Dùng khi thư mục plan có các file phase và cần điều hướng có cấu trúc khi đọc.', expectedEn: 'The viewer detects plan structure and adds accordion sidebar navigation, status badges, previous/next phase buttons, and a mobile bottom sheet/FAB.', expectedVi: 'Trình đọc nhận diện cấu trúc plan rồi thêm sidebar accordion, badge trạng thái, nút phase trước/sau và bottom sheet/FAB trên mobile.' },
    { labelEn: 'Read docs with diagrams', labelVi: 'Đọc tài liệu có sơ đồ', command: '/ak:markdown-novel-viewer docs/runbooks',
      commandVi: '/ak:markdown-novel-viewer docs/runbooks', whenEn: 'Use for RFCs, runbooks, specs, reports, or book-length docs that include Mermaid diagrams.', whenVi: 'Dùng cho RFC, runbook, spec, report hoặc tài liệu dài có sơ đồ Mermaid.', expectedEn: 'Markdown documents open in the book-like reader; Mermaid diagrams render theme-aware, can expand full width, and show source/error details when parsing fails.', expectedVi: 'Tài liệu Markdown mở trong trình đọc kiểu sách; Mermaid render theo theme, có thể phóng rộng và hiển thị nguồn/lỗi khi parse thất bại.' },
  ],
  skillStack: [
    { name: 'Node HTTP server', type: 'tool' },
    { name: 'marked', type: 'tool' },
    { name: 'highlight.js', type: 'tool' },
    { name: 'gray-matter', type: 'tool' },
    { name: 'Mermaid.js', type: 'tool' },
  ],
  reportOutput: { titleEn: 'Viewer Output', titleVi: 'Kết quả trình đọc', patternEn: 'Local browser URL for /view or /browse', patternVi: 'URL nội bộ cho /view hoặc /browse', locationEn: 'Default port 3456, auto-increments when busy', locationVi: 'Cổng mặc định 3456, tự tăng khi bị chiếm', descEn: 'Markdown reader, directory browser, plan navigation, live diagrams, and remote-access URL when host is bound to 0.0.0.0.', descVi: 'Trình đọc Markdown, duyệt thư mục, điều hướng plan, sơ đồ trực tiếp và URL mạng nội bộ khi bind host 0.0.0.0.' },
};

export default data;
