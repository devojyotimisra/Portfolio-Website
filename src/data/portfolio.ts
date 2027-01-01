export type ProjectCategory = "research" | "ml" | "systems"

export interface ProjectMetric {
  label: string
  value: string
  detail?: string
}

export interface ProjectSection {
  heading: string
  body: string[]
  bullets?: string[]
}

export interface ProjectLink {
  label: string
  href: string
  kind: "github" | "demo" | "kaggle" | "huggingface" | "email"
}

export interface PipelineStage {
  kind: string
  label: string
  choice: string
  tradeoff: string
  outcome: string
}

export interface DecisionDiffEntry {
  area: string
  before: string
  after: string
}

export interface ProjectItem {
  slug: string
  category: ProjectCategory
  eyebrow: string
  title: string
  shortDescription: string
  badge?: string
  role: string
  team: string
  timeline: string
  tags: string[]
  status?: "public" | "preprint"
  metrics: ProjectMetric[]
  pipeline: PipelineStage[]
  diffs: DecisionDiffEntry[]
  sections: ProjectSection[]
  links: ProjectLink[]
  visualType:
    "cardiac" | "soil" | "mashnet" | "pronet" | "pramaandarshi" | "nyaayveer"
}

export const RESUME_URL =
  "https://drive.google.com/file/d/1oSzIdWB5rNBwlXV8cBsKKlzszPhiWAgN"

export const PROFILE = {
  name: "Devojyoti Misra",
  firstName: "Devojyoti",
  role: "ML/AI Engineer & Researcher",
  location: "Durgapur, West Bengal, India",
  email: "devojyotimisra1@gmail.com",
  phone: "+91 8945999379",
  website: "https://devojyotimisra.tech",
  heroHeadline: "Real-time vision, generative models, and offline AI systems.",
  heroSubtitle:
    "Final-year CS and Data Science undergraduate at The University of Burdwan and IIT Madras. Research intern across HTIC (IIT Madras) and IIT (BHU) Varanasi.",
  aboutParagraphs: [
    "I am pursuing two concurrent undergraduate degrees: a B.E. (Hons) in Computer Science at The University of Burdwan (9.44/10 CGPA, Departmental Rank 2) alongside a B.S. in Data Science and Applications with a minor in Cloud Computing for AI at IIT Madras (9.47/10 CGPA). Most of my work sits where rigorous deep learning meets constrained, real-world deployment.",
    "Outside research labs, I have solved 450+ problems on LeetCode (top 6.9% globally, 200-day badge), mentored 60+ undergraduates as a Python Buddy at IIT Madras, and reached the Smart India Hackathon 2024 Grand Finale. Off the keyboard, I sing, play guitar, harmonium, and ukulele, and prototype ESP32 hardware.",
  ],
  socials: {
    github: "https://github.com/devojyotimisra",
    linkedin: "https://www.linkedin.com/in/devojyotimisra",
    huggingface: "https://huggingface.co/devojyotimisra",
    leetcode: "https://leetcode.com/u/9WLN0gF8PglzuLRCtyMe",
    iitm: "https://ds.study.iitm.ac.in/student/24F1002239",
  },
}

export const HERO_SNAPSHOT = [
  {
    label: "Studying",
    value: "Dual undergrad in CS (Burdwan) and Data Science (IIT Madras)",
  },
  {
    label: "Researching",
    value:
      "Cardiac thermal vision and soil health AI with a paper and patent underway",
  },
  {
    label: "Mentoring",
    value: "Guided 60+ IIT Madras students through Python and DSA",
  },
  {
    label: "After hours",
    value: "Vocals, acoustic guitar, harmonium, ukulele, and ESP32 builds",
  },
]

export const EDUCATION = [
  {
    period: "2024 to Current",
    degree: "B.S. Data Science & Applications",
    minor: "Minor in Cloud Computing for AI",
    institution: "IIT Madras",
    fullInstitution: "Indian Institute of Technology Madras",
    score: "9.47 / 10 CGPA",
    credits: "142 credits, Best Term Project in MAD 1 and DLGenAI",
  },
  {
    period: "2023 to Current",
    degree: "B.E. (Hons) Computer Science & Eng.",
    institution: "Univ. of Burdwan",
    fullInstitution:
      "University Institute of Technology, The University of Burdwan",
    score: "9.44 / 10 CGPA",
    credits: "180 credits, Dept. Rank 2 across 5 semesters (9.4+ SGPA)",
  },
  {
    period: "2020 to 2022",
    degree: "AISSCE (Class 12)",
    institution: "Hem Sheela Model School",
    fullInstitution: "Hem Sheela Model School, Durgapur",
    score: "90%",
    credits: "Computer Science, Math, Physics, Chemistry, English",
  },
  {
    period: "2019 to 2020",
    degree: "ICSE (Class 10)",
    institution: "St. Xavier's School",
    fullInstitution: "St. Xavier's School, Durgapur",
    score: "93%",
    credits: "Computer Applications, Mathematics, Science, English",
  },
]

