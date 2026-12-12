export const person = {
  name: "Yuhan Fu",
  chineseName: "符宇涵",
  institution: "Tsinghua University",
  email: "fuyh23@mails.tsinghua.edu.cn",
  github: "https://github.com/mondedeRex",
  interests: "Multi-agent systems and language models",
  bio: "I’m an undergraduate at Tsinghua University, where I’ll begin my Ph.D. in fall 2027.",
  focus: "I study how AI agents interact and how language models respond to people. My recent work looks at how sponsored content changes an answer and whether readers find it useful.",
};

export const papers = [
  {
    id: "pricing",
    title: "Evaluating and Pricing Advertisements in AI-Generated Responses",
    authors: ["John L. Turner-Smith", "Zimeng Huang", "Yuhan Fu", "Yihang Zhang", "Tonghan Wang"],
    equal: ["Zimeng Huang", "Yuhan Fu"],
    venue: "AAAI 2027",
    arxiv: "2607.27686",
    category: "cs.AI",
    key: "turnersmith2026evaluating",
    summary: "We simulate how readers decide whether to click an ad, then use those estimates to set prices that encourage truthful bids. Our evaluator matched human preferences in 86% of pairwise comparisons.",
  },
  {
    id: "pila",
    title: "PILA: Plug-and-Play Insertion for LLM-native Advertising",
    authors: ["Zhaowei Zhang", "Yuhan Fu", "Yihang Zhang", "Xiaohan Liu", "Ceyao Zhang", "Xiaoyuan Zhang", "Yipeng Kang", "Tonghan Wang", "Yaodong Yang"],
    equal: ["Zhaowei Zhang", "Yuhan Fu"],
    venue: "Preprint · 2026",
    arxiv: "2607.25590",
    category: "cs.CL",
    key: "zhang2026pila",
    summary: "PILA rewrites an existing answer to include sponsored content. It lets developers adjust how prominent the ad is without changing the language model or the workflow that produced the answer.",
  },
];

export function bibtex(paper: (typeof papers)[number]) {
  return `@misc{${paper.key},
  title = {{${paper.title}}},
  author = {${paper.authors.join(" and ")}},
  year = {2026},
  eprint = {${paper.arxiv}},
  archivePrefix = {arXiv},
  primaryClass = {${paper.category}},
  url = {https://arxiv.org/abs/${paper.arxiv}}
}`;
}
