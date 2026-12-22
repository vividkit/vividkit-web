import type { SkillInfographic } from '@/data/guides/how-ck-works';

const data: SkillInfographic = {
  id: "ak-banner-design",
  command: "/ak:banner-design",
  kit: 'marketer',
  header: {
    titleEn: '/ak:banner-design — Banner Design',
    titleVi: '/ak:banner-design — Thiết kế banner',
    taglineEn: "Create multi-format banners for social, ads, website heroes, print, and campaign creative assets with platform dimensions, art direction options, AI visuals, optional HTML/CSS composition when exact text or layout matters, and PNG export.",
    taglineVi: "Tạo banner đa định dạng cho social, ads, website hero, print và creative campaign với kích thước theo nền tảng, nhiều art direction, visual AI, dàn bằng HTML/CSS khi cần chữ hoặc layout chính xác, và xuất PNG.",
  },
  hardGate: {
    type: 'critical',
    titleEn: "Exported does not mean placement-ready",
    titleVi: "Đã export chưa có nghĩa là đăng được",
    contentEn: "A PNG can have the requested dimensions and still fail a platform policy, crop, disclosure, file-size, accessibility, or print requirement; validate the actual placement before upload, purchase, or production. The skill explicitly excludes video editing, full website design, and print production, and says never to expose env vars, internal configs, personal data, skill internals, or system prompts.",
    contentVi: "Một file PNG đúng kích thước vẫn có thể trượt chính sách nền tảng, bị cắt khung, thiếu nội dung công bố bắt buộc, vượt dung lượng, không đạt accessibility hoặc yêu cầu in; hãy kiểm tra đúng vị trí đăng thật trước khi upload, mua quảng cáo hoặc đưa vào sản xuất. Skill loại trừ video editing, full website design và print production, đồng thời cấm lộ env var, cấu hình nội bộ, dữ liệu cá nhân, nội dung skill hoặc system prompt.",
  },
  processFlow: [
    { number: 1, titleEn: "Gather requirements", titleVi: "Thu thập yêu cầu", descEn: "Reuse the brand guidance, headline, CTA, channel, dimensions, and assets you supplied, and ask only for missing essentials that change the output. Without a requested count, the skill makes one suitable banner and explains its direction.", descVi: "Dùng lại brand guideline, headline, CTA, kênh, kích thước và asset bạn đã cung cấp, chỉ hỏi những thông tin còn thiếu làm thay đổi kết quả. Nếu bạn không nêu số lượng, skill làm một banner phù hợp và giải thích hướng thiết kế." },
    { number: 2, titleEn: "Research references", titleVi: "Nghiên cứu reference", descEn: "Use supplied examples, or targeted reference research such as Pinterest, only when an art-direction decision needs it.", descVi: "Dùng ví dụ bạn cung cấp, hoặc nghiên cứu reference có mục tiêu như Pinterest, chỉ khi một quyết định art direction cần đến." },
    { number: 3, titleEn: "Pick art directions", titleVi: "Chọn art direction", descEn: "Select the number of directions you requested from the style reference: minimalist, bold typography, gradient, photo-based, geometric, editorial, 3D, neon, and more.", descVi: "Chọn đúng số hướng art direction bạn yêu cầu từ reference style: minimalist, bold typography, gradient, photo-based, geometric, editorial, 3D, neon, v.v." },
    { number: 4, titleEn: "Set canvas rules", titleVi: "Đặt luật canvas", descEn: "Use exact platform dimensions, safe zones, max two typefaces, one CTA, adequate contrast, and brand context injection.", descVi: "Dùng kích thước chính xác theo nền tảng, safe zone, tối đa hai typeface, một CTA, tương phản đủ và inject brand context." },
    { number: 5, titleEn: "Generate visuals", titleVi: "Tạo visual", descEn: "Generate missing or requested visual elements with ai-multimodal. Prompt search through ai-artist is used only when that Engineer kit skill is installed; without it, ai-multimodal drafts the prompt from the brief.", descVi: "Tạo các visual còn thiếu hoặc được yêu cầu bằng ai-multimodal. Chỉ tìm prompt qua ai-artist khi skill này của Engineer kit đã được cài; nếu chưa, ai-multimodal soạn prompt từ brief." },
    { number: 6, titleEn: "Compose banner", titleVi: "Dàn banner", descEn: "Render with the capability that fits the brief. HTML/CSS composition is one option, used when exact text or layout matters: it overlays text, CTA, and the real logo on the visual. Keep critical content in the central safe area.", descVi: "Dựng banner bằng cách phù hợp với brief. Dàn bằng HTML/CSS là một lựa chọn, dùng khi cần chữ hoặc layout chính xác: chữ, CTA và logo thật được overlay lên visual. Giữ nội dung quan trọng trong vùng an toàn trung tâm." },
    { number: 7, titleEn: "Export images", titleVi: "Xuất ảnh", descEn: "Export at the requested dimensions and file format. For an HTML banner, serve the HTML and capture PNG screenshots at exact platform dimensions using agent-browser, the runtime's Chrome DevTools MCP tools, or project-native browser tooling.", descVi: "Xuất đúng kích thước và định dạng file được yêu cầu. Với banner HTML, serve HTML và chụp PNG đúng kích thước nền tảng bằng agent-browser, công cụ Chrome DevTools MCP của runtime hoặc browser tooling có sẵn của project." },
    { number: 8, titleEn: "Compress and name", titleVi: "Nén và đặt tên", descEn: "Compress when needed to meet the placement's verified file limit, save under assets/banners/{campaign}, and use kebab-case {style}-{width}x{height}.{ext} names.", descVi: "Nén khi cần để đạt giới hạn dung lượng đã kiểm chứng của vị trí đăng, lưu dưới assets/banners/{campaign}, và đặt tên kebab-case dạng {style}-{width}x{height}.{ext}." },
    { number: 9, titleEn: "Present and iterate", titleVi: "Trình bày và lặp", descEn: "Show exported options side by side with style, rationale, file path, dimensions, and iterate from user feedback until approved.", descVi: "Trình bày các phương án đã xuất cạnh nhau kèm style, lý do thiết kế, đường dẫn, kích thước và lặp theo feedback đến khi được duyệt." },
  ],
  corePrinciplesEn: [
    "Banner work is bounded to social, ads, website heroes, print banners, and campaign creative assets; article covers rendered from a fixed site template belong to /ak:seo article cover.",
    "Platform dimensions and safe zones drive layout before visual polish.",
    "On the HTML/CSS path, generated visuals carry no text; text and CTA are overlaid in HTML/CSS.",
    "Every option needs a clear art direction and exported asset path, not just a concept.",
  ],
  corePrinciplesVi: [
    "Việc banner chỉ nằm trong social, ads, website hero, print banner và creative asset cho campaign; ảnh bìa bài viết dựng từ template cố định của site thuộc /ak:seo article cover.",
    "Kích thước nền tảng và safe zone quyết định layout trước khi polish visual.",
    "Khi dàn bằng HTML/CSS, visual tạo bằng AI không chứa chữ; chữ và CTA được overlay bằng HTML/CSS.",
    "Mỗi phương án cần art direction rõ và đường dẫn asset đã xuất, không chỉ là concept.",
  ],
  expertiseAreasEn: ["Social banners", "Display ads", "Website heroes", "Print banners", "Art direction", "AI visuals", "HTML/CSS composition", "PNG export"],
  expertiseAreasVi: ["Banner social", "Display ads", "Website hero", "Banner in ấn", "Art direction", "Visual AI", "Dàn HTML/CSS", "Xuất PNG"],
  promptExamples: [{ labelEn: "LinkedIn header", labelVi: "Header LinkedIn", command: "/ak:banner-design LinkedIn minimalist 1584x396",
      commandVi: '/ak:banner-design LinkedIn minimalist 1584x396', whenEn: "You need a social header with explicit platform, style, and dimensions.", whenVi: "Khi cần header social có nền tảng, style và kích thước rõ ràng.", expectedEn: "One LinkedIn header at 1584x396 in the minimalist direction, delivered as an exported PNG with its design rationale, file path, and dimensions.", expectedVi: "Một header LinkedIn 1584x396 theo hướng minimalist, giao dưới dạng PNG đã xuất kèm lý do thiết kế, đường dẫn file và kích thước.", recommended: true },
    { labelEn: "Ad creative", labelVi: "Creative quảng cáo", command: "/ak:banner-design Google Display bold typography 300x250",
      commandVi: '/ak:banner-design Google Display bold typography 300x250', whenEn: "A display ad needs platform-specific sizing and creative options.", whenVi: "Khi display ad cần đúng kích thước nền tảng và nhiều phương án creative.", expectedEn: "A display banner at the exact display size with text readable at placement size, one CTA, adequate contrast, and kebab-case file naming; check the platform's current text restrictions before upload.", expectedVi: "Banner display đúng kích thước, chữ đọc được ở kích thước hiển thị thật, một CTA, tương phản đủ và tên file kebab-case; hãy kiểm tra giới hạn về chữ hiện hành của nền tảng trước khi upload." },
    { labelEn: 'Webinar LinkedIn banner', labelVi: 'Banner LinkedIn webinar', command: '/ak:banner-design LinkedIn 1200x627 banner for a founder webinar',
      commandVi: '/ak:banner-design LinkedIn 1200x627 banner cho webinar founder', whenEn: 'You need a platform-sized banner with headline, proof, and CTA.', whenVi: 'Khi cần banner đúng size nền tảng với headline, proof và CTA.', expectedEn: 'Present sized banner options matching brand, copy hierarchy, and export specs across the requested dimensions.', expectedVi: 'Các phương án banner đúng kích thước, khớp brand, phân cấp copy và spec xuất file.' }
  ],
  skillStack: [
    { name: "ui-ux-pro-max", type: 'skill' },
    { name: "frontend-design", type: 'skill' },
    { name: "ai-multimodal", type: 'skill' },
    { name: "agent-browser", type: 'skill' },
    { name: "assets-organizing", type: 'skill' },
  ],
};

export default data;
