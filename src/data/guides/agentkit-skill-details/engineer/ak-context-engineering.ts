import type { SkillInfographic, SkillInvocation } from '@/data/guides/how-ck-works';

const invocation: SkillInvocation = {
  syntax: '/ak:context-engineering [topic or question]',
  arguments: [
    {
      token: '[topic or question]',
      titleEn: 'Context question',
      titleVi: 'Câu hỏi context',
      descEn: 'Natural-language context budget, degradation, compression, memory, tool-design, runtime-usage, model-choice, or agent-coordination problem. Ask for a specific output such as a diagnosis, budget, compression policy, memory design, tool review, or evaluation plan.',
      descVi: 'Vấn đề bằng ngôn ngữ tự nhiên về context budget, suy giảm context, nén, memory, thiết kế tool, usage runtime, chọn model hoặc điều phối agent. Hãy yêu cầu output cụ thể như diagnosis, budget, policy nén, thiết kế memory, review tool hoặc kế hoạch đánh giá.',
      exampleCommand: '/ak:context-engineering "Our tool outputs dominate a long debugging session. Design a compaction policy that preserves errors, decisions, changed files, and next steps; do not write files."',
          exampleCommandVi: '/ak:context-engineering "Output của tool chiếm ưu thế trong một phiên debugging dài. Thiết kế compaction policy giữ lại errors, decisions, changed files và next steps; không ghi files."',
    },
  ],
};

