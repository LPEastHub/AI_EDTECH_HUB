// ============================================================
//  DATA: AI TOOLS FOR TEACHERS
// ============================================================
const categories = [
  {
    id: "lesson-planning",
    title: "Lesson Planning & Content Creation",
    description: "AI tools to help design, write, and organize lesson plans and educational content.",
    icon: "fas fa-book-open",
    color: "#4f46e5",
    tools: [
      {
        name: "ChatGPT",
        pricing: "Freemium",
        description:
          "OpenAI's powerful chatbot that creates lesson plans, quizzes, worksheets, rubrics, and any educational content on demand.",
        tags: ["Lesson Plans", "Quizzes", "Writing", "Rubrics"],
        url: "https://chat.openai.com",
        details:
          "ChatGPT by OpenAI is one of the most versatile AI tools available. Teachers can use it to generate lesson outlines, write explanations in different difficulty levels, create sample exam questions, draft parent emails, and much more. The free tier (GPT-3.5) is robust, while GPT-4 (Plus plan at \$20/mo) offers stronger reasoning.",
      },
      {
        name: "Claude",
        pricing: "Freemium",
        description:
          "Anthropic's AI assistant for writing detailed lesson content, long-form explanations, and nuanced educational materials.",
        tags: ["Content Writing", "Explanations", "Lesson Design"],
        url: "https://claude.ai",
        details:
          "Claude by Anthropic is known for its thoughtful, nuanced responses and ability to handle long documents. Great for writing comprehensive lesson content, analyzing curriculum documents, and producing student-friendly explanations.",
      },
      {
        name: "MagicSchool AI",
        pricing: "Freemium",
        description:
          "Purpose-built AI for teachers — generates lesson plans, IEPs, differentiated materials, and professional emails.",
        tags: ["Lesson Plans", "IEP", "Differentiation", "Emails"],
        url: "https://www.magicschool.ai",
        details:
          "MagicSchool AI is specifically designed for educators. It offers 60+ tools including a lesson plan generator, rubric creator, IEP goal writer, newsletter writer, and more — all without requiring any AI expertise. Highly recommended for classroom use.",
      },
      {
        name: "Curipod",
        pricing: "Freemium",
        description:
          "Creates interactive and engaging lesson slides using AI — complete with polls, word clouds, and drawing activities.",
        tags: ["Interactive Lessons", "Slides", "Engagement"],
        url: "https://curipod.com",
        details:
          "Curipod lets teachers type a topic and instantly generate a full interactive lesson with slides, discussion prompts, polls, and student activities. It integrates student participation tools directly into the lesson.",
      },
      {
        name: "Diffit",
        pricing: "Freemium",
        description:
          "Adapts reading articles and materials to any grade level or language, making differentiation effortless.",
        tags: ["Differentiation", "Reading", "ELL", "Scaffolding"],
        url: "https://web.diffit.me",
        details:
          "Diffit allows teachers to paste any text or URL and automatically rewrite it at different reading levels (Grades 2–12) or in different languages. It also generates comprehension questions, vocabulary lists, and graphic organizers.",
      },
      {
        name: "Almanack",
        pricing: "Free",
        description:
          "A free AI lesson planning assistant that generates full lesson plans aligned to curriculum standards.",
        tags: ["Lesson Plans", "Standards-Aligned", "Free"],
        url: "https://www.almanack.ai",
        details:
          "Almanack is a completely free AI platform for teachers. It helps create lesson plans aligned to Common Core and other standards, generate student resources, and build unit plans — all for free.",
      },
    ],
  },
  {
    id: "assessment",
    title: "Assessment & Quiz Creation",
    description: "Tools to automatically generate quizzes, tests, and assessments from any content.",
    icon: "fas fa-clipboard-check",
    color: "#10b981",
    tools: [
      {
        name: "Quizgecko",
        pricing: "Freemium",
        description:
          "Automatically generates quizzes, flashcards, and study notes from any text, PDF, or URL in seconds.",
        tags: ["Quizzes", "Flashcards", "PDF", "Auto-Generate"],
        url: "https://quizgecko.com",
        details:
          "Quizgecko uses AI to turn any content — a textbook chapter, article, or notes — into multiple-choice, true/false, short answer, or fill-in-the-blank questions. Great for formative and summative assessments.",
      },
      {
        name: "Formative",
        pricing: "Freemium",
        description:
          "AI-powered assessment tool that gives teachers real-time data on student understanding and auto-grades responses.",
        tags: ["Real-time Data", "Auto-Grade", "Formative Assessment"],
        url: "https://www.formative.com",
        details:
          "Formative allows teachers to assign assessments and see student responses live as they type. AI features help grade open-ended responses and provide insights into class performance trends.",
      },
      {
        name: "Kahoot! AI",
        pricing: "Freemium",
        description:
          "Uses AI to auto-generate fun, game-based quiz questions for classroom engagement and review sessions.",
        tags: ["Game-based", "Quizzes", "Engagement", "Review"],
        url: "https://kahoot.com",
        details:
          "Kahoot! is a beloved classroom game platform. Its AI feature (available in paid plans) can generate quiz questions automatically from a topic or document, saving teachers significant time in quiz prep.",
      },
      {
        name: "Quizizz AI",
        pricing: "Freemium",
        description:
          "Generates complete quizzes from a topic or uploaded document, with auto-grading and student analytics.",
        tags: ["Quizzes", "Analytics", "Auto-Grade", "Self-Paced"],
        url: "https://quizizz.com",
        details:
          "Quizizz AI allows teachers to generate an entire quiz from just a topic name or uploaded file. It supports self-paced student practice, gamified quizzes, homework assignments, and detailed performance analytics.",
      },
      {
        name: "Edulastic",
        pricing: "Freemium",
        description:
          "Standards-aligned assessment platform with AI question generation and instant performance reports.",
        tags: ["Standards-Aligned", "Reports", "Assessment"],
        url: "https://edulastic.com",
        details:
          "Edulastic provides 350+ technology-enhanced question types and AI-assisted item generation. It syncs with Google Classroom and provides detailed class and individual performance reports.",
      },
    ],
  },
  {
    id: "presentation",
    title: "Presentation & Visual Aids",
    description: "AI tools to create stunning slides, visuals, and educational graphics quickly.",
    icon: "fas fa-chalkboard",
    color: "#f59e0b",
    tools: [
      {
        name: "Canva AI",
        pricing: "Freemium",
        description:
          "Design tool with powerful AI features for creating presentations, worksheets, posters, and classroom visuals.",
        tags: ["Design", "Presentations", "Worksheets", "Posters"],
        url: "https://www.canva.com",
        details:
          "Canva's AI tools (Magic Design, Magic Write, Text to Image) help teachers quickly create professional-looking educational materials. The Education plan is free for teachers and students, with access to millions of templates.",
      },
      {
        name: "Gamma.app",
        pricing: "Freemium",
        description:
          "Creates beautiful AI-generated presentations and documents from a simple text prompt in minutes.",
        tags: ["Presentations", "AI Generation", "Docs", "Fast"],
        url: "https://gamma.app",
        details:
          "Gamma uses AI to turn a text outline or topic into a fully designed presentation, document, or webpage. Teachers can generate a lesson presentation in under 2 minutes with polished visuals and layouts.",
      },
      {
        name: "Beautiful.ai",
        pricing: "Paid",
        description:
          "AI-powered presentation tool that automatically adjusts design and layout as you add content.",
        tags: ["Smart Design", "Presentations", "Auto-Layout"],
        url: "https://www.beautiful.ai",
        details:
          "Beautiful.ai uses 'smart slides' that automatically resize and reformat content so presentations always look professional. Starting at \$12/month. Great for teachers who want polished results without design skills.",
      },
      {
        name: "Microsoft Copilot",
        pricing: "Paid",
        description:
          "AI integrated into PowerPoint, Word, and Teams — generates slides, summarizes content, and drafts documents.",
        tags: ["PowerPoint", "Word", "Office 365", "Slides"],
        url: "https://copilot.microsoft.com",
        details:
          "Microsoft Copilot is embedded in Microsoft 365 apps. In PowerPoint, it can generate an entire presentation from a prompt. In Word, it drafts documents. Requires Microsoft 365 subscription with Copilot add-on.",
      },
      {
        name: "Tome",
        pricing: "Freemium",
        description:
          "AI storytelling tool that generates narrative-style presentations and lesson walkthroughs from prompts.",
        tags: ["Storytelling", "Presentations", "Narrative"],
        url: "https://tome.app",
        details:
          "Tome creates presentation-like documents that blend text, visuals, and multimedia. Its AI can generate a full narrative lesson from a single sentence prompt, making content creation very fast.",
      },
    ],
  },
  {
    id: "communication",
    title: "Communication & Feedback",
    description: "Tools to help grade writing, detect plagiarism, and give meaningful student feedback.",
    icon: "fas fa-comments",
    color: "#06b6d4",
    tools: [
      {
        name: "Grammarly",
        pricing: "Freemium",
        description:
          "AI writing assistant that helps review and improve student writing with grammar, tone, and clarity suggestions.",
        tags: ["Writing", "Grammar", "Feedback", "Tone"],
        url: "https://www.grammarly.com",
        details:
          "Grammarly helps teachers and students improve writing quality. The free version covers grammar and spelling. Premium adds style, tone, and clarity suggestions. Grammarly for Education offers team licenses for schools.",
      },
      {
        name: "Turnitin",
        pricing: "Paid",
        description:
          "Industry-leading plagiarism checker with AI-generated content detection for academic integrity.",
        tags: ["Plagiarism", "AI Detection", "Academic Integrity"],
        url: "https://www.turnitin.com",
        details:
          "Turnitin is the gold standard for academic integrity. It checks student submissions against billions of web pages and academic papers. Its AI detection tool identifies likely AI-generated content. Requires institutional licensing.",
      },
      {
        name: "Writable",
        pricing: "Paid",
        description:
          "AI writing feedback platform that gives students instant, detailed feedback on their essays and assignments.",
        tags: ["Writing Feedback", "Essays", "Student Writing"],
        url: "https://www.writable.com",
        details:
          "Writable provides AI-powered feedback on student writing aligned to rubrics. Students get immediate guidance on organization, evidence, style, and conventions. Teachers can monitor progress and reduce grading time.",
      },
      {
        name: "Eduaide.ai",
        pricing: "Freemium",
        description:
          "Generates detailed, constructive feedback on student work and helps teachers communicate with stakeholders.",
        tags: ["Feedback", "Communication", "Reports"],
        url: "https://www.eduaide.ai",
        details:
          "Eduaide.ai is an AI teaching assistant with 100+ tools including feedback generators, parent communication drafts, progress report comments, and behavior intervention notes — all tailored to education.",
      },
      {
        name: "Readability Tutor",
        pricing: "Free",
        description:
          "AI reading coach that provides real-time feedback to students as they read aloud, tracking fluency and accuracy.",
        tags: ["Reading", "Fluency", "Literacy", "Free"],
        url: "https://readabilitytutor.com",
        details:
          "Readability Tutor listens to students read aloud and provides instant AI feedback on accuracy and fluency. It tracks progress over time and helps teachers identify students who need reading support.",
      },
    ],
  },
  {
    id: "video",
    title: "Video & Multimedia",
    description: "Create, edit, and enhance educational videos and multimedia content with AI.",
    icon: "fas fa-video",
    color: "#ec4899",
    tools: [
      {
        name: "Synthesia",
        pricing: "Paid",
        description:
          "Creates professional AI avatar teaching videos from text scripts — no camera or studio needed.",
        tags: ["Avatar Videos", "Text-to-Video", "No Camera"],
        url: "https://www.synthesia.io",
        details:
          "Synthesia lets teachers create polished instructional videos using AI avatars that speak from a written script. Supports 120+ languages and 160+ AI presenters. Ideal for flipped classroom content or online courses.",
      },
      {
        name: "Descript",
        pricing: "Freemium",
        description:
          "Edit video and audio by editing the transcript — AI-powered with automatic transcription and filler-word removal.",
        tags: ["Video Editing", "Transcription", "Podcast", "Audio"],
        url: "https://www.descript.com",
        details:
          "Descript is an AI-powered video and podcast editor. You edit your recording like a text document. It auto-removes filler words ('um', 'uh'), generates captions, and lets you overdub your voice with AI cloning.",
      },
      {
        name: "Pictory",
        pricing: "Paid",
        description:
          "Converts lesson scripts or blog posts into short, engaging video lessons with stock footage and captions.",
        tags: ["Text-to-Video", "Short Videos", "Captions"],
        url: "https://pictory.ai",
        details:
          "Pictory converts text content into video automatically, pairing written content with relevant stock footage and AI voiceover. Teachers can turn article summaries, lesson transcripts, or notes into video lessons quickly.",
      },
      {
        name: "Murf AI",
        pricing: "Freemium",
        description:
          "AI voiceover generator with 120+ natural voices to narrate presentations, videos, and e-learning content.",
        tags: ["Voiceover", "Text-to-Speech", "E-learning", "Narration"],
        url: "https://murf.ai",
        details:
          "Murf AI provides high-quality, natural-sounding AI voices in 20+ languages. Teachers can add professional narration to slides and videos without recording themselves. Free plan includes 10 minutes of voice generation.",
      },
      {
        name: "Loom AI",
        pricing: "Freemium",
        description:
          "Records and shares screen/webcam videos with AI-generated summaries, titles, and chapters.",
        tags: ["Screen Recording", "Summaries", "Async Video"],
        url: "https://www.loom.com",
        details:
          "Loom lets teachers record screen and face videos to share with students. AI features auto-generate a video title, summary, and timestamps. Free plan allows up to 25 videos for educators.",
      },
    ],
  },
  {
    id: "personalized",
    title: "Personalized Learning & Tutoring",
    description: "AI-powered tutoring and adaptive learning tools tailored to each student's needs.",
    icon: "fas fa-user-graduate",
    color: "#8b5cf6",
    tools: [
      {
        name: "Khan Academy Khanmigo",
        pricing: "Free",
        description:
          "AI-powered tutor and teaching assistant built on GPT-4 — free for all teachers in the US.",
        tags: ["Tutoring", "Free for Teachers", "GPT-4", "K-12"],
        url: "https://www.khanacademy.org/khan-labs",
        details:
          "Khanmigo is Khan Academy's AI tutor that guides students with Socratic questioning rather than giving direct answers. For teachers, it helps create lesson hooks, write rubrics, and generate discussion questions. Free for teachers.",
      },
      {
        name: "Socratic by Google",
        pricing: "Free",
        description:
          "Free Google app that helps students understand homework by using AI to explain concepts visually.",
        tags: ["Homework Help", "Visual Learning", "Free", "Mobile App"],
        url: "https://socratic.org",
        details:
          "Socratic is a mobile app (iOS and Android) by Google that helps students take photos of homework problems and get step-by-step AI explanations with visuals. Supports Math, Science, History, English, and more.",
      },
      {
        name: "Carnegie Learning",
        pricing: "Paid",
        description:
          "AI-driven adaptive math and literacy curriculum that personalizes the learning path for every student.",
        tags: ["Adaptive Learning", "Math", "Literacy", "Data-Driven"],
        url: "https://www.carnegielearning.com",
        details:
          "Carnegie Learning uses AI (MATHia) to create individualized math tutoring at scale. It adapts to each student's performance, provides hints and explanations, and gives teachers detailed mastery data. Used by thousands of districts.",
      },
      {
        name: "IXL",
        pricing: "Paid",
        description:
          "Comprehensive adaptive practice platform for K-12 covering Math, English, Science, and Social Studies.",
        tags: ["Adaptive Practice", "K-12", "All Subjects", "Analytics"],
        url: "https://www.ixl.com",
        details:
          "IXL's AI continuously adjusts the difficulty of practice questions based on student performance. It provides real-time diagnostic scores and personalized recommendations. Covers 9,000+ skills across all K-12 subjects.",
      },
      {
        name: "Duolingo",
        pricing: "Freemium",
        description:
          "AI-powered language learning app with personalized lessons, speech recognition, and adaptive practice.",
        tags: ["Language Learning", "Speech Recognition", "Adaptive"],
        url: "https://www.duolingo.com",
        details:
          "Duolingo uses AI to personalize language learning paths, identify weaknesses, and practice speaking with speech recognition. Used by millions of students worldwide. The Schools dashboard is free for teachers.",
      },
    ],
  },
  {
    id: "management",
    title: "Classroom Management & Productivity",
    description: "Organize your workflow, transcribe meetings, and boost teacher productivity with AI.",
    icon: "fas fa-tasks",
    color: "#f97316",
    tools: [
      {
        name: "Notion AI",
        pricing: "Freemium",
        description:
          "All-in-one workspace with AI that helps organize lesson plans, meeting notes, curriculum maps, and more.",
        tags: ["Organization", "Notes", "Curriculum Mapping", "Productivity"],
        url: "https://www.notion.so",
        details:
          "Notion AI is built into the Notion workspace. Teachers can use it to draft, summarize, and organize lesson plans, meeting notes, and curriculum documents. The AI can also generate content, brainstorm ideas, and clean up notes instantly.",
      },
      {
        name: "Otter.ai",
        pricing: "Freemium",
        description:
          "Real-time AI transcription for lectures, meetings, and professional development sessions.",
        tags: ["Transcription", "Meetings", "Lectures", "Captions"],
        url: "https://otter.ai",
        details:
          "Otter.ai automatically transcribes spoken audio in real time, generating searchable meeting notes and lecture transcripts. Teachers can use it to document professional development sessions, parent conferences, and team meetings.",
      },
      {
        name: "Brisk Teaching",
        pricing: "Freemium",
        description:
          "Chrome extension that adds AI capabilities directly inside Google Docs, Slides, and Classroom.",
        tags: ["Chrome Extension", "Google Classroom", "In-Browser AI"],
        url: "https://www.briskteaching.com",
        details:
          "Brisk Teaching is a Chrome extension that brings AI tools into your existing Google Workspace. Highlight any text to generate feedback, create quizzes from documents, adjust reading levels, and more — all without leaving your browser.",
      },
      {
        name: "ClassPoint AI",
        pricing: "Freemium",
        description:
          "Generates quiz questions directly from PowerPoint slides and turns any lesson into interactive activities.",
        tags: ["PowerPoint", "Quiz Generation", "Interactive", "Slides"],
        url: "https://www.classpoint.io",
        details:
          "ClassPoint AI is a PowerPoint add-in that uses AI to generate quiz questions from any slide content with one click. It also adds interactive activities (polls, word clouds, drawing) and tracks student responses in real time.",
      },
      {
        name: "Google Gemini",
        pricing: "Free",
        description:
          "Google's AI assistant integrated into Google Workspace — drafts emails, summarizes docs, and assists with planning.",
        tags: ["Google Workspace", "Email Drafting", "Summarization"],
        url: "https://gemini.google.com",
        details:
          "Google Gemini (formerly Bard) is integrated into Gmail, Docs, Drive, and Classroom. It helps teachers draft parent communications, summarize long documents, generate report card comments, and brainstorm lesson ideas.",
      },
    ],
  },
  {
    id: "detection",
    title: "AI Detection Tools",
    description: "Identify AI-generated content and maintain academic integrity in your classroom.",
    icon: "fas fa-shield-alt",
    color: "#ef4444",
    tools: [
      {
        name: "GPTZero",
        pricing: "Freemium",
        description:
          "Detects AI-generated text in student submissions with sentence-level highlighting of suspected AI content.",
        tags: ["AI Detection", "Academic Integrity", "Sentence-Level"],
        url: "https://gptzero.me",
        details:
          "GPTZero was one of the first AI detection tools, built specifically for educators. It analyzes text for 'perplexity' and 'burstiness' patterns typical of AI writing. Shows which sentences are likely AI-generated. Free tier allows up to 5,000 characters per scan.",
      },
      {
        name: "Turnitin AI Detection",
        pricing: "Paid",
        description:
          "Integrated AI writing detection within the trusted Turnitin plagiarism checking platform.",
        tags: ["Plagiarism", "AI Detection", "Institutional"],
        url: "https://www.turnitin.com/solutions/ai-writing",
        details:
          "Turnitin's AI writing detection is built into its existing platform. It provides a percentage score indicating how much of a paper may be AI-generated and highlights specific passages. Requires institutional subscription.",
      },
      {
        name: "Copyleaks",
        pricing: "Freemium",
        description:
          "Combined plagiarism and AI content detection with support for 100+ languages and code detection.",
        tags: ["Plagiarism", "AI Detection", "Multilingual", "Code"],
        url: "https://copyleaks.com",
        details:
          "Copyleaks offers both plagiarism and AI detection in one platform. It supports over 100 languages and can even detect AI-generated code. The LMS integration works with Canvas, Moodle, and Blackboard.",
      },
      {
        name: "Winston AI",
        pricing: "Freemium",
        description:
          "AI content detector with a clean interface offering detailed reports on human vs AI written content.",
        tags: ["AI Detection", "Reports", "Clean Interface"],
        url: "https://gowinston.ai",
        details:
          "Winston AI provides clear percentage-based reports on whether content is AI-generated or human-written. It supports PDF and image uploads via OCR, multiple languages, and generates shareable PDF reports for documentation.",
      },
      {
        name: "Originality.ai",
        pricing: "Paid",
        description:
          "Advanced AI detection and plagiarism checker trusted by content teams and educational institutions.",
        tags: ["AI Detection", "Plagiarism", "Advanced", "Batch Scan"],
        url: "https://originality.ai",
        details:
          "Originality.ai is a pay-per-use detection tool (\$0.01/100 words) with high accuracy rates. It can batch scan multiple documents and tracks whether content was written by humans or generated by GPT-4, Claude, Gemini, and others.",
      },
    ],
  },
];

