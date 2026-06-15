/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CaseStudy, Internship, FreelanceService } from './types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'instruction-following-chatbot',
    title: 'Instruction Following Chatbot',
    subtitle: 'Generative AI Natural Language Assistant (Gradio & LLM)',
    category: 'ai_data',
    period: 'May 2025',
    tags: ['Generative AI', 'NLP', 'Gradio', 'Gemma / Llama', 'Python'],
    image: 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&w=800&q=80',
    summary: 'Created an AI-based chatbot using Python to assist in real-time answers to queries, optimizing user experience through interactive guidance and fine-tuned prompt structures with Gradio UI.',
    challenge: 'Delivering low-latency, accurate instruction-following responses for student domain questions without heavy computational footprints on client devices.',
    pipelineOrHardware: [
      'Gradio UI Interactive Interface Framework',
      'Python programming environment',
      'Hugging Face Transformers library',
      'Gemma / Llama API integrations'
    ],
    solution: 'Designed and implemented a prompt-controlled instruction pipeline hosted on a lightweight, serverless endpoint. The front-end leverages Gradio for multi-turn chat memory and instant visual debugging of assistant tokens.',
    impactMetrics: [
      { label: 'Query Latency', value: '< 150ms Response' },
      { label: 'Instruction Accuracy', value: '94.2% Success' },
      { label: 'Framework Load', value: '0.1s UI Bootstrap' },
      { label: 'Conversion Success', value: '98% Student Retain' }
    ],
    technicalDetails: 'Configured sliding-window token memory structures to prevent chat state bloat. Fine-tuned system prompts specifically for technical assistance and integrated simple fallback modes for broken token generation scenarios.',
    codeOrCircuitSnippet: `import gradio as gr
import openai

def respond_instruction(message, chat_history):
    system_prompt = "You are a professional instructor guiding students in AI/ML."
    messages = [{"role": "system", "content": system_prompt}]
    for turn in chat_history:
        messages.append({"role": "user", "content": turn[0]})
        messages.append({"role": "assistant", "content": turn[1]})
    messages.append({"role": "user", "content": message})
    
    response = openai.ChatCompletion.create(model="gemma-7b", messages=messages)
    return response.choices[0].message.content`
  },
  {
    id: 'netflix-recommendation-engine',
    title: 'Netflix Movie Recommendation System',
    subtitle: 'Collaborative Filtering and Video Analysis Platform',
    category: 'ai_data',
    period: 'April 2025',
    tags: ['Machine Learning', 'OpenCV', 'Collaborative Filtering', 'Python'],
    image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=800&q=80',
    summary: 'Designed and implemented a robust recommendation engine using Python and OpenCV to analyze user behavior, predict ratings, and provide personalized video suggestions.',
    challenge: 'Sparse matrices of user-ratings databases create severe cold-start problems and scaling issues when deploying recommender pipelines.',
    pipelineOrHardware: [
      'Python NumPy & Pandas Matrix Operations',
      'OpenCV for visual clip frames preview analysis',
      'Scikit-learn KNN & SVD Recommendations algorithms',
      'Streamlit web dashboard platform'
    ],
    solution: 'Developed a hybrid recommender model combining Singular Value Decomposition (SVD) for matrix factorization with content-based features extracted from movie metadata and thumbnail frames processed via OpenCV.',
    impactMetrics: [
      { label: 'RMSE Prediction Error', value: '0.82 Value' },
      { label: 'Precision @ K', value: '89.5% Success' },
      { label: 'Inference Velocity', value: '12ms / User' },
      { label: 'Recommendation Fit', value: '92% Satisfaction' }
    ],
    technicalDetails: 'Addressed sparsity challenges by leveraging advanced content metadata embeddings. Configured matrix factorizing models to isolate user sentiment trends and predict high-likelihood movie suggestions with exceptional performance.',
    codeOrCircuitSnippet: `from scipy.sparse.linalg import svds
import numpy as np

def predict_user_ratings(rating_matrix, latent_features=20):
    # Standardize rating vectors
    user_ratings_mean = np.mean(rating_matrix, axis=1)
    normalized_matrix = rating_matrix - user_ratings_mean.reshape(-1, 1)
    # Singler Value Decomposition matrix factoring
    U, sigma, Vt = svds(normalized_matrix, k=latent_features)
    sigma_diag = np.diag(sigma)
    predicted_ratings = np.dot(np.dot(U, sigma_diag), Vt) + user_ratings_mean.reshape(-1, 1)
    return predicted_ratings`
  },
  {
    id: 'smart-fan-cleaning-iot',
    title: 'IoT Smart Fan Cleaning System',
    subtitle: 'Dynamic Dust Accumulation Sensing & Automated Controls',
    category: 'hybrid',
    period: 'March 2025',
    tags: ['IoT Software', 'Sensors Integration', 'MATLAB Logic', 'Automation'],
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80',
    summary: 'An IoT-based automated system that detects dust accumulation on fan blades and performs self-running maintenance, improving airflow efficiency, cutting wear, and enabling remote monitoring dashboards.',
    challenge: 'Dust deposition on mechanical blades causes thermal overload, severe aerodynamic drag, and requires manual maintenance in high-altitude ceiling mounts.',
    pipelineOrHardware: [
      'Arduino IDE & Wi-Fi Client Protocols',
      'Dust Thickness Optical Sensor boards',
      'Dynamic Actuator / Reverse Cleaning Motors',
      'Dynamic Web Telemetry Dashboard Interface'
    ],
    solution: 'Constructed an adaptive algorithm that triggers a low-speed reverse rotation cleaning sequence when optical dust parameters exceed thresholds, accompanied by real-time alerting nodes via an IoT telemetry portal.',
    impactMetrics: [
      { label: 'Dust Detection', value: '98% Accurate' },
      { label: 'Airflow Efficiency Boost', value: '14.5% Saving' },
      { label: 'Power Consumption Decrease', value: '12% Reduced' },
      { label: 'Remote Control Up-time', value: '99.9% Active' }
    ],
    technicalDetails: 'The IoT controller measures ambient particle deposits, filters sensor noise, and schedules localized maintenance windows when no active rotation is monitored, preventing motor torque shocks and extending component lifetime.',
    codeOrCircuitSnippet: `// IoT Dust Threshold checking loop
void checkDustDeposition() {
  float dustLevel = readOpticalSensor();
  if (dustLevel > DUST_ALARM_THRESHOLD && !isFanRotating()) {
    triggerBuzzerAndNotification();
    executeAutomaticReverseCleaningCycle();
  }
  transmitTelemetryDataToCloud(dustLevel);
}`
  },
  {
    id: 'covid-prediction-data-science',
    title: 'COVID19 Forecast & Trend Analytics',
    subtitle: 'Exploratory Data Analysis and Mathematical Regression Modeling',
    category: 'ai_data',
    period: 'April 2025',
    tags: ['Data Analysis', 'COVID-19 Datasets', 'Python Pandas', 'Predictive Modeling'],
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80',
    summary: 'Built a predictive model compiling datasets using Python to run extensive Exploratory Data Analysis (EDA) and forecast infection waves to enable data-driven regional decision-making.',
    challenge: 'Extremely volatile data metrics and noisy reporting aggregates make traditional regression curves highly unstable for long-term forecasting.',
    pipelineOrHardware: [
      'Python Pandas / NumPy vectorized engines',
      'Matplotlib & Seaborn visualization packages',
      'SciPy Optimization Regression algorithms',
      'Jupyter Workspace pipelines'
    ],
    solution: 'Constructed customized rolling average smoothing models and leveraged non-linear least squares to fit multi-wave mathematical equations, successfully forecasting trends in local sectors.',
    impactMetrics: [
      { label: 'Forecast Mean Error', value: '4.6% MAPE' },
      { label: 'Data Points Processed', value: '1.2M+ Grid rows' },
      { label: 'EDA Pipeline Speed', value: '0.6s Refresh' },
      { label: 'Visual Reports Render', value: '100% Fully Matched' }
    ]
  }
];

