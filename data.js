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
    "human": "People design the task set and barriers. They intervene on the floor and later annotate all 1,946 attempts.",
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
    "result": "A hardware trial allows up to three attempts. Between attempts the arm returns to its initial configuration while displaced objects stay where they landed.",
    "question": "How much of the gain survives on the first attempt of a later trial without assistance?"
  },
  {
    "slug": "hil-serl-dashboard",
    "work": "HIL-SERL",
    "task": "Dashboard assembly",
    "source": "S13",
    "setting": "Real",
    "locator": "§4.5 · Table 1(b)",
    "data": {
      "type": "Takeover",
      "detail": "Online corrections"
    },
    "practice": {
      "type": "Reset",
      "detail": "Scripted or manual reset"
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
    "human": "An operator supplies demonstrations, corrective actions during training and examples for the success classifier.",
    "result": "Full HIL-SERL reached 100% success. RL with 200 offline demonstrations and no online corrections reached 0%. The demonstration budgets also differed.",
    "question": "At equal operator time, which states benefit most from a correction?"
  },
  {
    "slug": "hil-serl-flipping",
    "work": "HIL-SERL",
    "task": "Object flipping",
    "source": "S13",
    "setting": "Real",
    "locator": "§4.5 · Table 1(b)",
    "data": {
      "type": "Rollouts",
      "detail": "Demos + online RL"
    },
    "practice": {
      "type": "Reset",
      "detail": "Scripted or manual reset"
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
    "result": "An agent searched for about 35 days on seen RoboCasa365 tasks. The report tracks the best recipe found over the search.",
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
    "human": "The agent can change candidate checks within an existing development harness.",
    "result": "A dispatch check was added before simulation. Both the rules and the skill stack changed across versions.",
    "question": "Starting with identical skills, do revised rules improve repair efficiency on later failures?"
  }
];