// ============================================================
//  STATE
// ============================================================
let activeFilter = "all";
let searchQuery = "";

// ============================================================
//  INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  updateStats();
  attachEventListeners();
});

// ============================================================
//  RENDER
// ============================================================
function renderAll() {
  const main = document.getElementById("mainContent");
  main.innerHTML = "";

  let totalVisible = 0;
  let hasResults = false;

  categories.forEach((cat) => {
    const filteredTools = filterTools(cat.tools, cat.id);
    if (filteredTools.length === 0) return;

    hasResults = true;
    totalVisible += filteredTools.length;

    const section = document.createElement("section");
    section.className = "category-section";
    section.dataset.category = cat.id;

    section.innerHTML = `
      <div class="category-header">
        <div class="category-icon" style="background:${cat.color}; --cat-color:${cat.color}">
          <i class="${cat.icon}"></i>
        </div>
        <div class="category-info">
          <h2>${cat.title}</h2>
          <p>${cat.description}</p>
        </div>
        <span class="category-count">${filteredTools.length} tool${filteredTools.length !== 1 ? "s" : ""}</span>
      </div>
      <div class="tools-grid">
        ${filteredTools.map((tool) => renderCard(tool, cat.color)).join("")}
      </div>
    `;

    main.appendChild(section);
  });

  // No results
  const noResults = document.getElementById("noResults");
  if (!hasResults) {
    noResults.classList.remove("hidden");
    main.classList.add("hidden");
  } else {
    noResults.classList.add("hidden");
    main.classList.remove("hidden");
  }

  document.getElementById("filteredCount").textContent = totalVisible;
}