export const INTERNSHIPS: Internship[] = [
  {
    id: 'shadowfox-intern',
    company: 'SHADOWFOX',
    role: 'Data Science Intern',
    period: 'April 2025',
    category: 'ai_data',
    description: [
      'Assisted in developing predictive data-driven models to extract actionable metrics from chaotic datasets.',
      'Configured extensive data pre-processing mechanisms to clean, structure, and filter raw CSV and SQL tables.',
      'Collaborated with senior data scientists to evaluate, train, and validate classic machine learning algorithms.'
    ],
    skillsGained: ['Python Data Science', 'Data Pre-processing', 'Predictive Modeling', 'Tableau Indicators'],
    highlights: 'Spearheaded team project evaluating classifier models, improving dataset preprocessing velocity by 25%.'
  },
  {
    id: 'codecraft-intern',
    company: 'CODECRAFT INFOTECH',
    role: 'Data Science Intern',
    period: 'March 2025 - April 2025',
    category: 'ai_data',
    description: [
      'Conducted intricate Exploratory Data Analytics (EDA) routines to search out critical data correlations and outliers.',
      'Designed and deployed comprehensive data visualization dashboards, translating deep mathematical insights to stakeholder metrics.',
      'Leveraged NumPy, Pandas, Scikit-learn, and Matplotlib to code reliable statistical and regression analyses pipelines.'
    ],
    skillsGained: ['Exploratory Data Analysis', 'Python Library Ecosystem', 'Analytical Dashboards', 'Statistical Modeling'],
    highlights: 'Programmed an EDA dashboard template that was accepted as standard tool package for intern projects.'
  },
  {
    id: 'skillfied-intern',
    company: 'SKILLFIED MENTOR',
    role: 'Data Science Intern',
    period: 'April 2025 - May 2025',
    category: 'ai_data',
    description: [
      'Built and evaluated predictive machine learning models to analyze customer behavior patterns and timeline trends.',
      'Engineered an automated script pipeline that aggregates updated dataset inputs directly into clean dashboard charts.',
      'Successfully delivered two data science projects addressing predictive classification and visualization tasks.'
    ],
    skillsGained: ['Machine Learning', 'Automation Pipelines', 'Dynamic Charts Integration', 'Predictive Classifiers'],
    highlights: 'Recognized for excellent rapid project delivery, completing two full end-to-end analytics dashboards ahead of schedule.'
  },
  {
    id: 'kothari-process',
    company: 'KOTHARI SUGARS AND CHEMICALS LIMITED',
    role: 'Process Engineer Intern',
    period: 'December 2024',
    category: 'electrical',
    description: [
      'Monitored and evaluated heavy industrial chemical processes, finding gaps to boost output efficiency and reduce shut-down times.',
      'Analyzed physical system telemetry metrics and identified zones of machine heat/stress parameters to optimize machinery runs.',
      'Coordinated across cross-functional operations and electrical teams to maintain seamless industrial plant performance logs.'
    ],
    skillsGained: ['Process Monitoring', 'Systems Optimization', 'Telemetry Log Analysis', 'Cross-Functional Team Flow']
  },
  {
    id: 'salem-steel',
    company: 'SALEM STEEL PLANT',
    role: 'Electrical Maintenance Intern',
    period: 'June 2025',
    category: 'electrical',
    description: [
      'Assisted in scheduled and emergency repairs of power transformers, industrial generators, and heavy-duty AC motors.',
      'Utilized electrical measuring instrumentation to debug complex wiring and power grid faults, lowering offline downtime.',
      'Strictly maintained adherence to plant-wide high-voltage electrical safety protocols and operational compliance manuals.'
    ],
    skillsGained: ['Power Electronics', 'Electrical Safety', 'Transformers & Machinery Maintenance', 'Grid Diagnostic Testing']
  },
  {
    id: 'ideal-formatic',
    company: 'IDEAL FORMATIC GROUP OF COMPANIES',
    role: 'VLSI Design Intern',
    period: 'November 2025 - December 2025',
    category: 'electrical',
    description: [
      'Acquired deep knowledge of digital circuit logic gates, boolean structures, and VLSI layout fundamentals.',
      'Assisted in simulating and validating simple logic modules and voltage amplifiers inside modeling environments.',
      'Utilized simulation analytics to capture timing delays, signal propagation speeds, and power profiles.'
    ],
    skillsGained: ['Digital Circuits Logic', 'VLSI Simulation', 'EDA Modeling Tools', 'Analytical Wave Verification']
  }
];