export const EXPERIENCE = [
  {
    period: "May to Jul 2026",
    role: "Research Intern",
    org: "HTIC, IIT Madras Research Park",
    mode: "On-site, Chennai",
    summary:
      "Built a 10,000+ frame ex vivo heart infrared segmentation dataset and dual-stream PyQt6 dashboard cutting latency from 85 ms to 9.4 ms.",
    tags: ["YOLOv26n", "PyQt6", "Thermal CV"],
    highlights: [
      "Built an annotated dataset of 10,000+ ex vivo heart thermal video frames from scratch using a semi-supervised workflow under weak tissue boundaries, heat drift, and continuous organ motion.",
      "Evaluated U-Net, Segment Anything Model (SAM), and YOLOv26n, fine-tuning YOLOv26n instance segmentation with an EMA tracker to achieve 96.7% mIoU and 100% cardiac ROI lock.",
      "Engineered an OCR-driven temperature mapping pipeline (256-entry LUT) extracting 30+ thermal and GLCM metrics per frame for Organ Viability Index (OVI), running inside a multi-threaded PyQt6 dashboard at 30+ FPS (85 ms down to 9.4 ms).",
    ],
  },
  {
    period: "Oct 2025 to Present",
    role: "Research Intern",
    org: "IIT (BHU) Varanasi",
    mode: "Remote, Dept. of CSE",
    summary:
      "Engineered a dual-pathway Attention CNN cGAN and LSTM pipeline over 13B+ OpenLandMap tuples with a peak R² of 0.98. Co-authoring 1 paper and 1 Indian patent.",
    tags: ["cGAN + LSTM", "PyTorch", "Geospatial"],
    highlights: [
      "Engineered a dual-pathway Attention CNN cGAN and LSTM pipeline with a 64-dim latent space over 13B+ geospatial tuples from OpenLandMap archives, reaching a peak R² of 0.98.",
      "Designed a custom 3-objective PyTorch hybrid loss (Statistical Moment Loss) preserving statistical variance across 8 soil targets and eliminating mode collapse on rare extreme values.",
      "Scaled a 2-stage predictive pipeline across 16,000 spatial mapping units into a 0 to 100 Soil Health Index connected to a full-stack web interface. Actively co-authoring 1 research paper and preparing 1 Indian patent filing.",
    ],
  },
  {
    period: "Jan to Apr 2026",
    role: "Python Buddy Mentor",
    org: "IIT Madras",
    mode: "Remote, BS Data Science",
    summary:
      "Mentored 60+ undergraduates on advanced Python and DSA, resolving 300+ technical queries and debugging 200+ student scripts.",
    tags: ["Mentoring", "DSA", "Python"],
    highlights: [
      "Mentored 60+ undergraduate students in advanced Python programming over 4 months, resolving 300+ technical queries centered on data structures and algorithms.",
      "Reviewed and debugged 200+ student scripts, catching subtle edge-case failures and optimizing core computational logic across diverse problem approaches.",
      "Authored 50+ technical slides and led 30+ live interactive coding and algorithmic walkthrough sessions.",
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    slug: "cardiac-thermal-vision",
    category: "research",
    eyebrow: "HTIC, IIT Madras · 2026",
    badge: "Research Lab",
    title: "Cardiac thermal vision",
    shortDescription:
      "Real-time YOLOv26n instance segmentation, OCR temperature mapping, and a dual-stream PyQt6 dashboard cutting latency from 85 ms to 9.4 ms.",
    role: "Research Intern (On-site)",
    team: "Supervised by Dr. Nabeel PM and Dr. Priyanka NP",
    timeline: "May 2026 to Jul 2026",
    tags: ["YOLOv26n", "PyTorch", "EMA Tracker", "PyQt6", "GLCM", "OCR"],
    status: "public",
    metrics: [
      {
        label: "Segmentation mIoU",
        value: "96.7%",
        detail: "10,000+ thermal frames",
      },
      { label: "Frame Latency", value: "9.4 ms", detail: "Down from >85 ms" },
      { label: "ROI Lock", value: "100%", detail: "EMA temporal smoothing" },
      { label: "Throughput", value: "30+ FPS", detail: "2 concurrent streams" },
    ],
    pipeline: [
      {
        kind: "Data",
        label: "Semi-supervised IR dataset",
        choice:
          "Built 10,000+ annotated ex vivo heart thermal frames from scratch.",
        tradeoff:
          "Manual labeling alone was slow under weak tissue boundaries and continuous heat drift.",
        outcome: "Clean training corpus handling motion and cooling shifts.",
      },
      {
        kind: "Model",
        label: "YOLOv26n + EMA tracker",
        choice:
          "Fine-tuned YOLOv26n instance segmentation paired with an Exponential Moving Average tracker.",
        tradeoff:
          "Benchmarked against U-Net and Segment Anything Model (SAM) where temporal flicker and speed fell short for dual-stream feeds.",
        outcome: "96.7% mIoU and 100% cardiac ROI lock across 10,000+ frames.",
      },
      {
        kind: "Telemetry",
        label: "OCR + 256-entry LUT",
        choice:
          "OCR-calibrated temperature mapping backed by a 256-entry lookup table and GLCM features.",
        tradeoff:
          "Raw colormap pixels cannot yield reliable Celsius gradients directly without scale recovery.",
        outcome:
          "30+ thermal and texture metrics feeding the Organ Viability Index.",
      },
      {
        kind: "Runtime",
        label: "Multi-threaded PyQt6 UI",
        choice:
          "Asynchronous I/O and multiprocessing across two concurrent video streams.",
        tradeoff:
          "Single-threaded inference blocked the clinical interface past 85 ms per frame.",
        outcome: "Latency cut from over 85 ms to 9.4 ms at 30+ FPS.",
      },
    ],
    diffs: [
      {
        area: "Architecture",
        before: "U-Net / Segment Anything Model (SAM)",
        after: "Fine-tuned YOLOv26n + EMA tracker",
      },
      {
        area: "Temporal lock",
        before: "Frame-by-frame flicker on weak IR boundaries",
        after: "100% cardiac ROI lock across 10,000+ frames",
      },
      {
        area: "Temperature",
        before: "Raw uncalibrated thermal colormap pixels",
        after: "OCR calibration + 256-entry LUT (30+ metrics)",
      },
      {
        area: "Latency",
        before: "Over 85 ms per frame",
        after: "9.4 ms per frame at 30+ FPS (2 concurrent streams)",
      },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "Evaluating ex vivo heart viability from infrared video introduces hard visual failure modes: weak tissue boundaries against cooling perfusion trays, progressive heat drift across recordings, and continuous organ motion.",
          "Clinical operators needed real-time per-frame thermal telemetry and an Organ Viability Index (OVI) across two simultaneous video feeds without stalling the UI thread.",
        ],
      },
      {
        heading: "Dataset & model iteration",
        body: [
          "Constructed an annotated dataset of 10,000+ thermal video frames from scratch using a semi-supervised labeling workflow, then benchmarked three segmentation architectures: U-Net, Segment Anything Model (SAM), and YOLOv26n.",
          "Fine-tuning YOLOv26n instance segmentation paired with an Exponential Moving Average (EMA) tracker eliminated flicker and held 100% cardiac ROI lock across the full 10,000+ frame corpus at 96.7% mIoU. I also proposed a paired RGB and infrared camera geometry to further reduce boundary ambiguity.",
        ],
      },
      {
        heading: "Thermal telemetry & dashboard",
        body: [
          "Engineered an OCR-driven temperature calibration pipeline backed by a 256-entry lookup table (LUT) to convert raw thermal colormaps back into quantitative Celsius fields.",
        ],
        bullets: [
          "Extracts 30+ thermal and GLCM texture metrics per frame tracking cooling gradients and perfusion symmetry to compute the Organ Viability Index (OVI).",
          "Built a multi-threaded PyQt6 medical dashboard using asynchronous I/O and multiprocessing to process 2 concurrent streams simultaneously at 30+ FPS.",
          "Cut end-to-end frame processing latency from over 85 ms down to 9.4 ms for real-time clinical evaluation.",
        ],
      },
    ],
    links: [
      {
        label: "Request research brief",
        href: "mailto:devojyotimisra1@gmail.com?subject=HTIC%20Cardiac%20Thermal%20Vision%20Inquiry",
        kind: "email",
      },
    ],
    visualType: "cardiac",
  },
  {
    slug: "soil-health-ai",
    category: "research",
    eyebrow: "IIT (BHU) Varanasi · 2025 to Now",
    badge: "Paper & Patent",
    title: "Soil Health AI",
    shortDescription:
      "Dual-pathway Attention CNN cGAN and LSTM scaling across 13B+ geospatial tuples with a custom PyTorch Statistical Moment Loss.",
    role: "Research Intern (Remote)",
    team: "Supervised by Dr. Aparajita Khan, Dept. of CSE",
    timeline: "Oct 2025 to Present",
    tags: ["PyTorch", "Attention CNN", "cGAN", "LSTM", "Geospatial ML"],
    status: "preprint",
    metrics: [
      {
        label: "Peak R² Score",
        value: "0.98",
        detail: "Across 8 soil targets",
      },
      { label: "Training Corpus", value: "13B+", detail: "OpenLandMap tuples" },
      { label: "Spatial Scale", value: "16,000", detail: "Mapping units" },
      {
        label: "IP Status",
        value: "Pending",
        detail: "Paper and Indian patent",
      },
    ],
    pipeline: [
      {
        kind: "Input",
        label: "OpenLandMap fusion",
        choice:
          "Fused 5 raw spatiotemporal inputs with ground-truth soil assays across 13B+ tuples.",
        tradeoff:
          "Sparse ground assays alone cannot generalize smoothly across heterogeneous regions.",
        outcome: "16,000 spatial mapping units ready for joint modeling.",
      },
      {
        kind: "Model",
        label: "Attention CNN cGAN + LSTM",
        choice:
          "Dual-pathway Attention CNN inside a cGAN paired with a temporal LSTM and 64-dim latent space.",
        tradeoff:
          "Single-branch regressors miss either spatial autocorrelation or seasonal shifts.",
        outcome:
          "Joint spatiotemporal representations reaching peak R² of 0.98.",
      },
      {
        kind: "Loss",
        label: "Statistical Moment Loss",
        choice:
          "Custom 3-objective PyTorch hybrid loss enforcing statistical variance across 8 targets.",
        tradeoff:
          "Standard MSE collapsed predictions toward the mean and erased rare extreme soil values.",
        outcome: "Mode collapse stopped with pedologically consistent tails.",
      },
      {
        kind: "Output",
        label: "2-stage Soil Health Index",
        choice:
          "Two-stage predictive pipeline mapped to a 0 to 100 Soil Health Index web interface.",
        tradeoff:
          "Raw multi-target arrays are hard for field stakeholders to interpret quickly.",
        outcome:
          "Presented to Coforge stakeholders with paper and patent underway.",
      },
    ],
    diffs: [
      {
        area: "Inputs",
        before: "Ground assays or remote sensing in isolation",
        after: "5 fused spatiotemporal inputs (13B+ tuples)",
      },
      {
        area: "Architecture",
        before: "Single-branch regressor",
        after: "Dual-pathway Attention CNN cGAN + LSTM (64-dim)",
      },
      {
        area: "Loss",
        before: "Standard MSE (pulls rare extreme values to mean)",
        after: "3-objective Statistical Moment Loss",
      },
      {
        area: "Output",
        before: "8 raw multi-target soil predictions",
        after: "2-stage 0 to 100 SHI across 16,000 units",
      },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Standard regression losses such as MSE aggressively pull extreme soil measurements toward the mean, smoothing out rare yet agronomically critical anomalies across heterogeneous regions.",
          "The objective was to fuse ground-truth soil assays with multi-temporal remote sensing data to deliver pedologically consistent, high-resolution Soil Health Index (SHI) estimates at national scale.",
        ],
      },
      {
        heading: "Architecture & hybrid loss",
        body: [
          "Designed a dual-pathway Attention CNN inside a conditional GAN (cGAN) paired with a temporal LSTM over a 64-dimensional latent space to jointly model spatial autocorrelation and seasonal dynamics across 13+ billion OpenLandMap geospatial tuples.",
          "Formulated a custom 3-objective PyTorch hybrid loss function (Statistical Moment Loss) to explicitly enforce variance and moment preservation across all 8 soil property targets, preventing mode collapse and preserving rare tail values.",
        ],
      },
      {
        heading: "Deployment & recognition",
        body: [
          "Scaled the resulting 2-stage predictive pipeline across 16,000 spatial mapping units, fusing 5 raw spatiotemporal inputs into a calibrated 0 to 100 Soil Health Index wired into a full-stack web interface.",
          "Presented technical milestones to industry stakeholders at Coforge. Currently co-authoring 1 research paper and preparing 1 Indian patent filing. Full architecture artifacts remain private pending publication.",
        ],
      },
    ],
    links: [
      {
        label: "Request private brief",
        href: "mailto:devojyotimisra1@gmail.com?subject=Soil%20Health%20AI%20Research%20Brief",
        kind: "email",
      },
    ],
    visualType: "soil",
  },
  {
    slug: "mashnet",
    category: "ml",
    eyebrow: "IIT Madras · 2026",
    badge: "Best Project",
    title: "MashNet",
    shortDescription:
      "3-model deep learning ensemble classifying 10 music genres from noisy audio mashups with a live Gradio Space on Hugging Face.",
    role: "Lead ML Engineer",
    team: "DLGenAI Term Project, Best Term Project Award",
    timeline: "Jan 2026 to Apr 2026",
    tags: [
      "PyTorch",
      "ResNet-18",
      "EfficientNet-B2",
      "Librosa",
      "W&B",
      "Gradio",
    ],
    status: "public",
    metrics: [
      {
        label: "Ensemble Size",
        value: "3 Models",
        detail: "CNN, ResNet-18, EffNet-B2",
      },
      {
        label: "Spectrograms",
        value: "128-band",
        detail: "Mel-frequency features",
      },
      {
        label: "Classes",
        value: "10 Genres",
        detail: "Noisy mashup inference",
      },
      { label: "Recognition", value: "Awarded", detail: "IIT Madras DLGenAI" },
    ],
    pipeline: [
      {
        kind: "Audio",
        label: "128-band mel + augmentation",
        choice:
          "Extracted 128-band mel spectrograms with synthetic mashups, noise injection, and tempo perturbation.",
        tradeoff:
          "Clean isolated stems alone degrade sharply when tested on overlapping noisy mashups.",
        outcome: "Bridged training-to-test distribution gap across 10 genres.",
      },
      {
        kind: "Model",
        label: "3-model vision ensemble",
        choice:
          "Combined a custom CNN, ResNet-18, and Hybrid EfficientNet-B2 over spectrogram images.",
        tradeoff:
          "Any single backbone underfits either fine local harmonics or broader rhythmic structure.",
        outcome: "Stronger generalization logged systematically via W&B.",
      },
      {
        kind: "Eval",
        label: "W&B ablations",
        choice:
          "Tracked every run, augmentation experiment, and validation metric in Weights & Biases.",
        tradeoff:
          "Ad-hoc scripts make multi-model ensemble weighting impossible to reproduce cleanly.",
        outcome: "Awarded Best Term Project in IIT Madras DLGenAI.",
      },
      {
        kind: "Deploy",
        label: "Gradio Space",
        choice:
          "Shipped live Gradio inference returning top-3 genre predictions with confidence scores.",
        tradeoff:
          "Notebook-only evaluation leaves real uploaded audio untested.",
        outcome: "Public Hugging Face Space usable directly in a browser.",
      },
    ],
    diffs: [
      {
        area: "Training data",
        before: "Clean isolated audio stems",
        after: "Synthetic mashups + noise + tempo perturbation",
      },
      {
        area: "Backbone",
        before: "Single spectrogram classifier",
        after: "3-model ensemble (CNN, ResNet-18, EffNet-B2)",
      },
      {
        area: "Tracking",
        before: "Ad-hoc manual training logs",
        after: "All runs and ablations logged in Weights & Biases",
      },
      {
        area: "Delivery",
        before: "Offline evaluation script",
        after: "Live Gradio Space returning Top-3 confidences",
      },
    ],
    sections: [
      {
        heading: "Bridging the mashup domain gap",
        body: [
          "Audio models trained on clean isolated stems fail sharply when tested on overlapping, real-world noisy mashups. MashNet was built to close that training-to-test distribution shift rigorously.",
        ],
        bullets: [
          "Built a 3-method domain gap augmentation pipeline combining synthetic mashup blending, controlled noise injection, and tempo perturbation.",
          "Extracted 128-band mel spectrograms from raw audio clips using Librosa and TorchAudio.",
        ],
      },
      {
        heading: "Ensemble & experiment rigor",
        body: [
          "Combined three complementary vision backbones over spectrogram representations: a custom CNN, ResNet-18, and a Hybrid EfficientNet-B2. Every training run, ablation, and evaluation metric was systematically logged via Weights & Biases (W&B).",
          "Earned the Best Term Project Award in IIT Madras's Deep Learning and Generative AI (DLGenAI) course.",
        ],
      },
      {
        heading: "Live inference",
        body: [
          "Deployed as an interactive Gradio application on Hugging Face Spaces returning top-3 predicted genres with calibrated confidence scores for uploaded audio clips.",
        ],
      },
    ],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/devojyotimisra/dl-genai-project-26-t1",
        kind: "github",
      },
      {
        label: "Live Gradio Space",
        href: "https://huggingface.co/spaces/devojyotimisra/iitm-dlgenaiproject-t12026-ds24f1002239",
        kind: "huggingface",
      },
    ],
    visualType: "mashnet",
  },
  {
    slug: "pronet",
    category: "ml",
    eyebrow: "IIT Madras · 2025",
    badge: "+12.2% F1",
    title: "ProNet",
    shortDescription:
      "Multi-task BiLSTM-CNN with Squeeze-and-Excitation attention predicting Q8 and Q3 protein secondary structures across 7,262 sequences.",
    role: "ML Developer",
    team: "Solo Bioinformatics Pipeline, IIT Madras",
    timeline: "Sep 2025 to Dec 2025",
    tags: ["PyTorch", "BiLSTM", "CNN", "SE Attention", "Bioinformatics"],
    status: "public",
    metrics: [
      { label: "Macro F1", value: "0.507", detail: "Up from 0.452 baseline" },
      { label: "Relative Gain", value: "+12.2%", detail: "vs. BiRNN baseline" },
      { label: "Sequences", value: "7,262", detail: "20 to 1,632 residues" },
      { label: "Targets", value: "Q8 & Q3", detail: "Multi-task prediction" },
    ],
    pipeline: [
      {
        kind: "Data",
        label: "Length-sorted batching",
        choice:
          "Dynamic padding with a 90/10 split across 7,262 sorted protein sequences (20 to 1,632 residues).",
        tradeoff:
          "Fixed padding wastes compute on short chains or truncates long sequences past the mean of 242.",
        outcome: "Zero truncation and clean GPU batch utilization.",
      },
      {
        kind: "Model",
        label: "BiLSTM-CNN + SE Attention",
        choice:
          "Hybrid local motif convolutions with bidirectional LSTM context and Squeeze-and-Excitation attention.",
        tradeoff:
          "Baseline BiRNN (0.452 macro F1) lacked local motif filters and adaptive channel weighting.",
        outcome: "Macro F1 improved to 0.507 (+12.2% relative gain).",
      },
      {
        kind: "Loss",
        label: "Weighted cross-entropy",
        choice:
          "Class-weighted cross-entropy loss across all 8 imbalanced Q8 structural states.",
        tradeoff:
          "Unweighted loss favors common helices and sheets while collapsing rare fold classes.",
        outcome: "Stable multi-task convergence on both Q8 and Q3 heads.",
      },
      {
        kind: "Output",
        label: "Multi-task Q8 & Q3",
        choice:
          "Joint prediction of 8-state and 3-state secondary structures directly from raw amino acid strings.",
        tradeoff:
          "Training separate single-task pipelines doubles compute and misses shared structural cues.",
        outcome: "Reproducible PyTorch pipeline published on Kaggle.",
      },
    ],
    diffs: [
      {
        area: "Batching",
        before: "Fixed padding across 20 to 1,632 residues",
        after: "Length-sorted dynamic padding (7,262 sequences)",
      },
      {
        area: "Architecture",
        before: "Baseline BiRNN (0.452 macro F1)",
        after: "BiLSTM-CNN + SE Attention (0.507 macro F1)",
      },
      {
        area: "Loss",
        before: "Standard unweighted loss",
        after: "Weighted cross-entropy across 8 Q8 classes",
      },
      {
        area: "Performance",
        before: "0.452 baseline macro F1",
        after: "0.507 macro F1 (+12.2% relative gain)",
      },
    ],
    sections: [
      {
        heading: "Modeling variable-length sequences",
        body: [
          "Predicting 8-state (Q8) and 3-state (Q3) protein secondary structures straight from raw amino acid sequences poses two simultaneous bottlenecks: massive sequence-length variance (20 to 1,632 residues, mean 242) and heavy class imbalance across rare Q8 folds.",
          "I built a length-sorted dynamic padding pipeline with a 90/10 train/validation split across 7,262 sequences to eliminate wasted compute without truncating long chains.",
        ],
      },
      {
        heading: "Iterative architecture jump",
        body: [
          "Started from a clean BiRNN baseline (0.452 macro F1), then introduced local motif convolutions paired with bidirectional recurrent context and Squeeze-and-Excitation (SE) channel attention.",
          "Weighted cross-entropy loss stabilized training across minority structural classes, lifting validation performance to 0.507 macro F1, a 12.2% relative improvement.",
        ],
      },
    ],
    links: [
      {
        label: "Kaggle Notebook",
        href: "https://www.kaggle.com/code/devojyotimisra/pronet-ds24f1002239-dlgenai-nppe2-t32025",
        kind: "kaggle",
      },
    ],
    visualType: "pronet",
  },
  {
    slug: "pramaandarshi",
    category: "systems",
    eyebrow: "Offline RAG · 2025",
    badge: "Air-Gapped",
    title: "PramaanDarshi",
    shortDescription:
      "Air-gapped multimodal forensic evidence RAG indexing images, audio, and documents locally with Florence-2, Whisper, and ChromaDB.",
    role: "Systems & AI Architect",
    team: "End-to-End Offline Forensic Pipeline",
    timeline: "Oct 2025 to Dec 2025",
    tags: ["Florence-2", "Whisper", "ChromaDB", "FastAPI", "Offline LLM"],
    status: "public",
    metrics: [
      { label: "Cloud Deps", value: "0", detail: "100% air-gapped runtime" },
      { label: "Modalities", value: "3", detail: "Image, audio, documents" },
      {
        label: "Chunk Window",
        value: "500 tok",
        detail: "Overlapping context",
      },
      {
        label: "Loading Phases",
        value: "3-Stage",
        detail: "Lazy model unloading",
      },
    ],
    pipeline: [
      {
        kind: "Ingest",
        label: "3-modality UFDR parsing",
        choice:
          "Paired Florence-2 (OCR and captioning) with Whisper (audio transcription) across local evidence dumps.",
        tradeoff:
          "Cloud OCR and ASR APIs violate strict air-gapped forensic custody requirements.",
        outcome: "Images, audio, and documents normalized offline.",
      },
      {
        kind: "Memory",
        label: "3-phase lazy loading",
        choice:
          "Sequential lifecycle loading Florence-2, Whisper, and the local LLM with lazy unloading.",
        tradeoff:
          "Keeping all three models resident simultaneously exceeds practical workstation VRAM limits.",
        outcome: "Air-gapped execution on realistic local hardware.",
      },
      {
        kind: "Index",
        label: "500-tok overlap + ChromaDB",
        choice:
          "Split indexed documents and transcripts into 500-token overlapping chunks inside local ChromaDB.",
        tradeoff:
          "Hard non-overlapping splits sever names, dates, and context right across chunk edges.",
        outcome: "Intact boundary context and stronger semantic recall.",
      },
      {
        kind: "Serve",
        label: "Offline FastAPI + citations",
        choice:
          "End-to-end offline FastAPI backend with per-segment audio retrieval and cited LLM answers.",
        tradeoff:
          "Uncited summaries cannot be audited during forensic investigation.",
        outcome: "Natural language querying with 0 external cloud calls.",
      },
    ],
    diffs: [
      {
        area: "Cloud deps",
        before: "External OCR, ASR, and LLM APIs",
        after: "0 external cloud or API dependencies",
      },
      {
        area: "VRAM usage",
        before: "All 3 models loaded simultaneously",
        after: "3-phase load (Florence-2, Whisper, LLM) + lazy unload",
      },
      {
        area: "Chunking",
        before: "Non-overlapping splits cutting edge context",
        after: "500-token overlapping chunks in local ChromaDB",
      },
      {
        area: "Answers",
        before: "Uncited generated summaries",
        after: "FastAPI citations + per-segment audio retrieval",
      },
    ],
    sections: [
      {
        heading: "Forensics without the cloud",
        body: [
          "Digital forensic UFDR evidence dumps cannot leave air-gapped hardware. Investigators still need fast semantic search across thousands of screenshots, voice notes, and exported chat documents.",
        ],
      },
      {
        heading: "Memory-frugal 3-phase pipeline",
        body: [
          "Paired Florence-2 (OCR and dense image captioning) with Whisper (per-segment audio transcription) and indexed all outputs into a local ChromaDB vector store using 500-token overlapping chunks to preserve context across boundaries.",
          "To keep VRAM within practical workstation envelopes, I engineered a 3-phase loading lifecycle across Florence-2, Whisper, and the local LLM with lazy unloading between stages.",
        ],
      },
      {
        heading: "Cited local querying",
        body: [
          "Shipped an end-to-end offline FastAPI backend delivering natural language responses backed by source citations and per-segment audio timestamps with zero external API calls.",
        ],
      },
    ],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/devojyotimisra/PramaanDarshi-Frontend",
        kind: "github",
      },
    ],
    visualType: "pramaandarshi",
  },
  {
    slug: "nyaayveer",
    category: "systems",
    eyebrow: "SIH 2024 · Bhopal",
    badge: "Grand Finalist",
    title: "NyaayVeer",
    shortDescription:
      "Multilingual legal NLP assistant mapping plain-language crime descriptions across 350+ BNS sections for Madhya Pradesh Police.",
    role: "Lead Developer",
    team: "Smart India Hackathon 2024 (Problem SIH1786)",
    timeline: "11 to 12 Dec 2024",
    tags: ["XGBoost", "Groq API", "React Native", "SQLite", "JWT"],
    status: "public",
    metrics: [
      { label: "BNS Coverage", value: "350+", detail: "Legal sections mapped" },
      {
        label: "Query Reduction",
        value: "-40%",
        detail: "SQLite and JWT caching",
      },
      {
        label: "Recognition",
        value: "Finalist",
        detail: "7th SIH Grand Finale",
      },
      {
        label: "Evaluations",
        value: "3 Rounds",
        detail: "36-hr on-site defense",
      },
    ],
    pipeline: [
      {
        kind: "Input",
        label: "Multilingual narrative",
        choice:
          "Accepted plain-language crime descriptions for Madhya Pradesh Police (SIH1786).",
        tradeoff:
          "Rigid keyword search misses informal and multilingual incident descriptions.",
        outcome: "Direct mapping without memorizing legal section numbers.",
      },
      {
        kind: "Classify",
        label: "XGBoost + Groq API",
        choice:
          "Lightweight XGBoost classifier paired with Groq inference APIs for structured section lookup.",
        tradeoff:
          "Heavy local LLMs were impractical for low-latency mobile lookups during live jury demos.",
        outcome: "Accurate routing across 350+ BNS legal sections.",
      },
      {
        kind: "Cache",
        label: "SQLite + JWT caching",
        choice:
          "Added local SQLite persistence and JWT caching layer in front of live inference.",
        tradeoff:
          "Repeated queries waste API budget and stall field devices on flaky networks.",
        outcome: "40% fewer redundant inference queries.",
      },
      {
        kind: "Client",
        label: "React Native defense",
        choice:
          "Mobile-ready React Native app built and defended across 3 jury evaluation rounds in 36 hours.",
        tradeoff:
          "Desktop-only prototypes fail practical policing field constraints.",
        outcome: "National Grand Finalist at SIH 2024, Bhopal.",
      },
    ],
    diffs: [
      {
        area: "Input",
        before: "Keyword lookup requiring section numbers",
        after: "Plain-language multilingual crime narratives",
      },
      {
        area: "Inference",
        before: "Repeated direct API lookups",
        after: "XGBoost + Groq API with SQLite and JWT cache",
      },
      {
        area: "Redundancy",
        before: "Baseline repeated lookup queries",
        after: "40% fewer redundant inference queries",
      },
      {
        area: "Coverage",
        before: "Static narrow section lookup",
        after: "350+ Bharatiya Nyaya Sanhita (BNS) sections",
      },
    ],
    sections: [
      {
        heading: "National hackathon finale",
        body: [
          "Represented University of Burdwan at the 7th edition of the Smart India Hackathon (Software Edition) in Bhopal under Problem Statement SIH1786 for Madhya Pradesh Police.",
          "Over 36 hours, our team built and defended a working prototype across 3 formal jury rounds and 3 expert mentoring sessions before law enforcement officials and industry engineers.",
        ],
      },
      {
        heading: "Architecture",
        body: [
          "Combined a lightweight XGBoost section classifier and Groq inference APIs with a React Native frontend to interpret plain-language and multilingual crime narratives accurately across 350+ Bharatiya Nyaya Sanhita (BNS) sections.",
          "Added SQLite local persistence and JWT caching to eliminate 40% of redundant inference queries during live legal lookups.",
        ],
      },
    ],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/devojyotimisra/nyaayveer",
        kind: "github",
      },
    ],
    visualType: "nyaayveer",
  },
]

