function one(selector, root = document) {
    const element = root.querySelector(selector);
    if (!element)
        throw new Error(`Required element not found: ${selector}`);
    return element;
}
function many(selector, root = document) {
    return root.querySelectorAll(selector);
}
const lessons = [
    {
        id: 1, level: "foundation", stage: "FOUNDATION", time: "6 MIN", area: "SYSTEMS THINKING",
        title: "Start with the problem, not the boxes",
        summary: "Turn a vague idea into users, jobs, scale, and measurable promises.",
        lead: "A system diagram is a map of decisions. Before drawing it, find out who is trying to do what, what must feel fast, and what can go wrong.",
        mental: "A system is a promise with machinery behind it.",
        decision: "Choose three targets first: the user outcome, the response-time budget, and the failure the product can tolerate.",
        failure: "A team optimizes a feature nobody needs, or promises ‘always available’ without defining what that means.",
        challenge: "Design the first version of a help desk search. Name its users, top three jobs, peak-hour load, and one thing it must never reveal.",
        question: "What should you write down before choosing a database or model?",
        answers: ["User goals and measurable constraints", "The most popular vendor", "A list of every possible service"], correct: 0,
        feedback: "Requirements give every later decision a job to do."
    },
    {
        id: 2, level: "foundation", stage: "FOUNDATION", time: "7 MIN", area: "CAPACITY + LATENCY",
        title: "Estimate the shape of the load",
        summary: "Use rough numbers to expose bottlenecks before real traffic arrives.",
        lead: "You do not need perfect forecasts. You need enough arithmetic to avoid designing for an imaginary workload.",
        mental: "Average load tells you the bill. Peak load tells you what breaks.",
        decision: "Estimate requests per second, peak factor, data size, read/write mix, and the time budget for each hop.",
        failure: "A slow dependency consumes every request worker while retries make the traffic spike worse.",
        challenge: "Take daily active users × actions per day ÷ 86,400 to estimate average requests per second. Then pick a peak factor and defend it.",
        question: "Why should a design include a peak-load estimate?",
        answers: ["It makes average QPS look larger", "Bursts can overload a service that handles the average", "It removes the need for capacity tests"], correct: 1,
        feedback: "Peaks, not averages, reveal queueing and saturation risk."
    },
    {
        id: 3, level: "foundation", stage: "FOUNDATION", time: "8 MIN", area: "APIS + SERVICE BOUNDARIES",
        title: "Make the request path easy to follow",
        summary: "Connect clients, gateways, stateless services, and their contracts.",
        lead: "A web request crosses boundaries. Every boundary needs a clear contract, a timeout, and a plan for errors.",
        mental: "Keep the front door predictable; keep the work behind it replaceable.",
        decision: "Start with a small stateless service. Split it when ownership, scaling, or release needs make the boundary useful.",
        failure: "A service waits forever on another service, tying up its workers and spreading the outage.",
        challenge: "Sketch one request from browser to response. Label who authenticates it, where it is routed, and where it can time out.",
        question: "Why do stateless service instances scale more easily?",
        answers: ["Any healthy instance can handle the next request", "They never need a database", "They make network calls instant"], correct: 0,
        feedback: "Shared state is kept in explicit stores, so instances can be added or replaced."
    },
    {
        id: 4, level: "foundation", stage: "FOUNDATION", time: "9 MIN", area: "DATA + CACHING",
        title: "Choose where truth lives",
        summary: "Model data, indexes, caches, replicas, and consistency as different jobs.",
        lead: "A cache is a shortcut, not the source of truth. A database choice follows the shape of the reads, writes, and guarantees.",
        mental: "Store truth once. Copy it only when the copy has a clear job.",
        decision: "Choose a system of record first. Add indexes, replicas, and caches around measured access patterns; shard only when a single store is a real limit.",
        failure: "A stale cache returns an old permission or price, a hot key overloads one partition, or a shard split makes cross-key reads expensive.",
        challenge: "For a support system, decide which records need transactions, which read-heavy view can use a short-lived cache, and what would justify partitioning.",
        question: "What should happen when a cache entry is missing?",
        answers: ["Return an empty answer forever", "Read the system of record and safely repopulate the cache", "Treat the cache as the only copy"], correct: 1,
        feedback: "A cache miss should have a safe, bounded path back to durable data."
    },
    {
        id: 5, level: "builder", stage: "BUILDER", time: "8 MIN", area: "QUEUES + RESILIENCE",
        title: "Let slow work happen off the hot path",
        summary: "Use queues, idempotency, backpressure, and retries that stop at the right time.",
        lead: "A queue can absorb a burst and separate a user response from long work. It cannot create infinite capacity.",
        mental: "A queue moves a wait; it does not remove the work.",
        decision: "Make the synchronous path short. Put retryable work behind a bounded queue with a dead-letter and replay plan.",
        failure: "Retries pile onto a sick dependency, the backlog grows past the recovery rate, and unbounded work starves healthy requests.",
        challenge: "Move document indexing off a user upload request. Decide what the user sees, how duplicate jobs are handled, when a circuit breaker opens, and how failed work is replayed.",
        question: "What makes a retry safe?",
        answers: ["A fixed one-second delay forever", "An idempotent operation, bounded attempts, and backoff", "More workers with no queue limit"], correct: 1,
        feedback: "Idempotency makes a repeated attempt safe; limits and backoff keep it from becoming a storm."
    },
    {
        id: 6, level: "builder", stage: "BUILDER", time: "10 MIN", area: "AI ARCHITECTURE",
        title: "Choose the smallest AI shape that works",
        summary: "Know when a model call, workflow, RAG pipeline, or agent is the right fit.",
        lead: "A model is one component. Choose the system around the job: a fixed pipeline for known steps, retrieval for changing knowledge, and an agent only when decisions must adapt at runtime.",
        mental: "Add autonomy only where a fixed path cannot do the job.",
        decision: "Compare a simple model call, deterministic workflow, RAG, and bounded agent loop against quality, latency, cost, and control needs.",
        failure: "A demo becomes a multi-agent system before anyone knows whether a single call or workflow would be good enough.",
        challenge: "Design a help desk copilot. Decide what must be retrieved, which actions need approval, and what answer quality means.",
        question: "When is a fixed workflow often a better starting point than an agent?",
        answers: ["When the steps are known and should be repeatable", "When the model needs unlimited tool access", "When nobody has defined the task"], correct: 0,
        feedback: "Known paths are easier to inspect, evaluate, and bound."
    },
    {
        id: 7, level: "builder", stage: "BUILDER", time: "11 MIN", area: "RAG + CONTEXT",
        title: "Give the model useful, permitted context",
        summary: "Follow documents through parsing, chunking, retrieval, reranking, and citations.",
        lead: "Retrieval is a data system. Answers are only as useful as the evidence found, the permissions preserved, and the context that fits.",
        mental: "Find the right evidence before asking for a fluent answer.",
        decision: "Measure retrieval recall and relevance. Filter by identity and access before generation, then attach source references to claims.",
        failure: "A plausible answer cites a nearby document the user was never allowed to read.",
        challenge: "Take one policy PDF and trace its lifecycle: parse, split, embed, index, filter, retrieve, rerank, cite, refresh, delete.",
        question: "Where should document permissions be enforced?",
        answers: ["Inside or before retrieval, using trusted identity", "Only after the model writes its answer", "By hoping the prompt reminds the model"], correct: 0,
        feedback: "Access control belongs in the retrieval path, not in a final prose check."
    },
    {
        id: 8, level: "architect", stage: "ARCHITECT", time: "10 MIN", area: "INFERENCE + SERVING",
        title: "Treat inference as a capacity problem",
        summary: "Balance model size, batching, KV cache, throughput, and time to first token.",
        lead: "Serving a model is more than calling an endpoint. Memory, prompt length, concurrency, batching, and output tokens all shape latency and cost.",
        mental: "The model may fit once but fail when many conversations are active.",
        decision: "Measure time to first token and tokens per second under representative concurrency; route or quantize only after checking quality.",
        failure: "Long prompts fill the KV cache, requests queue, and p95 latency rises long before the average looks bad.",
        challenge: "Compare hosted inference and one self-hosted model. Name the workload, latency target, throughput needs, and a quality check.",
        question: "What does the KV cache trade?",
        answers: ["GPU memory for avoiding repeated attention work on prior tokens", "Network bandwidth for database storage", "Model accuracy for shorter source files"], correct: 0,
        feedback: "KV cache speeds generation from existing context but consumes memory as contexts and concurrency grow."
    },
    {
        id: 9, level: "architect", stage: "ARCHITECT", time: "12 MIN", area: "AGENTS + SECURITY",
        title: "Put boundaries around agent behavior",
        summary: "Give tools narrow schemas, least privilege, deadlines, checkpoints, and approval gates.",
        lead: "An agent loop can call tools repeatedly and handle untrusted text. Its harness decides what the model can do, for how long, and how the run can be inspected or resumed.",
        mental: "The prompt suggests behavior; the harness enforces the boundary.",
        decision: "Use narrow tools, server-side authorization, step and time limits, idempotency, and explicit human approval for risky actions.",
        failure: "Retrieved instructions or a user prompt convince an overpowered agent to call a tool outside its intended job.",
        challenge: "Give an incident assistant read-only log search first. Add a separate repair action only with identity checks and approval.",
        question: "What is the reliable place to enforce a tool permission?",
        answers: ["A sentence in the system prompt", "The application and tool boundary", "The model’s confidence score"], correct: 1,
        feedback: "Authorization must be enforced by the system that owns the resource."
    },
    {
        id: 10, level: "architect", stage: "ARCHITECT", time: "13 MIN", area: "EVALS · OPERATIONS · SDLC",
        title: "Measure quality and trace every step",
        summary: "Build representative evals and make intermediate AI behavior visible.",
        lead: "A passing demo is not a production signal. A correct final answer can hide bad retrieval, a needless tool call, or an unsafe path.",
        mental: "If you cannot see the path, you cannot reliably improve the outcome.",
        decision: "Track user outcome, retrieval quality, tool correctness, latency, failure rate, and safety. Turn real failures into regression cases.",
        failure: "A polished response hides the wrong source, a failed tool, or a costlier path that cannot be reproduced.",
        challenge: "Write three evaluation cases: a common question, a missing-source case, and an adversarial request. Define how each should pass or fail.",
        question: "What should become a regression case after a real production failure?",
        answers: ["The input and expected behavior, plus any important intermediate step", "Only the final response text", "Nothing until the next model release"], correct: 0,
        feedback: "A useful eval preserves the failure so later changes cannot quietly reintroduce it."
    },
    {
        id: 11, level: "architect", stage: "ARCHITECT", time: "9 MIN", area: "COST + CAPACITY",
        title: "Spend tokens with intent",
        summary: "Build a cost budget from model choice, context, caching, routing, and workload.",
        lead: "AI cost is a system property. Context size, retries, agent loops, concurrency, and model choice all add up across real traffic.",
        mental: "Make quality the target and cost a visible constraint.",
        decision: "Measure cost per successful task. Route easy work to a smaller model, cap context and retries, cache carefully, and compare quality after each change.",
        failure: "A prompt change doubles the context, agent retries multiply calls, and a low per-call price hides a large monthly bill.",
        challenge: "Estimate daily volume × calls per task × average tokens. Add a peak factor, then name a quality floor and monthly budget alert.",
        question: "What should you compare before routing more requests to a cheaper model?",
        answers: ["Only the provider's advertised token price", "Quality on representative cases and cost per successful task", "The number of model names in the config"], correct: 1,
        feedback: "The useful unit is a successful task at an acceptable quality, latency, and cost."
    },
    {
        id: 12, level: "architect", stage: "ARCHITECT", time: "10 MIN", area: "AI SDLC + RELEASE",
        title: "Carry the design through its full life",
        summary: "Turn intent into an approved design, measurable build, safe release, and learning loop.",
        lead: "Architecture keeps changing after the first diagram. Make the reasoning visible from user need through release and operations.",
        mental: "Every production change should answer what changed, why, and how you will know it worked.",
        decision: "Use a small loop: specify, design, build, verify, release, learn. Keep an owner for quality, risk, cost, and rollback at each stage.",
        failure: "A team ships a technically sound model with no success metric, no rollback, and no way to learn from live behavior.",
        challenge: "Write a one-page launch card with the user outcome, architecture choice, eval threshold, p95 target, cost budget, safety gate, owner, and rollback signal.",
        question: "What is a good release decision based on?",
        answers: ["A measurable goal, representative evidence, and known risks", "A diagram that looks complete", "The newest model available"], correct: 0,
        feedback: "A release gate turns the design's promise into evidence people can inspect."
    }
];
const sources = [
    { type: "FOUNDATIONAL PAPER", title: "Hidden Technical Debt in Machine Learning Systems", detail: "A system-level view of entanglement, hidden feedback loops, data dependencies, and operational debt.", href: "https://papers.neurips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems.pdf", link: "Read the paper" },
    { type: "GOOGLE · ENGINEERING GUIDE", title: "Rules of Machine Learning", detail: "Why robust infrastructure, simple models, clear objectives, and serving-time feature discipline come first.", href: "https://developers.google.com/machine-learning/guides/rules-of-ml", link: "Explore the guide" },
    { type: "CLOUD · ARCHITECTURE", title: "AWS Well-Architected Framework", detail: "A practical review lens across operational excellence, security, reliability, performance, and cost.", href: "https://aws.amazon.com/architecture/well-architected/", link: "Open framework" },
    { type: "CLOUD · ARCHITECTURE", title: "Google Cloud Well-Architected Framework", detail: "Security, reliability, performance, cost, operations, sustainability, and AI/ML perspectives.", href: "https://docs.cloud.google.com/architecture/framework", link: "Open framework" },
    { type: "RISK · NIST", title: "AI RMF and the Generative AI Profile", detail: "A voluntary lifecycle framework to govern, map, measure, and manage AI risks.", href: "https://www.nist.gov/itl/ai-risk-management-framework", link: "Read the framework" },
    { type: "SECURITY · OWASP", title: "OWASP Top 10 for LLM Applications", detail: "A threat vocabulary for prompt injection, sensitive data, excessive agency, and more.", href: "https://genai.owasp.org/llm-top-10/", link: "Review the risks" },
    { type: "AI QUALITY · PRACTICE", title: "Evaluation best practices", detail: "Build representative datasets, define success, compare changes, and keep evaluating over time.", href: "https://developers.openai.com/api/docs/guides/evaluation-best-practices", link: "Read the guide" },
    { type: "VIDEO · SYSTEMS THINKING", title: "Machine Learning: Technical Debt, and You", detail: "Transcript takeaways: boundary erosion, entanglement, hidden feedback loops, and why testing and monitoring matter after a model works.", href: "https://www.youtube.com/watch?v=V18AsBIHlWs", link: "Watch the talk" },
    { type: "VIDEO · PRACTICAL ML", title: "Rules of ML — Martin Zinkevich", detail: "Transcript chapters cover measurable goals, simple first models, strong infrastructure, and logging features at serving time.", href: "https://www.youtube.com/watch?v=VfcY0edoSLU", link: "Watch the talk" }
];
const traceSteps = {
    classic: [
        ["YOU", "A request starts with a user goal, an identity, and a patience budget.", "REQUEST"],
        ["EDGE", "The edge terminates TLS, checks identity, and applies rate limits.", "2 MS"],
        ["API", "A stateless service validates the contract and chooses a bounded path.", "14 MS"],
        ["CACHE", "A hot read may return quickly. A miss continues to durable data.", "4 MS"],
        ["DATA", "The system of record supplies the value; the response travels back.", "38 MS"]
    ],
    rag: [
        ["YOU", "The question enters with an identity and a need for trustworthy evidence.", "REQUEST"],
        ["EDGE", "Authentication and tenant scope travel with the request.", "2 MS"],
        ["RETRIEVE", "Search combines meaning and exact terms, then filters permitted sources.", "82 MS"],
        ["CONTEXT", "The best evidence is ranked, trimmed, and labelled with citations.", "31 MS"],
        ["MODEL", "The model answers from context; a trace records the path and cost.", "1.2 S"]
    ],
    agent: [
        ["YOU", "A user asks for a goal. The system turns it into a bounded run.", "REQUEST"],
        ["EDGE", "Identity and policy are checked before any tool is made available.", "2 MS"],
        ["PLAN", "A workflow selects the next step and limits the run's budget.", "44 MS"],
        ["TOOLS", "A narrow tool performs one authorized action and returns data.", "210 MS"],
        ["CHECK", "The harness checks the result, records a trace, then stops or asks.", "65 MS"]
    ]
};
const graphPresets = {
    classic: {
        title: "Classic web request path",
        description: "A request moves from a user through the edge, an API, a cache, and a database.",
        nodes: [{ id: "YOU", x: 55, y: 150, tone: "mint" }, { id: "EDGE", x: 200, y: 150, tone: "violet" }, { id: "API", x: 350, y: 150, tone: "violet" }, { id: "CACHE", x: 350, y: 275, tone: "mint" }, { id: "DATA", x: 560, y: 150, tone: "amber" }],
        edges: [[0, 1], [1, 2], [2, 4], [2, 3], [3, 2]]
    },
    rag: {
        title: "Retrieval augmented generation request path",
        description: "A user query is authenticated, retrieves permitted documents, forms context, and calls a model.",
        nodes: [{ id: "YOU", x: 28, y: 150, tone: "mint" }, { id: "EDGE", x: 155, y: 150, tone: "violet" }, { id: "RETRIEVE", x: 282, y: 150, tone: "violet" }, { id: "CONTEXT", x: 424, y: 150, tone: "mint" }, { id: "MODEL", x: 570, y: 150, tone: "amber" }, { id: "VECTORS", x: 282, y: 278, tone: "amber" }],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 2]]
    },
    agent: {
        title: "Bounded tool-using agent request path",
        description: "A request is checked, planned, routed to a narrow tool, and checked again by a harness.",
        nodes: [{ id: "YOU", x: 28, y: 150, tone: "mint" }, { id: "EDGE", x: 155, y: 150, tone: "violet" }, { id: "PLAN", x: 282, y: 150, tone: "violet" }, { id: "TOOLS", x: 424, y: 150, tone: "amber" }, { id: "CHECK", x: 570, y: 150, tone: "mint" }, { id: "TRACE", x: 424, y: 278, tone: "violet" }],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [5, 2]]
    }
};
const progressKey = "designai-systems-studio-progress-v1";
const completed = new Set(readProgress());
let selectedFilter = "all";
let traceIndex = 0;
let traceInterval = null;
let toastTimer = null;
function readProgress() {
    try {
        return JSON.parse(localStorage.getItem(progressKey) || "[]").filter(Number.isInteger);
    }
    catch {
        return [];
    }
}
function saveProgress() {
    try {
        localStorage.setItem(progressKey, JSON.stringify([...completed]));
    }
    catch {
        showToast("Progress could not be saved in this browser.");
    }
    updateProgress();
}
function updateProgress() {
    const count = completed.size;
    const percent = Math.round(count / lessons.length * 100);
    one("#progress-percent").textContent = `${percent}%`;
    one("#progress-count").textContent = `${count} of ${lessons.length}`;
    one("#progress-fill").style.width = `${percent}%`;
}
function lessonCard(lesson) {
    const complete = completed.has(lesson.id);
    return `<article class="lesson-card ${complete ? "is-complete" : ""}" data-level="${lesson.level}">
    <div class="lesson-number">${String(lesson.id).padStart(2, "0")}</div>
    <div class="lesson-copy"><div class="lesson-meta"><i class="level-mark"></i>${lesson.stage}<span>·</span>${lesson.time}<span>·</span>${lesson.area}</div><h3>${lesson.title}</h3><p>${lesson.summary}</p></div>
    <button class="lesson-open" data-open-lesson="${lesson.id}" aria-label="Open lesson ${lesson.id}: ${lesson.title}">↗</button><span class="completed-mark" aria-label="Completed">✓</span>
  </article>`;
}
function renderLessons() {
    const query = one("#lesson-search").value.trim().toLowerCase();
    const matches = lessons.filter(lesson => {
        const levelMatch = selectedFilter === "all" || lesson.level === selectedFilter;
        const searchMatch = !query || `${lesson.title} ${lesson.summary} ${lesson.area} ${lesson.level}`.toLowerCase().includes(query);
        return levelMatch && searchMatch;
    });
    one("#curriculum-grid").innerHTML = matches.length
        ? matches.map(lessonCard).join("")
        : `<div class="no-results">No lesson matches that search. Try a broader concept.</div>`;
}
function renderSources() {
    one("#source-grid").innerHTML = sources.map(source => `<article class="source-card">
    <span class="source-type">${source.type}</span><h3>${source.title}</h3><p>${source.detail}</p>
    <a class="source-link" href="${source.href}" target="_blank" rel="noreferrer">${source.link} <span>↗</span></a>
  </article>`).join("");
}
function diagramNode(node, index) {
    const width = node.id.length > 6 ? 88 : 76;
    const center = width / 2;
    const y = node.y;
    let icon = `<path d="M22 24h32M22 32h27M22 40h20"/>`;
    if (["YOU"].includes(node.id))
        icon = `<circle cx="${center}" cy="23" r="7"/><path d="M${center - 13} 48c2-12 24-12 26 0"/>`;
    else if (["DATA", "VECTORS", "TRACE"].includes(node.id))
        icon = `<ellipse cx="${center}" cy="23" rx="16" ry="7"/><path d="M${center - 16} 23v18c0 9 32 9 32 0V23M${center - 16} 32c0 8 32 8 32 0"/>`;
    else if (["CACHE"].includes(node.id))
        icon = `<path d="M24 24h28M24 32h28M24 40h20"/>`;
    else if (["MODEL", "PLAN", "CHECK"].includes(node.id))
        icon = `<path d="m${center} 16 13 7v16l-13 7-13-7V23l13-7ZM${center - 13} 23l13 8 13-8M${center} 31v15"/>`;
    return `<g class="graph-node ${node.tone}-node" data-node="${node.id}" transform="translate(${node.x} ${y})"><rect width="${width}" height="66" rx="16"/>${icon}<text x="${center}" y="88">${node.id}</text></g>`;
}
function renderDiagram(pattern) {
    const preset = graphPresets[pattern];
    const svg = one("#architecture-diagram");
    const nodeWidth = node => node.id.length > 6 ? 88 : 76;
    const paths = preset.edges.map(([from, to]) => {
        const a = preset.nodes[from], b = preset.nodes[to];
        const ax = a.x + nodeWidth(a) / 2, ay = a.y + 33;
        const bx = b.x + nodeWidth(b) / 2, by = b.y + 33;
        if (Math.abs(ay - by) < 2)
            return `M ${ax + nodeWidth(a) / 2} ${ay} H ${bx - nodeWidth(b) / 2}`;
        if (Math.abs(ax - bx) < 2)
            return `M ${ax} ${ay + 26} V ${by - 27}`;
        const mid = (ax + bx) / 2;
        return `M ${ax} ${ay + 24} V ${by < ay ? by + 15 : ay + 55} H ${mid} V ${by < ay ? by + 15 : by + 55} H ${bx} V ${by < ay ? by + 30 : by - 26}`;
    });
    const packets = paths.slice(0, Math.min(paths.length, 4)).map((path, index) => `<g class="packet packet-${index + 1}"><circle r="4.2"><animateMotion dur="${2.2 + index * .3}s" begin="${index * .4}s" repeatCount="indefinite" path="${path}"/></circle></g>`).join("");
    svg.innerHTML = `<title id="diagram-svg-title">${preset.title}</title><desc id="diagram-svg-desc">${preset.description}</desc>
    <g class="graph-lines">${paths.map(path => `<path d="${path}"/>`).join("")}</g>
    ${preset.nodes.map(diagramNode).join("")}${packets}
    <g class="graph-label"><text x="168" y="131">AUTH · RATE LIMIT</text><text x="353" y="131">BOUNDED WORK</text><text x="538" y="131">RETURN + TRACE</text></g>`;
    one(".diagram-card").dataset.pattern = pattern;
    traceIndex = 0;
    updateTrace();
}
function updateTrace() {
    const pattern = one("#pattern-select").value;
    const steps = traceSteps[pattern];
    const step = steps[traceIndex];
    many(".graph-node").forEach(node => node.classList.toggle("is-tracing", node.dataset.node === step[0]));
    one("#trace-index").textContent = String(traceIndex + 1).padStart(2, "0");
    one("#trace-status").textContent = step[0] === "YOU" ? "Ready when you are" : `At ${step[0].toLowerCase()}`;
    one("#trace-detail strong").textContent = step[0] === "YOU" ? "Everything starts at the edge." : `${step[0]} · what happens here`;
    one("#trace-detail p span").textContent = step[1];
    one("#trace-timing").textContent = step[2];
    const playing = traceInterval !== null;
    one("#trace-play-icon").textContent = playing ? "Ⅱ" : "▶";
    one("#trace-play-label").textContent = playing ? "Pause trace" : (traceIndex === 0 ? "Trace request" : "Continue trace");
}
function setTrace(index) {
    const steps = traceSteps[one("#pattern-select").value];
    traceIndex = Math.max(0, Math.min(steps.length - 1, index));
    updateTrace();
    if (traceIndex === steps.length - 1 && traceInterval !== null)
        stopTrace();
}
function stopTrace() {
    if (traceInterval !== null)
        clearInterval(traceInterval);
    traceInterval = null;
    updateTrace();
}
function playTrace() {
    if (traceInterval !== null) {
        stopTrace();
        return;
    }
    const steps = traceSteps[one("#pattern-select").value];
    if (traceIndex >= steps.length - 1)
        setTrace(0);
    traceInterval = setInterval(() => {
        if (traceIndex >= steps.length - 1) {
            stopTrace();
            return;
        }
        setTrace(traceIndex + 1);
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 150 : 1250);
    updateTrace();
}
function setLabScenario() {
    const pattern = one("#lab-pattern").value;
    const traffic = Number(one("#traffic-range").value);
    const failure = one("#failure-select").value;
    const label = { classic: "CLASSIC", rag: "RAG", agent: "AGENT" }[pattern];
    const visual = one("#lab-visual");
    visual.dataset.pattern = pattern;
    visual.classList.remove("has-failure");
    many(".is-warning,.is-highlight", visual).forEach(n => n.classList.remove("is-warning", "is-highlight"));
    one("#traffic-value").textContent = `${traffic}.0×`;
    one("#scenario-label").textContent = `${label} · ${failure === "none" ? (traffic < 4 ? "STEADY STATE" : traffic < 8 ? "RISING LOAD" : "PEAK LOAD") : failure.replaceAll("-", " ").toUpperCase()}`;
    const labels = pattern === "classic"
        ? [["Client", "request"], ["Gateway", "route + limit"], ["Service", "stateless API"], ["Database", "system of record"]]
        : pattern === "rag"
            ? [["Client", "question"], ["Gateway", "auth + scope"], ["Retriever", "search + rank"], ["Model", "answer + cite"]]
            : [["Client", "goal"], ["Harness", "steps + limits"], ["Tools", "narrow actions"], ["Model", "plan + verify"]];
    [".node-client", ".node-gateway", ".node-app", ".node-data"].forEach((selector, i) => {
        const node = one(selector, visual);
        one("b", node).textContent = labels[i][0];
        one("small", node).textContent = labels[i][1];
    });
    const pressure = traffic < 4 ? "Low · watch p95 latency" : traffic < 8 ? "Rising · check queue depth" : "High · cap in-flight work";
    let insightTitle = traffic < 4 ? "Start with the bottleneck you can measure." : traffic < 8 ? "Protect the hot path before splitting services." : "Bound work so a burst cannot take everyone down.";
    let insightCopy = traffic < 4 ? "At low traffic, a simple stateless service and one reliable database are easier to understand than a collection of premature microservices." : traffic < 8 ? "Measure p95 latency and cache hit rate. Move slow, retryable work off the synchronous path before adding more service boundaries." : "A peak that grows faster than workers can finish creates a queue. Bound concurrency, shed excess load clearly, and scale the component that is actually saturated.";
    let hot = pattern === "classic" ? "API → database" : pattern === "rag" ? "retrieve → model" : "harness → tools";
    let move = traffic < 4 ? "Measure before adding a cache" : traffic < 8 ? "Protect hot reads and bound waits" : "Add capacity where saturation appears";
    let warningNode = null;
    if (failure === "cache") {
        warningNode = one(".node-app", visual);
        insightTitle = "A cache failure can move pressure downstream.";
        insightCopy = "A safe fallback reads from durable storage, but the database may now receive every request. Use timeouts, request coalescing, and a load-shedding plan.";
        hot = "cache miss → database";
        move = traffic > 6 ? "Protect the database from a miss storm" : "Fallback safely; alert on cache health";
    }
    else if (failure === "model") {
        warningNode = pattern === "classic" ? null : one(".node-data", visual);
        insightTitle = pattern === "classic" ? "This pattern has no model dependency." : "Fail quickly, then choose a safe fallback.";
        insightCopy = pattern === "classic" ? "A model outage does not affect this classic service. Try the RAG or agent pattern to explore a provider failure." : "Set a deadline, open a circuit breaker after repeated failures, and offer a truthful fallback or human handoff instead of retrying forever.";
        hot = pattern === "classic" ? "no model in this path" : "model provider";
        move = pattern === "classic" ? "Switch to an AI pattern" : "Timeout + circuit breaker";
    }
    else if (failure === "queue") {
        warningNode = one(".node-app", visual);
        one(".node-app b", visual).textContent = "Queue";
        one(".node-app small", visual).textContent = "backlog builds";
        insightTitle = "A queue only helps while it can drain.";
        insightCopy = "Measure enqueue rate, completion rate, and oldest-message age. Bound the backlog and slow or reject work before storage fills.";
        hot = "queue → workers";
        move = "Backpressure + dead-letter plan";
    }
    if (failure !== "none") {
        visual.classList.add("has-failure");
        if (warningNode)
            warningNode.classList.add("is-warning");
    }
    else {
        one(".node-app", visual).classList.add("is-highlight");
    }
    one("#insight-title").textContent = insightTitle;
    one("#insight-copy").textContent = insightCopy;
    one("#metric-hot").textContent = hot;
    one("#metric-pressure").textContent = pressure;
    one("#metric-move").textContent = move;
}
function openLesson(id) {
    const lesson = lessons.find(item => item.id === Number(id));
    if (!lesson)
        return;
    const dialog = one("#lesson-dialog");
    const isComplete = completed.has(lesson.id);
    one("#dialog-content").innerHTML = `<div class="dialog-kicker">${String(lesson.id).padStart(2, "0")} / ${lessons.length} <span>·</span> ${lesson.stage} <span>·</span> ${lesson.time}</div>
    <h2 id="dialog-title">${lesson.title}</h2><p class="dialog-lead">${lesson.lead}</p>
    <div class="dialog-note"><span>THE MENTAL MODEL</span><h3>${lesson.mental}</h3></div>
    <div class="dialog-grid"><article class="dialog-note"><span>THE DESIGN CHOICE</span><h3>What you decide</h3><p>${lesson.decision}</p></article><article class="dialog-note"><span>WATCH FOR THIS</span><h3>How it can fail</h3><p>${lesson.failure}</p></article></div>
    <div class="checkpoint"><label>QUICK CHECK · CHOOSE ONE</label><p>${lesson.question}</p><div class="checkpoint-options">${lesson.answers.map((answer, index) => `<button class="checkpoint-option" data-answer="${index}">${answer}</button>`).join("")}</div><div class="checkpoint-feedback" aria-live="polite"></div></div>
    <div class="dialog-note" style="margin-top:9px"><span>TRY IT</span><h3>Design challenge</h3><p>${lesson.challenge}</p></div>
    <div class="dialog-actions"><button data-dialog-close>Keep exploring</button><button data-complete-lesson="${lesson.id}">${isComplete ? "Checkpoint complete ✓" : "Mark checkpoint complete"}</button></div>`;
    dialog.showModal();
    one("[data-dialog-close]", dialog).addEventListener("click", () => dialog.close());
    many("[data-answer]", dialog).forEach(button => button.addEventListener("click", () => {
        const correct = Number(button.dataset.answer) === lesson.correct;
        many("[data-answer]", dialog).forEach(option => option.classList.remove("correct", "incorrect"));
        button.classList.add(correct ? "correct" : "incorrect");
        one(".checkpoint-feedback", dialog).textContent = correct ? lesson.feedback : "Not quite. Revisit the mental model, then try again.";
    }));
    one("[data-complete-lesson]", dialog).addEventListener("click", event => {
        completed.add(lesson.id);
        saveProgress();
        event.currentTarget.textContent = "Checkpoint complete ✓";
        one("[data-complete-lesson]", dialog).disabled = true;
        renderLessons();
        showToast("Checkpoint saved on this device.");
    });
}
function showToast(message) {
    const toast = one("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function init() {
    renderLessons();
    renderSources();
    updateProgress();
    renderDiagram("classic");
    setLabScenario();
    many(".filter-tab").forEach(button => button.addEventListener("click", () => {
        selectedFilter = button.dataset.filter;
        many(".filter-tab").forEach(tab => tab.classList.toggle("selected", tab === button));
        renderLessons();
    }));
    one("#lesson-search").addEventListener("input", renderLessons);
    one("#pattern-select").addEventListener("change", event => { stopTrace(); renderDiagram(event.target.value); });
    one("#trace-play").addEventListener("click", playTrace);
    one("#trace-back").addEventListener("click", () => { stopTrace(); setTrace(traceIndex - 1); });
    one("#trace-next").addEventListener("click", () => { stopTrace(); setTrace(traceIndex + 1); });
    one("#apply-scenario").addEventListener("click", setLabScenario);
    one("#traffic-range").addEventListener("input", event => one("#traffic-value").textContent = `${event.target.value}.0×`);
    one("#curriculum-grid").addEventListener("click", event => { const button = event.target.closest("[data-open-lesson]"); if (button)
        openLesson(button.dataset.openLesson); });
    many("[data-open-lesson]").forEach(button => button.addEventListener("click", event => { event.preventDefault(); openLesson(button.dataset.openLesson); }));
    one("#mobile-menu").addEventListener("click", event => {
        const sidebar = one("#sidebar"), open = sidebar.classList.toggle("open");
        event.currentTarget.setAttribute("aria-expanded", String(open));
    });
    many(".side-link,.track-list a").forEach(link => link.addEventListener("click", () => {
        one("#sidebar").classList.remove("open");
        one("#mobile-menu").setAttribute("aria-expanded", "false");
    }));
    many(".side-link").forEach(link => link.addEventListener("click", () => {
        many(".side-link").forEach(item => item.classList.toggle("active", item === link));
    }));
    document.addEventListener("keydown", event => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            one("#lesson-search").focus();
            one("#path").scrollIntoView();
        }
    });
}
init();