function renderCard(tool, color) {
  const badgeClass = getBadgeClass(tool.pricing);
  const tagsHTML = tool.tags
    .map((t) => `<span class="tool-tag">${t}</span>`)
    .join("");

  return `
    <div class="tool-card" style="--cat-color:${color}">
      <div class="card-top">
        <span class="tool-name">${tool.name}</span>
        <span class="pricing-badge ${badgeClass}">${tool.pricing}</span>
      </div>
      <p class="tool-description">${tool.description}</p>
      <div class="tool-tags">${tagsHTML}</div>
      <div class="card-actions">
        <a href="${tool.url}" target="_blank" rel="noopener noreferrer"
          class="btn-visit" style="background:${color}">
          <i class="fas fa-external-link-alt"></i> Visit Website
        </a>
        <button class="btn-info" title="More Info"
          onclick="openModal('${escapeStr(tool.name)}', '${escapeStr(tool.url)}',
          '${escapeStr(tool.details)}', '${escapeStr(tool.pricing)}',
          '${color}')">
          <i class="fas fa-info-circle"></i>
        </button>
      </div>
    </div>
  `;
}

// ============================================================
//  FILTER LOGIC
// ============================================================
function filterTools(tools, categoryId) {
  return tools.filter((tool) => {
    const matchesCategory =
      activeFilter === "all" || activeFilter === categoryId;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      query === "" ||
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query) ||
      tool.tags.some((t) => t.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });
}

