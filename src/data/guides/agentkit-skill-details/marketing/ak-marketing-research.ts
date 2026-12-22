import type { SkillInfographic } from '@/data/guides/how-ck-works';

const data: SkillInfographic = {
  id: "ak-marketing-research",
  command: "/ak:marketing-research",
  kit: 'marketer',
  header: {
    titleEn: '/ak:marketing-research — Market, competitor, and audience research',
    titleVi: '/ak:marketing-research — Nghiên cứu thị trường, đối thủ và audience',
    taglineEn: "Actionable market, competitor, audience, trend, benchmark, and best-practice research that feeds data-driven marketing planning.",
    taglineVi: "Nghiên cứu thị trường, đối thủ, audience, trend, benchmark và best practice có thể hành động, làm đầu vào cho marketing planning dựa trên dữ liệu."
  },
  processFlow: [
    {
      number: 1,
      titleEn: "Define scope",
      titleVi: "Xác định phạm vi",
      descEn: "Pin down the decision to support, target segment, geography, period, comparison set, and deliverable. Any time, source, or call budget you give is recorded, and the Skill asks only about a gap that would materially change the research.",
      descVi: "Chốt quyết định cần hỗ trợ, segment mục tiêu, địa lý, giai đoạn, tập so sánh và sản phẩm cần giao. Giới hạn thời gian, nguồn hoặc số lượt gọi bạn đưa ra đều được ghi lại, và Skill chỉ hỏi khi còn thiếu điều làm thay đổi đáng kể việc nghiên cứu."
    },
    {
      number: 2,
      titleEn: "Map evidence and gaps",
      titleVi: "Đối chiếu bằng chứng và khoảng trống",
      descEn: "Reuse relevant earlier research and the accepted brief before searching again, then map each decision to the evidence already available and the gaps that remain.",
      descVi: "Dùng lại nghiên cứu liên quan đã có và brief đã duyệt trước khi tìm tiếp, rồi nối từng quyết định với bằng chứng đang có và phần còn thiếu."
    },
    {
      number: 3,
      titleEn: "Gather sources",
      titleVi: "Gom nguồn",
      descEn: "Retrieve targeted sources for the most consequential gaps: market participants' primary sources, product and pricing pages, public statistics, customer evidence, and relevant studies. Original evidence beats repeated summaries, and private research databases or campaign access are never assumed.",
      descVi: "Tìm đúng nguồn cho những khoảng trống quan trọng nhất: nguồn gốc của các bên trong thị trường, trang sản phẩm và bảng giá, số liệu thống kê công khai, bằng chứng từ khách hàng và các nghiên cứu liên quan. Ưu tiên bằng chứng gốc hơn bản tóm tắt lặp lại, và không mặc định có quyền vào cơ sở dữ liệu nghiên cứu riêng hay tài khoản campaign."
    },
    {
      number: 4,
      titleEn: "Record the evidence",
      titleVi: "Ghi lại bằng chứng",
      descEn: "For each consequential claim, note the source, publication or retrieval date, geography, sample, method, and limitation where available. Company claims, independent findings, estimates, and the Skill's own inferences stay separate.",
      descVi: "Với mỗi nhận định quan trọng, ghi nguồn, ngày xuất bản hoặc ngày truy cập, địa lý, mẫu khảo sát, phương pháp và giới hạn nếu có. Lời của doanh nghiệp, phát hiện độc lập, ước tính và suy luận của Skill được tách riêng."
    },
    {
      number: 5,
      titleEn: "Cross-check",
      titleVi: "Đối chiếu chéo",
      descEn: "Cross-check contested or high-impact claims and keep disagreement visible. Several articles repeating one source do not count as independent confirmation.",
      descVi: "Đối chiếu chéo các nhận định còn tranh cãi hoặc ảnh hưởng lớn và giữ nguyên các ý kiến trái chiều. Nhiều bài viết lặp lại cùng một nguồn không được tính là xác nhận độc lập."
    },
    {
      number: 6,
      titleEn: "Know when to stop",
      titleVi: "Biết lúc dừng",
      descEn: "Stop when the questions have adequate evidence, more retrieval is unlikely to change the recommendation, or your budget is reached. Uncovered gaps are reported honestly; no fixed number of searches guarantees coverage.",
      descVi: "Dừng khi các câu hỏi đã đủ bằng chứng, tìm thêm khó làm đổi khuyến nghị, hoặc đã chạm giới hạn bạn đặt. Phần chưa phủ được báo trung thực; không có số lượt tìm cố định nào đảm bảo đã đủ."
    },
    {
      number: 7,
      titleEn: "Rank positioning gaps",
      titleVi: "Xếp hạng khoảng trống positioning",
      descEn: "When the question is where to position or which buyer need to lead with, each need is scored from how often buyers voice it and how many competitors address it in their messaging, and the bundled positioning-gap.mjs script prints a stable ranked table. The gap is a relative score within one dataset, never a revenue estimate.",
      descVi: "Khi câu hỏi là nên định vị ở đâu hoặc nên dẫn bằng nhu cầu nào của người mua, mỗi nhu cầu được chấm điểm theo mức người mua nhắc tới nó và số đối thủ đề cập nó trong thông điệp của họ, và script positioning-gap.mjs đi kèm in ra bảng xếp hạng ổn định. Điểm gap chỉ là điểm tương đối trong một bộ dữ liệu, không bao giờ là ước tính doanh thu."
    },
    {
      number: 8,
      titleEn: "Synthesize and report",
      titleVi: "Tổng hợp và viết report",
      descEn: "Turn the evidence into practical options, costs, prerequisites, risks, and a testable next step. The report goes to the path you asked for, the active plan's reporting convention, or the project's usual location, and ends with the actual report path and unresolved questions.",
      descVi: "Biến bằng chứng thành các phương án thực tế, chi phí, điều kiện cần, rủi ro và một bước tiếp theo có thể kiểm chứng. Report được lưu ở path bạn yêu cầu, theo quy ước report của plan đang chạy, hoặc ở vị trí quen dùng của project, và kết thúc bằng path report thật cùng các câu hỏi còn mở."
    }
  ],
  hardGate: {
    type: "critical",
    titleEn: "A citation supports only the claim it actually establishes",
    titleVi: "Một nguồn trích dẫn chỉ chứng minh đúng điều nó xác lập",
    contentEn: "Do not turn correlation into causation, a vendor statement into independent validation, a single case study into a benchmark, or an old source into a current market fact; label inference, disagreement, and missing evidence. Never fabricate market size, benchmarks, or performance; a missing measurement stays unknown. A recommendation is not authorization to run a campaign.",
    contentVi: "Không biến tương quan thành nhân quả, lời của nhà cung cấp thành xác nhận độc lập, một case study thành chuẩn so sánh, hay một nguồn cũ thành sự thật thị trường hiện tại; ghi rõ đâu là suy luận, đâu là ý kiến trái chiều và đâu còn thiếu bằng chứng. Không bao giờ bịa quy mô thị trường, benchmark hay kết quả; số liệu chưa đo được thì vẫn ghi là chưa biết. Một khuyến nghị không phải là sự cho phép chạy campaign."
  },
  corePrinciplesEn: [
    "Actionable intelligence over raw source collection",
    "Currency and attribution are mandatory",
    "Cross-reference before claiming consensus",
    "Original evidence beats repeated summaries of one source",
    "Unresolved questions belong at the end"
  ],
  corePrinciplesVi: [
    "Ưu tiên intelligence hành động được hơn gom nguồn thô",
    "Nguồn mới và attribution là bắt buộc",
    "Đối chiếu chéo trước khi nói có đồng thuận",
    "Bằng chứng gốc có giá trị hơn các bản tóm tắt lặp lại cùng một nguồn",
    "Câu hỏi chưa giải quyết đặt cuối report"
  ],
  expertiseAreasEn: [
    "Market trends",
    "Competitor analysis",
    "Audience insights",
    "Campaign benchmarks",
    "Best-practice research",
    "Positioning-gap ranking"
  ],
  expertiseAreasVi: [
    "Xu hướng thị trường",
    "Phân tích đối thủ",
    "Insight audience",
    "Benchmark campaign",
    "Research best practice",
    "Xếp hạng khoảng trống positioning"
  ],
  promptExamples: [{
      labelEn: "Market scan",
      labelVi: "Quét thị trường",
      command: "/ak:marketing-research AI meeting notes market for SMB teams",
      commandVi: '/ak:marketing-research thị trường ghi chú cuộc họp AI cho các nhóm SMB',
      whenEn: "Marketing planning needs evidence about market, audience, competitors, and benchmarks.",
      whenVi: "Khi marketing planning cần bằng chứng về thị trường, audience, đối thủ và benchmark.",
      expectedEn: "Scopes the research, gathers targeted sources within any budget you set, cross-checks contested claims, and writes a cited report with evidence gaps and next steps.",
      expectedVi: "Chốt phạm vi, tìm đúng nguồn trong giới hạn bạn đặt (nếu có), đối chiếu chéo các nhận định còn tranh cãi và viết report có citation, kèm phần bằng chứng còn thiếu và bước tiếp theo.",
      recommended: true
    },
    {
      labelEn: "Competitor landscape",
      labelVi: "Bức tranh đối thủ",
      command: "/ak:marketing-research competitors for privacy-first analytics SaaS",
      commandVi: '/ak:marketing-research đối thủ cạnh tranh cho SaaS phân tích ưu tiên quyền riêng tư',
      whenEn: "You need competitive landscape boundaries and positioning opportunities.",
      whenVi: "Khi cần xác định ranh giới cạnh tranh và cơ hội positioning.",
      expectedEn: "Returns a sourced comparison of competitor positioning, features, and pricing with verified differences, plus evidence gaps and a testable next step.",
      expectedVi: "Trả về bảng so sánh có nguồn về positioning, tính năng và giá của đối thủ với các điểm khác biệt đã kiểm chứng, kèm phần bằng chứng còn thiếu và một bước tiếp theo có thể kiểm chứng."
    },
    { labelEn: 'ICP and competitors', labelVi: 'ICP và đối thủ', command: '/ak:marketing-research ICP and competitors for AI bookkeeping',
      commandVi: '/ak:marketing-research ICP và đối thủ cạnh tranh cho kế toán AI', whenEn: 'You need actionable market research with a defined segment and competitive set.', whenVi: 'Khi cần nghiên cứu thị trường hành động được với segment và tập đối thủ rõ.', expectedEn: 'It summarizes the ICP, competitor map, benchmarks, and the recommended next research or GTM move.', expectedVi: 'Tóm tắt ICP, bản đồ đối thủ, benchmark và bước research hoặc GTM nên làm tiếp theo.' },
    { labelEn: 'Positioning gaps', labelVi: 'Khoảng trống positioning', command: '/ak:marketing-research which buyer need should our onboarding tool for agencies lead with against the top five competitors',
      commandVi: '/ak:marketing-research công cụ onboarding cho agency của chúng tôi nên dẫn bằng nhu cầu nào của người mua so với năm đối thủ hàng đầu', whenEn: 'You need to decide where to position or which buyer need to lead with.', whenVi: 'Khi cần quyết định nên định vị ở đâu hoặc nên dẫn bằng nhu cầu nào của người mua.', expectedEn: 'Ranks buyer needs in a table by gap score, built from how often buyers voice each need and how many competitors address it; the score is relative to this dataset, not a revenue estimate.', expectedVi: 'Xếp hạng các nhu cầu của người mua trong một bảng theo điểm gap, tính từ mức người mua nhắc tới từng nhu cầu và số đối thủ đề cập nó; điểm này chỉ tương đối trong bộ dữ liệu đó, không phải ước tính doanh thu.' }
  ],
  skillStack: [
    {
      name: "scripts/positioning-gap.mjs",
      type: "tool"
    }
  ],
  reportOutput: {
    titleEn: "Marketing research report",
    titleVi: "Report nghiên cứu marketing",
    patternEn: "Report at the path you request, the active plan's reporting convention, or the project's established location",
    patternVi: "Report tại path bạn yêu cầu, theo quy ước report của plan đang chạy, hoặc ở vị trí quen dùng của project",
    descEn: "Decision summary • scope and sources • market and audience findings • competitor comparison • channel implications • evidence gaps • next experiments • unresolved questions",
    descVi: "Tóm tắt quyết định • phạm vi và nguồn • phát hiện về thị trường và audience • so sánh đối thủ • hàm ý cho kênh • bằng chứng còn thiếu • thử nghiệm tiếp theo • câu hỏi còn mở"
  }
};

export default data;