export const HONORS = [
  {
    title: "Best Term Project Award, DLGenAI",
    issuer: "IIT Madras, B.S. Data Science",
    date: "Apr 2026",
    detail:
      "Recognized for top applied deep learning performance (MashNet ensemble) with full ablations, reproducible code, and live course defense.",
    link: "https://ds.study.iitm.ac.in/document_verification/5b7d20a9170f44cb5790019183249d6e29ae4fac2e8f587e159f034a05dd5ddd",
  },
  {
    title: "Best Term Project Award, MAD 1",
    issuer: "IIT Madras, B.S. Data Science",
    date: "Aug 2025",
    detail:
      "Full-stack web app built from scratch with Flask, SQLAlchemy, SQLite3, relational schema design, and role-based authentication.",
    link: "https://ds.study.iitm.ac.in/document_verification/4e252835218f2406b8164bb4f21859b4",
  },
  {
    title: "Smart India Hackathon 2024 Grand Finalist",
    issuer: "Ministry of Education, SIH1786",
    date: "Dec 2024",
    detail:
      "National finalist in Bhopal (Madhya Pradesh Police). Built NyaayVeer mapping 350+ BNS sections with 40% fewer redundant queries.",
    link: "https://github.com/devojyotimisra/nyaayveer",
  },
  {
    title: "LeetCode Top 6.9% Globally, 200-Day Badge",
    issuer: "Competitive Programming",
    date: "Ongoing",
    detail:
      "450+ algorithmic problems solved across DP, graphs, trees, binary search, and greedy optimization.",
    link: "https://leetcode.com/u/9WLN0gF8PglzuLRCtyMe",
  },
  {
    title: "Consecutive Departmental Rank 2",
    issuer: "UIT, The University of Burdwan",
    date: "5 Semesters",
    detail:
      "Maintained a 9.4+ SGPA across five consecutive terms while concurrently holding a 9.47 CGPA at IIT Madras.",
  },
]