// ============================================================
//  STATS
// ============================================================
function updateStats() {
  const allTools = categories.flatMap((c) => c.tools);
  const freeCount = allTools.filter(
    (t) => t.pricing === "Free" || t.pricing === "Freemium"
  ).length;

  document.getElementById("totalTools").textContent = allTools.length;
  document.getElementById("freeTools").textContent = freeCount;
  document.getElementById("filteredCount").textContent = allTools.length;
}

// ============================================================
//  EVENT LISTENERS
// ============================================================
function attachEventListeners() {
  // Filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) =>
        b.classList.remove("active")
      );
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderAll();
    });
  });

  // Search input
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearch");

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim();
    clearBtn.style.display = searchQuery ? "flex" : "none";
    renderAll();
  });

  // Clear search
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearBtn.style.display = "none";
    renderAll();
  });

  // Reset button (no results)
  document.getElementById("resetBtn").addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    activeFilter = "all";
    clearBtn.style.display = "none";
    document.querySelectorAll(".filter-btn").forEach((b) =>
      b.classList.remove("active")
    );
    document.querySelector('[data-filter="all"]').classList.add("active");
    renderAll();
  });

  // Back to top
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 300);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Modal close on overlay click
  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });

  // Keyboard: Escape to close modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// ============================================================
//  MODAL
// ============================================================
function openModal(name, url, details, pricing, color) {
  const overlay = document.getElementById("modalOverlay");
  const modal = overlay.querySelector(".modal");

  modal.style.borderTopColor = color;
  document.getElementById("modalTitle").textContent = name;
  document.getElementById("modalPricing").textContent = pricing;
  document.getElementById("modalDetails").textContent = details;
  document.getElementById("modalUrl").href = url;
  document.getElementById("modalUrl").textContent = url;
  document.getElementById("modalVisitBtn").href = url;
  document.getElementById("modalVisitBtn").style.background = color;

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

// ============================================================
//  HELPERS
// ============================================================
function getBadgeClass(pricing) {
  if (pricing === "Free") return "badge-free";
  if (pricing === "Paid") return "badge-paid";
  return "badge-freemium";
}

function escapeStr(str) {
  return str
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/\n/g, " ");
}