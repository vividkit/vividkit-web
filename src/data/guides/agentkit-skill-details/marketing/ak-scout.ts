import type { SkillInfographic } from '@/data/guides/how-ck-works';

const data: SkillInfographic = {
  id: 'ak-scout',
  command: '/ak:scout',
  kit: 'marketer',
  header: {
    titleEn: '/ak:scout — Fast codebase scouting',
    titleVi: '/ak:scout — Scout codebase nhanh',
    taglineEn: 'Fast, token-efficient codebase scouting for file discovery, task context gathering, scoped searches, optional external OpenCode probes, and ultra verification.',
    taglineVi: 'Scouting codebase nhanh và tiết kiệm token để tìm file, gom context cho task, search có phạm vi, tùy chọn probe OpenCode bên ngoài và ultra verification.',
  },
  hardGate: {
    type: 'warning',
    titleEn: 'Scouting is read-only authority',
    titleVi: 'Scout chỉ có quyền đọc',
    contentEn: 'Permission to search a repository does not authorize edits, generated output, dependency installation, network access, sending private files to a provider, subagent delegation, commits, or publication. Approve ordinary delegation and the `ext` route separately; `--ultra` authorizes only its required read-only fan-out. External prompts must remain bounded and read-only. Delegate only when the user request or runtime policy permits it (not merely because Scout mentions Explore), and in --ultra mode hard-stop if five read-only candidates cannot be dispatched instead of degrading to a main-agent run.',
    contentVi: 'Được phép tìm kiếm trong repository không có nghĩa là được sửa file, tạo output, cài dependency, truy cập mạng, gửi file riêng tư cho provider, giao việc cho subagent, commit hay xuất bản. Hãy duyệt riêng việc giao subagent thông thường và route `ext`; `--ultra` chỉ cho phép phần chạy song song chỉ đọc bắt buộc của chế độ này. Prompt gửi ra bên ngoài phải giữ đúng phạm vi và chỉ đọc. Chỉ giao cho subagent khi yêu cầu của người dùng hoặc runtime policy cho phép (không chỉ vì Scout nhắc tới Explore), và ở chế độ --ultra, hãy dừng hẳn nếu không dispatch được năm candidate chỉ đọc thay vì lùi về chạy trong main agent.',
  },
  processFlow: [
    { number: 1, titleEn: 'Analyze Target', titleVi: 'Phân tích mục tiêu', descEn: 'Parse the prompt for search targets, directories, patterns, file types, and expected code relationships.', descVi: 'Đọc prompt để xác định mục tiêu search, thư mục, pattern, loại file và quan hệ code cần tìm.' },
    { number: 2, titleEn: 'Estimate Scale', titleVi: 'Ước lượng quy mô', descEn: 'Use broad search patterns to estimate codebase size and decide whether main-agent scouting is enough.', descVi: 'Dùng pattern search rộng để ước lượng quy mô codebase và quyết định tự scout có đủ không.' },
    { number: 3, titleEn: 'Choose Mode', titleVi: 'Chọn mode', descEn: 'Default to internal scouting, use ext only when permitted external probes are needed, or --ultra for best-of-5 verification.', descVi: 'Mặc định internal scouting, dùng ext khi cần probe ngoài được cho phép, hoặc --ultra để verify kiểu best-of-5.' },
    { number: 4, titleEn: 'Divide Scope', titleVi: 'Chia phạm vi', descEn: 'When the user authorized delegation and the domains are independent, split directories or patterns with no overlap and clear coverage, using as few agents as needed.', descVi: 'Khi người dùng đã cho phép giao việc cho subagent và các vùng tìm kiếm độc lập, chia thư mục hoặc pattern không chồng lấn, có coverage rõ và dùng ít agent nhất có thể.' },
    { number: 5, titleEn: 'Register Work', titleVi: 'Ghi nhận việc', descEn: 'For more than two agents, register concise scoped work items in the available task-management surface or active plan.', descVi: 'Với hơn hai agent, ghi nhận item công việc có scope ngắn gọn vào task-management surface hoặc active plan.' },
    { number: 6, titleEn: 'Run Scouts', titleVi: 'Chạy scout', descEn: 'Use portable search/read capabilities first; dispatch parallel Explore agents only under explicit policy support.', descVi: 'Ưu tiên capability search/read portable; chỉ dispatch Explore agent song song khi policy hỗ trợ rõ ràng.' },
    { number: 7, titleEn: 'Collect Findings', titleVi: 'Gom kết quả', descEn: 'Do not block on a stalled agent: skip it without restarting, record completed scopes, and list the uncovered scopes.', descVi: 'Không chờ agent bị treo: bỏ qua mà không khởi động lại, ghi các phạm vi đã xong và liệt kê phạm vi chưa được phủ.' },
    { number: 8, titleEn: 'Report Files', titleVi: 'Báo cáo file', descEn: 'Return a concise Scout Report with relevant files, one-line roles, relationships, uncovered scopes, and unresolved questions.', descVi: 'Trả Scout Report ngắn gọn với file liên quan, vai trò một dòng, quan hệ, phạm vi chưa được phủ và câu hỏi còn mở.' },
  ],
  corePrinciplesEn: [
    'Scout is for orientation and file discovery before bigger work, especially across multiple directories.',
    'Use native/local search and scoped reads before invoking heavier external probes.',
    'Parallel agents are only for independent domains, and only when the user authorized delegation.',
    'The final report should be dense: relevant files, roles, relationships, and unresolved questions.',
  ],
  corePrinciplesVi: [
    'Scout dùng để định hướng và tìm file trước việc lớn, đặc biệt khi liên quan nhiều thư mục.',
    'Dùng search local/native và đọc có phạm vi trước khi gọi probe ngoài nặng hơn.',
    'Agent song song chỉ dành cho các vùng tìm kiếm độc lập và chỉ khi người dùng đã cho phép giao việc cho subagent.',
    'Báo cáo cuối phải cô đọng: file liên quan, vai trò, quan hệ và câu hỏi còn mở.',
  ],
  workflowModes: [
    { flag: '[search-target]', modeEn: 'Default internal codebase scouting with native search and optional Explore delegation if allowed.', modeVi: 'Scouting nội bộ mặc định bằng native search và tùy chọn delegate Explore nếu được phép.', research: 'Local search', redTeam: 'Too broad', validation: 'Scout report' },
    { flag: 'ext', modeEn: 'Use user-permitted OpenCode probes when native/local search is insufficient.', modeVi: 'Dùng probe OpenCode được người dùng cho phép khi search local/native không đủ.', research: 'External probe', redTeam: 'Permission', validation: 'Evidence packet' },
    { flag: '--ultra', modeEn: 'Best-of-5 read-only verifier pass with one evidence packet, five candidates, and a verifier union.', modeVi: 'Verifier read-only kiểu best-of-5 với một evidence packet, năm candidate và union do verifier chọn.', research: 'Five candidates', redTeam: 'Fail closed', validation: 'Verified union' },
  ],
  promptExamples: [
    { labelEn: 'Find feature files', labelVi: 'Tìm file feature', command: '/ak:scout checkout flow',
      commandVi: '/ak:scout luồng thanh toán', whenEn: 'You need to find where a cross-file feature lives before editing.', whenVi: 'Khi cần tìm một feature nằm ở đâu trong nhiều file trước khi sửa.', expectedEn: 'Relevant files with roles, relationships, unresolved questions, and evidence for the next implementer.', expectedVi: 'Các file liên quan kèm vai trò, quan hệ và câu hỏi còn mở.', recommended: true },
    { labelEn: 'Extension scope', labelVi: 'Scope theo đuôi file', command: '/ak:scout email templates ts',
      commandVi: '/ak:scout email mẫu ts', whenEn: 'You need scoped discovery around a target and file extension.', whenVi: 'Khi cần discovery có scope quanh mục tiêu và loại file.', expectedEn: 'Narrowed file map for the requested target and extension, with likely entry points identified.', expectedVi: 'File map đã thu hẹp theo mục tiêu và đuôi file được yêu cầu.' },
    { labelEn: 'External scouting', labelVi: 'Scouting ngoài', command: '/ak:scout ext authentication module',
      commandVi: '/ak:scout ext mô-đun xác thực', whenEn: 'Native search is not enough and user-permitted external probes are appropriate.', whenVi: 'Khi native search không đủ và probe ngoài được phép là phù hợp.', expectedEn: 'External-probe-backed scout report with local evidence and clear confidence boundaries for follow-up work.', expectedVi: 'Scout report có hỗ trợ từ probe bên ngoài kèm evidence local và ranh giới confidence rõ.' },
    { labelEn: 'Ultra verifier', labelVi: 'Ultra verifier', command: '/ak:scout checkout state --ultra',
      commandVi: '/ak:scout trạng thái thanh toán --ultra', whenEn: 'You need a fail-closed best-of-5 verification pass.', whenVi: 'Khi cần lượt verify best-of-5 và fail-closed.', expectedEn: 'Evidence-validated, deduplicated union of findings across candidates with conflicts called out clearly.', expectedVi: 'Union finding đã validate bằng evidence, khử trùng lặp và nêu rõ xung đột giữa các ứng viên.' },
  ],
  reportOutput: {
    titleEn: 'Scout Report',
    titleVi: 'Scout Report',
    patternEn: 'Relevant Files + Unresolved Questions',
    patternVi: 'File liên quan + Câu hỏi còn mở',
    descEn: 'The report names relevant files with brief roles and ends with unresolved questions or gaps.',
    descVi: 'Báo cáo nêu file liên quan kèm vai trò ngắn và kết thúc bằng câu hỏi hoặc gap còn mở.',
  },
};

export default data;
