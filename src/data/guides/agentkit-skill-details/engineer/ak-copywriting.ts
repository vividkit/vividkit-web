import type { SkillInfographic } from '@/data/guides/how-ck-works';

const data: SkillInfographic = {
  id: 'ak-copywriting',
  command: '/ak:copywriting',
  kit: 'engineer',
  header: {
    titleEn: '/ak:copywriting — Conversion copywriting formulas',
    titleVi: '/ak:copywriting — Công thức copy chuyển đổi',
    taglineEn: 'Conversion copywriting formulas, headline templates, email patterns, landing-page structures, CTA optimization, a CRO checklist, and writing-style extraction. Long-form website articles belong to the Marketing kit\'s SEO skill.',
    taglineVi: 'Công thức copy chuyển đổi, mẫu headline, pattern email, cấu trúc landing page, tối ưu CTA, checklist CRO (tối ưu tỷ lệ chuyển đổi) và trích xuất phong cách viết. Bài viết dài cho website thuộc về skill SEO của Marketing kit.',
  },
  hardGate: {
    type: 'warning',
    titleEn: 'A persuasive pattern is not evidence',
    titleVi: 'Mẫu thuyết phục không phải bằng chứng',
    contentEn:
      'Do not turn a template\'s sample numbers, guarantees, urgency, testimonials, or superiority language into real claims. Each factual statement needs approved support, and regulated or contractual copy still needs the appropriate human review.',
    contentVi:
      'Không biến số mẫu, cam kết, sự khẩn cấp, testimonial hoặc ngôn ngữ vượt trội trong template thành claim thật. Mỗi phát biểu sự thật cần có bằng chứng đã duyệt, và copy chịu quản lý hoặc ràng buộc hợp đồng vẫn cần review phù hợp của con người.',
  },
  processFlow: [
    { number: 1, titleEn: 'Classify copy', titleVi: 'Phân loại copy', descEn: 'Identify whether the user needs headlines, subject lines, landing page copy, emails, social posts, product descriptions, CTAs, A/B variants, or style transfer. For a page that needs both search and conversion work, search structure (title, meta, headings, schema) goes to the Marketing kit\'s SEO skill and the headline, CTA and persuasion copy stay here.', descVi: 'Xác định người dùng cần headline, subject line, landing page, email, bài social, mô tả sản phẩm, CTA, biến thể A/B hay chuyển phong cách viết. Với trang cần cả tìm kiếm lẫn chuyển đổi, phần cấu trúc cho tìm kiếm (title, meta, heading, schema) chuyển sang skill SEO của Marketing kit, còn headline, CTA và copy thuyết phục ở lại đây.' },
    { number: 2, titleEn: 'Load style evidence', titleVi: 'Nạp bằng chứng phong cách', descEn: 'Load the bundled writing-styles reference or run extract-writing-styles.py on approved assets in supported formats, noting when document or media extraction needs GEMINI_API_KEY. Check that the key is set without printing it, and prefer the ak secrets vault.', descVi: 'Nạp tài liệu writing-styles hoặc chạy extract-writing-styles.py trên asset đã được duyệt ở định dạng hỗ trợ, ghi rõ khi trích xuất tài liệu/media cần GEMINI_API_KEY. Kiểm tra key đã được đặt mà không in giá trị ra, và ưu tiên dùng vault ak secrets.' },
    { number: 3, titleEn: 'Choose formula', titleVi: 'Chọn công thức', descEn: 'Map the job to a documented structure such as AIDA, PAS, BAB, 4Ps, 4Us, or FAB.', descVi: 'Gắn nhiệm vụ với cấu trúc đã ghi như AIDA, PAS, BAB, 4Ps, 4Us hoặc FAB.' },
    { number: 4, titleEn: 'Draft core message', titleVi: 'Soạn thông điệp chính', descEn: 'Lead with the benefit, match awareness level, make the promise specific, and avoid unsupported claims.', descVi: 'Mở bằng lợi ích, khớp mức nhận thức của khách hàng, làm lời hứa thật cụ thể và tránh tuyên bố thiếu bằng chứng.' },
    { number: 5, titleEn: 'Build channel shape', titleVi: 'Định dạng theo kênh', descEn: 'Apply the right structure: subject-line angles for email, promise→how→CTA→social proof for landing pages, and platform-specific social copy.', descVi: 'Áp dụng cấu trúc đúng kênh: góc subject line cho email, promise→how→CTA→social proof cho landing page, và copy theo từng nền tảng social.' },
    { number: 6, titleEn: 'Optimize CTA', titleVi: 'Tối ưu CTA', descEn: 'Use one clear action per piece, benefit-led wording, and CTA patterns such as "Start [verb]ing", "Get [benefit]", or "Yes, I want [benefit]".', descVi: 'Dùng một hành động rõ cho mỗi nội dung, câu chữ dẫn bằng lợi ích và mẫu CTA như "Start [verb]ing", "Get [benefit]" hoặc "Yes, I want [benefit]".' },
    { number: 7, titleEn: 'Polish and deliver', titleVi: 'Chỉnh và giao kết quả', descEn: 'Read the copy aloud, remove awkward phrasing, test headline alternatives first, check copy and page against the 25-point CRO checklist, and deliver in the requested format or path using the project\'s existing output conventions (no Engineer-only organization skill is needed).', descVi: 'Đọc thành tiếng, bỏ câu gượng, ưu tiên thử các headline trước, đối chiếu copy và trang với checklist CRO 25 mục, và giao kết quả đúng định dạng hoặc đường dẫn được yêu cầu theo quy ước output sẵn có của project (không cần skill tổ chức riêng của Engineer kit).' },
  ],
  corePrinciplesEn: ['Lead with benefit, not feature.', 'One CTA per piece.', 'Specificity beats vague claims.', 'Match copy to awareness level.', 'If it sounds awkward aloud, rewrite it.'],
  corePrinciplesVi: ['Dẫn bằng lợi ích, không phải tính năng.', 'Mỗi nội dung chỉ có một CTA.', 'Cụ thể luôn tốt hơn tuyên bố mơ hồ.', 'Copy phải khớp mức nhận thức của khách hàng.', 'Đọc lên thấy gượng thì viết lại.'],
  expertiseAreasEn: ['AIDA, PAS, BAB, 4Ps, 4Us, FAB', 'Headline templates', 'Email subject lines', 'Landing pages and CTAs', 'Power words', 'Writing-style extraction'],
  expertiseAreasVi: ['AIDA, PAS, BAB, 4Ps, 4Us, FAB', 'Mẫu headline', 'Subject line email', 'Landing page và CTA', 'Power words', 'Trích xuất phong cách viết'],
  invocation: {
    syntax: '/ak:copywriting [copy-type] [context]',
    arguments: [
      { token: '[copy-type]', titleEn: 'Copy type', titleVi: 'Loại copy', descEn: 'Optional natural-language deliverable such as headlines, subject lines, email sequence, landing-page sections, product description, social posts, CTAs, A/B variants, or style transfer. It is not a fixed parser value.', descVi: 'Deliverable tùy chọn bằng ngôn ngữ tự nhiên như headline, subject line, chuỗi email, section landing page, mô tả sản phẩm, bài social, CTA, biến thể A/B hoặc chuyển phong cách. Đây không phải giá trị parser cố định.', exampleCommand: '/ak:copywriting headlines for a developer analytics product using 4Us',
          exampleCommandVi: '/ak:copywriting tiêu đề cho sản phẩm phân tích dành cho nhà phát triển sử dụng 4Us' },
      { token: '[context]', titleEn: 'Brief and boundaries', titleVi: 'Brief và ranh giới', descEn: 'Audience, awareness level, offer, proof, channel, tone, CTA, must-include items, must-avoid items, output location, and whether approved style assets may be read or sent to external processors.', descVi: 'Audience, mức nhận thức, offer, proof, kênh, tone, CTA, mục phải có, mục cần tránh, vị trí output và việc asset phong cách đã duyệt có được đọc hoặc gửi tới bộ xử lý bên ngoài hay không.', exampleCommand: '/ak:copywriting landing page hero for finance leads; use one demo CTA, flag missing proof, return copy in chat',
          exampleCommandVi: '/ak:copywriting hero trang đích cho khách hàng tiềm năng tài chính; dùng một CTA demo, đánh dấu thiếu bằng chứng, trả copy trong chat' },
    ],
  },
  promptExamples: [
    { labelEn: 'Landing page', labelVi: 'Landing page', command: '/ak:copywriting landing page for finance leads: hero, subheadline, one demo CTA, social proof placeholder, direct professional tone',
      commandVi: '/ak:copywriting landing page cho finance leads: hero, subheadline, một CTA demo, placeholder social proof, giọng điệu chuyên nghiệp trực tiếp', whenEn: 'You need conversion-oriented landing page sections built from a concrete audience, offer, proof, and CTA.', whenVi: 'Khi cần các phần landing page tối ưu chuyển đổi dựa trên audience, offer, proof và CTA cụ thể.', expectedEn: 'A formula-backed landing page draft using a specific promise, subheadline, one primary CTA, and clearly marked proof gaps instead of invented claims.', expectedVi: 'Bản nháp landing page theo công thức, có lời hứa cụ thể, subheadline, một CTA chính và đánh dấu khoảng trống proof thay vì bịa claim.', recommended: true },
    { labelEn: 'Email campaign', labelVi: 'Chiến dịch email', command: '/ak:copywriting email campaign to reactivate trial users with curiosity and benefit-driven subject line variants',
      commandVi: '/ak:copywriting email chiến dịch tái kích hoạt người dùng dùng thử với các biến thể tiêu đề gợi tò mò và hướng lợi ích', whenEn: 'You need subject lines, body angles, and a conversion sequence for a defined lifecycle audience.', whenVi: 'Khi cần subject line, góc viết nội dung và chuỗi chuyển đổi cho audience theo vòng đời sản phẩm.', expectedEn: 'A benefit-led email sequence with subject-line variants, a clear CTA, and copy structured around approved product facts and user pain points.', expectedVi: 'Chuỗi email dẫn bằng lợi ích, có nhiều biến thể subject line, CTA rõ ràng và copy dựa trên facts sản phẩm cùng pain point đã duyệt.' },
    { labelEn: 'Headline variants', labelVi: 'Biến thể headline', command: '/ak:copywriting headlines for a developer analytics product using 4Us and How-to patterns, avoid unsupported performance claims',
      commandVi: '/ak:copywriting headlines cho sản phẩm developer analytics dùng mẫu 4Us và How-to, tránh các tuyên bố hiệu năng không có căn cứ', whenEn: 'You need multiple headline options that test different documented templates without changing the factual promise.', whenVi: 'Khi cần nhiều lựa chọn headline thử các template đã ghi mà không đổi lời hứa thực tế.', expectedEn: 'Headline variants mapped to documented patterns such as 4Us and How-to, with vague or unsupported performance claims removed or flagged.', expectedVi: 'Các biến thể headline gắn với pattern đã ghi như 4Us và How-to, trong đó claim mơ hồ hoặc thiếu chứng cứ được bỏ hoặc đánh dấu.' },
    { labelEn: 'Style transfer', labelVi: 'Chuyển phong cách', command: '/ak:copywriting product description using assets/writing-styles/founder-voice.md as the approved style sample',
      commandVi: '/ak:copywriting mô tả sản phẩm sử dụng assets/writing-styles/founder-voice.md làm mẫu phong cách được phê duyệt', whenEn: 'User-approved writing assets should shape tone, cadence, vocabulary, and sentence patterns for conversion copy.', whenVi: 'Khi asset viết đã được duyệt cần định hướng tone, nhịp câu, từ vựng và mẫu câu cho copy chuyển đổi.', expectedEn: 'A product description that applies observed style dimensions from the approved sample while preserving formula choice, factual boundaries, and CTA clarity.', expectedVi: 'Mô tả sản phẩm áp dụng các chiều phong cách quan sát được từ mẫu đã duyệt, đồng thời giữ công thức, ranh giới facts và CTA rõ ràng.' },
  ],
  skillStack: [{ name: 'references/writing-styles.md', type: 'tool' }, { name: 'scripts/extract-writing-styles.py', type: 'tool' }, { name: 'references/cro-checklist.md', type: 'tool' }],
};

export default data;