export const CERTIFICATIONS = [
  {
    title: "Introduction to Internet of Things",
    issuer: "NPTEL, IIT Kharagpur",
    date: "Oct 2025",
    badge: "Elite · Top 2% (88%)",
    detail: "Top 2% out of 50,282 certified candidates, 12-week course",
    link: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS147S105570016610292123",
  },
  {
    title: "Management of New Products & Services",
    issuer: "NPTEL, IIT Kanpur",
    date: "Feb 2026",
    badge: "Elite · Top 5% (91%)",
    detail: "Top 5% out of 1,703 certified candidates, 25/25 assignments",
    link: "https://nptel.ac.in/noc/E_Certificate/NOC26MG24S55500002003323992",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL, IIT Kharagpur",
    date: "Apr 2025",
    badge: "Elite · Top 5% (83%)",
    detail: "Top 5% out of 29,703 certified candidates, 12-week course",
    link: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS11S104480008704226574",
  },
  {
    title: "Social Networks",
    issuer: "NPTEL, IIT Madras",
    date: "Oct 2025",
    badge: "Elite (66%)",
    detail: "Graph theory and network analysis, 1,754 certified candidates",
    link: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS102S95570003710292123",
  },
  {
    title: "Patent Law for Engineers & Scientists",
    issuer: "NPTEL, IIT Madras",
    date: "Apr 2025",
    badge: "Completed (51%)",
    detail: "Directly aligned with ongoing Indian patent filing at IIT BHU",
    link: "https://nptel.ac.in/noc/E_Certificate/NPTEL25HS61S94480002304226574",
  },
  {
    title: "SQL (Basic, Intermediate & Advanced)",
    issuer: "HackerRank",
    date: "Jun 2026",
    badge: "All 3 Tiers",
    detail: "Window functions, complex joins, optimization (ID: D76D5BB9A6FA)",
    link: "https://www.hackerrank.com/certificates/d76d5bb9a6fa",
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "Simplilearn SkillUp",
    date: "Jul 2026",
    badge: "Verified",
    detail: "Certificate Code 10424394",
    link: "https://certificates.simplicdn.net/share/10424394_7421935_1783073556235.pdf",
  },
  {
    title: "Machine Learning Using Python",
    issuer: "Simplilearn SkillUp",
    date: "Jun 2026",
    badge: "Verified",
    detail: "Certificate Code 10392581",
    link: "https://certificates.simplicdn.net/share/10392581_7421935_1782391449311.pdf",
  },
  {
    title: "Git Training",
    issuer: "Simplilearn SkillUp",
    date: "Sep 2024",
    badge: "Verified",
    detail: "Certificate Code 7370973",
    link: "https://certificates.simplicdn.net/share/7370973_1726222623.pdf",
  },
]

