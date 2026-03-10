export const classNames = [
  // Layout
  { id: "pageWrapper",     classes: "min-h-screen text-gray-100 font-sans flex" },
  { id: "mainContent",     classes: "flex-1 min-h-screen min-w-0 overflow-x-hidden" },

  // Content area — fluid padding via CSS class
  { id: "contentArea",     classes: "content-wrap" },

  // Hero / Topic Header
  { id: "topicHero",       classes: "mb-8 pb-6 sm:mb-12 sm:pb-10 border-b border-[#1e2d3d]" },
  { id: "topicHeroTag",    classes: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono mb-4 text-xs sm:text-sm" },
  { id: "topicHeroTitle",  classes: "text-4xl font-black text-white mb-3 leading-tight" },
  { id: "topicHeroDesc",   classes: "text-gray-300 text-lg leading-relaxed max-w-2xl" },

  // Section cards
  { id: "sectionCard",     classes: "mb-5 sm:mb-8 bg-[#0d1117] border border-[#1e2d3d] rounded-2xl overflow-hidden shadow-xl" },
  { id: "sectionHeader",   classes: "section-header border-b border-[#1e2d3d] flex items-center gap-3" },
  { id: "sectionHeaderIcon", classes: "text-xl sm:text-2xl flex-shrink-0" },
  { id: "sectionTitle",    classes: "text-base sm:text-lg font-bold text-white font-mono leading-snug" },
  { id: "sectionBody",     classes: "section-body" },

  // Definition items
  { id: "definitionGrid",  classes: "definition-grid" },
  { id: "definitionItem",  classes: "bg-[#0a0e1a] rounded-xl p-3 sm:p-5 border border-[#1e2d3d] hover:border-cyan-500/40 transition-all duration-200 shadow-md" },
  { id: "definitionName",  classes: "text-cyan-200 font-bold font-mono text-sm sm:text-base mb-1 sm:mb-2" },
  { id: "definitionDesc",  classes: "text-gray-300 text-sm sm:text-base leading-relaxed mb-3" },

  // Code blocks
  { id: "codeBlock",       classes: "bg-[#010409] rounded-xl border border-[#1e2d3d] overflow-hidden mt-3" },
  { id: "codeBlockHeader", classes: "flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-3 border-b border-[#1e2d3d] bg-[#0d1117]" },
  { id: "codeBlockDot1",   classes: "w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-red-500/80 flex-shrink-0" },
  { id: "codeBlockDot2",   classes: "w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-yellow-500/80 flex-shrink-0" },
  { id: "codeBlockDot3",   classes: "w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-green-500/80 flex-shrink-0" },
  { id: "codeBlockLang",   classes: "ml-auto text-xs text-gray-400 font-mono" },
  { id: "codeBlockPre",    classes: "code-pre font-mono text-green-300 leading-relaxed" },

  // Challenge items
  { id: "challengeItem",   classes: "challenge-item bg-[#0a0e1a] rounded-xl border border-[#1e2d3d] hover:border-yellow-500/40 transition-all" },
  { id: "challengeNum",    classes: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-200 text-xs font-bold font-mono mb-3" },
  { id: "challengeQ",      classes: "text-gray-200 text-sm sm:text-base font-medium mb-3" },
  { id: "challengeToggle", classes: "text-xs sm:text-sm font-mono text-cyan-300 hover:text-cyan-200 cursor-pointer flex items-center gap-1 transition-colors" },

  // Table
  { id: "tableWrapper",    classes: "overflow-x-auto rounded-xl border border-[#1e2d3d] -webkit-overflow-scrolling-touch" },
  { id: "table",           classes: "w-full" },
  { id: "tableThead",      classes: "bg-[#0d1117] border-b border-[#1e2d3d]" },
  { id: "tableTh",         classes: "px-3 sm:px-5 py-3 sm:py-4 text-left font-bold text-cyan-300 font-mono uppercase tracking-wider text-xs" },
  { id: "tableTr",         classes: "border-b border-[#1e2d3d] hover:bg-white/5 transition-colors" },
  { id: "tableTd",         classes: "px-3 sm:px-5 py-3 sm:py-4 text-gray-200 text-sm leading-relaxed" },
  { id: "tableTdCode",     classes: "px-3 sm:px-5 py-3 sm:py-4 text-cyan-200 font-mono text-xs sm:text-sm" },

  // Pills
  { id: "pillGrid",        classes: "flex flex-wrap gap-2 mt-3" },
  { id: "pill",            classes: "px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full text-xs sm:text-sm text-purple-200 font-mono" },

  // CRUD section
  { id: "crudGrid",        classes: "crud-grid" },
  { id: "crudCard",        classes: "bg-[#0a0e1a] rounded-xl border border-[#1e2d3d] p-3 sm:p-5" },
  { id: "crudLabel",       classes: "text-xs font-bold font-mono uppercase tracking-wider mb-3" },
  { id: "crudCreate",      classes: "text-green-300" },
  { id: "crudRead",        classes: "text-blue-300" },
  { id: "crudUpdate",      classes: "text-yellow-300" },
  { id: "crudDelete",      classes: "text-red-300" },

  // Mobile
  { id: "mobileOverlay",   classes: "fixed inset-0 bg-black/70 z-30 md:hidden" },
  { id: "hamburger",       classes: "fixed top-3 right-3 z-50 p-2 bg-[#0d1117] border border-[#1e2d3d] rounded-xl text-gray-300 hover:text-white shadow-lg" },

  // Tags
  { id: "tag",             classes: "inline-flex px-2 sm:px-3 py-0.5 sm:py-1 bg-cyan-500/10 border border-cyan-500/30 rounded text-cyan-200 text-xs sm:text-sm font-mono" },
  { id: "tagGreen",        classes: "inline-flex px-2 sm:px-3 py-0.5 sm:py-1 bg-green-500/10 border border-green-500/30 rounded text-green-200 text-xs sm:text-sm font-mono" },
  { id: "tagOrange",       classes: "inline-flex px-2 sm:px-3 py-0.5 sm:py-1 bg-orange-500/10 border border-orange-500/30 rounded text-orange-200 text-xs sm:text-sm font-mono" },
];

export const cn = (id) => classNames.find((c) => c.id === id)?.classes || "";
