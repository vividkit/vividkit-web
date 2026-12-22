import type { SkillInfographic } from '@/data/guides/how-ck-works';

const data: SkillInfographic = {
  id: "ak-creativity",
  command: "/ak:creativity",
  kit: 'marketer',
  header: {
    titleEn: '/ak:creativity — Creative direction intelligence',
    titleVi: '/ak:creativity — Trí tuệ định hướng creative',
    taglineEn: "Guides campaign creative across 55 styles, 18 platforms, voiceover, music, color, effects, audience fit, and anti-patterns.",
    taglineVi: "Định hướng creative cho campaign qua 55 phong cách, 18 nền tảng, voiceover, âm nhạc, màu sắc, hiệu ứng, độ hợp audience và anti-pattern.",
  },
  hardGate: {
    type: "info",
    titleEn: "A recommendation is not clearance",
    titleVi: "Gợi ý không phải là giấy phép",
    contentEn: "Style, platform, voiceover, and music suggestions are draft direction; they do not grant rights to a track, voice, likeness, font, image, trademark, or platform placement, and they do not authorize generation or publication. The skill also says to cite dated, scoped primary evidence for any numerical claim or leave the number out, and never to infer uplift from unsourced percentages in a style reference.",
    contentVi: "Gợi ý về phong cách, nền tảng, voiceover và nhạc chỉ là định hướng nháp; chúng không cho quyền dùng bản nhạc, giọng nói, hình ảnh người thật, font, hình ảnh, nhãn hiệu hay vị trí đăng trên nền tảng, và không cho phép tự tạo nội dung hay đăng tải. Skill cũng yêu cầu dẫn bằng chứng gốc có ngày tháng và phạm vi rõ cho mọi con số, nếu không thì bỏ con số đó, và không suy ra mức tăng hiệu quả từ các tỷ lệ phần trăm không có nguồn trong tài liệu style.",
  },
  processFlow: [
    { number: 1, titleEn: "Analyze request", titleVi: "Phân tích yêu cầu", descEn: "Extract campaign type, audience, industry, and platform from the user request.", descVi: "Tách loại campaign, audience, ngành và nền tảng từ yêu cầu người dùng." },
    { number: 2, titleEn: "Generate brief", titleVi: "Tạo creative brief", descEn: "Reuse a brief you already accepted. For a new campaign that needs broad direction, run the creative-brief search to query style, platform, voiceover, music, and reasoning domains together; for one targeted choice, go straight to that domain search.", descVi: "Dùng lại brief bạn đã duyệt. Với campaign mới cần định hướng rộng, chạy tìm kiếm creative brief để truy vấn đồng thời style, platform, voiceover, music và reasoning; với một lựa chọn cụ thể, đi thẳng vào tìm kiếm của miền đó." },
    { number: 3, titleEn: "Apply reasoning", titleVi: "Áp dụng reasoning", descEn: "Use reasoning rules to select the best matches and surface anti-patterns to avoid.", descVi: "Dùng luật reasoning để chọn phương án phù hợp nhất và nêu anti-pattern cần tránh." },
    { number: 4, titleEn: "Supplement details", titleVi: "Bổ sung chi tiết", descEn: "Search style, platform, voiceover, music, or reasoning domains when the brief needs deeper detail.", descVi: "Tra cứu miền style, platform, voiceover, music hoặc reasoning khi brief cần chi tiết hơn." },
    { number: 5, titleEn: "Load references", titleVi: "Tải tham chiếu", descEn: "Open style, color psychology, voiceover, audio, or visual-trend references for implementation guidance.", descVi: "Mở tài liệu về style, tâm lý màu sắc, voiceover, audio hoặc visual trend để hướng dẫn triển khai." },
    { number: 6, titleEn: "Tune platform", titleVi: "Tối ưu nền tảng", descEn: "Match ratio, length, hook timing, captions, and mobile-first expectations for the target channel.", descVi: "Khớp tỷ lệ, độ dài, thời điểm hook, caption và yêu cầu mobile-first cho kênh mục tiêu." },
    { number: 7, titleEn: "Justify the choice", titleVi: "Nêu lý do lựa chọn", descEn: "Explain the brand and message fit and the testable hypothesis behind each choice. Authentic and polished treatments are both options to test, and a number is cited only with dated, scoped primary evidence.", descVi: "Giải thích vì sao mỗi lựa chọn hợp với brand và thông điệp, kèm giả thuyết có thể kiểm chứng đằng sau lựa chọn đó. Cách làm chân thật và cách làm trau chuốt đều là phương án để test, và chỉ nêu con số khi có bằng chứng gốc ghi rõ ngày tháng và phạm vi." },
    { number: 8, titleEn: "Prepare production", titleVi: "Chuẩn bị sản xuất", descEn: "Confirm brand guidelines, persona, metrics, a hook in the first 3 seconds, sound-off captions, and A/B variables.", descVi: "Xác nhận brand guideline, persona, chỉ số, hook trong 3 giây đầu, caption khi tắt tiếng và biến A/B." },
  ],
  corePrinciplesEn: [
    "Authentic and polished treatments are options to test, not universal preferences; a style suggestion from the database may be rejected with a brief-based reason.",
    "Choose creative direction from the audience, message, established brand, campaign goal, industry, and platform—not personal taste alone.",
    "Pair visual style with platform specs, voiceover, music, color, and measurable hooks.",
  ],
  corePrinciplesVi: [
    "Cách làm chân thật và cách làm trau chuốt đều là phương án để test, không phải ưu tiên mặc định; gợi ý style từ cơ sở dữ liệu có thể bị loại nếu có lý do dựa trên brief.",
    "Chọn định hướng creative từ audience, thông điệp, brand đã có, mục tiêu campaign, ngành và nền tảng—không chỉ theo gu cá nhân.",
    "Ghép phong cách hình ảnh với spec nền tảng, voiceover, âm nhạc, màu sắc và hook đo được.",
  ],
  expertiseAreasEn: ["Creative briefs", "Visual styles", "Platform specs", "Voiceover", "Music direction", "Color psychology", "Campaign reasoning", "Pre-production checks"],
  expertiseAreasVi: ["Creative brief", "Phong cách hình ảnh", "Spec nền tảng", "Voiceover", "Định hướng âm nhạc", "Tâm lý màu sắc", "Reasoning campaign", "Checklist tiền kỳ"],
  promptExamples: [
    { labelEn: "Campaign direction", labelVi: "Định hướng campaign", command: "/ak:creativity TikTok campaign for Gen Z SaaS product launch",
      commandVi: '/ak:creativity chiến dịch TikTok cho ra mắt sản phẩm SaaS Gen Z', whenEn: "Use when a campaign needs style, platform, voice, audio, and effects direction.", whenVi: "Dùng khi campaign cần định hướng style, nền tảng, giọng, âm thanh và hiệu ứng.", expectedEn: "A creative brief with recommendations and anti-patterns states the intended direction and the patterns to avoid.", expectedVi: "Creative brief có khuyến nghị và anti-pattern nêu hướng làm việc cùng các điều nên tránh khi sáng tạo.", recommended: true },
    { labelEn: "Luxury style", labelVi: "Phong cách luxury", command: "/ak:creativity luxury premium hotel video",
      commandVi: '/ak:creativity video khách sạn sang trọng cao cấp', whenEn: "Use when the brand goal is premium perception.", whenVi: "Dùng khi mục tiêu brand là tạo cảm nhận cao cấp.", expectedEn: "Style, color, music, and platform guidance suitable for premium audiences directs look, sound, and platform fit.", expectedVi: "Hướng dẫn style, màu sắc, âm nhạc và nền tảng phù hợp audience cao cấp." },
    { labelEn: "UGC direction", labelVi: "Định hướng UGC", command: "/ak:creativity authentic UGC community campaign",
      commandVi: '/ak:creativity chiến dịch cộng đồng UGC chân thực', whenEn: "Use when relatability and community trust matter more than polish.", whenVi: "Dùng khi sự gần gũi và niềm tin cộng đồng quan trọng hơn độ bóng bẩy.", expectedEn: "Raw, relatable creative direction with production checks keeps the idea grounded and confirms it can be produced.", expectedVi: "Định hướng creative thô mộc, dễ đồng cảm kèm checklist sản xuất." },
  ],
};

export default data;