const data: SkillInfographic = {
  id: 'ak-context-engineering',
  command: '/ak:context-engineering',
  kit: 'engineer',
  header: {
    titleEn: '/ak:context-engineering — Optimize LLM context quality',
    titleVi: '/ak:context-engineering — Tối ưu chất lượng context',
    taglineEn: 'Optimize LLM context quality, token budgets, memory, tool design, and multi-agent isolation when context limits or degradation matter.',
    taglineVi: 'Tối ưu chất lượng context, ngân sách token, bộ nhớ, thiết kế tool và cách cô lập đa agent khi giới hạn context hoặc suy giảm chất lượng trở nên quan trọng.',
  },
  hardGate: {
    type: 'warning',
    titleEn: 'A smaller context can still expose sensitive data',
    titleVi: 'Context nhỏ hơn vẫn có thể lộ dữ liệu nhạy cảm',
    contentEn:
      'Compression changes size, not sensitivity. Remove or redact secrets and private data before writing a context bundle, sharing it with another agent, or sending it to a model provider.',
    contentVi:
      'Nén chỉ đổi kích thước, không đổi độ nhạy cảm. Xoá hoặc che secret và dữ liệu riêng tư trước khi ghi bundle context, chia sẻ với agent khác hoặc gửi tới provider model.',
  },
  processFlow: [
    { number: 1, titleEn: 'Identify failure', titleVi: 'Nhận diện lỗi', descEn: 'Start from the observed context problem: limit pressure, lost-in-middle behavior, poisoning, noisy context, memory gaps, or agent architecture trouble.', descVi: 'Bắt đầu từ vấn đề context quan sát được: áp lực giới hạn, lost-in-middle, poisoning, context nhiễu, thiếu memory hoặc lỗi kiến trúc agent.' },
    { number: 2, titleEn: 'Measure baseline', titleVi: 'Đo hiện trạng', descEn: 'Use available runtime awareness, supplied context, token utilization, variance, cache signals, and cost or latency evidence before optimizing.', descVi: 'Dùng runtime awareness có sẵn, context được cung cấp, mức dùng token, độ dao động, tín hiệu cache và bằng chứng chi phí hoặc độ trễ trước khi tối ưu.' },
    { number: 3, titleEn: 'Select reference', titleVi: 'Chọn tài liệu', descEn: 'Load only the relevant reference: fundamentals, degradation, optimization, compression, memory, multi-agent, evaluation, model selection, tool design, pipelines, runtime awareness, or code orchestration for loops, joins, aggregation, and pagination across many tool calls.', descVi: 'Chỉ nạp tài liệu liên quan: nền tảng, suy giảm, tối ưu, nén, memory, đa agent, đánh giá, chọn model, thiết kế tool, pipeline, nhận biết runtime, hoặc code orchestration cho vòng lặp, join, tổng hợp và phân trang qua nhiều lần gọi tool.' },
    { number: 4, titleEn: 'Choose strategy', titleVi: 'Chọn chiến lược', descEn: 'Apply the four buckets—write, select, compress, isolate—while preserving goals, decisions, constraints, artifacts, current state, and next steps.', descVi: 'Áp dụng bốn nhóm—write, select, compress, isolate—đồng thời giữ goal, decision, constraint, artifact, current state và next step.' },
    { number: 5, titleEn: 'Act on context bands', titleVi: 'Hành động theo dải context', descEn: 'The bands are advisory defaults, not calibrated quality thresholds: Green under 50%, Yellow 50% to under 70%, Orange 70% to under 85%, Red 85% and above. At Orange, or when headroom is too small for the next step, finish a safe step, checkpoint, then compact with a supported capability. In Red, put recovery and the checkpoint before new exploration. Unknown usage is never guessed as a percentage.', descVi: 'Các dải là mặc định tham khảo, không phải ngưỡng chất lượng đã hiệu chỉnh: Green dưới 50%, Yellow từ 50% đến dưới 70%, Orange từ 70% đến dưới 85%, Red từ 85% trở lên. Ở Orange, hoặc khi phần context còn lại không đủ cho bước kế tiếp, hãy làm xong một bước an toàn, ghi checkpoint, rồi compact bằng khả năng runtime hỗ trợ. Ở Red, ưu tiên khôi phục và checkpoint trước khi khám phá thêm. Mức dùng chưa biết thì không bao giờ được đoán thành phần trăm.' },
    { number: 6, titleEn: 'Validate with probes', titleVi: 'Xác minh bằng probe', descEn: 'Use probe-based evaluation and task-level metrics so factual recall, artifacts, continuation, and decision rationale survive token reduction.', descVi: 'Dùng probe evaluation và metric theo nhiệm vụ để factual recall, artifact, continuation và decision rationale vẫn sống sót sau khi giảm token.' },
  ],
  corePrinciplesEn: ['Context quality beats quantity.', 'Attention is finite; beginning and end positions matter.', 'Load information just in time through progressive disclosure.', 'Partition work to prevent context degradation.', 'Measure before optimizing.'],
  corePrinciplesVi: ['Chất lượng context quan trọng hơn số lượng.', 'Sự chú ý là hữu hạn; vị trí đầu và cuối rất quan trọng.', 'Nạp thông tin đúng lúc bằng progressive disclosure.', 'Chia việc để tránh suy giảm context.', 'Đo trước khi tối ưu.'],
  expertiseAreasEn: ['Context window monitoring', 'Compression strategies', 'Memory systems', 'Multi-agent coordination', 'Tool description design', 'LLM evaluation'],
  expertiseAreasVi: ['Theo dõi context window', 'Chiến lược nén', 'Hệ thống memory', 'Điều phối đa agent', 'Thiết kế mô tả tool', 'Đánh giá LLM'],
  promptExamples: [
    { labelEn: 'Usage warning', labelVi: 'Cảnh báo dung lượng', command: '/ak:context-engineering context window is at 82%; help compact without losing critical requirements, decisions, changed files, or next steps',
      commandVi: '/ak:context-engineering context window đang ở 82%; giúp compact mà không mất các requirement quan trọng, quyết định, file đã thay đổi, hoặc next steps', whenEn: 'A long session is near context limits.', whenVi: 'Khi phiên dài sắp chạm giới hạn context.', expectedEn: 'A measured compaction plan that names the pressure, preservation contract, what can safely be dropped, and probes for checking critical facts after compression.', expectedVi: 'Kế hoạch nén có đo lường, nêu áp lực, contract cần giữ, phần có thể bỏ an toàn và probe để kiểm tra fact quan trọng sau khi nén.', recommended: true },
    { labelEn: 'Agent architecture', labelVi: 'Kiến trúc agent', command: '/ak:context-engineering design context isolation for a multi-agent review workflow with clear handoffs and cost boundaries',
      commandVi: '/ak:context-engineering thiết kế cô lập ngữ cảnh cho quy trình review đa agent với bàn giao rõ ràng và ranh giới chi phí', whenEn: 'A multi-agent system needs clean work partitioning.', whenVi: 'Khi hệ thống đa agent cần chia context sạch giữa các phần việc.', expectedEn: 'Guidance for splitting work across agents, passing only high-signal context, avoiding role-play-only isolation, and measuring tokens per task.', expectedVi: 'Hướng dẫn chia việc giữa agent, chỉ chuyển context tín hiệu cao, tránh cô lập chỉ để role-play và đo token theo mỗi nhiệm vụ.' },
    { labelEn: 'Memory design', labelVi: 'Thiết kế memory', command: '/ak:context-engineering design a cross-session memory approach for an LLM coding assistant without storing private user data',
      commandVi: '/ak:context-engineering thiết kế phương pháp bộ nhớ xuyên phiên cho trợ lý lập trình LLM mà không lưu trữ dữ liệu riêng tư của người dùng', whenEn: 'A product needs memory or retrieval without unsafe persistence.', whenVi: 'Khi sản phẩm cần memory hoặc retrieval mà không lưu trữ thiếu an toàn.', expectedEn: 'A bounded memory strategy covering what to write, what to retrieve just in time, privacy limits, and evaluation probes for future recall.', expectedVi: 'Chiến lược memory có giới hạn, gồm nội dung nên ghi, thứ cần truy xuất đúng lúc, giới hạn riêng tư và probe đánh giá recall sau này.' },
    { labelEn: 'Many tool calls', labelVi: 'Nhiều lần gọi tool', command: '/ak:context-engineering we page through an API with hundreds of tool calls and only need totals; advise how to orchestrate the calls without flooding context',
      commandVi: '/ak:context-engineering chúng tôi phân trang qua một API với hàng trăm lần gọi tool và chỉ cần số tổng; tư vấn cách điều phối các lần gọi mà không làm ngập context', whenEn: 'A task needs loops, joins, aggregation, or pagination across many tool calls.', whenVi: 'Khi một việc cần vòng lặp, join, tổng hợp hoặc phân trang qua nhiều lần gọi tool.', expectedEn: 'Guidance on when a direct call is enough and when one script should run the loop: sequential steps, a seen-set and a page cap, returning only the compact result plus per-item errors, and only if the runtime actually exposes a code-orchestration tool.', expectedVi: 'Hướng dẫn khi nào gọi trực tiếp là đủ và khi nào nên để một script chạy vòng lặp: các bước tuần tự, tập đã thấy (seen-set) và giới hạn số trang, chỉ trả về kết quả gọn kèm lỗi theo từng mục, và chỉ khi runtime thật sự cung cấp tool code orchestration.' },
    { labelEn: 'Model choice', labelVi: 'Chọn model', command: '/ak:context-engineering compare two model and effort settings for our code-review tasks from our own run records; which should be the default?',
      commandVi: '/ak:context-engineering so sánh hai cấu hình model và effort cho các task code review từ dữ liệu chạy thực tế của chúng tôi; nên chọn cấu hình nào làm mặc định?', whenEn: 'You are choosing a model, effort level, or harness and want the choice based on task outcomes, not a public ranking.', whenVi: 'Khi cần chọn model, mức effort hoặc harness và muốn quyết định dựa trên kết quả task thật, không dựa vào bảng xếp hạng công khai.', expectedEn: 'A comparison on matched task cohorts that first requires enough task success, then reports four metrics: average cost per task, average task duration, estimated cost per successful first attempt, and average agent steps. Missing fields stay unknown, with no hardcoded ranking and no automatic model switch.', expectedVi: 'Bản so sánh trên các nhóm task tương đương, trước hết yêu cầu tỷ lệ làm đúng task đủ cao, rồi báo bốn chỉ số: chi phí trung bình mỗi task, thời gian trung bình mỗi task, chi phí ước tính cho mỗi lần làm đúng ngay lần đầu, và số bước agent trung bình. Trường thiếu dữ liệu được giữ là chưa biết, không có bảng xếp hạng cố định và không tự đổi model.' },
    { labelEn: 'Tool descriptions', labelVi: 'Mô tả tool', command: '/ak:context-engineering review these tool descriptions for token cost, clarity, when-to-use boundaries, inputs, and returns',
      commandVi: '/ak:context-engineering review các mô tả tool này về chi phí token, độ rõ ràng, ranh giới when-to-use, inputs và returns', whenEn: 'Tool definitions are bloated or agents choose the wrong tools.', whenVi: 'Khi mô tả tool phình to hoặc agent chọn sai tool.', expectedEn: 'A tool-design review using the four-question framework, with concrete trimming advice and checks for clearer selection boundaries.', expectedVi: 'Review thiết kế tool theo framework bốn câu hỏi, kèm đề xuất cắt gọn cụ thể và kiểm tra ranh giới chọn tool rõ hơn.' },
  ],
  invocation,
  specialOperations: [
    { id: 'write', titleEn: 'Write', titleVi: 'Ghi ra ngoài', descEn: 'Move durable information into scratchpads, files, or memory stores.', descVi: 'Đưa thông tin bền vững ra scratchpad, file hoặc kho memory.', color: 'blue' },
    { id: 'select', titleEn: 'Select', titleVi: 'Chọn lọc', descEn: 'Retrieve only relevant context for the current step.', descVi: 'Chỉ lấy context liên quan tới bước hiện tại.', color: 'green' },
    { id: 'compress', titleEn: 'Compress', titleVi: 'Nén', descEn: 'Summarize while preserving decisions, constraints, and evidence.', descVi: 'Tóm tắt nhưng giữ quyết định, ràng buộc và bằng chứng.', color: 'amber' },
    { id: 'isolate', titleEn: 'Isolate', titleVi: 'Cô lập', descEn: 'Split work across subagents to avoid one overloaded context.', descVi: 'Chia việc cho subagent để tránh một context bị quá tải.', color: 'purple' },
  ],
};

export default data;
