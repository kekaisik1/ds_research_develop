export const topics = [
    {
        id: 1,
        title: "ML / Data Science Fundamentals",
        goal: "Solid ML intuition + core concepts (supervised learning, evaluation, overfitting, linear models, trees, etc.)",
        learningPath: "mlcourse.ai → CS181 textbook (selected chapters) → Mohri when you want theory",
        levels: {
            junior: [
                {
                    url: "https://mlcourse.ai/",
                    title: "mlcourse.ai",
                    description: "Very practical, great first structured ML course"
                },
                {
                    url: "https://education.yandex.ru/handbook/ml",
                    title: "Yandex ML Handbook",
                    description: "Concise reference-style explanations",
                    tag: "RU"
                },
                {
                    url: "https://habr.com/ru/company/ods/blog/322076/",
                    title: "ODS Overview",
                    description: "Overview / entry context",
                    tag: "RU"
                }
            ],
            middle: [
                {
                    url: "https://github.com/harvard-ml-courses/cs181-textbook/blob/master/Textbook.pdf",
                    title: "CS181 Textbook",
                    description: "Deeper 'real course' depth, good rigor"
                },
                {
                    url: "https://habr.com/ru/company/ods/blog/323890/",
                    title: "Linear Models Focus",
                    description: "Linear models deep dive",
                    tag: "RU"
                }
            ],
            research: [
                {
                    url: "https://cs.nyu.edu/~mohri/mlbook/",
                    title: "Foundations of ML (Mohri)",
                    description: "More formal, theory-leaning textbook"
                }
            ]
        }
    },
    {
        id: 2,
        title: "Math for ML",
        goal: "Become dangerous with matrices, optimization-ish thinking, and 'why it works'.",
        learningPath: "MIT 18.065 → then skim/use 2310.20360 as a 'math reference manual' while learning DL",
        levels: {
            junior: [
                {
                    url: "https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/",
                    title: "MIT 18.065 Matrix Methods",
                    description: "Extremely useful linear algebra in ML context"
                }
            ],
            middle: [
                {
                    url: "https://arxiv.org/abs/2310.20360",
                    title: "Mathematical Intro to Deep Learning",
                    description: "More comprehensive, heavier mathematical treatment"
                }
            ],
            research: [
                {
                    url: "https://arxiv.org/abs/2502.15476",
                    title: "Advanced Theory Direction",
                    description: "Niche/advanced theory (very optional unless you like deep math)"
                }
            ]
        }
    },
    {
        id: 3,
        title: "Deep Learning",
        goal: "Neural nets, CNNs/RNNs/Transformers basics, training tricks, regularization, representation learning.",
        learningPath: "fast.ai (build intuition + results) → UVA DLC (build understanding) → UDLBook exercises (build depth)",
        levels: {
            junior: [
                {
                    url: "https://course.fast.ai/",
                    title: "fast.ai",
                    description: "Fastest route to practical DL skill"
                },
                {
                    url: "https://uvadlc-notebooks.readthedocs.io/en/latest/",
                    title: "UVA DLC Notebooks",
                    description: "Structured, clean explanations"
                },
                {
                    url: "https://github.com/phlippe/uvadlc_notebooks",
                    title: "UVA DLC GitHub",
                    description: "Same content in repo form"
                }
            ],
            middle: [
                {
                    url: "https://csc413-2020.github.io/",
                    title: "CSC413",
                    description: "University-style DL course depth"
                },
                {
                    url: "https://udlbook.github.io/udlbook/",
                    title: "Understanding Deep Learning",
                    description: "Style exercises/materials for deeper understanding"
                }
            ],
            research: [
                {
                    url: "https://udlbook.github.io/udlbook/",
                    title: "UDLBook Exercises",
                    description: "Implement, tweak, ablate, write notes as 'research ramp'"
                }
            ]
        }
    },
    {
        id: 4,
        title: "Reinforcement Learning + RLHF",
        goal: "RL basics + modern policy optimization + preference-based learning / RLHF entry.",
        learningPath: "Practical_RL → PPO/GRPO blog → Stanford MLHP",
        levels: {
            junior: [
                {
                    url: "https://github.com/yandexdataschool/Practical_RL",
                    title: "Practical RL",
                    description: "Practical RL, solid start"
                },
                {
                    url: "https://yugeten.github.io/posts/2025/01/ppogrpo/",
                    title: "PPO/GRPO Overview",
                    description: "Readable, modern-ish overview of policy optimization"
                }
            ],
            middle: [
                {
                    url: "https://ai.stanford.edu/~sttruong/mlhp/",
                    title: "ML from Human Preferences",
                    description: "Clean intro to the RLHF mindset"
                }
            ],
            research: [
                {
                    url: "https://github.com/yandexdataschool/Practical_RL",
                    title: "Implement PPO from scratch",
                    description: "Combine: implement PPO from scratch + reproduce small preference modeling experiments"
                }
            ]
        }
    },
    {
        id: 5,
        title: "LLMs & Transformers",
        goal: "Understand transformers deeply, train tiny LMs, then learn post-training (SFT/LoRA/DPO), tokenizers, quantization.",
        learningPath: "Brandon Rohrer → Annotated Transformer → minimalGPT → minimind → tokenizer gotchas + QLoRA → CS336 → distillation",
        levels: {
            junior: [
                {
                    url: "https://www.brandonrohrer.com/transformers",
                    title: "Brandon Rohrer Transformers",
                    description: "Simplest conceptual intro"
                },
                {
                    url: "https://nlp.seas.harvard.edu/annotated-transformer/",
                    title: "Annotated Transformer",
                    description: "Classic 'read code + understand'"
                },
                {
                    url: "https://github.com/harvardnlp/annotated-transformer/",
                    title: "Annotated Transformer GitHub",
                    description: "Same, code form"
                },
                {
                    url: "https://github.com/jingyaogong/minimind/blob/master/README_en.md",
                    title: "minimind",
                    description: "End-to-end tiny LM pipeline (pretrain → SFT → LoRA → DPO)"
                }
            ],
            middle: [
                {
                    url: "https://www.k-a.in/minimalGPT.html",
                    title: "minimalGPT",
                    description: "Minimal GPT implementation path"
                },
                {
                    url: "https://huggingface.co/blog/qgallouedec/gotchas-in-tokenizer-behavior",
                    title: "Tokenizer Gotchas",
                    description: "Important tokenizer gotchas (practical pain point)"
                },
                {
                    url: "https://manalelaidouni.github.io/4Bit-Quantization-Models-QLoRa.html",
                    title: "QLoRA Quantization",
                    description: "Practical quantization / QLoRA guide"
                },
                {
                    url: "https://github.com/aburkov/theLMbook/tree/main",
                    title: "The LM Book",
                    description: "LLM book-style material"
                },
                {
                    url: "https://sebastianraschka.com/blog/2024/understanding-multimodal-llms.html",
                    title: "Multimodal LLMs",
                    description: "Good 'modern transformer ecosystem' reading"
                },
                {
                    url: "https://trite-song-d6a.notion.site/LLMs-1-Week-8-1660af77bef380039facddb7502c2ef1",
                    title: "LLMs Weekly Plan",
                    description: "Structured weekly plan notes (good for pacing)"
                }
            ],
            research: [
                {
                    url: "https://stanford-cs336.github.io/spring2025/",
                    title: "Stanford CS336",
                    description: "Serious 'LM from scratch' Stanford course"
                },
                {
                    url: "https://youtube.com/watch?v=Rvppog1HZJY",
                    title: "CS336 Lecture",
                    description: "Companion lecture video"
                },
                {
                    url: "https://drive.google.com/file/d/1xMohjQcTmQuUd_OiZ3hB1r47WB1WM3Am/view",
                    title: "Post-training Distillation",
                    description: "Post-training distillation slides (advanced topic)"
                },
                {
                    url: "https://arxiv.org/abs/2502.17814",
                    title: "LLMs for Statisticians",
                    description: "LLMs overview for statisticians (conceptual + positioning)"
                }
            ]
        }
    },
    {
        id: 6,
        title: "Scaling & Distributed Training",
        goal: "Data/tensor/pipeline parallel mental models + practical 'how people actually scale training'.",
        learningPath: "Ultrascale playbook → Picotron → JAX scaling book",
        levels: {
            junior: [
                {
                    url: "https://huggingface.co/spaces/nanotron/ultrascale-playbook",
                    title: "Ultrascale Playbook",
                    description: "Very readable 'playbook' style guide"
                }
            ],
            middle: [
                {
                    url: "https://github.com/huggingface/picotron",
                    title: "Picotron",
                    description: "Educational implementations of parallelisms"
                },
                {
                    url: "https://jax-ml.github.io/scaling-book/",
                    title: "JAX Scaling Book",
                    description: "Scaling in a structured book form"
                }
            ],
            research: [
                {
                    url: "https://github.com/huggingface/picotron",
                    title: "Implement Parallelism",
                    description: "Implement a parallelism variant, measure throughput/memory, compare configs"
                }
            ]
        }
    },
    {
        id: 7,
        title: "Agents",
        goal: "Tools, planning, memory, evaluation, and 'ship an agent that doesn't hallucinate itself to death'.",
        learningPath: "HF Agents course → Pearls Lab course → build one agent + add eval",
        levels: {
            junior: [
                {
                    url: "https://huggingface.co/agents-course",
                    title: "HuggingFace Agents Course",
                    description: "Very accessible entry point"
                }
            ],
            middle: [
                {
                    url: "https://pearls-lab.github.io/ai-agents-course/index.html",
                    title: "Pearls Lab AI Agents",
                    description: "More academic / structured approach"
                }
            ],
            research: [
                {
                    url: "https://huggingface.co/agents-course",
                    title: "Build & Evaluate Agents",
                    description: "Build + evaluate agents (task suites, failure modes, tool reliability)"
                }
            ]
        }
    },
    {
        id: 8,
        title: "Computer Vision & VLMs",
        goal: "Modern CV stack + multimodal models quickly.",
        learningPath: "Roboflow notebooks → VLMs zero-to-hero",
        levels: {
            junior: [
                {
                    url: "https://github.com/roboflow/notebooks",
                    title: "Roboflow Notebooks",
                    description: "Lots of hands-on CV tasks + modern models"
                }
            ],
            middle: [
                {
                    url: "https://github.com/SkalskiP/vlms-zero-to-hero",
                    title: "VLMs Zero to Hero",
                    description: "Focused VLM learning track"
                }
            ],
            research: [
                {
                    url: "https://github.com/SkalskiP/vlms-zero-to-hero",
                    title: "Model Family Deep Dive",
                    description: "Pick one model family (SAM/YOLO/VLM) and do ablations + dataset variations"
                }
            ]
        }
    },
    {
        id: 9,
        title: "Diffusion / Generative",
        goal: "Understand diffusion + implement minimal versions.",
        learningPath: "minDiffusion → MIT lecture notes → MIT hub",
        levels: {
            junior: [
                {
                    url: "https://github.com/cloneofsimo/minDiffusion",
                    title: "minDiffusion",
                    description: "Minimal code to understand mechanics"
                }
            ],
            middle: [
                {
                    url: "https://diffusion.csail.mit.edu/docs/lecture-notes.pdf",
                    title: "MIT Diffusion Lecture Notes",
                    description: "Structured notes on diffusion"
                }
            ],
            research: [
                {
                    url: "https://diffusion.csail.mit.edu/",
                    title: "MIT Diffusion Course Hub",
                    description: "Course hub for broader coverage and deeper dives"
                }
            ]
        }
    },
    {
        id: 10,
        title: "Engineering / Systems",
        goal: "Become strong at 'building real things': systems design + database internals + simulation mindset.",
        learningPath: "DB tutorial → System design 101 → simulation repo",
        levels: {
            junior: [
                {
                    url: "https://cstack.github.io/db_tutorial/",
                    title: "Build a Database",
                    description: "Build a simple database (great taste-builder)"
                },
                {
                    url: "https://github.com/ByteByteGoHq/system-design-101",
                    title: "System Design 101",
                    description: "System design patterns and thinking"
                }
            ],
            middle: [
                {
                    url: "https://github.com/Ceyron/machine-learning-and-simulation/tree/main",
                    title: "ML + Simulation",
                    description: "ML + simulation-style projects"
                }
            ],
            research: [
                {
                    url: "https://github.com/ByteByteGoHq/system-design-101",
                    title: "ML/LLM Infrastructure",
                    description: "Apply system design to ML/LLM infra: storage, queues, eval pipelines, latency"
                }
            ]
        }
    },
    {
        id: 11,
        title: "Resource Hubs & Blogs",
        goal: "Stay current and find good materials fast.",
        learningPath: "GenAI Handbook → Vitaly's list → MLabonne as your main 'deep blog'",
        levels: {
            junior: [
                {
                    url: "https://genai-handbook.github.io/",
                    title: "GenAI Handbook",
                    description: "Broad roadmap, easy navigation"
                },
                {
                    url: "https://github.com/socalledvitaly/usefull_links_for_ML",
                    title: "Vitaly's ML Links",
                    description: "Curated links (good for quick jumping)"
                }
            ],
            middle: [
                {
                    url: "https://mlabonne.github.io/blog/",
                    title: "MLabonne Blog",
                    description: "Strong technical blog (LLMs, GNNs, optimization, etc.)"
                },
                {
                    url: "https://www.mercity.ai/blog",
                    title: "Mercity AI Blog",
                    description: "General ML content feed"
                }
            ],
            research: [
                {
                    url: "https://mlabonne.github.io/blog/",
                    title: "Use as Feeds",
                    description: "Use these as 'feeds', but only go deep when you have a project forcing depth"
                }
            ]
        }
    },
    {
        id: 12,
        title: "Interviews / Career",
        goal: "Understand real hiring loops, expectations, and how candidates position themselves.",
        learningPath: "Just read it once end-to-end, then extract a checklist of what you're missing",
        levels: {
            junior: [
                {
                    url: "https://mimansajaiswal.github.io/posts/llm-ml-job-interviews-fall-2024-process/",
                    title: "LLM/ML Job Interviews Guide",
                    description: "Complete breakdown of ML job interview process (Fall 2024)"
                }
            ],
            middle: [],
            research: []
        }
    },
    {
        id: 13,
        title: "Philosophy of Intelligence",
        goal: "Perspective, taste, and long-form thinking about what intelligence really is.",
        learningPath: "Read when you want perspective, not practical skills",
        levels: {
            junior: [
                {
                    url: "https://whatisintelligence.antikythera.org/",
                    title: "What Is Intelligence?",
                    description: "Long-form exploration of intelligence concepts"
                }
            ],
            middle: [],
            research: []
        }
    }
];

export const getStats = () => {
    let totalResources = 0;
    topics.forEach(topic => {
        totalResources += topic.levels.junior.length;
        totalResources += topic.levels.middle.length;
        totalResources += topic.levels.research.length;
    });
    return {
        topics: topics.length,
        resources: totalResources
    };
};
