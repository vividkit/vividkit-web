import type { SkillInfographic } from '@/data/guides/how-ck-works';

// Beta-only skill: authored from the beta SKILL.md and its references/ (kits/marketing/skills/ak-page-cro
// at origin/dev, v3.5.0-beta.18). No marketing ak-docs page exists for it yet on either channel.
const data: SkillInfographic = {
  id: 'ak-page-cro',
  command: '/ak-page-cro',
  kit: 'marketer',
  header: {
    titleEn: '/ak-page-cro — Marketing Page Conversion Review',
    titleVi: '/ak-page-cro — Rà soát chuyển đổi cho trang marketing',
    taglineEn: 'Diagnoses why one marketing page (home, landing, pricing, feature, comparison or blog) is not converting, then returns Quick Wins, High-Impact Changes, Test Ideas and Copy Alternatives.',
    taglineVi: 'Chẩn đoán vì sao một trang marketing (trang chủ, landing, bảng giá, tính năng, so sánh hoặc blog) chưa chuyển đổi, rồi trả về Quick Wins, High-Impact Changes, Test Ideas và Copy Alternatives.',
  },
  hardGate: {
    type: 'warning',
    titleEn: 'It reviews and proposes; it does not publish or invent proof',
    titleVi: 'Skill chỉ rà soát và đề xuất; không publish, không bịa bằng chứng',
    contentEn: 'The skill may read and audit the page, name its type and goal, propose changes and write copy alternatives. It does not publish or edit the page in production, and it never edits code. It does not design or launch the experiment. It never invents conversion rates, benchmarks, testimonials, customer counts, logos, ratings, badges or guarantees.',
    contentVi: 'Skill được đọc và rà soát trang, gọi tên loại trang và mục tiêu, đề xuất thay đổi và viết các phương án copy. Skill không publish hay sửa trang trên production, và không bao giờ sửa code. Skill không thiết kế hay chạy thử nghiệm. Skill không bao giờ bịa tỷ lệ chuyển đổi, benchmark, lời chứng thực, số lượng khách hàng, logo, điểm đánh giá, huy hiệu hay cam kết bảo đảm.',
  },
  processFlow: [
    { number: 1, titleEn: 'Name the page and goal', titleVi: 'Gọi tên trang và mục tiêu', descEn: 'Identify the page type and its single primary conversion goal. If the page tries to be two types at once, or the goal is unclear, that is the first finding.', descVi: 'Xác định loại trang và một mục tiêu chuyển đổi chính duy nhất. Nếu trang cố làm hai loại cùng lúc, hoặc mục tiêu không rõ, đó là phát hiện đầu tiên.' },
    { number: 2, titleEn: 'List the evidence', titleVi: 'Liệt kê bằng chứng', descEn: 'State what was available: analytics, heatmaps, recordings, survey answers, support tickets, sales notes, or only the page itself, and whether the traffic source is known.', descVi: 'Nêu rõ đang có gì trong tay: analytics, heatmap, bản ghi phiên, câu trả lời khảo sát, ticket hỗ trợ, ghi chú sales, hay chỉ có chính trang đó, và đã biết nguồn traffic hay chưa.' },
    { number: 3, titleEn: 'Check the value proposition', titleVi: 'Xét lời hứa giá trị', descEn: 'Can a first-time visitor say what this is, who it is for and why it beats the alternative within a few seconds of landing?', descVi: 'Người lần đầu ghé trang có nói được đây là gì, dành cho ai và vì sao tốt hơn lựa chọn khác chỉ sau vài giây không?' },
    { number: 4, titleEn: 'Check headline and CTA', titleVi: 'Xét tiêu đề và CTA', descEn: 'The headline should carry the value proposition in the visitor\'s words and match the ad, search query or link that brought them. There should be one primary action, visible without scrolling and worded as the outcome the visitor gets.', descVi: 'Tiêu đề cần nói lời hứa giá trị bằng chính ngôn ngữ của người xem và khớp với quảng cáo, từ khóa tìm kiếm hoặc link đã đưa họ tới. Chỉ nên có một hành động chính, thấy được mà không cần cuộn, viết theo kết quả người xem nhận được.' },
    { number: 5, titleEn: 'Check hierarchy and proof', titleVi: 'Xét bố cục và bằng chứng', descEn: 'Section order should follow the visitor\'s questions and headings alone should tell the story. Proof must be specific, attributable and placed next to the claim or decision it supports.', descVi: 'Thứ tự các phần nên đi theo câu hỏi của người xem, và chỉ đọc các tiêu đề cũng hiểu được câu chuyện. Bằng chứng phải cụ thể, có nguồn rõ ràng và đặt ngay cạnh lời khẳng định hoặc quyết định mà nó hỗ trợ.' },
    { number: 6, titleEn: 'Check objections and friction', titleVi: 'Xét băn khoăn và ma sát', descEn: 'Top objections (price, risk, effort, switching, fit) should be answered where they arise, not only in an FAQ at the bottom. Then look for friction: load time, intrusive interruptions, forced account creation, an unclear next step, a broken mobile layout.', descVi: 'Các băn khoăn lớn (giá, rủi ro, công sức, chuyển đổi từ sản phẩm khác, độ phù hợp) cần được trả lời ngay chỗ chúng nảy ra, không chỉ dồn vào FAQ cuối trang. Sau đó tìm điểm ma sát: thời gian tải, thứ chen ngang gây phiền, bắt tạo tài khoản, bước tiếp theo không rõ, layout mobile bị vỡ.' },
    { number: 7, titleEn: 'Write the four sections', titleVi: 'Viết bốn phần kết quả', descEn: 'Deliver exactly Quick Wins, High-Impact Changes, Test Ideas and Copy Alternatives, in that order. An empty section says "None found" instead of being dropped.', descVi: 'Trả về đúng bốn phần Quick Wins, High-Impact Changes, Test Ideas và Copy Alternatives, theo đúng thứ tự đó. Phần nào không có gì thì ghi "None found" chứ không bỏ đi.' },
    { number: 8, titleEn: 'Separate facts from guesses', titleVi: 'Tách sự thật khỏi phỏng đoán', descEn: 'Close with three short lists: what was verified, what was assumed, and what you must answer before the High-Impact Changes ship.', descVi: 'Kết thúc bằng ba danh sách ngắn: điều đã kiểm chứng, điều đang giả định, và điều bạn phải trả lời trước khi triển khai các High-Impact Changes.' },
  ],
  corePrinciplesEn: [
    'Every recommendation cites evidence you supplied or the page element itself, or is labeled Hypothesis with the metric and direction that would confirm it.',
    'With no analytics supplied, Quick Wins opens with an "instrument first" item naming the events to track, and no section contains a conversion number, rate or benchmark.',
    'Pricing and comparison pages are decision pages, not persuasion pages; the landing-page checklist is not applied to them.',
    'A best practice is a hypothesis for Test Ideas, not a Quick Win; with low traffic, qualitative evidence is preferred over an A/B test.',
    'Non-English pages are judged in their own language and buying context; copy alternatives are not translated into English unless you ask.',
  ],
  corePrinciplesVi: [
    'Mỗi đề xuất phải dẫn bằng chứng bạn cung cấp hoặc chính phần tử trên trang, hoặc ghi nhãn Hypothesis kèm chỉ số và chiều thay đổi sẽ xác nhận nó.',
    'Khi không có analytics, Quick Wins mở đầu bằng mục "instrument first" nêu các event cần đo, và không phần nào chứa con số, tỷ lệ chuyển đổi hay benchmark.',
    'Trang bảng giá và trang so sánh là trang ra quyết định, không phải trang thuyết phục; không áp checklist của landing page lên chúng.',
    'Một best practice chỉ là giả thuyết cho Test Ideas, không phải Quick Win; khi traffic thấp, ưu tiên bằng chứng định tính hơn A/B test.',
    'Trang không phải tiếng Anh được đánh giá bằng chính ngôn ngữ và bối cảnh mua hàng của nó; các phương án copy không bị dịch sang tiếng Anh trừ khi bạn yêu cầu.',
  ],
  expertiseAreasEn: ['Value proposition', 'Headline and message match', 'CTA hierarchy', 'Trust and social proof', 'Objection handling', 'Friction points'],
  expertiseAreasVi: ['Lời hứa giá trị', 'Tiêu đề khớp thông điệp', 'Thứ bậc CTA', 'Niềm tin và bằng chứng xã hội', 'Xử lý băn khoăn', 'Điểm ma sát'],
  invocation: {
    syntax: '/ak-page-cro [page-url, path or pasted copy] [--type home|landing|pricing|feature|comparison|blog]',
    arguments: [
      {
        token: '[page-url, path or pasted copy]',
        titleEn: 'The page to review',
        titleVi: 'Trang cần rà soát',
        descEn: 'A page URL, a file path, or the page copy pasted in. Add any evidence you have (analytics, heatmaps, recordings, survey answers, support tickets, sales notes) and where the traffic comes from.',
        descVi: 'URL của trang, đường dẫn file, hoặc nội dung trang dán thẳng vào. Kèm theo bằng chứng bạn có (analytics, heatmap, bản ghi phiên, câu trả lời khảo sát, ticket hỗ trợ, ghi chú sales) và cho biết traffic đến từ đâu.',
        exampleCommand: '/ak-page-cro https://example.com/pricing',
      },
    ],
    options: [
      {
        token: '--type home|landing|pricing|feature|comparison|blog',
        titleEn: 'Set the page type',
        titleVi: 'Chỉ định loại trang',
        descEn: 'Overrides the inferred page type. Without it, the skill infers the type from the page and says which one it picked.',
        descVi: 'Ghi đè loại trang mà skill tự suy ra. Nếu không truyền, skill suy ra loại trang từ nội dung và nói rõ nó đã chọn loại nào.',
        exampleCommand: '/ak-page-cro https://example.com/vs/competitor --type comparison',
      },
    ],
  },
  promptExamples: [
    {
      labelEn: 'Review a landing page',
      labelVi: 'Rà soát một landing page',
      command: '/ak-page-cro https://example.com/lp/spring-launch "traffic comes from Meta ads, GA4 export attached"',
      commandVi: '/ak-page-cro https://example.com/lp/spring-launch "traffic đến từ quảng cáo Meta, có đính kèm file xuất GA4"',
      whenEn: 'A page gets visits but few signups, and you can say where the traffic comes from.',
      whenVi: 'Trang có lượt xem nhưng ít người đăng ký, và bạn nói được traffic đến từ đâu.',
      expectedEn: 'Names the page type and primary goal, lists the evidence it had, then returns Quick Wins, High-Impact Changes, Test Ideas and Copy Alternatives, each item marked as evidence or hypothesis.',
      expectedVi: 'Gọi tên loại trang và mục tiêu chính, liệt kê bằng chứng đã có, rồi trả về Quick Wins, High-Impact Changes, Test Ideas và Copy Alternatives, mỗi mục ghi rõ là bằng chứng hay giả thuyết.',
      recommended: true,
    },
    {
      labelEn: 'Pricing page as a decision page',
      labelVi: 'Trang bảng giá là trang ra quyết định',
      command: '/ak-page-cro https://example.com/pricing --type pricing',
      commandVi: '/ak-page-cro https://example.com/pricing --type pricing',
      whenEn: 'Visitors reach pricing and leave, and you want it judged as a plan-choice page rather than a landing page.',
      whenVi: 'Người xem vào trang bảng giá rồi rời đi, và bạn muốn trang được đánh giá như trang chọn gói chứ không phải landing page.',
      expectedEn: 'Judges how the page presents the plans: whether they are comparable at a glance, which plan most visitors should pick, and whether billing terms are unambiguous. Price levels themselves are left to ak-pricing-strategy.',
      expectedVi: 'Đánh giá cách trang trình bày các gói: có so sánh được ngay khi nhìn không, gói nào đa số người xem nên chọn, và điều khoản thanh toán có rõ ràng không. Bản thân mức giá thì để cho ak-pricing-strategy.',
    },
    {
      labelEn: 'Pasted copy, no analytics',
      labelVi: 'Dán copy, chưa có analytics',
      command: '/ak-page-cro "Homepage copy: <paste the hero, sections and CTA text here>"',
      commandVi: '/ak-page-cro "Copy trang chủ: <dán phần hero, các section và chữ CTA vào đây>"',
      whenEn: 'The page is not live yet or you have no tracking, and you only have the copy.',
      whenVi: 'Trang chưa lên sóng hoặc bạn chưa gắn tracking, trong tay chỉ có phần copy.',
      expectedEn: 'Quick Wins opens with an "instrument first" item naming the events to track, findings rest on the copy itself, headline items stay hypotheses, and no conversion number or benchmark appears anywhere.',
      expectedVi: 'Quick Wins mở đầu bằng mục "instrument first" nêu các event cần đo, các phát hiện dựa trên chính phần copy, các mục về tiêu đề vẫn là giả thuyết, và không có con số chuyển đổi hay benchmark nào xuất hiện.',
    },
  ],
  specialOperations: [
    { id: 'quick-wins', titleEn: 'Quick Wins', titleVi: 'Quick Wins', descEn: 'Cheap changes that can ship without a test because the risk is low or the evidence is direct. Each item gives the change, why, and the metric to watch after shipping.', descVi: 'Thay đổi rẻ, triển khai được mà không cần test vì rủi ro thấp hoặc bằng chứng trực tiếp. Mỗi mục nêu thay đổi gì, vì sao, và chỉ số cần theo dõi sau khi triển khai.', color: 'emerald' },
    { id: 'high-impact', titleEn: 'High-Impact Changes', titleVi: 'High-Impact Changes', descEn: 'Larger effort for a larger expected effect, such as restructuring a section or reframing the offer. Adds an effort level (low, medium, high) and an owner (copy, design, engineering, product, legal).', descVi: 'Tốn công hơn để đổi lấy tác động kỳ vọng lớn hơn, ví dụ sắp xếp lại một section hoặc đổi cách trình bày offer. Có thêm mức công sức (low, medium, high) và bên phụ trách (copy, design, engineering, product, legal).', color: 'blue' },
    { id: 'test-ideas', titleEn: 'Test Ideas', titleVi: 'Test Ideas', descEn: 'Changes that would be unsafe to ship on judgment alone. Each has a hypothesis, a primary metric with one guardrail metric, and whether traffic is enough for an A/B test. Designing and running the test is handed to ak-ab-test-setup.', descVi: 'Những thay đổi không an toàn nếu triển khai chỉ dựa trên phán đoán. Mỗi ý có giả thuyết, một chỉ số chính kèm một chỉ số guardrail, và đánh giá traffic có đủ cho A/B test không. Việc thiết kế và chạy test được chuyển cho ak-ab-test-setup.', color: 'amber' },
    { id: 'copy-alternatives', titleEn: 'Copy Alternatives', titleVi: 'Copy Alternatives', descEn: 'Two to three options each for the headline, the subhead and the primary CTA, with one line of rationale per option, written in the page\'s language. Any claim that needs proof is marked [verify].', descVi: 'Mỗi phần tiêu đề, tiêu đề phụ và CTA chính có hai đến ba phương án, mỗi phương án kèm một dòng lý do, viết bằng ngôn ngữ của trang. Lời khẳng định nào cần bằng chứng thì được đánh dấu [verify].', color: 'rose' },
  ],
  skillStack: [
    { name: 'ak-form-cro', type: 'skill' },
    { name: 'ak-onboarding-cro', type: 'skill' },
    { name: 'ak-ab-test-setup', type: 'skill' },
    { name: 'ak-copywriting', type: 'skill' },
    { name: 'ak-frontend-design', type: 'skill' },
    { name: 'ak-enhance-ux-ax', type: 'skill' },
    { name: 'ak-pricing-strategy', type: 'skill' },
    { name: 'ak-seo', type: 'skill' },
  ],
};

export default data;