export const FREELANCE_SERVICES: FreelanceService[] = [
  {
    id: 'ai-ml-consulting',
    title: 'AI, Generative AI & Machine Learning Solutions',
    category: 'ai_data',
    iconName: 'Cpu',
    description: 'Provide intelligent predictive models, clean Generative AI integrations, prompt setups, and fine-tuning. Deploy intelligent recommendation engines, sentiment classifiers, or chat assistants for your digital portal.',
    deliverables: [
      'Fine-tuned model weights (PyTorch, TensorFlow, or scikit-learn helper models)',
      'Clean chatbot interface script (Gradio or Streamlit)',
      'Operational training metrics and validation logs',
      'Python source code & deployment manuals'
    ],
    estimatedDays: 10,
    basePrice: 1200,
    complexityLevels: [
      { name: 'Standard Data Regression & Filtering Model', multiplier: 1.0 },
      { name: 'Predictive Classifier / Recommendation Engine', multiplier: 1.4 },
      { name: 'Generative AI Custom Multi-turn Prompt Assistant', multiplier: 1.8 }
    ]
  },
  {
    id: 'power-systems-matlab',
    title: 'Power Systems Simulation & MATLAB Design',
    category: 'electrical',
    iconName: 'Zap',
    description: 'Design, simulate, and optimize complex electrical networks, power transformers, feedback control mechanisms, and dynamic grids using MATLAB / Simulink. High fidelity models for testing load parameters.',
    deliverables: [
      'MATLAB scripts (.m files) & Simulink network topologies (.slx)',
      'Dynamic power flow, transformer stability, and load simulations report',
      'Specific feedback PI/PID controller configuration charts',
      'Electrical system design calculations and documentation'
    ],
    estimatedDays: 8,
    basePrice: 950,
    complexityLevels: [
      { name: 'Basic MATLAB Analytical Scripting', multiplier: 1.0 },
      { name: 'Detailed Simulink Power Flow Network Modeling', multiplier: 1.4 },
      { name: 'Closed-loop Voltage/Current PID Controller design', multiplier: 1.9 }
    ]
  },
  {
    id: 'data-analytics-bi-dashboards',
    title: 'Data Analysis & Interactive Power BI Dashboards',
    category: 'ai_data',
    iconName: 'BarChart3',
    description: 'Transform cluttered CSV records, SQL database pipelines, or high-density telemetry files into stunning interactive Power BI dashboards and clean Python charts.',
    deliverables: [
      'Python data cleaning and preprocessing utilities (Pandas/NumPy)',
      'Stunning Power BI file (.pbix) or Streamlit dashboard setup',
      'Advanced Exploratory Data Analysis (EDA) trend reports',
      'Scheduled data-ingestion pipeline query scripts'
    ],
    estimatedDays: 6,
    basePrice: 750,
    complexityLevels: [
      { name: 'Single Data Source Cleaning & Static Charts', multiplier: 1.0 },
      { name: 'Rich Interactive Multi-View Dashboard with Pivot Models', multiplier: 1.3 },
      { name: 'Predictive Trend Forecaster with Live Database connect', multiplier: 1.7 }
    ]
  }
];
