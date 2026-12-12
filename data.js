const sources = {
  "A10": {
    "title": "ASPIRE: Agentic /Skills Discovery for Robotics",
    "year": 2026,
    "url": "https://arxiv.org/abs/2607.00272",
    "topics": [
      "Improvement"
    ]
  },
  "Argall2009": {
    "title": "A survey of robot learning from demonstration",
    "year": 2009,
    "url": "https://doi.org/10.1016/j.robot.2008.10.024",
    "topics": [
      "Surveys & context"
    ]
  },
  "C001": {
    "title": "HG-DAgger: Interactive Imitation Learning with Human Experts",
    "year": 2019,
    "url": "https://arxiv.org/abs/1810.02890",
    "topics": [
      "Data"
    ]
  },
  "C003": {
    "title": "Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots",
    "year": 2024,
    "url": "https://arxiv.org/abs/2402.10329",
    "topics": [
      "Data"
    ]
  },
  "C004": {
    "title": "Open X-Embodiment: Robotic Learning Datasets and RT-X Models",
    "year": 2025,
    "url": "https://arxiv.org/abs/2310.08864",
    "topics": [
      "Data"
    ]
  },
  "C012": {
    "title": "Efficient Online Reinforcement Learning with Offline Data",
    "year": 2023,
    "url": "https://proceedings.mlr.press/v202/ball23a.html",
    "topics": [
      "Improvement"
    ]
  },
  "C013": {
    "title": "RoboCLIP: One Demonstration is Enough to Learn Robot Policies",
    "year": 2023,
    "url": "https://arxiv.org/abs/2310.07899",
    "topics": [
      "Feedback"
    ]
  },
  "C014": {
    "title": "PEBBLE: Feedback-Efficient Interactive Reinforcement Learning via Relabeling Experience and Unsupervised Pre-training",
    "year": 2021,
    "url": "https://arxiv.org/abs/2106.05091",
    "topics": [
      "Feedback"
    ]
  },
  "C016": {
    "title": "Code as Policies: Language Model Programs for Embodied Control",
    "year": 2023,
    "url": "https://doi.org/10.1109/ICRA48891.2023.10160591",
    "topics": [
      "Improvement"
    ]
  },
  "C019": {
    "title": "DrEureka: Language Model Guided Sim-to-Real Transfer",
    "year": 2024,
    "url": "https://doi.org/10.15607/RSS.2024.XX.094",
    "topics": [
      "Improvement"
    ]
  },
  "C022": {
    "title": "LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning",
    "year": 2023,
    "url": "https://arxiv.org/abs/2306.03310",
    "topics": [
      "Improvement"
    ]
  },
  "C024": {
    "title": "Evaluating Real-World Robot Manipulation Policies in Simulation",
    "year": 2024,
    "url": "https://arxiv.org/abs/2405.05941",
    "topics": [
      "Feedback"
    ]
  },
  "C029": {
    "title": "Reset-Free Reinforcement Learning via Multi-Task Learning: Learning Dexterous Manipulation Behaviors without Human Intervention",
    "year": 2021,
    "url": "https://arxiv.org/abs/2104.11203",
    "topics": [
      "Practice"
    ]
  },
  "C034": {
    "title": "QT-Opt: Scalable Deep Reinforcement Learning for Vision-Based Robotic Manipulation",
    "year": 2018,
    "url": "https://arxiv.org/abs/1806.10293",
    "topics": [
      "Data"
    ]
  },
  "Firoozi2025": {
    "title": "Foundation models in robotics: Applications, challenges, and the future",
    "year": 2025,
    "url": "https://doi.org/10.1177/02783649241281508",
    "topics": [
      "Surveys & context"
    ]
  },
  "Kober2013": {
    "title": "Reinforcement learning in robotics: A survey",
    "year": 2013,
    "url": "https://doi.org/10.1177/0278364913495721",
    "topics": [
      "Surveys & context"
    ]
  },
  "S03": {
    "title": "Artificial Intelligence for Long-Term Robot Autonomy: A Survey",
    "year": 2018,
    "url": "https://arxiv.org/abs/1807.05196",
    "topics": [
      "Surveys & context"
    ]
  },
  "S04": {
    "title": "Leave no Trace: Learning to Reset for Safe and Autonomous Reinforcement Learning",
    "year": 2017,
    "url": "https://arxiv.org/abs/1711.06782",
    "topics": [
      "Practice"
    ]
  },
  "S06": {
    "title": "RoboCat: A Self-Improving Generalist Agent for Robotic Manipulation",
    "year": 2023,
    "url": "https://arxiv.org/abs/2306.11706",
    "topics": [
      "Improvement"
    ]
  },
  "S07": {
    "title": "Eureka: Human-Level Reward Design via Coding Large Language Models",
    "year": 2024,
    "url": "https://openreview.net/forum?id=IEduRUO55F",
    "topics": [
      "Improvement"
    ]
  },
  "S08": {
    "title": "Robot Fine-Tuning Made Easy: Pre-Training Rewards and Policies for Autonomous Real-World Reinforcement Learning",
    "year": 2023,
    "url": "https://arxiv.org/abs/2310.15145",
    "topics": [
      "Practice",
      "Feedback"
    ]
  },
  "S10": {
    "title": "AutoRT: Embodied Foundation Models for Large Scale Orchestration of Robotic Agents",
    "year": 2024,
    "url": "https://arxiv.org/abs/2401.12963",
    "topics": [
      "Data"
    ]
  },
  "S11": {
    "title": "Autonomous Improvement of Instruction Following Skills via Foundation Models",
    "year": 2024,
    "url": "https://arxiv.org/abs/2407.20635",
    "topics": [
      "Data",
      "Practice"
    ]
  },
  "S12": {
    "title": "DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset",
    "year": 2025,
    "url": "https://arxiv.org/abs/2403.12945",
    "topics": [
      "Data"
    ]
  },
  "S13": {
    "title": "Precise and Dexterous Robotic Manipulation via Human-in-the-Loop Reinforcement Learning",
    "year": 2025,
    "url": "https://arxiv.org/abs/2410.21845",
    "topics": [
      "Data",
      "Feedback",
      "Improvement"
    ]
  },
  "S14": {
    "title": "So You Think You Can Scale Up Autonomous Robot Data Collection?",
    "year": 2024,
    "url": "https://arxiv.org/abs/2411.01813",
    "topics": [
      "Data",
      "Practice",
      "Improvement"
    ]
  },
  "S15": {
    "title": "What Matters for Batch Online Reinforcement Learning in Robotics?",
    "year": 2025,
    "url": "https://arxiv.org/abs/2505.08078",
    "topics": [
      "Data",
      "Improvement"
    ]
  },
  "S16": {
    "title": "π*0.6: a VLA That Learns From Experience",
    "year": 2025,
    "url": "https://arxiv.org/abs/2511.14759",
    "topics": [
      "Data",
      "Improvement"
    ]
  },
  "S18": {
    "title": "ENPIRE: Agentic Robot Policy Self-Improvement in the Real World",
    "year": 2026,
    "url": "https://arxiv.org/abs/2606.19980",
    "topics": [
      "Improvement"
    ]
  },
  "S19": {
    "title": "REVOLVE: An Automated Closed-Loop Framework for Evolving Robot Manipulation with Minimal Human Intervention",
    "year": 2026,
    "url": "https://arxiv.org/abs/2609.14633",
    "topics": [
      "Feedback"
    ]
  },
  "S20": {
    "title": "From Rollout to Reset: A Graph-Based Harness for Autonomous Long-Horizon Manipulation Evaluation",
    "year": 2026,
    "url": "https://arxiv.org/abs/2609.19413",
    "topics": [
      "Practice",
      "Feedback"
    ]
  },
  "S21": {
    "title": "Awesome Human Assistance in Robot Reinforcement Learning",
    "year": 2026,
    "url": "https://github.com/liaohr9/awesome-human-assistance-robot-rl",
    "topics": [
      "Surveys & context"
    ]
  },
  "S23": {
    "title": "Toward Recursive Self-Improvement in Physical AI",
    "year": 2026,
    "url": "https://arxiv.org/abs/2610.29677",
    "topics": [
      "Surveys & context"
    ]
  },
  "S26": {
    "title": "A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning",
    "year": 2011,
    "url": "https://proceedings.mlr.press/v15/ross11a.html",
    "topics": [
      "Data"
    ]
  },
  "S29": {
    "title": "Learning to Walk in the Real World with Minimal Human Effort",
    "year": 2020,
    "url": "https://arxiv.org/abs/2002.08550",
    "topics": [
      "Practice"
    ]
  },
  "S31": {
    "title": "Autonomous Reinforcement Learning: Formalism and Benchmarking",
    "year": 2022,
    "url": "https://arxiv.org/abs/2112.09605",
    "topics": [
      "Practice"
    ]
  },
  "S33": {
    "title": "LazyDAgger: Reducing Context Switching in Interactive Imitation Learning",
    "year": 2021,
    "url": "https://arxiv.org/abs/2104.00053",
    "topics": [
      "Data"
    ]
  },
  "S34": {
    "title": "ThriftyDAgger: Budget-Aware Novelty and Risk Gating for Interactive Imitation Learning",
    "year": 2021,
    "url": "https://arxiv.org/abs/2109.08273",
    "topics": [
      "Data"
    ]
  },
  "S35": {
    "title": "Fleet-DAgger: Interactive Robot Fleet Learning with Scalable Human Supervision",
    "year": 2022,
    "url": "https://arxiv.org/abs/2206.14349",
    "topics": [
      "Surveys & context"
    ]
  },
  "S38": {
    "title": "Robots That Ask For Help: Uncertainty Alignment for Large Language Model Planners",
    "year": 2023,
    "url": "https://arxiv.org/abs/2307.01928",
    "topics": [
      "Feedback"
    ]
  },
  "S39": {
    "title": "Imitation Bootstrapped Reinforcement Learning",
    "year": 2024,
    "url": "https://www.roboticsproceedings.org/rss20/p056.html",
    "topics": [
      "Improvement"
    ]
  },
  "S40": {
    "title": "RL-VLM-F: Reinforcement Learning from Vision Language Foundation Model Feedback",
    "year": 2024,
    "url": "https://arxiv.org/abs/2402.03681",
    "topics": [
      "Feedback"
    ]
  },
  "S41": {
    "title": "AutoEval: Autonomous Evaluation of Generalist Robot Manipulation Policies in the Real World",
    "year": 2025,
    "url": "https://arxiv.org/abs/2503.24278",
    "topics": [
      "Practice",
      "Feedback"
    ]
  },
  "S42": {
    "title": "Curating Demonstrations using Online Experience",
    "year": 2025,
    "url": "https://arxiv.org/abs/2503.03707",
    "topics": [
      "Data"
    ]
  },
  "S44": {
    "title": "SOE: Sample-Efficient Robot Policy Self-Improvement via On-Manifold Exploration",
    "year": 2025,
    "url": "https://arxiv.org/abs/2509.19292",
    "topics": [
      "Data"
    ]
  },
  "S45": {
    "title": "RoboReward: General-Purpose Vision-Language Reward Models for Robotics",
    "year": 2026,
    "url": "https://arxiv.org/abs/2601.00675",
    "topics": [
      "Feedback"
    ]
  },
  "S47": {
    "title": "RoboClaw: An Agentic Framework for Scalable Long-Horizon Robotic Tasks",
    "year": 2026,
    "url": "https://arxiv.org/abs/2603.11558",
    "topics": [
      "Practice"
    ]
  },
  "S48": {
    "title": "Find Something You Can't Do: Agentic Real-World Reinforcement Learning for Self-Improving VLA Models",
    "year": 2026,
    "url": "https://arxiv.org/abs/2609.32069",
    "topics": [
      "Practice",
      "Feedback"
    ]
  },
  "S51": {
    "title": "FastRLAP: A System for Learning High-Speed Driving via Deep RL and Autonomous Practicing",
    "year": 2023,
    "url": "https://arxiv.org/abs/2304.09831",
    "topics": [
      "Practice"
    ]
  },
  "S55": {
    "title": "GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation",
    "year": 2026,
    "url": "https://research.nvidia.com/labs/gear/gr00t-2/",
    "topics": [
      "Improvement"
    ]
  },
  "S70": {
    "title": "What Stops Recursive Self-Improvement in Robotics? Lessons from 123 Rounds of Agentic Skill Discovery",
    "year": 2026,
    "url": "https://arxiv.org/abs/2609.31760",
    "topics": [
      "Improvement"
    ]
  },
  "S71": {
    "title": "ARS: Agentic Reward System for Robot Learning",
    "year": 2026,
    "url": "https://arxiv.org/abs/2609.34484",
    "topics": [
      "Feedback"
    ]
  },
  "S72": {
    "title": "ReSkill: Selective Self-Improvement for Robot Manipulation",
    "year": 2026,
    "url": "https://arxiv.org/abs/2611.10510",
    "topics": [
      "Feedback",
      "Improvement"
    ]
  },
  "S73": {
    "title": "D&A: Decoupling Description and Assessment Enables VLMs as Zero-Shot Robotic Reward Models",
    "year": 2026,
    "url": "https://arxiv.org/abs/2611.03622",
    "topics": [
      "Feedback"
    ]
  },
  "S76": {
    "title": "SWAM: Scaling World Action Models with Cross-Modal Alignment",
    "year": 2026,
    "url": "https://arxiv.org/abs/2611.12870",
    "topics": [
      "Data"
    ]
  },
  "S78": {
    "title": "RoboRSI: Stable, Efficient, and Reusable Robot Self-Evolution in Complex Real-World Environments",
    "year": 2026,
    "url": "https://arxiv.org/abs/2610.12424",
    "topics": [
      "Improvement"
    ]
  },
  "S79": {
    "title": "Who Improves the Robot? Toward Physical Recursive Self-Improvement",
    "year": 2026,
    "url": "https://arxiv.org/abs/2610.18842",
    "topics": [
      "Surveys & context"
    ]
  },
  "S81": {
    "title": "Learning to Compose: Recursive Self-Improvement of Shared Executable Stacks for Zero-Shot Long-Horizon Robot Manipulation",
    "year": 2026,
    "url": "https://arxiv.org/abs/2610.24464",
    "topics": [
      "Improvement"
    ]
  },
  "S84": {
    "title": "Physical AI: Concepts, Techniques, and Challenges",
    "year": 2026,
    "url": "https://arxiv.org/abs/2610.27045",
    "topics": [
      "Surveys & context"
    ]
  },
  "agia2025cupid": {
    "title": "CUPID: Curating Data Your Robot Loves with Influence Functions",
    "year": 2025,
    "url": "https://arxiv.org/abs/2506.19121",
    "topics": [
      "Data"
    ]
  },
  "dai2025acdc": {
    "title": "Automated Creation of Digital Cousins for Robust Policy Learning",
    "year": 2025,
    "url": "https://arxiv.org/abs/2410.07408",
    "topics": [
      "Data"
    ]
  },
  "hao2026far": {
    "title": "FAR: Failure-Aware Retry for Test-Time Recovery and Continual Policy Improvement",
    "year": 2026,
    "url": "https://arxiv.org/abs/2607.01111",
    "topics": [
      "Practice"
    ]
  },
  "jang2025dreamgen": {
    "title": "DreamGen: Unlocking Generalization in Robot Learning through Video World Models",
    "year": 2025,
    "url": "https://arxiv.org/abs/2505.12705",
    "topics": [
      "Data"
    ]
  },
  "jiang2025dexmimicgen": {
    "title": "DexMimicGen: Automated Data Generation for Bimanual Dexterous Manipulation via Imitation Learning",
    "year": 2025,
    "url": "https://arxiv.org/abs/2410.24185",
    "topics": [
      "Data"
    ]
  },
  "kareer2025egomimic": {
    "title": "EgoMimic: Scaling Imitation Learning via Egocentric Video",
    "year": 2025,
    "url": "https://arxiv.org/abs/2410.24221",
    "topics": [
      "Data"
    ]
  },
  "le2025articulate": {
    "title": "Articulate-Anything: Automatic Modeling of Articulated Objects via a Vision-Language Foundation Model",
    "year": 2025,
    "url": "https://arxiv.org/abs/2410.13882",
    "topics": [
      "Data"
    ]
  },
  "lei2026mechanistic": {
    "title": "A Mechanistic Analysis of Sim-and-Real Co-Training in Generative Robot Policies",
    "year": 2026,
    "url": "https://arxiv.org/abs/2604.13645",
    "topics": [
      "Data"
    ]
  },
  "li2026farl": {
    "title": "Failure-Aware RL: Reliable Offline-to-Online Reinforcement Learning with Self-Recovery for Real-World Manipulation",
    "year": 2026,
    "url": "https://arxiv.org/abs/2601.07821",
    "topics": [
      "Practice"
    ]
  },
  "liang2026tether": {
    "title": "Tether: Autonomous Functional Play with Correspondence-Driven Trajectory Warping",
    "year": 2026,
    "url": "https://arxiv.org/abs/2603.03278",
    "topics": [
      "Practice"
    ]
  },
  "lin2025datascaling": {
    "title": "Data Scaling Laws in Imitation Learning for Robotic Manipulation",
    "year": 2025,
    "url": "https://arxiv.org/abs/2410.18647",
    "topics": [
      "Data"
    ]
  },
  "maddukuri2025simreal": {
    "title": "Sim-and-Real Co-Training: A Simple Recipe for Vision-Based Robotic Manipulation",
    "year": 2025,
    "url": "https://arxiv.org/abs/2503.24361",
    "topics": [
      "Data"
    ]
  },
  "mandlekar2021iwr": {
    "title": "Human-in-the-Loop Imitation Learning using Remote Teleoperation",
    "year": 2021,
    "url": "https://arxiv.org/abs/2012.06733",
    "topics": [
      "Data"
    ]
  },
  "mandlekar2023mimicgen": {
    "title": "MimicGen: A Data Generation System for Scalable Robot Learning using Human Demonstrations",
    "year": 2023,
    "url": "https://arxiv.org/abs/2310.17596",
    "topics": [
      "Data"
    ]
  },
  "polytask2023": {
    "title": "PolyTask: Learning Unified Policies through Behavior Distillation",
    "year": 2023,
    "url": "https://arxiv.org/abs/2310.08573",
    "topics": [
      "Improvement"
    ]
  },
  "qiao2026reverse": {
    "title": "Reverse to Advance: Teleoperation-Cost Effective Hard Policy Learning from Reversed Easy Tasks",
    "year": 2026,
    "url": "https://arxiv.org/abs/2607.13455",
    "topics": [
      "Practice"
    ]
  },
  "tang2026video2world": {
    "title": "Video2World: Benchmarking Coding Agents for Interactive World Modeling from Embodied Videos",
    "year": 2026,
    "url": "https://arxiv.org/abs/2610.04432",
    "topics": [
      "Data"
    ]
  },
  "tian2025interndata": {
    "title": "InternData-A1: Pioneering High-Fidelity Synthetic Data for Pre-Training Generalist Policy",
    "year": 2025,
    "url": "https://arxiv.org/abs/2511.16651",
    "topics": [
      "Data"
    ]
  },
  "torne2024rialto": {
    "title": "Reconciling Reality through Simulation: A Real-to-Sim-to-Real Approach for Robust Manipulation",
    "year": 2024,
    "url": "https://arxiv.org/abs/2403.03949",
    "topics": [
      "Data"
    ]
  },
  "wei2025simreal": {
    "title": "Empirical Analysis of Sim-and-Real Cotraining of Diffusion Policies for Planar Pushing from Pixels",
    "year": 2025,
    "url": "https://arxiv.org/abs/2503.22634",
    "topics": [
      "Data"
    ]
  },
  "xie2022paint": {
    "title": "When to Ask for Help: Proactive Interventions in Autonomous Reinforcement Learning",
    "year": 2022,
    "url": "https://arxiv.org/abs/2210.10765",
    "topics": [
      "Practice"
    ]
  },
  "yu2025real2render2real": {
    "title": "Real2Render2Real: Scaling Robot Data Without Dynamics Simulation or Robot Hardware",
    "year": 2025,
    "url": "https://arxiv.org/abs/2505.09601",
    "topics": [
      "Data"
    ]
  },
  "medal": {
    "title": "Self-Improving Robots: End-to-End Autonomous Visuomotor Reinforcement Learning",
    "year": 2023,
    "url": "https://proceedings.mlr.press/v229/sharma23b.html",
    "topics": [
      "Practice"
    ]
  },
  "C002": {
    "title": "Query-Efficient Imitation Learning for End-to-End Autonomous Driving",
    "year": 2016,
    "url": "https://arxiv.org/abs/1605.06450",
    "topics": [
      "Data"
    ]
  },
  "C005": {
    "title": "BridgeData V2: A Dataset for Robot Learning at Scale",
    "year": 2024,
    "url": "https://arxiv.org/abs/2308.12952",
    "topics": [
      "Data"
    ]
  },
  "C006": {
    "title": "OpenVLA: An Open-Source Vision-Language-Action Model",
    "year": 2024,
    "url": "https://arxiv.org/abs/2406.09246",
    "topics": [
      "Improvement"
    ]
  },
  "C007": {
    "title": "Octo: An Open-Source Generalist Robot Policy",
    "year": 2024,
    "url": "https://arxiv.org/abs/2405.12213",
    "topics": [
      "Improvement"
    ]
  },
  "C015": {
    "title": "Deep reinforcement learning from human preferences",
    "year": 2017,
    "url": "https://arxiv.org/abs/1706.03741",
    "topics": [
      "Feedback"
    ]
  },
  "C017": {
    "title": "Inner Monologue: Embodied Reasoning through Planning with Language Models",
    "year": 2022,
    "url": "https://arxiv.org/abs/2207.05608",
    "topics": [
      "Practice",
      "Feedback"
    ]
  },
  "C018": {
    "title": "Do As I Can, Not As I Say: Grounding Language in Robotic Affordances",
    "year": 2022,
    "url": "https://arxiv.org/abs/2204.01691",
    "topics": [
      "Practice",
      "Feedback"
    ]
  },
  "C020": {
    "title": "GenSim: Generating Robotic Simulation Tasks via Large Language Models",
    "year": 2024,
    "url": "https://arxiv.org/abs/2310.01361",
    "topics": [
      "Data",
      "Improvement"
    ]
  },
  "C023": {
    "title": "CALVIN: A Benchmark for Language-Conditioned Policy Learning for Long-Horizon Robot Manipulation Tasks",
    "year": 2022,
    "url": "https://arxiv.org/abs/2112.03227",
    "topics": [
      "Practice",
      "Feedback"
    ]
  },
  "C025": {
    "title": "RLBench: The Robot Learning Benchmark & Learning Environment",
    "year": 2019,
    "url": "https://arxiv.org/abs/1909.12271",
    "topics": [
      "Data",
      "Practice"
    ]
  },
  "C027": {
    "title": "Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware",
    "year": 2023,
    "url": "https://arxiv.org/abs/2304.13705",
    "topics": [
      "Data"
    ]
  },
  "C030": {
    "title": "Reset-Free Guided Policy Search: Efficient Deep Reinforcement Learning with Stochastic Initial States",
    "year": 2016,
    "url": "https://arxiv.org/abs/1610.01112",
    "topics": [
      "Practice"
    ]
  },
  "C031": {
    "title": "Recovery RL: Safe Reinforcement Learning with Learned Recovery Zones",
    "year": 2021,
    "url": "https://arxiv.org/abs/2010.15920",
    "topics": [
      "Practice"
    ]
  },
  "C032": {
    "title": "Visual Reinforcement Learning with Imagined Goals",
    "year": 2018,
    "url": "https://arxiv.org/abs/1807.04742",
    "topics": [
      "Data",
      "Improvement"
    ]
  },
  "C033": {
    "title": "Skew-Fit: State-Covering Self-Supervised Reinforcement Learning",
    "year": 2020,
    "url": "https://arxiv.org/abs/1903.03698",
    "topics": [
      "Data",
      "Practice",
      "Improvement"
    ]
  },
  "C035": {
    "title": "Supersizing Self-supervision: Learning to Grasp from 50K Tries and 700 Robot Hours",
    "year": 2015,
    "url": "https://arxiv.org/abs/1509.06825",
    "topics": [
      "Data",
      "Practice"
    ]
  },
  "S09": {
    "title": "Autonomous Robotic Reinforcement Learning with Asynchronous Human Feedback",
    "year": 2023,
    "url": "https://arxiv.org/abs/2310.20608",
    "topics": [
      "Practice",
      "Feedback"
    ]
  },
  "S17": {
    "title": "Hi-WM: Human-in-the-World-Model for Scalable Robot Post-Training",
    "year": 2026,
    "url": "https://arxiv.org/abs/2604.21741",
    "topics": [
      "Data",
      "Improvement"
    ]
  },
  "S27": {
    "title": "The Ingredients of Real-World Robotic Reinforcement Learning",
    "year": 2020,
    "url": "https://arxiv.org/abs/2004.12570",
    "topics": [
      "Practice"
    ]
  },
  "S28": {
    "title": "How to Train Your Robot with Deep Reinforcement Learning; Lessons We've Learned",
    "year": 2021,
    "url": "https://arxiv.org/abs/2102.02915",
    "topics": [
      "Practice"
    ]
  },
  "S36": {
    "title": "Robot Learning on the Job: Human-in-the-Loop Autonomy and Learning During Deployment",
    "year": 2023,
    "url": "https://arxiv.org/abs/2211.08416",
    "topics": [
      "Data",
      "Improvement"
    ]
  },
  "S37": {
    "title": "Multi-Task Interactive Robot Fleet Learning with Visual World Models",
    "year": 2024,
    "url": "https://arxiv.org/abs/2410.22689",
    "topics": [
      "Data",
      "Practice",
      "Improvement"
    ]
  },
  "S43": {
    "title": "Exploiting Policy Idling for Dexterous Manipulation",
    "year": 2025,
    "url": "https://arxiv.org/abs/2508.15669",
    "topics": [
      "Data",
      "Practice",
      "Improvement"
    ]
  },
  "S46": {
    "title": "RISE: Self-Improving Robot Policy with Compositional World Model",
    "year": 2026,
    "url": "https://arxiv.org/abs/2602.11075",
    "topics": [
      "Data",
      "Improvement"
    ]
  },
  "S49": {
    "title": "ZeroBot: Learning from Scratch in Minutes with Generative Real2Sim",
    "year": 2026,
    "url": "https://arxiv.org/abs/2609.34010",
    "topics": [
      "Data",
      "Improvement"
    ]
  },
  "S52": {
    "title": "Learning While Deploying: Fleet-Scale Reinforcement Learning for Generalist Robot Policies",
    "year": 2026,
    "url": "https://arxiv.org/abs/2605.00416",
    "topics": [
      "Feedback",
      "Improvement"
    ]
  },
  "S53": {
    "title": "Beyond Validation Loss: Coverage and Reliability Dynamics in Robot Policy Pretraining",
    "year": 2026,
    "url": "https://arxiv.org/abs/2611.01565",
    "topics": [
      "Data",
      "Improvement"
    ]
  },
  "S54": {
    "title": "Progress-Guided Preference Generation for Aligning Generative Control Policies",
    "year": 2026,
    "url": "https://arxiv.org/abs/2610.25692",
    "topics": [
      "Feedback",
      "Improvement"
    ]
  },
  "S74": {
    "title": "Seeing Through the Illusion: Test-Time Scaling for World Action Models",
    "year": 2026,
    "url": "https://arxiv.org/abs/2611.03585",
    "topics": [
      "Feedback",
      "Improvement"
    ]
  },
  "S77": {
    "title": "RoboDoctor: Training-Free Recursive Self-Improvement for Robot Policies",
    "year": 2026,
    "url": "https://arxiv.org/abs/2610.35604",
    "topics": [
      "Improvement"
    ]
  },
  "S82": {
    "title": "Embodied Turing Machines: Stateful Code for Robot Recursive Self-Improvement",
    "year": 2026,
    "url": "https://arxiv.org/abs/2610.12369",
    "topics": [
      "Improvement"
    ]
  }
};