export const RECOMMENDATIONS = [
  {
    name: "Dr. Nabeel PM",
    role: "Principal Scientist, HTIC, IIT Madras Research Park",
    coSigner: "Co-signed by Dr. Priyanka NP (Lead Research Scientist)",
    email: "nabeel@htic.iitm.ac.in",
    summary:
      "Endorsed end-to-end creation of the ex vivo Heart Segmentation Dataset from infrared video, evaluation of U-Net, YOLO, and SAM architectures, and integration into the Organ Viability Index (OVI) thermal analysis pipeline. Recommended without hesitation for higher studies and AI healthcare engineering roles.",
  },
  {
    name: "Dr. Aparajita Khan",
    role: "Assistant Professor, Dept. of CSE, IIT (BHU) Varanasi",
    coSigner: "1+ year research collaboration, dated 25 Nov 2026",
    email: "aparajita.cse@iitbhu.ac.in",
    summary:
      "Recognized Devojyoti's leading role in designing the Attention CNN cGAN and LSTM generative framework for soil property modeling, SHI estimation, and crop prediction, highlighting the custom training objective penalty and Coforge stakeholder presentations. Strongly recommended for Master's admission.",
  },
]

export const SKILL_GROUPS = [
  {
    category: "Languages",
    items: [
      "Python",
      "C++",
      "C",
      "Java",
      "JavaScript",
      "SQL",
      "Dart",
      "Go",
      "Bash",
    ],
  },
  {
    category: "Deep Learning & AI",
    items: [
      "PyTorch",
      "Lightning",
      "TensorFlow",
      "Hugging Face",
      "CUDA",
      "Scikit-learn",
      "YOLO",
      "XGBoost",
      "LangChain",
      "LangGraph",
      "ChromaDB",
      "Ollama",
      "Gradio",
    ],
  },
  {
    category: "Vision, Audio & Data",
    items: [
      "Computer Vision",
      "Image Segmentation",
      "Multimodal DL",
      "NLP",
      "Pandas",
      "NumPy",
      "Librosa",
      "TorchAudio",
    ],
  },
  {
    category: "Systems & Backend",
    items: [
      "FastAPI",
      "Flask",
      "Vue.js",
      "WebRTC",
      "PyQt6",
      "PostgreSQL",
      "SQLite3",
      "SQLAlchemy",
      "Docker",
      "Linux",
      "Git",
      "WSL",
    ],
  },
]

export const LANGUAGES = [
  { name: "Bengali", level: "Native" },
  { name: "Hindi", level: "Native" },
  { name: "English", level: "C1 Proficient" },
]
