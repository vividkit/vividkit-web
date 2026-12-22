import type { SkillInfographic } from '@/data/guides/how-ck-works';

const data: SkillInfographic = {
  id: "ak-analytics",
  command: "/ak:analytics",
  kit: 'marketer',
  header: {
    titleEn: '/ak:analytics — Marketing Analytics',
    titleVi: '/ak:analytics — Phân tích marketing',
    taglineEn: "Measure campaign performance, KPIs, attribution, ROI, A/B results, funnel health, reporting dashboards, and GA4 traffic from AI assistants so marketing decisions are driven by comparable evidence.",
    taglineVi: "Đo hiệu suất campaign, KPI, attribution, ROI, kết quả A/B, sức khỏe funnel, dashboard báo cáo và traffic GA4 đến từ trợ lý AI để quyết định marketing dựa trên bằng chứng có thể so sánh.",
  },
  hardGate: {
    type: "warning",
    titleEn: "Analysis does not authorize instrumentation or spend",
    titleVi: "Phân tích không cho phép sửa tracking hay chi tiền",
    contentEn: "A report may recommend changing events, GA4 properties, campaigns, budgets, audiences, or experiments. Each is a separate change with account, provider, privacy, cost, and publication effects; review and approve them one by one. A reporting request grants read and analysis scope only.",
    contentVi: "Báo cáo có thể đề xuất đổi event, GA4 property, campaign, ngân sách, audience hoặc experiment. Mỗi việc là một thay đổi riêng, ảnh hưởng tới tài khoản, provider, quyền riêng tư, chi phí và việc công khai; hãy review và duyệt từng việc. Yêu cầu làm báo cáo chỉ cho phép đọc và phân tích."
  },
  processFlow: [
    { number: 1, titleEn: "Define success", titleVi: "Định nghĩa thành công", descEn: "Clarify the metric or report type and select the KPI framework for acquisition, engagement, conversion, retention, and revenue.", descVi: "Làm rõ metric hoặc loại báo cáo và chọn khung KPI cho acquisition, engagement, conversion, retention và revenue." },
    { number: 2, titleEn: "Load templates", titleVi: "Nạp template", descEn: "Use marketing-kpis, report-templates, attribution-models, and analysis-workflows references to ground the analysis structure.", descVi: "Dùng các reference marketing-kpis, report-templates, attribution-models và analysis-workflows để đặt cấu trúc phân tích." },
    { number: 3, titleEn: "Pull data", titleVi: "Lấy dữ liệu", descEn: "Gather comparable data from GA4, ads platforms, CRM, email tools, campaign exports, or available project data.", descVi: "Thu thập dữ liệu có thể so sánh từ GA4, nền tảng ads, CRM, email tool, export campaign hoặc dữ liệu sẵn có trong project." },
    { number: 4, titleEn: "Calculate ratios", titleVi: "Tính tỷ lệ", descEn: "Compute CAC, CPL, traffic, CTR, time on site, bounce, CVR, ROAS, revenue, LTV, churn, NPS, and other relevant ratios.", descVi: "Tính CAC, CPL, traffic, CTR, time on site, bounce, CVR, ROAS, revenue, LTV, churn, NPS và các tỷ lệ liên quan." },
    { number: 5, titleEn: "Compare fairly", titleVi: "So sánh công bằng", descEn: "Use matching timeframes, segments, channels, and benchmarks before concluding performance changes.", descVi: "Dùng cùng khung thời gian, segment, kênh và benchmark trước khi kết luận thay đổi hiệu suất." },
    { number: 6, titleEn: "Model attribution", titleVi: "Mô hình attribution", descEn: "Choose an attribution model, name its limitations, and avoid treating attribution as proof of causation.", descVi: "Chọn mô hình attribution, nêu giới hạn của nó và không coi attribution là bằng chứng nhân quả." },
    { number: 7, titleEn: "Find insights", titleVi: "Tìm insight", descEn: "Identify trends, anomalies, funnel drop-offs, channel differences, A/B test results, and leading indicators that explain performance.", descVi: "Tìm trend, anomaly, điểm rơi trong funnel, khác biệt theo kênh, kết quả A/B test và leading indicator giải thích hiệu suất." },
    { number: 8, titleEn: "Recommend actions", titleVi: "Đề xuất hành động", descEn: "Turn findings into prioritized next steps with owners, cadence, expected impact, and what should be automated for recurring reports.", descVi: "Chuyển phát hiện thành bước tiếp theo có ưu tiên, owner, cadence, tác động kỳ vọng và phần nên tự động hóa cho báo cáo định kỳ." },
  ],
  corePrinciplesEn: [
    "Track leading indicators, not only lagging revenue outcomes.",
    "Compare apples to apples: same timeframe, segment, channel, and measurement definition.",
    "Require statistical significance before treating A/B test differences as decisions.",
    "Report insights and prioritized actions, not just numbers.",
  ],
  corePrinciplesVi: [
    "Theo dõi leading indicator, không chỉ kết quả doanh thu đến muộn.",
    "So sánh đúng chuẩn: cùng thời gian, segment, kênh và định nghĩa đo lường.",
    "Cần ý nghĩa thống kê trước khi biến khác biệt A/B test thành quyết định.",
    "Báo insight và hành động ưu tiên, không chỉ ném số liệu.",
  ],
  // AI-assistant sessions: ak-cli origin/main (v3.4.0) SKILL.md + references/ai-assistant-referrers.md.
  expertiseAreasEn: ["KPI frameworks", "Reporting dashboards", "Attribution analysis", "ROI calculation", "A/B test analysis", "Funnel optimization", "GA4 reporting", "AI-assistant traffic in GA4"],
  expertiseAreasVi: ["Khung KPI", "Dashboard báo cáo", "Phân tích attribution", "Tính ROI", "Phân tích A/B test", "Tối ưu funnel", "Báo cáo GA4", "Traffic từ trợ lý AI trong GA4"],
  promptExamples: [{ labelEn: "Campaign report", labelVi: "Báo cáo campaign", command: "/ak:analytics campaign performance",
      commandVi: '/ak:analytics campaign performance', whenEn: "A campaign needs KPI, ROI, and channel-performance analysis.", whenVi: "Khi campaign cần phân tích KPI, ROI và hiệu suất theo kênh.", expectedEn: "Produce a structured performance readout with comparable metrics, insights, and prioritized actions drawn from the available results.", expectedVi: "Báo cáo hiệu suất có cấu trúc với metric so sánh được, insight và hành động ưu tiên.", recommended: true },
    { labelEn: "ROI analysis", labelVi: "Phân tích ROI", command: "/ak:analytics ROI report",
      commandVi: '/ak:analytics báo cáo ROI', whenEn: "Marketing spend needs to be tied to conversions, revenue, and attribution assumptions.", whenVi: "Khi cần nối spend marketing với conversion, doanh thu và giả định attribution.", expectedEn: "Show ROI calculations with attribution caveats, benchmarks, and recommended budget moves so spending decisions stay grounded.", expectedVi: "Tính ROI kèm lưu ý attribution, benchmark và đề xuất chuyển ngân sách." },
    { labelEn: 'CAC vs LTV', labelVi: 'CAC so với LTV', command: '/ak:analytics CAC vs LTV last 90 days',
      commandVi: '/ak:analytics CAC vs LTV 90 ngày qua', whenEn: 'You need a KPI readout with comparable timeframe and a decision, not a vanity chart.', whenVi: 'Khi cần đọc KPI theo khung thời gian so sánh được và ra quyết định, không phải chart cho có.', expectedEn: 'Provide ratio calculations, fair comparison notes, and a recommended next action after the figures are compared.', expectedVi: 'Tính tỷ lệ, ghi chú so sánh công bằng và hành động tiếp theo.' },
    { labelEn: 'AI-assistant traffic', labelVi: 'Traffic từ trợ lý AI', command: '/ak:analytics AI assistant sessions by landing page',
      commandVi: '/ak:analytics session từ trợ lý AI theo landing page', whenEn: 'You want to know which pages visitors from ChatGPT, Gemini, Copilot, Perplexity, or Claude land on in GA4.', whenVi: 'Khi muốn biết khách đến từ ChatGPT, Gemini, Copilot, Perplexity hoặc Claude vào trang nào trong GA4.', expectedEn: 'Reports GA4 sessions from AI assistants by assistant and landing page, stated as a lower bound of real visits and not as how often AI answers mention the site.', expectedVi: 'Báo cáo session GA4 đến từ trợ lý AI theo từng trợ lý và landing page, nêu rõ đây là mức tối thiểu số lượt truy cập thật, không phải tần suất câu trả lời AI nhắc tới site.' }
  ],
  skillStack: [
    { name: "GA4", type: 'tool' },
    { name: "Ads platforms", type: 'tool' },
    { name: "CRM", type: 'tool' },
    { name: "Email tools", type: 'tool' },
  ],
  reportOutput: {
    titleEn: "Analytics report",
    titleVi: "Báo cáo analytics",
    patternEn: "assets/reports/analytics/{date}-{report-type}.md",
    patternVi: "assets/reports/analytics/{date}-{report-type}.md",
    descEn: "Reports include charts, prioritized recommendation tables, and actionable next steps with owners.",
    descVi: "Báo cáo gồm chart, bảng khuyến nghị theo ưu tiên và bước tiếp theo có owner rõ ràng.",
  },
};

export default data;