const experiments = [
  {
    "slug": "find",
    "work": "FIND",
    "task": "Continual practice across eight tasks",
    "source": "S48",
    "setting": "Real",
    "locator": "§IV-B · Fig. 3 · Table II",
    "data": {
      "type": "Rollouts",
      "detail": "Offline demos + robot trials"
    },
    "practice": {
      "type": "Task switching",
      "detail": "Switch among feasible goals"
    },
    "feedback": {
      "type": "Reward",
      "detail": "VLM reward + scheduling, human test"
    },
    "update": {
      "type": "Policy",
      "detail": "Residual policy"
    },
    "roles": [
      "Setup",
      "Rescue",
      "Final test"
    ],
    "evidence": "Observation",
    "human": "People define four pairs of reversible tasks, restore the scene after stalls and score separate test trials.",
    "result": "In one six-hour run, 30 of 456 episodes required a manual scene recovery. Across five runs, independently scored success rose from 55% to 71.9%.",
    "question": "Would correcting the same mistaken verdict in the scheduler or in the reward have a larger effect on the next policy?"
  },
  {
    "slug": "soar",
    "work": "SOAR",
    "task": "Practice across ten scenes",
    "source": "S11",
    "setting": "Real",
    "locator": "Fig. 5 · App. C",
    "data": {
      "type": "Rollouts",
      "detail": "Autonomous rollouts"
    },
    "practice": {
      "type": "Task switching",
      "detail": "Switch by feasibility and exposure"
    },
    "feedback": {
      "type": "Reward",
      "detail": "VLM filter + hindsight goals"
    },
    "update": {
      "type": "Policy",
      "detail": "Goal-conditioned policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Observation",
    "human": "People prepare the objects, barriers and task list for each scene.",
    "result": "Mean success across ten improvement scenes rose from 28% to 57% after autonomous practice and policy updating.",
    "question": "Which goals receive less practice under a scheduler that favors less attempted tasks, compared with one that favors low success?"
  },
  {
    "slug": "tether",
    "work": "Tether",
    "task": "Four autonomous play sessions",
    "source": "liang2026tether",
    "setting": "Real",
    "locator": "§4.3 · Apps. A.2, A.4",
    "data": {
      "type": "Rollouts",
      "detail": "Warped demonstrations"
    },
    "practice": {
      "type": "Task switching",
      "detail": "Chain six tasks"
    },
    "feedback": {
      "type": "Audit",
      "detail": "VLM + geometry, manual audit"
    },
    "update": {
      "type": "Dataset",
      "detail": "Successful trajectories"
    },
    "roles": [
      "Setup",
      "Rescue",
      "Audit"
    ],
    "evidence": "Audit",
    "human": "People design the task set and barriers, intervene during play and later annotate all 1,946 attempts.",
    "result": "Four of five interventions involved an inverted bowl. Twice the robot happened to right the bowl against a shelf. The online judge achieved 97.7% precision and 87.7% recall against the later labels.",
    "question": "How often can a deliberate recovery reproduce this maneuver from matched bowl poses with and without the shelf?"
  },
  {
    "slug": "medal",
    "work": "MEDAL++",
    "task": "Cloth hanging and three other tasks",
    "source": "medal",
    "setting": "Real",
    "locator": "§§5.2, 6 · App. A.2",
    "data": {
      "type": "Rollouts",
      "detail": "Demos + interaction"
    },
    "practice": {
      "type": "Reset",
      "detail": "Alternate forward and reverse"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Learned classifiers"
    },
    "update": {
      "type": "Policy",
      "detail": "Forward + reverse policies"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Observation",
    "human": "People demonstrate each direction 50 times per task and intermittently rearrange the scene.",
    "result": "After the first 30 minutes, manual scene resets averaged about one per hour. A separate controller returned the arm to a home configuration every 1,000 steps.",
    "question": "How many manual resets were needed to clear a stall, and how many introduced more varied starts?"
  },
  {
    "slug": "reverse-to-advance",
    "work": "Reverse to Advance",
    "task": "Learning from inverse actions",
    "source": "qiao2026reverse",
    "setting": "Real",
    "locator": "§3 · App. F, Table 5 · Table 8",
    "data": {
      "type": "Rollouts",
      "detail": "Easy-task demos"
    },
    "practice": {
      "type": "Reset",
      "detail": "Run inverse skill"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Gate by reverse success"
    },
    "update": {
      "type": "Policy",
      "detail": "Forward policy via reversal"
    },
    "roles": [
      "Setup",
      "Rescue"
    ],
    "evidence": "Comparison",
    "human": "People specify the task pair, demonstrate the easier direction and rescue the scene after a failed automatic reset.",
    "result": "Across four physical tasks, easy-task demonstrations plus rescues took about 60% less operator time than collecting 50 hard-task demonstrations per task. The estimate excludes designing the task pair.",
    "question": "Does the same path remain usable in reverse as contact resistance increases?"
  },
  {
    "slug": "far",
    "work": "FAR",
    "task": "Physical retries",
    "source": "hao2026far",
    "setting": "Real",
    "locator": "Apps. C.3, D.3",
    "data": {
      "type": "Rollouts",
      "detail": "Failed attempt"
    },
    "practice": {
      "type": "Retry",
      "detail": "Retry from displaced scene"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Human outcome per attempt"
    },
    "update": {
      "type": "Retry action",
      "detail": "Action on retry"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Protocol",
    "human": "An observer labels the outcome of each attempt. The robot decides how to try again.",
    "result": "Each method has 20 trials per task on matched starts. A trial permits up to three attempts. The arm returns to its initial configuration while displaced objects stay in place.",
    "question": "How much of the gain survives on the first attempt of a later trial without assistance?"
  },
  {
    "slug": "hil-serl-dashboard",
    "work": "HIL-SERL",
    "task": "Dashboard assembly",
    "source": "S13",
    "setting": "Real",
    "locator": "Table 1(b) · §4.5 · App. A.7",
    "data": {
      "type": "Takeover",
      "detail": "Online corrections"
    },
    "practice": {
      "type": "Reset",
      "detail": "Human resets the scene"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Learned success classifier"
    },
    "update": {
      "type": "Policy",
      "detail": "Off-policy RL"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "An operator supplies initial demonstrations, corrective actions, classifier examples and physical resets.",
    "result": "Full HIL-SERL reached 100% success. RL with 200 offline demonstrations and no online corrections reached 0%. The demonstration budgets also differed.",
    "question": "At equal operator time, which states benefit most from a correction?"
  },
  {
    "slug": "hil-serl-flipping",
    "work": "HIL-SERL",
    "task": "Object flipping",
    "source": "S13",
    "setting": "Real",
    "locator": "Table 1(b) · §4.5 · App. A.11",
    "data": {
      "type": "Rollouts",
      "detail": "Demos + online RL"
    },
    "practice": {
      "type": "Reset",
      "detail": "Scripted reset"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Learned success classifier"
    },
    "update": {
      "type": "Policy",
      "detail": "Off-policy RL"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Offline demonstrations seed the learner. The robot continues to practice through reinforcement learning.",
    "result": "Both full HIL-SERL and RL without online corrections reached 100%. Behavioral cloning with 200 demonstrations reached 46% in the same comparison.",
    "question": "Would the same training recipe work when the motion requires adjustment after contact?"
  },
  {
    "slug": "thriftydagger",
    "work": "ThriftyDAgger",
    "task": "Cable routing at test time",
    "source": "S34",
    "setting": "Real",
    "locator": "§5.5 · Table 3",
    "data": {
      "type": "Takeover",
      "detail": "Live takeover"
    },
    "practice": {
      "type": "Takeover",
      "detail": "Supervisor can steer"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Risk or novelty gate"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Fixed test policy"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "A supervisor is available to take control when the robot requests assistance.",
    "result": "The same trained policy completed 12 of 15 trials alone and 15 of 15 with assistance available.",
    "question": "If the learner retained the corrections, how often could it handle the same failure on its own?"
  },
  {
    "slug": "near-failure",
    "work": "Near-Failure Human",
    "task": "HangTape demonstration queries",
    "source": "S14",
    "setting": "Real",
    "locator": "§4.4 · Fig. 7 · App. B.6",
    "data": {
      "type": "Demonstrations",
      "detail": "Fresh demo near failed start"
    },
    "practice": {
      "type": "Reset",
      "detail": "Recreate start near s₀"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Failure selects a query"
    },
    "update": {
      "type": "Policy",
      "detail": "Imitation policy"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "A person gives a new full demonstration near the initial pose of a failed rollout.",
    "result": "With matched numbers of additional demonstrations, targeting difficult starts improved success more than random queries.",
    "question": "Would the same teaching time be better spent showing a recovery from the pose left by the slip?"
  },
  {
    "slug": "batch-online-rl",
    "work": "Batch Online RL",
    "task": "Tape hanging",
    "source": "S15",
    "setting": "Real",
    "locator": "§5 · Figs. 9–10",
    "data": {
      "type": "Rollouts",
      "detail": "5 demos + rollout batches"
    },
    "practice": {
      "type": "Unknown",
      "detail": "Reset actor unclear"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Outcomes for a critic"
    },
    "update": {
      "type": "Policy",
      "detail": "Policy + value function"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "People supply the initial demonstrations. Later batches use outcomes from the robot’s attempts.",
    "result": "Starting with five demonstrations, the value-based learner improved over three batches of 30 trials each. Filtered imitation did not show the same gain.",
    "question": "At a common starting policy and budget, when is another action example worth more than a batch of outcomes?"
  },
  {
    "slug": "demo-score",
    "work": "Demo-SCORE",
    "task": "Jellybean task",
    "source": "S42",
    "setting": "Real",
    "locator": "Table I · real-world experiments",
    "data": {
      "type": "Curation",
      "detail": "Prior demos + rollouts"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Outside selection step"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Subtask scores for curation"
    },
    "update": {
      "type": "Policy",
      "detail": "Retrained policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "The collector reuses existing demonstrations and scores rollouts from several checkpoints.",
    "result": "After curation, full-task success rose from 0% to 20%. Mean subtask progress rose from 27% to 49%.",
    "question": "Which rare starting states disappear from the retained data?"
  },
  {
    "slug": "umi",
    "work": "UMI",
    "task": "Dynamic tossing",
    "source": "C003",
    "setting": "Real",
    "locator": "Dynamic tossing · latency ablation",
    "data": {
      "type": "Demonstrations",
      "detail": "Handheld trajectories"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Outside latency contrast"
    },
    "feedback": {
      "type": "Test",
      "detail": "Objects in correct bins"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Fixed policy at test"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "People record handheld demonstrations and align sensing and actuation delays.",
    "result": "With inference-time latency matching the robot sorted 105 of 120 objects correctly. Without matching it sorted 69 of 120.",
    "question": "How much additional calibration is required when the deployment robot changes?"
  },
  {
    "slug": "recap",
    "work": "RECAP",
    "task": "Strict T-shirt folding",
    "source": "S16",
    "setting": "Real",
    "locator": "Fig. 12 · discussion",
    "data": {
      "type": "Rollouts",
      "detail": "Autonomous trials"
    },
    "practice": {
      "type": "Reset",
      "detail": "Specified start, actor unclear"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Outcome labels"
    },
    "update": {
      "type": "Policy",
      "detail": "Advantage-conditioned policy"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Observation",
    "human": "The protocol specifies an adversarial shirt placement and a precise collar criterion. The overall training system uses human outcome labels.",
    "result": "After two rounds of 600 autonomous trajectories each, the policy reached 97% success without additional demonstrations or intervention data in those rounds.",
    "question": "How much of the gain persists under a broader distribution of shirt placements?"
  },
  {
    "slug": "robofume",
    "work": "RoboFuME",
    "task": "Cloth covering reward audit",
    "source": "S08",
    "setting": "Real",
    "locator": "Table II · How Accurate is the VLM Reward?",
    "data": {
      "type": "Rollouts",
      "detail": "Real fine-tuning rollouts"
    },
    "practice": {
      "type": "Reset",
      "detail": "Forward and reverse skills"
    },
    "feedback": {
      "type": "Audit",
      "detail": "VLM vs engineered reference"
    },
    "update": {
      "type": "Policy",
      "detail": "Policy fine-tuning"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Audit",
    "human": "People supply demonstrations, failure examples, a reference rule for the audit and periodic resets.",
    "result": "On real fine-tuning data the classifier achieved 89.4% accuracy, with 6.3% false positives and 80.9% false negatives as reported in Table II.",
    "question": "How do these error rates change as the policy visits new states?"
  },
  {
    "slug": "roboreward",
    "work": "RoboReward",
    "task": "Drawer opening",
    "source": "S45",
    "setting": "Real",
    "locator": "Table 2 · real-robot RL",
    "data": {
      "type": "Rollouts",
      "detail": "Robot trajectories"
    },
    "practice": {
      "type": "Unknown",
      "detail": "Reset actor unclear"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Progress vs binary label"
    },
    "update": {
      "type": "Policy",
      "detail": "DSRL policy"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "People supply upstream progress ratings. The human-reward condition also uses a binary label for each training episode.",
    "result": "Across 20 tests per policy, success was 80% with RoboReward 8B, 90% with binary human feedback and 10% before RL.",
    "question": "How much of the difference would persist if both sources used the same scoring scale?"
  },
  {
    "slug": "autoeval",
    "work": "AutoEval",
    "task": "Sink evaluation audit",
    "source": "S41",
    "setting": "Real",
    "locator": "§5.4 · Fig. 11",
    "data": {
      "type": "Rollouts",
      "detail": "Evaluation trials"
    },
    "practice": {
      "type": "Reset",
      "detail": "Reset + start check"
    },
    "feedback": {
      "type": "Audit",
      "detail": "Classifier + failure audit"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Fixed test policy"
    },
    "roles": [
      "Setup",
      "Rescue",
      "Audit"
    ],
    "evidence": "Audit",
    "human": "People prepare a physical cell, provide classifier examples and respond to repeated reset failures.",
    "result": "Three of 50 trials in one sink evaluation received incorrect success credit after failed resets. The eggplant could already be in the sink.",
    "question": "How often does the start check reject a usable scene and trigger an unnecessary reset?"
  },
  {
    "slug": "halter",
    "work": "HALTER",
    "task": "New goals with familiar objects",
    "source": "S20",
    "setting": "Real",
    "locator": "§IV-B3 · Table III",
    "data": {
      "type": "Demonstrations",
      "detail": "Retained reset skills"
    },
    "practice": {
      "type": "Reset",
      "detail": "Plan + verify relations"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Scene graph checks"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Fixed skill library"
    },
    "roles": [
      "Setup",
      "Rescue"
    ],
    "evidence": "Transfer",
    "human": "People supply four rollout reference cases for each new task and step in after failed checks.",
    "result": "With the same objects and reset skills, the system restored valid starts in 74.7% of episodes across three held-out goals, 25 episodes each.",
    "question": "Which reset skills still work if the objects change or their relations become harder to observe?"
  },
  {
    "slug": "reskill",
    "work": "ReSkill",
    "task": "Frozen programs on hardware",
    "source": "S72",
    "setting": "Sim to real",
    "locator": "§3.2 · Table 2",
    "data": {
      "type": "Demonstrations",
      "detail": "One demo per physical task"
    },
    "practice": {
      "type": "Unknown",
      "detail": "Reset actor unclear"
    },
    "feedback": {
      "type": "Test",
      "detail": "Sim selection, physical scorer unspecified"
    },
    "update": {
      "type": "Program",
      "detail": "Frozen program on robot"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Transfer",
    "human": "People supply a demonstration for each physical task and reconstruct the scene. The real-world scorer is unspecified.",
    "result": "Programs selected in simulation were frozen before hardware testing. They succeeded in 72 of 80 rebuilt-simulation trials and 62 of 80 physical trials.",
    "question": "Which failures could a developer fix with access to hardware during revision?"
  },
  {
    "slug": "enpire-pin",
    "work": "ENPIRE",
    "task": "Pin insertion development",
    "source": "S18",
    "setting": "Real",
    "locator": "§§2.1–2.2 · App. A",
    "data": {
      "type": "Rollouts",
      "detail": "Physical experiments"
    },
    "practice": {
      "type": "Reset",
      "detail": "Reset to insertion stage"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Fixed verifier guides revisions"
    },
    "update": {
      "type": "Program",
      "detail": "Policy and training code"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "People help establish a repeatable reset and verifier. During revision, the agent works through these fixed interfaces.",
    "result": "The agent can inspect real trajectories and videos before selecting its next code change. Trials allow repeated attempts at insertion.",
    "question": "Does a revision improve the first insertion attempt or the ability to recover after a miss?"
  },
  {
    "slug": "enpire-transfer",
    "work": "ENPIRE",
    "task": "Pin to GPU insertion",
    "source": "S18",
    "setting": "Real",
    "locator": "§3.4 · Apps. A, B",
    "data": {
      "type": "Reuse",
      "detail": "Written experiment summary"
    },
    "practice": {
      "type": "Reset",
      "detail": "New GPU reset routine"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Destination verifier"
    },
    "update": {
      "type": "Program",
      "detail": "New development session"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Transfer",
    "human": "The new task has its own reset routine and an additional camera that observes the slot.",
    "result": "A new development session receives a written summary of the earlier experiments. Prior checkpoints and trajectories are withheld.",
    "question": "How many trials does the summary save when the rest of the destination setup is held fixed?"
  },
  {
    "slug": "groot-transfer",
    "work": "GR00T 2",
    "task": "Gripper UMI to YAM",
    "source": "S55",
    "setting": "Real",
    "locator": "§4.4.2 · Table 4",
    "data": {
      "type": "Demonstrations",
      "detail": "UMI + YAM play"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Outside data contrast"
    },
    "feedback": {
      "type": "Test",
      "detail": "Task and item success"
    },
    "update": {
      "type": "Policy",
      "detail": "Adapted policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Transfer",
    "human": "People provide 41–75 handheld demonstrations per target task, task-agnostic YAM teleoperation and interface alignment.",
    "result": "Two long-horizon tasks use ten trials each. Conveyor sorting counts 50 individual items. The target tasks appear only in the handheld demonstrations.",
    "question": "Which parts of the alignment must be calibrated again for a different robot?"
  },
  {
    "slug": "groot-insertion",
    "work": "GR00T 2",
    "task": "Multi-cable insertion",
    "source": "S55",
    "setting": "Real",
    "locator": "Fig. 7b · App. G.1",
    "data": {
      "type": "Rollouts",
      "detail": "Agent-guided execution"
    },
    "practice": {
      "type": "Retry",
      "detail": "Up to 3 attempts per port"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "S2 checks assigned port"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Fixed at execution"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "The system starts with a target, trained skills, programmatic recovery and a retry budget.",
    "result": "Within the same agentic system, RL post-training raised success from 12/20 to 19/20 episodes. Each requires five connections with at most three attempts per port.",
    "question": "With the policy fixed, how much does the right to retry contribute?"
  },
  {
    "slug": "groot-autorl",
    "work": "GR00T 2",
    "task": "AutoRL recipe search",
    "source": "S55",
    "setting": "Sim",
    "locator": "App. F.2 · Fig. 47",
    "data": {
      "type": "Rollouts",
      "detail": "Simulation experiments"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Simulator starts"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Margin for promotion"
    },
    "update": {
      "type": "Training recipe",
      "detail": "RL training recipe"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Observation",
    "human": "Researchers provide the model, simulation tasks and a threshold for accepting candidate recipes.",
    "result": "The search ran for about 35 days on seen RoboCasa365 tasks. The best recipe gained 10 percentage points over the starting version across the search.",
    "question": "Does a revised search procedure find a successful recipe sooner on unseen tasks at a matched budget?"
  },
  {
    "slug": "roborsi-reuse",
    "work": "RoboRSI",
    "task": "Compound skill reuse",
    "source": "S78",
    "setting": "Sim",
    "locator": "Consolidation · Fig. 10",
    "data": {
      "type": "Reuse",
      "detail": "Stored compound skills"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Paired starts"
    },
    "feedback": {
      "type": "Test",
      "detail": "Episode success"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Frozen library access"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Researchers hold the base tools, model and seeds fixed while varying access to compound skills.",
    "result": "Across 120 LIBERO-Plus tasks with five seeds each, access to the skills raised success from 129/600 to 174/600 episodes, a gain of 7.5 percentage points.",
    "question": "With the skill library fixed, how effectively can the agent repair a new fault?"
  },
  {
    "slug": "roborsi-repair",
    "work": "RoboRSI",
    "task": "Failure attribution",
    "source": "S78",
    "setting": "Sim",
    "locator": "Repair comparison · same failure trace",
    "data": {
      "type": "Reuse",
      "detail": "One failure trace"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Paired development seeds"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Fixed release criteria"
    },
    "update": {
      "type": "Program",
      "detail": "Skill patch"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Researchers specify the attribution method, starting code, failure trace and acceptance criteria.",
    "result": "On one failure, the hierarchical repair passed both development seeds. Each direct revision passed one of two.",
    "question": "Does the method repair failures on held-out seeds with fewer trials?"
  },
  {
    "slug": "recursia",
    "work": "Recursia",
    "task": "Instruction dispatch",
    "source": "S81",
    "setting": "Sim",
    "locator": "§3.7 · tool repair",
    "data": {
      "type": "Reuse",
      "detail": "Revision history"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Pre-simulation check"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Instruction dispatch gate"
    },
    "update": {
      "type": "Development rules",
      "detail": "Development rules"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Observation",
    "human": "Researchers provide the initial harness and evaluation tasks. The agent can revise checks inside that harness.",
    "result": "A dispatch check was added before simulation. Both the rules and the skill stack changed across versions.",
    "question": "Starting with identical skills, do revised rules improve repair efficiency on later failures?"
  },
  {
    "slug": "hi-wm",
    "work": "Hi-WM",
    "task": "Push-T in a learned world",
    "source": "S17",
    "setting": "Sim to real",
    "locator": "Fig. 3 · Table 2",
    "data": {
      "type": "Takeover",
      "detail": "Virtual corrections"
    },
    "practice": {
      "type": "Retry",
      "detail": "Rewind a cached state"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Operator spots failure"
    },
    "update": {
      "type": "Policy",
      "detail": "Post-training"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "A person steers the predicted robot from a state cached before failure. The evaluation takes place on physical hardware.",
    "result": "Under matched post-training budgets, the diffusion policy reached 85.3% on Push-T with virtual corrections and 64.7% with successful self-generated rollouts. Both the choice of states and the action source change.",
    "question": "Would a person correcting the same physical states achieve a comparable gain per minute?"
  },
  {
    "slug": "gear-pusher",
    "work": "GEAR",
    "task": "Bowl pushing",
    "source": "S09",
    "setting": "Real",
    "locator": "§5.4 · Appendix C",
    "data": {
      "type": "Rollouts",
      "detail": "Robot exploration"
    },
    "practice": {
      "type": "Reset",
      "detail": "Occasional manual nudge"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Asynchronous comparisons"
    },
    "update": {
      "type": "Policy",
      "detail": "Goal-conditioned policy"
    },
    "roles": [
      "Setup",
      "During operation",
      "Rescue"
    ],
    "evidence": "Observation",
    "human": "People seed the task with ten trajectories. Remote annotators compare states. A nearby person frees a stuck object.",
    "result": "For pushing, 22 annotators supplied 200 labels over one hour. The authors separately report a nudge roughly every 30 minutes and a prescribed corner start for evaluation.",
    "question": "How much of the remaining workload requires somebody at the robot?"
  },
  {
    "slug": "ingredients",
    "work": "Real-world RL ingredients",
    "task": "Repositioning from new starts",
    "source": "S27",
    "setting": "Sim",
    "locator": "§3 · Figs. 4–5",
    "data": {
      "type": "Rollouts",
      "detail": "Continuous experience"
    },
    "practice": {
      "type": "Reset",
      "detail": "Resets varied"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Pose distance"
    },
    "update": {
      "type": "Policy",
      "detail": "Learned controller"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Experimenters vary the start procedure, observation representation and source of reward.",
    "result": "In a single-goal condition with no episodic resets, the object stayed close to the goal during training while errors from test starts remained high.",
    "question": "Would exposing the learner to a broader distribution of starts resolve the discrepancy?"
  },
  {
    "slug": "sirius",
    "work": "SIRIUS",
    "task": "Weighting interventions in replay",
    "source": "S36",
    "setting": "Sim",
    "locator": "Fig. 6 · Round 1 ablation",
    "data": {
      "type": "Takeover",
      "detail": "Deployment data"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Replay comparison"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Intervention weights"
    },
    "update": {
      "type": "Policy",
      "detail": "Imitation update"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "The recorded transitions mark where a supervisor intervened. The ablation changes their sampling weight during training.",
    "result": "On Nut Assembly and Tool Hang, performance peaked near a training sampling share of 0.5 in the tested sweep. This quantity is a property of the sampler.",
    "question": "How much attention did it take to produce the original intervention segments?"
  },
  {
    "slug": "sirius-fleet",
    "work": "SIRIUS-Fleet",
    "task": "Learning across deployment rounds",
    "source": "S37",
    "setting": "Sim + real",
    "locator": "§4.1 · Fig. 6",
    "data": {
      "type": "Takeover",
      "detail": "Deployment rounds"
    },
    "practice": {
      "type": "Takeover",
      "detail": "Human on request"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Anomaly predictor"
    },
    "update": {
      "type": "Policy",
      "detail": "Policy and monitor"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Observation",
    "human": "The first round uses full supervision. An anomaly predictor requests assistance in the following two rounds.",
    "result": "The authors measure performance under supervision and separately evaluate the updated policy with monitoring disabled after each round.",
    "question": "How much does improved detection contribute when policy weights are held fixed?"
  },
  {
    "slug": "pip",
    "work": "PIP",
    "task": "Connector insertion",
    "source": "S43",
    "setting": "Real",
    "locator": "Figs. 4 and 6",
    "data": {
      "type": "Rollouts",
      "detail": "Motion history"
    },
    "practice": {
      "type": "Retry",
      "detail": "Perturb after a pause"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Joint motion threshold"
    },
    "update": {
      "type": "Retry action",
      "detail": "Test-time perturbation"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Designers specify an idling detector and a perturbation toward the initial configuration.",
    "result": "Across two connector types, the reported gains in full insertion were 15–35 percentage points over the base policy, with 20 trials per condition.",
    "question": "When is a pause necessary for precise contact?"
  },
  {
    "slug": "rise",
    "work": "RISE",
    "task": "Improvement in imagined rollouts",
    "source": "S46",
    "setting": "Model",
    "locator": "Policy warm-up and rollout stages · Fig. 4",
    "data": {
      "type": "Rollouts",
      "detail": "Predicted trajectories"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "World-model rollout"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Learned value model"
    },
    "update": {
      "type": "Policy",
      "detail": "Advantage conditioning"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Protocol",
    "human": "Physical demonstrations, earlier successes and failures, and human corrections inform the warm-up stage.",
    "result": "A dynamics model predicts future visual observations. A value model scores those predictions for later policy training.",
    "question": "How often do the imagined contacts occur in real trials from the same start?"
  },
  {
    "slug": "zerobot",
    "work": "ZeroBot",
    "task": "Learning from one view",
    "source": "S49",
    "setting": "Sim to real",
    "locator": "Figs. 4, 6 and 9",
    "data": {
      "type": "Rollouts",
      "detail": "Simulated contact"
    },
    "practice": {
      "type": "Reset",
      "detail": "Simulated starts"
    },
    "feedback": {
      "type": "Test",
      "detail": "Physical goal region"
    },
    "update": {
      "type": "Policy",
      "detail": "New object policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Transfer",
    "human": "The experiment supplies the object view and task goal. A generated mesh supports training in simulation.",
    "result": "The timing analysis accounts separately for creating a mesh and training a policy. The authors also compare against a manually scanned model.",
    "question": "How does the time to the first successful physical trial change for partially hidden geometry?"
  },
  {
    "slug": "lwd",
    "work": "Learning While Deploying",
    "task": "Eight physical tasks",
    "source": "S52",
    "setting": "Real",
    "locator": "§V · Table I",
    "data": {
      "type": "Takeover",
      "detail": "Fleet experience"
    },
    "practice": {
      "type": "Retry",
      "detail": "Retry enters score"
    },
    "feedback": {
      "type": "Test",
      "detail": "Human rubric"
    },
    "update": {
      "type": "Policy",
      "detail": "Action expert and critics"
    },
    "roles": [
      "Setup",
      "During operation",
      "Final test"
    ],
    "evidence": "Comparison",
    "human": "Operators can intervene online. Evaluators score long-horizon subtasks using a rubric.",
    "result": "The mean of 0.95 combines binary grocery outcomes with four long-horizon scores. A single retry or minor imperfection can receive half credit on a step.",
    "question": "How often did the robot finish every step without a retry?"
  },
  {
    "slug": "coverage",
    "work": "Coverage and reliability",
    "task": "Threading from two checkpoints",
    "source": "S53",
    "setting": "Sim",
    "locator": "§3 · Table 1",
    "data": {
      "type": "Curation",
      "detail": "Checkpoint choice"
    },
    "practice": {
      "type": "Reset",
      "detail": "Repeated samples per start"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Coverage criterion"
    },
    "update": {
      "type": "Policy",
      "detail": "Filtered imitation"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "The designer sets the checkpoint criterion and rollout budget.",
    "result": "After equal collection budgets and retraining, first-sample success was 37.1% versus 32.1% for the selected and final checkpoints. Success within 32 samples was 88.6% versus 81.2%.",
    "question": "Would this coverage predict recovery if failures displaced the objects?"
  },
  {
    "slug": "pgpg",
    "work": "PGPG",
    "task": "Synthetic preferences",
    "source": "S54",
    "setting": "Sim",
    "locator": "Eq. 3 · Table 1 · Fig. 3",
    "data": {
      "type": "Reuse",
      "detail": "Expert trajectories"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Offline comparison"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Progress difference"
    },
    "update": {
      "type": "Policy",
      "detail": "Preference fine-tuning"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Demonstrators provide references that the method uses to compare rollout segments.",
    "result": "The method subtracts progress before each segment. A stricter threshold retains fewer pairs and raises agreement with reference preferences.",
    "question": "Which failures disappear from the retained preference pairs?"
  },
  {
    "slug": "wise",
    "work": "WISE",
    "task": "Selecting imagined futures on LIBERO",
    "source": "S74",
    "setting": "Sim",
    "locator": "§5.1 · Tables 3–4",
    "data": {
      "type": "Rollouts",
      "detail": "Predicted futures"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Select before acting"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Rank action chunks"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Frozen model"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Designers choose the scoring components and the number of predictions available per decision.",
    "result": "Across four LIBERO suites, mean task success rose from 75.1% to 78.3% with four candidates instead of one. Mean runtime rose from 7.1 to 25.2 seconds per episode.",
    "question": "How much comes from the selector at a fixed candidate count?"
  },
  {
    "slug": "robodoctor",
    "work": "RoboDoctor",
    "task": "Archived refinement episodes",
    "source": "S77",
    "setting": "Sim",
    "locator": "Evaluation protocol · Table 1",
    "data": {
      "type": "Reuse",
      "detail": "Prior attempts"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Archived runs"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Best valid outcomes"
    },
    "update": {
      "type": "Program",
      "detail": "Task strategy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Observation",
    "human": "The evaluation protocol selects valid records across runs with different histories.",
    "result": "The archive covers 54 task entries. Refinement and warm-up records differ in selection opportunities and interaction budgets.",
    "question": "What survives if the same failures and budgets are assigned prospectively?"
  },
  {
    "slug": "coap",
    "work": "COAP",
    "task": "Stateful execution",
    "source": "S82",
    "setting": "Sim",
    "locator": "§§3.1–3.4 · Table 2",
    "data": {
      "type": "Reuse",
      "detail": "Shared code"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Within-episode state"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Measured object poses"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "State changes in frozen code"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Task programs and a shared library are prepared before testing.",
    "result": "Observations update variables such as object poses. Runtime execution uses a frozen program. Code revision occurs separately during development.",
    "question": "Which earlier skill breaks when a shared routine is revised?"
  },
  {
    "slug": "safedagger",
    "work": "SafeDAgger",
    "task": "TORCS driving",
    "source": "C002",
    "setting": "Sim",
    "locator": "Reference policy · algorithm 1",
    "data": {
      "type": "Demonstrations",
      "detail": "Selective action labels"
    },
    "practice": {
      "type": "Takeover",
      "detail": "Reference controller"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Predicted disagreement"
    },
    "update": {
      "type": "Policy",
      "detail": "Imitation update"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Researchers provide a rule-based controller with access to simulator state.",
    "result": "A learned gate selects states for a reference query. The query count describes calls to the controller.",
    "question": "What would an operator have to monitor to answer those same queries on a physical vehicle?"
  },
  {
    "slug": "bridge",
    "work": "BridgeData V2",
    "task": "Dataset composition",
    "source": "C005",
    "setting": "Real",
    "locator": "Fig. 3 · dataset statistics",
    "data": {
      "type": "Demonstrations",
      "detail": "Teleoperation and scripted data"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Collection sources"
    },
    "feedback": {
      "type": "Out of scope",
      "detail": "Dataset accounting"
    },
    "update": {
      "type": "Dataset",
      "detail": "Training collection"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Observation",
    "human": "People teleoperate the robot and design a scripted routine for some pick-and-place trajectories.",
    "result": "The corpus contains 50,365 expert demonstrations and 9,731 trajectories from a scripted policy across 24 environments.",
    "question": "Which of the scripted examples can a new site reproduce with its own camera layout?"
  },
  {
    "slug": "openvla",
    "work": "OpenVLA",
    "task": "Franka adaptation",
    "source": "C006",
    "setting": "Real",
    "locator": "Table 1 · Appendix Table 8",
    "data": {
      "type": "Reuse",
      "detail": "Target-task examples"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Adaptation comparison"
    },
    "feedback": {
      "type": "Test",
      "detail": "Physical task success"
    },
    "update": {
      "type": "Policy",
      "detail": "LoRA or full update"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "A team supplies downstream task examples and chooses which parameters to train.",
    "result": "Across 33 rollouts per method, rank-32 LoRA reached 68.2% and full fine-tuning reached 69.7%. The former trained about 1.4% of parameters.",
    "question": "At equal compute, could one use fewer target demonstrations?"
  },
  {
    "slug": "octo",
    "work": "Octo",
    "task": "Specifying goals on WidowX",
    "source": "C007",
    "setting": "Real",
    "locator": "WidowX goal-conditioning comparison",
    "data": {
      "type": "Reuse",
      "detail": "Image or language goal"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Goal specification"
    },
    "feedback": {
      "type": "Test",
      "detail": "Physical task success"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Goal input changes"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "The user supplies either a language command or a picture of the desired state.",
    "result": "On WidowX the authors report higher success with image goals. The image provides details about placement that a short command may leave open.",
    "question": "When is arranging a scene to take a goal image more work than a verbal instruction?"
  },
  {
    "slug": "preferences",
    "work": "Human preferences",
    "task": "Comparing short clips",
    "source": "C015",
    "setting": "Sim",
    "locator": "§2 · Fig. 1",
    "data": {
      "type": "Rollouts",
      "detail": "Trajectory segments"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Clip selection"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Human preference pairs"
    },
    "update": {
      "type": "Policy",
      "detail": "Reward model and policy"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Protocol",
    "human": "People choose which of two clips they prefer. A learned reward then scores further interactions.",
    "result": "The protocol separates human comparison from the much more frequent reward calls made by the optimizer.",
    "question": "How much information is lost if each clip ends before the consequence of a contact is visible?"
  },
  {
    "slug": "inner-monologue",
    "work": "Inner Monologue",
    "task": "Finishing a three-block stack",
    "source": "C017",
    "setting": "Real",
    "locator": "Table 2 · pick-and-place",
    "data": {
      "type": "Rollouts",
      "detail": "Repeated observations"
    },
    "practice": {
      "type": "Retry",
      "detail": "Replan after a step"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Object and success feedback"
    },
    "update": {
      "type": "Retry action",
      "detail": "Next skill choice"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "People provide the task and equip the system with object and success detection.",
    "result": "Over ten runs per condition, success was 20% with an initial object description and 100% with closed-loop object and success feedback.",
    "question": "Which feedback matters most when an object becomes visible only after a grasp?"
  },
  {
    "slug": "saycan",
    "work": "SayCan",
    "task": "Planning and executing instructions",
    "source": "C018",
    "setting": "Real",
    "locator": "Table 2 · training environment",
    "data": {
      "type": "Reuse",
      "detail": "Available skills"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Plan assessment"
    },
    "feedback": {
      "type": "Test",
      "detail": "Plan and execution"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Select an existing skill"
    },
    "roles": [
      "Setup",
      "Final test"
    ],
    "evidence": "Observation",
    "human": "People specify instructions and a repertoire of skills. The evaluation checks the plan and the physical result.",
    "result": "Across 101 instructions in the training environment, planning success was 84% and execution success was 74%.",
    "question": "Which accepted plans fail at a physical handoff between skills?"
  },
  {
    "slug": "gensim",
    "work": "GenSim",
    "task": "Creating tasks in simulation",
    "source": "C020",
    "setting": "Sim",
    "locator": "Fig. 3 · task generation",
    "data": {
      "type": "Reuse",
      "detail": "Human-curated tasks"
    },
    "practice": {
      "type": "Reset",
      "detail": "Generated scene"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Validate candidates"
    },
    "update": {
      "type": "Program",
      "detail": "Task code"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "The initial library includes ten human-curated tasks. Task generation reuses their conventions.",
    "result": "The generated task passes through program execution and demonstration checks before downstream learning.",
    "question": "Does practicing a generated task improve a held-out physical skill?"
  },
  {
    "slug": "calvin",
    "work": "CALVIN",
    "task": "Five-instruction chains",
    "source": "C023",
    "setting": "Sim",
    "locator": "Fig. 5 · long-horizon evaluation",
    "data": {
      "type": "Reuse",
      "detail": "Language instructions"
    },
    "practice": {
      "type": "Task switching",
      "detail": "Advance on success"
    },
    "feedback": {
      "type": "Test",
      "detail": "Ordered completion"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Evaluated policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Benchmark designers specify feasible chains and allowed starting states.",
    "result": "The agent advances to the next instruction after completing the previous one. Earlier actions change the scene inherited by the next skill.",
    "question": "What failures would disappear if each skill were evaluated from a fresh start?"
  },
  {
    "slug": "rlbench",
    "work": "RLBench",
    "task": "Constructing demonstrations",
    "source": "C025",
    "setting": "Sim",
    "locator": "§IV · Fig. 6",
    "data": {
      "type": "Demonstrations",
      "detail": "Planned trajectories"
    },
    "practice": {
      "type": "Reset",
      "detail": "Scene randomization"
    },
    "feedback": {
      "type": "Test",
      "detail": "Task success code"
    },
    "update": {
      "type": "Dataset",
      "detail": "Generated demonstrations"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "A task author provides a scene, waypoints, variations and a programmatic success test.",
    "result": "A motion planner uses the waypoints to generate demonstrations for new layouts. A lid task checks both its location and whether it is held.",
    "question": "How much authoring does an additional object layout require?"
  },
  {
    "slug": "aloha",
    "work": "ALOHA / ACT",
    "task": "Bimanual insertion",
    "source": "C027",
    "setting": "Sim",
    "locator": "Fig. 7 · Table I",
    "data": {
      "type": "Demonstrations",
      "detail": "Teleoperation or script"
    },
    "practice": {
      "type": "Reset",
      "detail": "Simulated starts"
    },
    "feedback": {
      "type": "Test",
      "detail": "Grasp, contact and insertion"
    },
    "update": {
      "type": "Policy",
      "detail": "Action chunking"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "An operator supplies bimanual demonstrations through leader arms. A separate condition uses scripted demonstrations.",
    "result": "On simulated insertion, ACT reached 32% from scripted data and 20% from human data. The paper reports three seeds with 50 evaluations each.",
    "question": "How does the comparison change on hardware where the scripted expert lacks simulator state?"
  },
  {
    "slug": "gps",
    "work": "Reset-free GPS",
    "task": "Block pushing",
    "source": "C030",
    "setting": "Real",
    "locator": "§V · physical block pushing",
    "data": {
      "type": "Rollouts",
      "detail": "Policy trials"
    },
    "practice": {
      "type": "Reset",
      "detail": "Random manual placement"
    },
    "feedback": {
      "type": "Out of scope",
      "detail": "Start condition"
    },
    "update": {
      "type": "Policy",
      "detail": "Guided policy search"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Protocol",
    "human": "An operator places the block at a random location at the beginning of each trial.",
    "result": "The method relaxes the precision required of the reset. A person still restores the block for every trial in this experiment.",
    "question": "How much placement time is saved by tolerating a wider spread of starts?"
  },
  {
    "slug": "recovery-rl",
    "work": "Recovery RL",
    "task": "Risk before a failure",
    "source": "C031",
    "setting": "Sim + real",
    "locator": "Fig. 2 · Fig. 6",
    "data": {
      "type": "Rollouts",
      "detail": "Risk estimates"
    },
    "practice": {
      "type": "Prevention",
      "detail": "Switch before a violation"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Risk threshold"
    },
    "update": {
      "type": "Retry action",
      "detail": "Preventive action"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Designers define constraints and a risk threshold. A learned risk estimate can trigger a recovery policy.",
    "result": "The policy can intervene before a violation. This timing differs from a retry after the object has already moved.",
    "question": "How often does an early switch block useful practice?"
  },
  {
    "slug": "rig",
    "work": "RIG",
    "task": "Relabeling replay",
    "source": "C032",
    "setting": "Model",
    "locator": "Goal relabeling · method",
    "data": {
      "type": "Reuse",
      "detail": "Recorded transitions"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Replay update"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Latent goal distance"
    },
    "update": {
      "type": "Policy",
      "detail": "Goal-conditioned policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "The designer supplies the representation-learning and reward procedures.",
    "result": "A transition retains the observed action and consequence while receiving a new latent goal and recomputed reward.",
    "question": "Which relabeled goals correspond to tasks that a user would actually request?"
  },
  {
    "slug": "skew-fit",
    "work": "Skew-Fit",
    "task": "Visual goal coverage",
    "source": "C033",
    "setting": "Model",
    "locator": "Goal distribution · visual door",
    "data": {
      "type": "Rollouts",
      "detail": "Visited images"
    },
    "practice": {
      "type": "Resample",
      "detail": "Sample new goals"
    },
    "feedback": {
      "type": "Selection",
      "detail": "State frequency"
    },
    "update": {
      "type": "Policy",
      "detail": "Goal distribution and policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Researchers choose the observation space and goal-sampling rule.",
    "result": "Giving rarely visited states more weight changes the goal distribution. The visual door examples include a wider range of door angles.",
    "question": "When does greater visual diversity expand the range of useful behavior?"
  },
  {
    "slug": "grasping",
    "work": "Baxter grasping",
    "task": "Autonomous grasp collection",
    "source": "C035",
    "setting": "Real",
    "locator": "Trial and Error Experiments · Fig. 2",
    "data": {
      "type": "Rollouts",
      "detail": "Sampled grasps"
    },
    "practice": {
      "type": "Resample",
      "detail": "Sample another object region"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Gripper force after lift"
    },
    "update": {
      "type": "Dataset",
      "detail": "Labeled grasp examples"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "People start the robot and distribute objects across the table.",
    "result": "The system samples grasp configurations and labels attempts from gripper force after a 20 cm lift. A cluttered table leaves other objects available when one rolls away.",
    "question": "How often does this label agree with a successful delivery to a destination?"
  },
  {
    "slug": "halter-time",
    "work": "HALTER",
    "task": "Operator time and cycle time",
    "source": "S20",
    "setting": "Real",
    "locator": "Table II · §IV-C",
    "data": {
      "type": "Reuse",
      "detail": "Reset skills"
    },
    "practice": {
      "type": "Reset",
      "detail": "Plan and verify resets"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Check object relations"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Evaluation campaign"
    },
    "roles": [
      "Setup",
      "Rescue"
    ],
    "evidence": "Comparison",
    "human": "People supply the reset skills and handle failures. Each intervention is charged the cost of a manual reset.",
    "result": "For 100 episodes, estimated operator time fell from 88 to 24 minutes while cycle time rose from 53 to 121 seconds per episode.",
    "question": "How many trials must share the setup cost before the time savings outweigh preparation?"
  },
  {
    "slug": "hil-serl-ram",
    "work": "HIL-SERL",
    "task": "RAM insertion",
    "source": "S13",
    "setting": "Real",
    "locator": "§4.5 · Table 1(b) · App. A.1",
    "data": {
      "type": "Takeover",
      "detail": "Interactive corrections"
    },
    "practice": {
      "type": "Reset",
      "detail": "Scripted reset"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Binary success reward"
    },
    "update": {
      "type": "Policy",
      "detail": "Off-policy RL"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "Operators provide demonstrations and corrective actions in the full training condition.",
    "result": "Success reached 100% in the full configuration and 48% with 200 offline demonstrations and no online corrections.",
    "question": "Where in the approach would a single correction help most?"
  },
  {
    "slug": "dagger",
    "work": "DAgger",
    "task": "Driving in a racing game",
    "source": "S26",
    "setting": "Sim",
    "locator": "Algorithm 1 · racing experiment",
    "data": {
      "type": "Demonstrations",
      "detail": "Expert labels on visited states"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Trajectory collection"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Reference steering action"
    },
    "update": {
      "type": "Policy",
      "detail": "Aggregate and retrain"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Protocol",
    "human": "A human supplies steering commands while observing the game.",
    "result": "The learner can control the vehicle even as the expert labels its states throughout a trajectory.",
    "question": "Which states can be left unlabeled without sacrificing recovery?"
  },
  {
    "slug": "lazydagger",
    "work": "LazyDAgger",
    "task": "Fabric manipulation",
    "source": "S33",
    "setting": "Real",
    "locator": "Table I · physical fabric study",
    "data": {
      "type": "Takeover",
      "detail": "Supervisor actions"
    },
    "practice": {
      "type": "Takeover",
      "detail": "Separate handoff thresholds"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Policy disagreement"
    },
    "update": {
      "type": "Retry action",
      "detail": "Control allocation"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "A supervisor provides actions during a takeover and helps determine when control can return.",
    "result": "Across ten assisted trials per condition the method recorded 21 switches, 43 supervisor actions and eight successes. SafeDAgger recorded 53 switches, 34 supervisor actions and two successes.",
    "question": "How much attention did the operator need between handoffs?"
  },
  {
    "slug": "fleet-dagger",
    "work": "Fleet-DAgger",
    "task": "Four-arm block pushing",
    "source": "S35",
    "setting": "Real",
    "locator": "Fig. 5 · App. 8.3.3",
    "data": {
      "type": "Takeover",
      "detail": "Remote steering"
    },
    "practice": {
      "type": "Reset",
      "detail": "Retrieve unreachable blocks"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Allocate requests"
    },
    "update": {
      "type": "Retry action",
      "detail": "Choose which arm to help"
    },
    "roles": [
      "During operation",
      "Rescue"
    ],
    "evidence": "Comparison",
    "human": "Two supervisors can steer four robot arms remotely. They physically reposition a cube if the arm can no longer reach it.",
    "result": "The hardware experiment compared allocation rules over three runs each. The study tracks idle time as well as successful trials.",
    "question": "Does a different response delay change the preferred request order?"
  },
  {
    "slug": "mtrf",
    "work": "MTRF",
    "task": "In-hand manipulation",
    "source": "C029",
    "setting": "Real",
    "locator": "§VI · Fig. 10",
    "data": {
      "type": "Rollouts",
      "detail": "Robot practice"
    },
    "practice": {
      "type": "Task switching",
      "detail": "Task graph"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Task rewards"
    },
    "update": {
      "type": "Policy",
      "detail": "Multiple skills"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Observation",
    "human": "People specify the transitions between tasks and their rewards and position the objects.",
    "result": "The authors report about 60 hours of physical training without human intervention during that run. Repositioning can become another task.",
    "question": "Which dropped poses lie outside the task graph?"
  },
  {
    "slug": "leave-no-trace",
    "work": "Leave no Trace",
    "task": "Pusher",
    "source": "S04",
    "setting": "Sim",
    "locator": "§§4.1 and 6.2",
    "data": {
      "type": "Rollouts",
      "detail": "Forward and reset trials"
    },
    "practice": {
      "type": "Reset",
      "detail": "Learned reset policy"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Estimated reset value"
    },
    "update": {
      "type": "Policy",
      "detail": "Forward and reset policies"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Researchers set the reset reward, thresholds and allowed failures before an external reset.",
    "result": "In simulated Pusher the method reached comparable final reward with roughly half as many hard resets, while learning more slowly.",
    "question": "What operator time would the external resets require on hardware?"
  },
  {
    "slug": "fastrlap",
    "work": "FastRLAP",
    "task": "Learning a physical course",
    "source": "S51",
    "setting": "Real",
    "locator": "System design · autonomous recovery",
    "data": {
      "type": "Demonstrations",
      "detail": "Initial course lap"
    },
    "practice": {
      "type": "Retry",
      "detail": "Resume driving"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Onboard motion estimates"
    },
    "update": {
      "type": "Policy",
      "detail": "Online driving policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "A person drives the initial lap to define a course and checkpoints.",
    "result": "Onboard motion estimates detect collisions and lack of progress. The vehicle can recover from its current location and resume the course.",
    "question": "Which obstacles leave too little room to maneuver?"
  },
  {
    "slug": "roboclaw",
    "work": "RoboClaw",
    "task": "Paired inverse skills",
    "source": "S47",
    "setting": "Real",
    "locator": "§§3.2–3.3 and 4.4",
    "data": {
      "type": "Reuse",
      "detail": "Skill library"
    },
    "practice": {
      "type": "Reset",
      "detail": "Invoke inverse behavior"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Subtask completion"
    },
    "update": {
      "type": "Retry action",
      "detail": "Choose a recovery skill"
    },
    "roles": [
      "Setup",
      "Rescue"
    ],
    "evidence": "Protocol",
    "human": "People design paired tasks and may be called when recovery fails.",
    "result": "An empty grasp may allow a direct retry. A displaced bottle can require a separate recovery skill before the task resumes.",
    "question": "How much extra teaching did each new recovery skill require?"
  },
  {
    "slug": "pebble",
    "work": "PEBBLE",
    "task": "Learning from preferences",
    "source": "C014",
    "setting": "Sim",
    "locator": "§§5.3–5.4",
    "data": {
      "type": "Rollouts",
      "detail": "Selected pairs of clips"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Preference queries"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Learned preference reward"
    },
    "update": {
      "type": "Policy",
      "detail": "Relabel replay and update"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Protocol",
    "human": "A scripted teacher answers most experiments. A separate set uses human comparisons.",
    "result": "When the reward model changes, the learner can recompute rewards on experience collected earlier.",
    "question": "How many comparisons from a person would give the same downstream policy gain as the scripted teacher?"
  },
  {
    "slug": "knowno",
    "work": "KnowNo",
    "task": "Ambiguous task instructions",
    "source": "S38",
    "setting": "Real",
    "locator": "Table 2 · plan and task success",
    "data": {
      "type": "Reuse",
      "detail": "Calibrated planner"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Before execution"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Ask for clarification"
    },
    "update": {
      "type": "Retry action",
      "detail": "Choose a plan"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "People supply calibration examples and clarify ambiguous instructions when asked.",
    "result": "The authors distinguish planning success of 0.87 from physical task success of 0.76 in the comparison.",
    "question": "Which failures could a better clarification prevent before motion starts?"
  },
  {
    "slug": "rl-vlm-f",
    "work": "RL-VLM-F",
    "task": "Relative visual progress",
    "source": "S40",
    "setting": "Sim",
    "locator": "Figs. 4 and 6",
    "data": {
      "type": "Rollouts",
      "detail": "Pairs of images"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Compare two observations"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Which image is closer?"
    },
    "update": {
      "type": "Policy",
      "detail": "Reward-guided policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "A task description specifies the desired outcome.",
    "result": "Comparing images can supply preferences for training a reward model. Agreement deteriorates when the two frames show very similar progress.",
    "question": "Which independent signal establishes that the task is actually complete?"
  },
  {
    "slug": "ars",
    "work": "ARS",
    "task": "Three-screw fastening",
    "source": "S71",
    "setting": "Real",
    "locator": "Table 5 · Appendix G",
    "data": {
      "type": "Curation",
      "detail": "Video segments"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Select training segments"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Review progress in video"
    },
    "update": {
      "type": "Policy",
      "detail": "Retrain on selected chunks"
    },
    "roles": [
      "Setup",
      "Final test"
    ],
    "evidence": "Comparison",
    "human": "A person checks all three screws at test time.",
    "result": "With one training seed and 200 test trials, reported success was 50.5% for all chunks and 72% after ARS selection. Visual references were studied separately.",
    "question": "How often does the judge miss an incomplete fastening as the policy changes?"
  },
  {
    "slug": "simpler",
    "work": "SIMPLER",
    "task": "Ranking physical policies",
    "source": "C024",
    "setting": "Sim to real",
    "locator": "Evaluation metrics · robot comparisons",
    "data": {
      "type": "Rollouts",
      "detail": "Matched simulation scenes"
    },
    "practice": {
      "type": "Reset",
      "detail": "Simulator starts"
    },
    "feedback": {
      "type": "Test",
      "detail": "Ranking agreement"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Policy evaluation"
    },
    "roles": [
      "Setup",
      "Final test"
    ],
    "evidence": "Comparison",
    "human": "People build matched scenes and supply real-world reference evaluations.",
    "result": "The study compares simulated and physical policy rankings. Agreement in aggregate can coexist with a reversed pair of checkpoints.",
    "question": "How costly is selecting the wrong checkpoint when scores are close?"
  },
  {
    "slug": "eureka",
    "work": "Eureka",
    "task": "Running gait design",
    "source": "S07",
    "setting": "Sim",
    "locator": "Human feedback · locomotion study",
    "data": {
      "type": "Rollouts",
      "detail": "Simulated gait videos"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Reward search"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Speed and human preference"
    },
    "update": {
      "type": "Program",
      "detail": "Reward code"
    },
    "roles": [
      "Setup",
      "During operation",
      "Final test"
    ],
    "evidence": "Comparison",
    "human": "A human describes the preferred movement. Participants compare the resulting gait videos.",
    "result": "The original gait was faster, yet 15 of 20 participants preferred the gait developed with human feedback.",
    "question": "Would the same preference persist at a matched running speed?"
  },
  {
    "slug": "ibrl",
    "work": "IBRL",
    "task": "Drawer opening",
    "source": "S39",
    "setting": "Real",
    "locator": "Table I · §XII-A–B",
    "data": {
      "type": "Demonstrations",
      "detail": "30 demonstrations"
    },
    "practice": {
      "type": "Reset",
      "detail": "Manual drawer closure"
    },
    "feedback": {
      "type": "Test",
      "detail": "Side camera detects red patch"
    },
    "update": {
      "type": "Policy",
      "detail": "Imitation-based proposals"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "Both methods receive 30 demonstrations. A person closes the drawer when necessary and a side camera detects a red patch.",
    "result": "At 10,000 interaction steps IBRL achieved 100% versus 0% for RLPD. At 16,000 steps the figures were 95% and 85%, with 20 evaluations per setting.",
    "question": "How long should a team continue practicing before requesting another demonstration?"
  },
  {
    "slug": "aspire",
    "work": "ASPIRE",
    "task": "Bowl on plate",
    "source": "A10",
    "setting": "Sim to real",
    "locator": "Table 1 · hardware transfer",
    "data": {
      "type": "Reuse",
      "detail": "Simulated skill references"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Development comparison"
    },
    "feedback": {
      "type": "Test",
      "detail": "Independent hardware trials"
    },
    "update": {
      "type": "Program",
      "detail": "Target program"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Transfer",
    "human": "The target robot still needs perception, calibration and control interfaces.",
    "result": "Both programs succeeded in 20 of 20 trials. Access to skill references reduced tokens to the first successful program from 8.65 million to 5.11 million.",
    "question": "How much setup or debugging time did this save a person?"
  },
  {
    "slug": "da",
    "work": "D&A",
    "task": "Video description and assessment",
    "source": "S73",
    "setting": "Model",
    "locator": "§IV · Table I",
    "data": {
      "type": "Rollouts",
      "detail": "Recorded video"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Post-episode judgment"
    },
    "feedback": {
      "type": "Test",
      "detail": "Rank agreement"
    },
    "update": {
      "type": "Fixed at test",
      "detail": "Scoring prompt varied"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "The task author specifies the goal. The system uses task-relevant entities and a success criterion.",
    "result": "Kendall’s rank correlation was 0.486 for the naive prompt, 0.343 after separation alone and 0.626 with grounding and a criterion.",
    "question": "When does a better ordering also improve absolute success detection?"
  },
  {
    "slug": "revolve",
    "work": "REVOLVE",
    "task": "Retrieving scoring mistakes",
    "source": "S19",
    "setting": "Real",
    "locator": "Table III",
    "data": {
      "type": "Reuse",
      "detail": "Past judging errors"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Scoring comparison"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Retrieved examples"
    },
    "update": {
      "type": "Dataset",
      "detail": "External case memory"
    },
    "roles": [
      "Audit"
    ],
    "evidence": "Observation",
    "human": "A person checks errors that are stored as references for later judgments.",
    "result": "Reported judge accuracy rose from 72% to 80.5% across four updates. Human-verified disagreements enter memory. The table gives no sample count for each accuracy estimate.",
    "question": "Would the gain persist on independently labeled new rollouts?"
  },
  {
    "slug": "droid",
    "work": "DROID",
    "task": "Scene diversity",
    "source": "S12",
    "setting": "Real",
    "locator": "Fig. 10",
    "data": {
      "type": "Demonstrations",
      "detail": "Distributed collection"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Training subset choice"
    },
    "feedback": {
      "type": "Test",
      "detail": "Unseen scenes"
    },
    "update": {
      "type": "Policy",
      "detail": "Co-trained policy"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "Collectors move standardized robot stations and demonstrate across locations.",
    "result": "The paper compares two sets of 7,362 episodes under matched co-training. More diverse sampling outperformed sampling from the 20 most common scenes.",
    "question": "How much additional travel and calibration time buys the observed generalization?"
  },
  {
    "slug": "autort",
    "work": "AutoRT",
    "task": "Proposing physical tasks",
    "source": "S10",
    "setting": "Real",
    "locator": "Task orchestration · proposal audit",
    "data": {
      "type": "Rollouts",
      "detail": "Fleet collection"
    },
    "practice": {
      "type": "Task switching",
      "detail": "Choose a new task"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Review proposals"
    },
    "update": {
      "type": "Dataset",
      "detail": "Physical episodes"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Audit",
    "human": "Supervisors monitor several robots and review proposed tasks.",
    "result": "In the reported audit, the language filter detected 17 of 31 unsuitable proposals across 64 scenes.",
    "question": "How does human attention scale when many proposals arrive together?"
  },
  {
    "slug": "robocat",
    "work": "RoboCat",
    "task": "Sawyer stacking",
    "source": "S06",
    "setting": "Real",
    "locator": "Fig. 10 · specialist data ablation",
    "data": {
      "type": "Reuse",
      "detail": "Specialist trajectories"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Training data varied"
    },
    "feedback": {
      "type": "Test",
      "detail": "Physical stacking"
    },
    "update": {
      "type": "Policy",
      "detail": "Generalist retraining"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "People demonstrate the target tasks. Specialists add their own execution trajectories.",
    "result": "Success on Sawyer blue-object stacking rose from 27% to 46% with additional specialist data while human demonstrations were held fixed.",
    "question": "Does the same data reduce teaching on a task no specialist has practiced?"
  },
  {
    "slug": "harness",
    "work": "RoboCasa development",
    "task": "Active viewing and diagnosis",
    "source": "S70",
    "setting": "Sim",
    "locator": "Development log · active viewing",
    "data": {
      "type": "Reuse",
      "detail": "Earlier failure logs"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Simulation development"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Evaluator diagnostics"
    },
    "update": {
      "type": "Program",
      "detail": "Perception and skill code"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Observation",
    "human": "Researchers repair the evaluator so the agent can recognize that an object is outside the camera view.",
    "result": "The agent then creates an active-viewing skill. The study records 113 human harness repairs across the entire run.",
    "question": "Can the agent learn to detect missing diagnostic information on a different task?"
  },
  {
    "slug": "demo-score-square",
    "work": "Demo-SCORE",
    "task": "Square and orientation coverage",
    "source": "S42",
    "setting": "Sim",
    "locator": "App. F · Table VII · standard environment",
    "data": {
      "type": "Curation",
      "detail": "Existing demonstrations"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Dataset selection"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Rollout-based curation"
    },
    "update": {
      "type": "Policy",
      "detail": "Imitation update"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "The experimenters vary how two demonstration strategies are distributed across two groups of initial nut orientations.",
    "result": "With an even mixture in both groups, Demo-SCORE reached 91.4% versus 76.2% for Auto-IL. With only Square A in the even group and equal proportions in the odd group the order reversed, 52.3% versus 56.2%.",
    "question": "Can a minimum coverage requirement preserve the benefit of pruning in both mixtures?"
  },
  {
    "slug": "hg-dagger",
    "work": "HG-DAgger",
    "task": "Vehicle takeover",
    "source": "C001",
    "setting": "Real",
    "locator": "Physical driving experiment · p. 4",
    "data": {
      "type": "Takeover",
      "detail": "Driving corrections"
    },
    "practice": {
      "type": "Takeover",
      "detail": "Operator takes control"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Human judgment"
    },
    "update": {
      "type": "Policy",
      "detail": "Imitation update"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Protocol",
    "human": "A supervisor decides when to intervene. The vehicle experiment also includes a separate safety driver.",
    "result": "The learner can steer between interventions while two distinct human responsibilities remain active.",
    "question": "How much time must the supervisor spend continuously watching the vehicle?"
  },
  {
    "slug": "oxe",
    "work": "Open X-Embodiment",
    "task": "Pooling robot demonstrations",
    "source": "C004",
    "setting": "Real",
    "locator": "Dataset description · pp. 1–2",
    "data": {
      "type": "Reuse",
      "detail": "Existing robot datasets"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Dataset assembly"
    },
    "feedback": {
      "type": "Out of scope",
      "detail": "Dataset accounting"
    },
    "update": {
      "type": "Dataset",
      "detail": "Shared robot corpus"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Participating teams contribute data collected on different robot platforms and align their formats.",
    "result": "The pooled resource spans 22 robot embodiments. Individual sites supplied the original action records.",
    "question": "How much new alignment work does a platform outside the original set require?"
  },
  {
    "slug": "rlpd",
    "work": "RLPD",
    "task": "Mixing prior and new data",
    "source": "C012",
    "setting": "Sim + real",
    "locator": "§4 · symmetric sampling",
    "data": {
      "type": "Reuse",
      "detail": "Prior and online replay"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Sampling decision"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Value learning"
    },
    "update": {
      "type": "Policy",
      "detail": "Off-policy update"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "The training setup includes an existing dataset and an environment that returns rewards.",
    "result": "Training batches combine previous experience with new interaction. The amount of online experience and the amount inherited are separate quantities.",
    "question": "How does changing the quality of prior examples affect the need for fresh practice?"
  },
  {
    "slug": "roboclip",
    "work": "RoboCLIP",
    "task": "Specifying a task by video",
    "source": "C013",
    "setting": "Sim",
    "locator": "Video demonstration and reward formulation",
    "data": {
      "type": "Demonstrations",
      "detail": "Reference video"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Task specification"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Video similarity"
    },
    "update": {
      "type": "Policy",
      "detail": "Terminal reward"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "A person provides a video example or a short description of the task.",
    "result": "The system compares a completed trajectory with a reference. A video can be recorded by a person in an environment different from the robot’s.",
    "question": "Does the score distinguish completion from a visually similar near miss?"
  },
  {
    "slug": "code-as-policies",
    "work": "Code as Policies",
    "task": "Waiting for an object",
    "source": "C016",
    "setting": "Real",
    "locator": "Robot-centric programs · tabletop examples",
    "data": {
      "type": "Reuse",
      "detail": "Perception and control APIs"
    },
    "practice": {
      "type": "Retry",
      "detail": "Check observations again"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Detect the requested object"
    },
    "update": {
      "type": "Program",
      "detail": "Generated task program"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "A developer supplies perception and control functions. A user gives an instruction.",
    "result": "The generated program can wait for an egg to appear before placing it on the requested plate. Observations control when the next action runs.",
    "question": "Which new objects require a change to the perception interface?"
  },
  {
    "slug": "dreureka",
    "work": "DrEureka",
    "task": "Quadruped transfer",
    "source": "C019",
    "setting": "Sim to real",
    "locator": "Locomotion · parameter-prior ablation",
    "data": {
      "type": "Rollouts",
      "detail": "Simulation trials"
    },
    "practice": {
      "type": "Reset",
      "detail": "Simulated training"
    },
    "feedback": {
      "type": "Test",
      "detail": "Physical forward speed"
    },
    "update": {
      "type": "Training recipe",
      "detail": "Randomization ranges"
    },
    "roles": [
      "Setup",
      "Final test"
    ],
    "evidence": "Comparison",
    "human": "Researchers provide the simulation setup and physical testing protocol.",
    "result": "The language model uses tolerance information estimated in simulation to propose randomization ranges. Physical evaluation tests the resulting policies.",
    "question": "Would a subsequent round benefit from access to the measured hardware failures?"
  },
  {
    "slug": "libero",
    "work": "LIBERO",
    "task": "Spatial task retention",
    "source": "C022",
    "setting": "Sim",
    "locator": "Table 2 · LIBERO-Spatial",
    "data": {
      "type": "Reuse",
      "detail": "Replay earlier tasks"
    },
    "practice": {
      "type": "Reset",
      "detail": "Benchmark layouts"
    },
    "feedback": {
      "type": "Test",
      "detail": "Prior-task performance"
    },
    "update": {
      "type": "Policy",
      "detail": "Sequential training"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "The benchmark provides language-conditioned tasks and teleoperated examples.",
    "result": "With the same ResNet-T architecture, the reported negative backward transfer was 0.81 for sequential fine-tuning and 0.27 with replay. A smaller value means less loss on old tasks.",
    "question": "How much new practice is needed to restore skills that have regressed?"
  },
  {
    "slug": "qt-opt",
    "work": "QT-Opt",
    "task": "Bin grasping",
    "source": "C034",
    "setting": "Real",
    "locator": "Grasp collection and reward design",
    "data": {
      "type": "Rollouts",
      "detail": "Physical grasp attempts"
    },
    "practice": {
      "type": "Reset",
      "detail": "Periodic bin changes"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Lift and drop checks"
    },
    "update": {
      "type": "Policy",
      "detail": "Value-based grasping"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Protocol",
    "human": "The collection system uses a scripted starting routine and people replace the bin contents periodically.",
    "result": "Robot trials supply successes and failures for value learning. A physical grasp test supplies a repeatable reward signal.",
    "question": "Which new objects would require a change in the reward test?"
  },
  {
    "slug": "minitaur",
    "work": "Minitaur locomotion",
    "task": "Walking in a confined area",
    "source": "S29",
    "setting": "Real",
    "locator": "§§4.1, 5.1–5.2 and 6",
    "data": {
      "type": "Rollouts",
      "detail": "Walking practice"
    },
    "practice": {
      "type": "Task switching",
      "detail": "Head toward workspace center"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Position and orientation"
    },
    "update": {
      "type": "Policy",
      "detail": "Walking control"
    },
    "roles": [
      "Setup",
      "Rescue"
    ],
    "evidence": "Observation",
    "human": "People design a direction-selection rule and stand-up controller. They free the robot when it gets stuck.",
    "result": "On flat ground two of three runs needed no intervention and the third needed two. Changes of terrain also changed workspace size.",
    "question": "How much does workspace area affect calls on the same terrain?"
  },
  {
    "slug": "soe",
    "work": "SOE",
    "task": "Latent exploration",
    "source": "S44",
    "setting": "Real",
    "locator": "Table I · Flexiv tasks",
    "data": {
      "type": "Rollouts",
      "detail": "Latent perturbations"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Exploration comparison"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Optional human selection"
    },
    "update": {
      "type": "Policy",
      "detail": "Updated behavior"
    },
    "roles": [
      "Setup",
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "People supply initial demonstrations and can select among trajectories in a separate condition.",
    "result": "The authors report gains after one exploration round on three physical tasks. Human selection is an additional condition.",
    "question": "Which selection gains persist when the time spent reviewing attempts is included?"
  },
  {
    "slug": "swam",
    "work": "SWAM",
    "task": "Combining egocentric and handheld video",
    "source": "S76",
    "setting": "Sim",
    "locator": "Tables 5–7 · RoboTwin",
    "data": {
      "type": "Reuse",
      "detail": "Video and action data"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Pretraining mixture"
    },
    "feedback": {
      "type": "Test",
      "detail": "Downstream success"
    },
    "update": {
      "type": "Policy",
      "detail": "Joint video and action model"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "People record egocentric and handheld examples. Only examples with action labels supply the action loss.",
    "result": "The reported mixture ablation favors combined egocentric and UMI sampling over either source alone under the tested optimization budget.",
    "question": "How does the comparison change at a fixed recording budget?"
  },
  {
    "slug": "cupid",
    "work": "CUPID",
    "task": "Ranking demonstrations",
    "source": "agia2025cupid",
    "setting": "Sim",
    "locator": "Influence-based data curation · p. 2",
    "data": {
      "type": "Curation",
      "detail": "Existing demonstrations"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Dataset selection"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Estimated influence on return"
    },
    "update": {
      "type": "Policy",
      "detail": "Retrain on a subset"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Previously collected demonstrations remain the candidate pool.",
    "result": "CUPID estimates how individual demonstrations affect behavior during execution and uses this estimate to select a subset.",
    "question": "Which infrequent starts lose their only demonstrations?"
  },
  {
    "slug": "acdc",
    "work": "ACDC",
    "task": "Reconstructing related scenes",
    "source": "dai2025acdc",
    "setting": "Sim to real",
    "locator": "Digital cousins · definition and transfer study",
    "data": {
      "type": "Reuse",
      "detail": "Scenes with shared affordances"
    },
    "practice": {
      "type": "Reset",
      "detail": "Generated scene variants"
    },
    "feedback": {
      "type": "Test",
      "detail": "Physical transfer"
    },
    "update": {
      "type": "Policy",
      "detail": "Simulation-trained policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Transfer",
    "human": "The collection setup supplies a description of a physical scene and an asset collection.",
    "result": "The method varies scene geometry while preserving relevant affordances. A transfer experiment tests what the policy can use in the physical scene.",
    "question": "Which changes in contact geometry invalidate a proposed substitute?"
  },
  {
    "slug": "dreamgen",
    "work": "DreamGen",
    "task": "Learning from generated videos",
    "source": "jang2025dreamgen",
    "setting": "Model",
    "locator": "Neural trajectories · p. 2",
    "data": {
      "type": "Reuse",
      "detail": "Generated videos"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Offline generation"
    },
    "feedback": {
      "type": "Out of scope",
      "detail": "Infer action targets"
    },
    "update": {
      "type": "Dataset",
      "detail": "Video and pseudo-actions"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "The system builds on recorded data and task prompts.",
    "result": "A latent action model or inverse dynamics model supplies proxy actions for generated video. The action targets are inferred.",
    "question": "Which inferred actions need a hardware check before deployment?"
  },
  {
    "slug": "dexmimicgen",
    "work": "DexMimicGen",
    "task": "Bimanual demonstration generation",
    "source": "jiang2025dexmimicgen",
    "setting": "Sim",
    "locator": "Coordination and synchronization · p. 2",
    "data": {
      "type": "Demonstrations",
      "detail": "Seed demonstrations"
    },
    "practice": {
      "type": "Reset",
      "detail": "New object configurations"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Coordinated generation"
    },
    "update": {
      "type": "Dataset",
      "detail": "Bimanual trajectories"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "People supply demonstrations of coordinated manipulation.",
    "result": "During coordinated phases, the generator synchronizes the two arms. Replaying a motion requires preserving the relation between the two hands.",
    "question": "Which changes in object pose break the timing of the handoff?"
  },
  {
    "slug": "egomimic",
    "work": "EgoMimic",
    "task": "Egocentric imitation",
    "source": "kareer2025egomimic",
    "setting": "Real",
    "locator": "§III · cross-embodiment alignment",
    "data": {
      "type": "Demonstrations",
      "detail": "Human video and robot examples"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Capture interface"
    },
    "feedback": {
      "type": "Test",
      "detail": "Physical manipulation"
    },
    "update": {
      "type": "Policy",
      "detail": "Co-trained policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Collectors wear cameras and record hand movements. The training mixture also includes robot teleoperation.",
    "result": "Human observations and hand motion are aligned with the bimanual robot. Robot-free capture covers one part of the training pipeline.",
    "question": "How much target-robot recording can be saved after including alignment work?"
  },
  {
    "slug": "articulate",
    "work": "Articulate-Anything",
    "task": "Object articulation",
    "source": "le2025articulate",
    "setting": "Model",
    "locator": "Method overview · p. 2",
    "data": {
      "type": "Reuse",
      "detail": "Observations of an object"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Modeling step"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Iterative visual assessment"
    },
    "update": {
      "type": "Program",
      "detail": "Articulated object model"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "A user supplies observations of the object to be modeled.",
    "result": "A vision-language model iteratively constructs an articulated description. The resulting asset is an input to later simulation.",
    "question": "Which errors in a reconstructed joint change the downstream policy?"
  },
  {
    "slug": "domain-cues",
    "work": "Sim and real dynamics",
    "task": "Distinguishing training domains",
    "source": "lei2026mechanistic",
    "setting": "Sim to real",
    "locator": "Representation and dynamics analysis",
    "data": {
      "type": "Reuse",
      "detail": "Mixed-domain data"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Training mixture"
    },
    "feedback": {
      "type": "Test",
      "detail": "Transfer under domain shifts"
    },
    "update": {
      "type": "Policy",
      "detail": "Co-trained actions"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Researchers vary how observations distinguish simulated and physical domains.",
    "result": "The analysis separates aligning representations from recognizing which dynamics apply to an action.",
    "question": "When does removing a visual domain cue also remove useful information?"
  },
  {
    "slug": "farl",
    "work": "FARL",
    "task": "Preventing a call for help",
    "source": "li2026farl",
    "setting": "Real",
    "locator": "§VI-C · failure demonstrations",
    "data": {
      "type": "Demonstrations",
      "detail": "Teleoperated failures"
    },
    "practice": {
      "type": "Prevention",
      "detail": "Act before a failure"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Predicted intervention risk"
    },
    "update": {
      "type": "Policy",
      "detail": "Recovery policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Operators steer into failure states to supply some of the training data.",
    "result": "A critic estimates when a failure may require help. A second policy can act before the predicted event.",
    "question": "How many prevented calls offset the time spent demonstrating failures?"
  },
  {
    "slug": "scaling",
    "work": "Handheld imitation",
    "task": "Object and scene diversity",
    "source": "lin2025datascaling",
    "setting": "Real",
    "locator": "Single-task scaling experiments",
    "data": {
      "type": "Demonstrations",
      "detail": "Handheld trajectories"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Allocation across sites"
    },
    "feedback": {
      "type": "Test",
      "detail": "Unseen objects and scenes"
    },
    "update": {
      "type": "Policy",
      "detail": "Single-task imitation"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "Collectors vary the number of demonstrations, objects and environments.",
    "result": "New objects and scenes and extra examples in a familiar scene have different effects on generalization under the tested conditions.",
    "question": "What allocation works best when moving sites takes most of the collection day?"
  },
  {
    "slug": "co-training",
    "work": "Sim-and-real co-training",
    "task": "Arm and humanoid transfer",
    "source": "maddukuri2025simreal",
    "setting": "Sim to real",
    "locator": "Physical transfer experiments",
    "data": {
      "type": "Reuse",
      "detail": "Simulated and real examples"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Data mixing"
    },
    "feedback": {
      "type": "Test",
      "detail": "Physical deployment"
    },
    "update": {
      "type": "Policy",
      "detail": "Jointly trained policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "The training setup includes physical demonstrations alongside synthetic examples.",
    "result": "The paper compares co-training with training on real data alone. Its average improvement is relative to the real-data baseline.",
    "question": "Which real examples matter most as the simulated portion grows?"
  },
  {
    "slug": "iwr",
    "work": "IWR",
    "task": "Bottleneck interventions",
    "source": "mandlekar2021iwr",
    "setting": "Sim",
    "locator": "Single-operator study · p. 6",
    "data": {
      "type": "Takeover",
      "detail": "Corrective actions"
    },
    "practice": {
      "type": "Takeover",
      "detail": "Operator steering"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Intervention weighting"
    },
    "update": {
      "type": "Policy",
      "detail": "Weighted imitation"
    },
    "roles": [
      "During operation"
    ],
    "evidence": "Comparison",
    "human": "A person supplies actions at difficult states or provides additional full demonstrations.",
    "result": "At matched annotated sample counts, success was 87.3% versus 76.7% on Threading and 87.5% versus 64.9% on Coffee Machine for IWR and full demonstrations.",
    "question": "Would the same advantage hold at equal monitoring and teaching time?"
  },
  {
    "slug": "mimicgen",
    "work": "MimicGen",
    "task": "Replaying demonstration segments",
    "source": "mandlekar2023mimicgen",
    "setting": "Sim",
    "locator": "Generation procedure · object-centric subtasks",
    "data": {
      "type": "Demonstrations",
      "detail": "Human seed motions"
    },
    "practice": {
      "type": "Reset",
      "detail": "Vary object poses"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Retain successful trajectories"
    },
    "update": {
      "type": "Dataset",
      "detail": "Generated examples"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "A person supplies seed demonstrations. The system uses object-relative segments.",
    "result": "The generator transforms and replays previously recorded motions in new configurations. The distribution of slip recoveries depends on the motions encountered and retained.",
    "question": "Which contact failures are absent even after expanding pose coverage?"
  },
  {
    "slug": "polytask",
    "work": "PolyTask",
    "task": "Consolidating specialist behavior",
    "source": "polytask2023",
    "setting": "Model",
    "locator": "Learn-then-distill procedure",
    "data": {
      "type": "Reuse",
      "detail": "Stored states and specialists"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Offline distillation"
    },
    "feedback": {
      "type": "Selection",
      "detail": "Specialist action targets"
    },
    "update": {
      "type": "Policy",
      "detail": "Unified policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "Prior task training provides specialist policies and stored observations.",
    "result": "A specialist can supply a new action for a previously visited state during distillation, allowing consolidation without returning to that task environment.",
    "question": "How well do the original skills survive the update?"
  },
  {
    "slug": "video2world",
    "work": "Video2World",
    "task": "Rebuilding interactive scenes",
    "source": "tang2026video2world",
    "setting": "Model",
    "locator": "Interactive benchmark · p. 7",
    "data": {
      "type": "Reuse",
      "detail": "Video evidence"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Scene reconstruction"
    },
    "feedback": {
      "type": "Test",
      "detail": "Downstream task score"
    },
    "update": {
      "type": "Program",
      "detail": "Simulation code"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "A human-assisted reference provides a comparison for a coding agent building an interactive scene.",
    "result": "The benchmark evaluates how the reconstructed scene supports later interaction. This tests a different property from visual resemblance alone.",
    "question": "Which reconstruction errors cause the largest downstream losses?"
  },
  {
    "slug": "interndata",
    "work": "InternData-A1",
    "task": "Synthetic pretraining data",
    "source": "tian2025interndata",
    "setting": "Sim to real",
    "locator": "Synthetic trajectory construction and transfer",
    "data": {
      "type": "Demonstrations",
      "detail": "Synthetic trajectories"
    },
    "practice": {
      "type": "Reset",
      "detail": "Simulator starts"
    },
    "feedback": {
      "type": "Test",
      "detail": "Downstream robot tasks"
    },
    "update": {
      "type": "Policy",
      "detail": "Pretrained robot policy"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Transfer",
    "human": "The pipeline depends on constructing simulated tasks and assets.",
    "result": "The study evaluates synthetic trajectories both for generalist pretraining and in closely aligned single-task settings.",
    "question": "How much asset preparation is shared when a new task is added?"
  },
  {
    "slug": "rialto",
    "work": "RialTo",
    "task": "Learning in a reconstructed workspace",
    "source": "torne2024rialto",
    "setting": "Sim to real",
    "locator": "Perturbation training and physical evaluation",
    "data": {
      "type": "Rollouts",
      "detail": "Simulation experience"
    },
    "practice": {
      "type": "Reset",
      "detail": "Rebuild a starting scene"
    },
    "feedback": {
      "type": "Reward",
      "detail": "Simulated reinforcement learning"
    },
    "update": {
      "type": "Policy",
      "detail": "Transferred controller"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Transfer",
    "human": "A team scans the physical workspace and prepares a simulator replica.",
    "result": "The policy practices with disturbances in simulation. Physical tests then measure how much robustness transfers.",
    "question": "Which contacts would still benefit from a demonstration on the target robot?"
  },
  {
    "slug": "planar-pushing",
    "work": "Planar pushing",
    "task": "Mixing physical and simulated pushes",
    "source": "wei2025simreal",
    "setting": "Sim to real",
    "locator": "Planar pushing experiments",
    "data": {
      "type": "Reuse",
      "detail": "Mixed trajectory sources"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Data mixture"
    },
    "feedback": {
      "type": "Test",
      "detail": "Physical pushing"
    },
    "update": {
      "type": "Policy",
      "detail": "Imitation from pixels"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Comparison",
    "human": "The experiment supplies physical trajectories and simulated variants of the same task family.",
    "result": "The benefit of more simulated experience depends on how closely its dynamics match physical pushing.",
    "question": "At which mismatch does another measured push become preferable to more synthetic examples?"
  },
  {
    "slug": "paint",
    "work": "PAINT",
    "task": "Requesting an external reset",
    "source": "xie2022paint",
    "setting": "Sim",
    "locator": "Irreversibility prediction and intervention rule",
    "data": {
      "type": "Rollouts",
      "detail": "Observed transitions"
    },
    "practice": {
      "type": "Reset",
      "detail": "Request external reset"
    },
    "feedback": {
      "type": "Decision gate",
      "detail": "Reversibility classifier"
    },
    "update": {
      "type": "Policy",
      "detail": "Learn to avoid irreversible states"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "The simulator supplies reversibility labels according to rules. A reset is available when requested.",
    "result": "The agent can request a reset when its classifier predicts irreversibility. Scheduled resets are also part of the protocol.",
    "question": "How would inaccurate reversibility labels change the number of physical calls?"
  },
  {
    "slug": "r2r2r",
    "work": "Real2Render2Real",
    "task": "Rendering manipulation examples",
    "source": "yu2025real2render2real",
    "setting": "Model",
    "locator": "Rendering pipeline · p. 2",
    "data": {
      "type": "Demonstrations",
      "detail": "One video and a scan"
    },
    "practice": {
      "type": "Out of scope",
      "detail": "Render new views"
    },
    "feedback": {
      "type": "Out of scope",
      "detail": "Motion reconstruction"
    },
    "update": {
      "type": "Dataset",
      "detail": "Rendered trajectories"
    },
    "roles": [
      "Setup"
    ],
    "evidence": "Protocol",
    "human": "A person records a demonstration and the scene geometry.",
    "result": "The pipeline generates visual trajectories without simulating object dynamics. A rendered path supplies visual and kinematic information.",
    "question": "Which examples require measured contact forces to decide whether the action will transfer?"
  }
];
