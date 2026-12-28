<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.svg">
  <img alt="Awesome Automated AI/ML logo" src="docs/assets/logo.svg" width="180" height="180">
</picture>

# Awesome Automated AI/ML

A curated list of tools for Automated AI/ML - from hyperparameter optimization to autonomous AI agents.

[![Views](https://hits.sh/github.com/jbogocz/awesome-automated-ai.svg?style=flat-square&label=views&color=2f6feb)](https://hits.sh/github.com/jbogocz/awesome-automated-ai/)
[![GitHub stars](https://img.shields.io/github/stars/jbogocz/awesome-automated-ai?style=flat-square&color=2f6feb)](https://github.com/jbogocz/awesome-automated-ai/stargazers)
[![Version](https://img.shields.io/github/package-json/v/jbogocz/awesome-automated-ai?style=flat-square&label=version&color=2f6feb)](https://github.com/jbogocz/awesome-automated-ai/releases/latest)
[![License: CC0 + MIT](https://img.shields.io/badge/license-CC0_+_MIT-2f6feb?style=flat-square)](LICENSE)
[![Tools](https://img.shields.io/badge/tools-350+-2f6feb?style=flat-square)](#contents)

</div>

<div align="center">

### **[> Explore interactively <](https://jbogocz.github.io/awesome-automated-ai)**

380 entries across 27 categories in 7 sections

</div>

> [!TIP]
> ### Why this list exists
>
> Most curated lists are a snapshot of the day someone wrote them. This one is rebuilt weekly from live GitHub data, which matters because the field moved:
>
> - **Foundation models took over tabular ML** - one forward pass of TabPFN-3 beats tuned, ensembled baselines and scales to a million rows ([report, 2026](https://arxiv.org/abs/2605.13986)).
> - **Agents run the research loop** - The AI Scientist goes from idea to experiments to a reviewed paper ([Nature, 2026](https://www.nature.com/articles/s41586-026-10265-5)).
> - **Prompt engineering became prompt optimization** - GEPA beats reinforcement learning with GRPO by 6% on average with up to 35x fewer rollouts ([ICLR, 2026](https://arxiv.org/abs/2507.19457)).
> - **Know-how became installable** - curated skills lift agents from 33.9% to 50.5% of tasks solved ([NeurIPS, 2026](https://arxiv.org/abs/2602.12670)).
>
> This list covers both the classical tools that still power production ML and the new wave that is replacing them.

### Who this is for

- **ML engineers** automating training, evaluation, and deployment pipelines
- **AI researchers** tracking automated experimentation, NAS, and agentic ML
- **Product builders** using foundation models to skip traditional ML entirely
- **Anyone** who wants machines to do the machine learning

## Contents

<!-- Category TOC is generated from src/categories.yaml + projects.yaml at
     generate time — edit those files, not this block. -->
<!-- toc:begin -->

**Build AutoML**
- [General-Purpose AutoML](#general-purpose-automl) (22)
- [Neural Architecture Search](#neural-architecture-search) (6)
- [Hyperparameter Optimization](#hyperparameter-optimization) (11)
- [Automated Feature Engineering](#automated-feature-engineering) (9)
- [Tabular Foundation Models](#tabular-foundation-models) (8)
- [AutoML Benchmarks](#automl-benchmarks) (7)

**Build with LLMs**
- [Automated Fine-Tuning](#automated-fine-tuning) (19)
- [Automated Prompt Optimization](#automated-prompt-optimization) (9)

**Build Agents**
- [Agent Frameworks](#agent-frameworks) (37)
- [Agent Memory and Context](#agent-memory-and-context) (12)
- [Agent Skills](#agent-skills) (9)
- [Coding Agents](#coding-agents) (22)
- [ML and Research Agents](#ml-and-research-agents) (17)

**Evaluate & Monitor AI**
- [LLM Evaluation and Testing](#llm-evaluation-and-testing) (17)
- [LLM Gateways and Routers](#llm-gateways-and-routers) (10)
- [Automated Monitoring and Observability](#automated-monitoring-and-observability) (10)
- [Automated AI Safety](#automated-ai-safety) (8)

**ML Lifecycle**
- [Time-Series AutoML](#time-series-automl) (18)
- [Automated Data Preprocessing](#automated-data-preprocessing) (11)
- [Automated Data Labeling](#automated-data-labeling) (10)
- [Synthetic Data Generation](#synthetic-data-generation) (6)
- [Automated Model Compression](#automated-model-compression) (13)
- [MLOps and Experiment Tracking](#mlops-and-experiment-tracking) (17)

**Deploy AI**
- [Model Serving](#model-serving) (10)
- [LLM Inference Runtimes](#llm-inference-runtimes) (18)

**Research & Reference**
- [Papers and Surveys](#papers-and-surveys) (36)
- [Related Awesome Lists](#related-awesome-lists) (8)

<!-- toc:end -->

**Resources**
- [Research Notes by Topic](#research-notes-by-topic)
- [Books and Courses](#books-and-courses)
- [Conferences and Communities](#conferences-and-communities)

### Legend

| Symbol | Meaning |
|:-------|:--------|
| :green_circle: :yellow_circle: :red_circle: | Project health: active (fresh mainline commits, plus stable releases still shipping for projects that ship at all) / quiet (slow, coasting, or no stable release in 2 years) / dead (archived or silent for 12+ months) |
| :white_circle: | Stats pending - new entry awaiting its first weekly data refresh |
| :1st_place_medal: :2nd_place_medal: :3rd_place_medal: **4** **5** | Rank within the category by quality score |
| `Score 72/100` (inside an entry) | Quality score: stars 50%, trend 25%, maintenance 15% (about a commit a week over 90 days, or a stable release within 60 days fading to zero at 12 months), license 10%; archived repos score 0 |
| :star: 11.7K | GitHub stars |
| :arrow_upper_right: +340 :arrow_lower_right: -286 | Stars gained or lost since the measured snapshot nearest 30 days ago (shown when the change is at least 10 either way); each entry states the window it actually covers. Blank until an entry has two measurements 30 days apart |
| :zzz: | Retired - archived upstream, or no sign of life for 12+ months |
| :file_cabinet: | Historical - included for foundational influence |
| :page_facing_up: | Paper or survey rather than a tool |
| :office: | Commercial enterprise platform (vendor product) |
| `Apache-2.0` | SPDX license identifier |

> Click any project to expand its full dashboard with quality bar, exact stats, and tags.

## General-Purpose AutoML

*End-to-end frameworks that automate model selection, hyperparameter tuning, and pipeline construction. Covers both open-source libraries and enterprise commercial platforms.*

<details><summary>🟢 🥇 <b><a href="https://github.com/ludwig-ai/ludwig">Ludwig</a></b> <code>⭐ 11.8K</code> <code>Apache-2.0</code> Declarative deep learning via YAML configs</summary>

<br>

Declarative deep learning framework supporting custom model building and LLM fine-tuning via YAML configs. Now under Linux Foundation AI &amp; Data.

```
  Score     72/100
  Stars     ⭐ 11,798 (+6 last 28d, +3 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      fine-tuning · llama · ml · computer-vision · natural-language-processing
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/autogluon/autogluon">AutoGluon</a></b> <code>⭐ 10.9K</code> <code>↗️ +38</code> <code>Apache-2.0</code> Multi-modal stack ensembling, Kaggle champion</summary>

<br>

Multi-layer stack ensembling for tabular, text, image, time-series, and multimodal data - won medals in 15/18 Kaggle tabular contests in 2024 (Amazon).

```
  Score     72/100
  Stars     ⭐ 10,889 (+38 last 28d, +17 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      automl · time-series · hyperparameter-optimization · forecasting · automated-machine-learning
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/astroautomata/PySR">PySR</a></b> <code>⭐ 4.4K</code> <code>↗️ +74</code> <code>Apache-2.0</code> Automated interpretable equation discovery from data</summary>

<br>

High-performance symbolic regression that automatically discovers interpretable equations from data, with a multi-population evolutionary engine in Julia and a scikit-learn-style Python API. A favorite in scientific ML.

```
  Score     71/100
  Stars     ⭐ 4,395 (+74 last 28d, +48 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      automl
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/h2oai/h2o-3">H2O AutoML</a></b> <code>⭐ 7.5K</code> <code>↗️ +11</code> <code>Apache-2.0</code> Enterprise distributed AutoML with time limits</summary>

<br>

Distributed machine learning platform with automatic training and tuning of many models within a user-specified time limit.

```
  Score     70/100
  Stars     ⭐ 7,544 (+11 last 28d, 0 last 7d)
  Activity  🟢 Nov 2026
  License   Apache-2.0
  Tags      automl · gpu · distributed · random-forest · big-data
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/microsoft/FLAML">FLAML</a></b> <code>⭐ 4.4K</code> <code>↗️ +22</code> <code>MIT</code> Fast AutoML with minimal compute resources</summary>

<br>

Fast and lightweight AutoML that finds good models with minimal resources - often the best choice for resource-constrained environments (Microsoft).

```
  Score     69/100
  Stars     ⭐ 4,445 (+22 last 28d, +2 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      automl · hyperparameter-optimization · automated-machine-learning · scikit-learn · tabular-data
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/shankarpandala/lazypredict">LazyPredict</a></b> <code>⭐ 3.4K</code> <code>MIT</code> Dozens of sklearn models in one line</summary>

<br>

Build and evaluate dozens of scikit-learn models in a single line of code for rapid baseline comparison.

```
  Score     67/100
  Stars     ⭐ 3,358 (+5 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Oct 2026
  License   MIT
  Tags      automl · classification · regression
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/mljar/mljar-supervised">MLJAR Supervised</a></b> <code>⭐ 3.3K</code> <code>MIT</code> AutoML with per-model reports and explanations</summary>

<br>

Automated ML with automatic explanations, visualizations, and Markdown reports for every trained model.

```
  Score     67/100
  Stars     ⭐ 3,312 (+6 last 28d, +4 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      automl · hyperparameter-optimization · automated-machine-learning · scikit-learn · feature-engineering
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/sapientml/sapientml">SapientML</a></b> <code>⭐ 445</code> <code>Apache-2.0</code> Generative AutoML from corpus of ML solutions</summary>

<br>

Generative AutoML that synthesizes pipelines by learning from a corpus of existing ML solutions.

```
  Score     58/100
  Stars     ⭐ 445 (-1 last 28d, -1 last 7d)
  Activity  🟢 Oct 2026
  Release   📦 Oct 2026
  License   Apache-2.0
  Tags      automl · automated-machine-learning
```

</details>

<details><summary>🟡 <b>9</b> <b><a href="https://github.com/pycaret/pycaret">PyCaret</a></b> <code>⭐ 9.9K</code> <code>↗️ +20</code> <code>Other</code> Low-code AutoML from training to deployment</summary>

<br>

Low-code machine learning library that automates model training, tuning, and deployment workflows in Python. **Quiet - no commits for 6+ months.**

```
  Score     52/100
  Stars     ⭐ 9,889 (+20 last 28d, +8 last 7d)
  Activity  🟡 May 2026
  Release   📦 Apr 2024
  License   Other
  Tags      time-series · ml · gpu · classification · regression
```

</details>

<details><summary>🟡 <b>10</b> <b><a href="https://github.com/sb-ai-lab/LightAutoML">LightAutoML</a></b> <code>⭐ 1.5K</code> <code>Apache-2.0</code> Fast customizable AutoML with Kaggle wins</summary>

<br>

Fast and customizable AutoML framework with Kaggle-winning performance (Sber AI Lab). **Quiet - minimal recent development.**

```
  Score     49/100
  Stars     ⭐ 1,487 (+3 last 28d, +1 last 7d)
  Activity  🟡 Dec 2026
  Release   📦 Dec 2025
  License   Apache-2.0
  Tags      automl · automated-machine-learning · nlp · regression · kaggle
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/EpistasisLab/tpot">TPOT</a></i> <code>⭐ 10.1K</code> <code>LGPL-3.0</code> Genetic programming pipeline optimizer for sklearn</summary>

<br>

*Genetic programming-based pipeline optimizer that designs and optimizes scikit-learn pipelines. **Still the reference for genetic-programming pipeline search; AutoGluon and FLAML cover production use.***

```
  Score     55/100
  Stars     ⭐ 10,059 (n/a)
  Activity  🔴 Sep 2025 - unmaintained 12+ months
  Release   📦 Jul 2025
  License   LGPL-3.0
  Tags      automl · hyperparameter-optimization · automated-machine-learning · scikit-learn · feature-engineering
```

</details>

<details><summary>🔴 🗄️ <i><a href="https://github.com/automl/auto-sklearn">auto-sklearn</a></i> <code>⭐ 8.2K</code> <code>BSD-3-Clause</code> Bayesian optimization and meta-learning AutoML</summary>

<br>

*Historically important AutoML toolkit using Bayesian optimization, meta-learning, and ensemble construction. **Superseded by AutoGluon and Optuna for new work.***

```
  Score     55/100
  Stars     ⭐ 8,155 (n/a)
  Activity  🔴 Apr 2023 - historical
  Release   📦 Feb 2023
  License   BSD-3-Clause
  Tags      automl · hyperparameter-optimization · automated-machine-learning · scikit-learn · bayesian-optimization
```

</details>

<details><summary>🔴 🗄️ <i><a href="https://github.com/automl/autoweka">Auto-WEKA</a></i> <code>⭐ 334</code> Original AutoML combining algorithm selection and HPO</summary>

<br>

*The original AutoML system (2013) combining algorithm selection and HPO in WEKA. **Java-only; of interest for the original AutoML formulation.***

```
  Score     36/100
  Stars     ⭐ 334 (n/a)
  Activity  🔴 Mar 2022 - historical
  Release   📦 Mar 2022
  License   -
  Tags      automl · hyperparameter-optimization · bayesian-optimization · model-selection · java
```

</details>

---

<details><summary>🏢 <b><a href="https://docs.cloud.google.com/gemini/platform/machine-learning/training-overview">Vertex AI AutoML</a></b> Managed AutoML across data types on Google Cloud</summary>

<br>

Google Cloud's managed AutoML service for training tabular classification, regression, and forecasting models and image classification and object detection models with managed endpoint deployment. Now part of the Gemini platform (formerly Vertex AI).

```
  Vendor    Google
  Pricing   pay-as-you-go
```

</details>

<details><summary>🏢 <b><a href="https://azure.microsoft.com/en-us/solutions/automated-machine-learning">Azure Machine Learning AutoML</a></b> Automated ML inside Azure Machine Learning workspaces</summary>

<br>

Microsoft's automated ML service inside Azure ML workspaces covering classification, regression, forecasting, computer vision, and NLP, accessible via SDK v2, CLI v2, and the studio UI.

```
  Vendor    Microsoft
  Pricing   pay-as-you-go
```

</details>

<details><summary>🏢 <b><a href="https://aws.amazon.com/sagemaker/ai/autopilot/">Amazon SageMaker Autopilot</a></b> AWS AutoML via SageMaker Canvas and API v2</summary>

<br>

AWS AutoML service that runs feature engineering, algorithm selection, and tuning for tabular, text, image, and time-series tasks, now surfaced primarily through the SageMaker Canvas no-code UI and the AutoML v2 REST API.

```
  Vendor    Amazon Web Services
  Pricing   pay-as-you-go
```

</details>

<details><summary>🏢 <b><a href="https://h2o.ai/products/driverless-ai">H2O Driverless AI</a></b> Commercial AutoML with feature engineering and interpretability</summary>

<br>

H2O.ai's commercial AutoML platform that automates feature engineering, model tuning, interpretability, and deployment for tabular, time-series, image, and text data, deployable on-prem, in cloud, or hybrid.

```
  Vendor    H2O.ai
  Pricing   enterprise
```

</details>

<details><summary>🏢 <b><a href="https://www.datarobot.com/">DataRobot</a></b> Enterprise platform for predictive, generative, and agentic AI</summary>

<br>

Enterprise AI platform for building, deploying, governing, and monitoring predictive, generative, and agentic models, with AutoML, MLOps, and compute orchestration expanded via the 2025 Agnostiq acquisition.

```
  Vendor    DataRobot
  Pricing   enterprise
```

</details>

<details><summary>🏢 <b><a href="https://docs.databricks.com/aws/en/machine-learning/automl/">Databricks AutoML</a></b> Lakehouse AutoML producing editable training notebooks</summary>

<br>

AutoML capability in the Databricks Lakehouse for regression, classification, and forecasting that trains multiple models with scikit-learn, XGBoost, LightGBM, Prophet, and ARIMA and generates editable training notebooks.

```
  Vendor    Databricks
  Pricing   enterprise
```

</details>

<details><summary>🏢 <b><a href="https://www.dataiku.com/product/machine-learning">Dataiku Visual ML</a></b> Visual AutoML inside the Dataiku data platform</summary>

<br>

AutoML and visual ML inside the Dataiku data platform covering classification, regression, forecasting, unsupervised learning, image classification, and object detection, with automated diagnostics, fairness analysis, and MLOps integration.

```
  Vendor    Dataiku
  Pricing   enterprise
```

</details>

<details><summary>🏢 <b><a href="https://www.snowflake.com/en/product/features/cortex/">Snowflake Cortex ML Functions</a></b> SQL-native ML and forecasting on Snowflake data</summary>

<br>

SQL-accessible ML functions in Snowflake Cortex that train and serve forecasting, classification, and anomaly-detection models directly on warehouse data without moving it, complemented by the Cortex Code agent for data-science workflows.

```
  Vendor    Snowflake
  Pricing   pay-as-you-go
```

</details>

<details><summary>🏢 <b><a href="https://www.ibm.com/docs/en/watsonx/saas?topic=models-autoai-overview">IBM watsonx.ai AutoAI</a></b> Automated pipelines and RAG optimization in watsonx.ai</summary>

<br>

IBM's automated model-building service in watsonx.ai that generates and ranks pipelines for tabular, text, and time-series data, with automated RAG pattern optimization, accessible from the studio UI and the ibm_watsonx_ai Python SDK.

```
  Vendor    IBM
  Pricing   enterprise
```

</details>


**[⬆ Back to Contents](#contents)**

## Neural Architecture Search

*Automated search for optimal neural network architectures using reinforcement learning, evolution, gradient-based methods, or LLM-guided search.*

---

<details><summary>🔴 💤 <i><a href="https://github.com/keras-team/autokeras">AutoKeras</a></i> <code>⭐ 9.3K</code> <code>Apache-2.0</code> Neural architecture search built on Keras</summary>

<br>

*Neural architecture search for deep learning models built on top of Keras. **Unmaintained - no commit on the default branch, release or tag for 12+ months.***

```
  Score     56/100
  Stars     ⭐ 9,345 (n/a)
  Activity  🔴 Nov 2025 - unmaintained 12+ months
  Release   📦 Nov 2025
  License   Apache-2.0
  Tags      automl · automated-machine-learning · tensorflow · neural-architecture-search · keras
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/automl/Auto-PyTorch">AutoPyTorch</a></i> <code>⭐ 2.5K</code> <code>Apache-2.0</code> Joint NAS and HPO for PyTorch from Auto-sklearn team</summary>

<br>

*Joint NAS and HPO for PyTorch from the AutoML Freiburg group behind auto-sklearn, combining BOHB with meta-learning and portfolio selection. **Auto-sklearn's PyTorch sibling; AutoGluon covers the same ground today.***

```
  Score     51/100
  Stars     ⭐ 2,535 (n/a)
  Activity  🔴 Aug 2022 - unmaintained 12+ months
  Release   📦 Aug 2022
  License   Apache-2.0
  Tags      automl · hyperparameter-optimization · automated-machine-learning · neural-architecture-search
```

</details>

<details><summary>🔴 🗄️ <i><a href="https://github.com/automl/NASLib">NASLib</a></i> <code>⭐ 597</code> <code>Apache-2.0</code> NAS research library with standardized search spaces</summary>

<br>

*NAS research library from AutoML Freiburg with interfaces to state-of-the-art search spaces and optimizers. **Reference implementation; loads NAS-Bench-101, 201, 301 and other NAS benchmarks behind one interface.***

```
  Score     46/100
  Stars     ⭐ 597 (n/a)
  Activity  🔴 Jul 2024 - historical
  License   Apache-2.0
  Tags      automl · neural-architecture-search · nas
```

</details>

<details><summary>🔴 🗄️ <i><a href="https://github.com/microsoft/nni">NNI</a></i> <code>⭐ 14.4K</code> <code>MIT</code> Comprehensive NAS, HPO, and model compression toolkit</summary>

<br>

*Comprehensive AutoML toolkit for NAS, hyperparameter tuning, feature engineering, and model compression. **Archived by Microsoft; Optuna or Ray Tune for new work.***

```
  Score     0/100
  Stars     ⭐ 14,367 (n/a)
  Activity  🔴 Oct 2023 - archived
  Release   📦 Sep 2023
  License   MIT
  Tags      automl · mlops · hyperparameter-optimization · automated-machine-learning · tensorflow
```

</details>

<details><summary>🔴 🗄️ <i><a href="https://github.com/google/automl">Google AutoML</a></i> <code>⭐ 6.5K</code> <code>Apache-2.0</code> Research code behind EfficientNet and EfficientDet</summary>

<br>

*Research code for EfficientNet, EfficientDet, MnasNet, and other NAS-discovered architectures (Google Brain). **Archived upstream; research code accompanying the EfficientNet and EfficientDet papers, not a supported library.***

```
  Score     0/100
  Stars     ⭐ 6,472 (n/a)
  Activity  🔴 Mar 2025 - archived
  Release   📦 Mar 2021
  License   Apache-2.0
  Tags      automl · object-detection
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/microsoft/archai">Archai</a></i> <code>⭐ 488</code> <code>MIT</code> Modular NAS framework for reproducible research</summary>

<br>

*Modular NAS framework for reproducible architecture search research (Microsoft). **Archived upstream.***

```
  Score     0/100
  Stars     ⭐ 488 (n/a)
  Activity  🔴 Dec 2026 - archived
  Release   📦 Sep 2023
  License   MIT
  Tags      automl · hyperparameter-optimization · automated-machine-learning · neural-architecture-search · model-compression
```

</details>


**[⬆ Back to Contents](#contents)**

## Hyperparameter Optimization

*Libraries dedicated to finding optimal hyperparameters via Bayesian optimization, bandits, evolutionary search, or population-based training.*

<details><summary>🟢 🥇 <b><a href="https://docs.ray.io/en/latest/tune/">Ray Tune</a></b> <code>⭐ 44.7K</code> <code>↗️ +251</code> <code>Apache-2.0</code> Distributed HPO at scale for any ML framework</summary>

<br>

Distributed hyperparameter tuning at scale with support for any ML framework and many search algorithms. Ships inside the Ray repository, so its stars and activity are Ray's.

```
  Score     77/100
  Stars     ⭐ 44,665 (+251 last 28d, +89 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      hyperparameter-optimization · optimization · distributed · hyperparameter-search · parallel
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/optuna/optuna">Optuna</a></b> <code>⭐ 15.3K</code> <code>↗️ +200</code> <code>MIT</code> Most widely adopted HPO framework with pruning</summary>

<br>

Define-by-run API with pruning, distributed execution, and a dashboard - the most widely adopted HPO framework.

```
  Score     75/100
  Stars     ⭐ 15,317 (+200 last 28d, +107 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   MIT
  Tags      hyperparameter-optimization · distributed · parallel
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/bayesian-optimization/BayesianOptimization">BayesianOptimization</a></b> <code>⭐ 8.8K</code> <code>↗️ +13</code> <code>MIT</code> Minimal Gaussian-process Bayesian optimization in Python</summary>

<br>

Pure-Python global optimization with Gaussian processes for expensive black-box functions, with a minimal API and sequential or batched suggestion workflows.

```
  Score     69/100
  Stars     ⭐ 8,751 (+13 last 28d, +4 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Oct 2026
  License   MIT
  Tags      optimization · bayesian-optimization · gaussian-processes
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/meta-pytorch/botorch">BoTorch</a></b> <code>⭐ 3.7K</code> <code>↗️ +25</code> <code>MIT</code> PyTorch Bayesian optimization for multi-objective problems</summary>

<br>

Bayesian optimization library in PyTorch for high-dimensional, noisy, and multi-objective problems (Meta).

```
  Score     68/100
  Stars     ⭐ 3,685 (+25 last 28d, +8 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      hyperparameter-optimization · bayesian-optimization · meta · gaussian-processes
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/meta/Ax">Ax</a></b> <code>⭐ 2.9K</code> <code>↗️ +20</code> <code>MIT</code> Adaptive experimentation for multi-objective optimization</summary>

<br>

Adaptive experimentation platform for multi-objective optimization with BoTorch integration (Meta).

```
  Score     68/100
  Stars     ⭐ 2,871 (+20 last 28d, +3 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      hyperparameter-optimization · bayesian-optimization · meta
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/facebookresearch/nevergrad">Nevergrad</a></b> <code>⭐ 4.3K</code> <code>↗️ +14</code> <code>MIT</code> Gradient-free optimization with CMA-ES and evolution</summary>

<br>

Gradient-free optimization toolbox with CMA-ES, differential evolution, and particle swarm - Meta's canonical library for black-box and evolutionary optimization.

```
  Score     68/100
  Stars     ⭐ 4,250 (+14 last 28d, -2 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Apr 2025
  License   MIT
  Tags      hyperparameter-optimization · bayesian-optimization · evolutionary-algorithms · blackbox-optimization
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/google/vizier">Google Vizier</a></b> <code>⭐ 1.7K</code> <code>Apache-2.0</code> Open-source interface to Google's internal HPO service</summary>

<br>

Research interface for blackbox and hyperparameter optimization with Bayesian, evolutionary, and multi-objective algorithms based on Google's internal Vizier Service.

```
  Score     64/100
  Stars     ⭐ 1,685 (+4 last 28d, -1 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Feb 2025
  License   Apache-2.0
  Tags      hyperparameter-optimization · open-source · optimization · bayesian-optimization · evolutionary-algorithms
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/hyperopt/hyperopt">Hyperopt</a></b> <code>⭐ 7.6K</code> <code>↗️ +10</code> <code>Other</code> Pioneer of tree-structured Parzen estimators for HPO</summary>

<br>

Pioneered tree-structured Parzen estimators for HPO. **Optuna is the recommended successor for new work.**

```
  Score     61/100
  Stars     ⭐ 7,610 (+10 last 28d, +2 last 7d)
  Activity  🟢 Jul 2026
  Release   📦 Jul 2026
  License   Other
  Tags      hacktoberfest
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/automl/SMAC3">SMAC3</a></b> <code>⭐ 1.3K</code> <code>Other</code> Bayesian HPO with racing mechanisms for algorithm configuration</summary>

<br>

Sequential model-based algorithm configuration combining Bayesian optimization with racing mechanisms (AutoML Freiburg).

```
  Score     58/100
  Stars     ⭐ 1,279 (+5 last 28d, +1 last 7d)
  Activity  🟢 Sep 2026
  Release   📦 Sep 2026
  License   Other
  Tags      automl · hyperparameter-optimization · automated-machine-learning · bayesian-optimization · random-forest
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/kubeflow/katib">Katib</a></b> <code>⭐ 1.7K</code> <code>Apache-2.0</code> Kubernetes-native HPO and NAS for Kubeflow</summary>

<br>

Kubernetes-native hyperparameter tuning and NAS with pluggable algorithms and parallel trials - the HPO layer of Kubeflow. **Repository is marked deprecated upstream in favour of the OptimizationJob API in Kubeflow Trainer; Optuna or Ray Tune for new work.**

```
  Score     57/100
  Stars     ⭐ 1,707 (+1 last 28d, +1 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Oct 2025
  License   Apache-2.0
  Tags      hyperparameter-optimization · kubernetes · neural-architecture-search · kubeflow
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/keras-team/keras-tuner">Keras Tuner</a></i> <code>⭐ 2.9K</code> <code>Apache-2.0</code> Hyperparameter search for Keras with Bayesian and Hyperband</summary>

<br>

*Hyperparameter search for Keras models with built-in Bayesian optimization and Hyperband. **Only maintenance-level updates upstream; Optuna covers Keras models too and works with any framework.***

```
  Score     52/100
  Stars     ⭐ 2,927 (n/a)
  Activity  🔴 Nov 2025 - unmaintained 12+ months
  Release   📦 Nov 2025
  License   Apache-2.0
  Tags      automl · hyperparameter-optimization · tensorflow · keras
```

</details>


**[⬆ Back to Contents](#contents)**

## Automated Feature Engineering

*Tools that generate, select, and transform features without manual hand-crafting, including LLM-driven feature synthesis for tabular data.*

<details><summary>🟢 🥇 <b><a href="https://github.com/blue-yonder/tsfresh">tsfresh</a></b> <code>⭐ 9.5K</code> <code>↗️ +18</code> <code>MIT</code> Auto-extract hundreds of time-series features with filtering</summary>

<br>

Automatic extraction of hundreds of time-series features with built-in statistical relevance filtering.

```
  Score     71/100
  Stars     ⭐ 9,513 (+18 last 28d, +5 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      time-series · feature-extraction
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/skrub-data/skrub">skrub</a></b> <code>⭐ 1.7K</code> <code>↗️ +13</code> <code>BSD-3-Clause</code> Automatic dataframe featurization for scikit-learn pipelines</summary>

<br>

Library that prepares dataframes for scikit-learn, with TableVectorizer and tabular_pipeline automatically encoding dates, categories, strings, and text columns into numeric features and joining or deduplicating messy tables.

```
  Score     66/100
  Stars     ⭐ 1,686 (+13 last 28d, +3 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   BSD-3-Clause
  Tags      data-analysis · data-cleaning · data-preparation · dataframe
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/4paradigm/OpenMLDB">OpenMLDB</a></b> <code>⭐ 1.7K</code> <code>Apache-2.0</code> SQL-based feature engineering consistent across train and serve</summary>

<br>

Database for consistent feature computation between training and serving with SQL-based feature engineering (SIGMOD 2025).

```
  Score     61/100
  Stars     ⭐ 1,718 (0 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Feb 2025
  License   Apache-2.0
  Tags      mlops · feature-engineering · feature-extraction · feature-store
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/feature-engine/feature_engine">Feature-engine</a></b> <code>⭐ 2.3K</code> <code>BSD-3-Clause</code> Sklearn transformers for feature creation and selection</summary>

<br>

Scikit-learn-compatible transformers for feature creation, selection, encoding, and imputation.

```
  Score     61/100
  Stars     ⭐ 2,303 (+5 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Jul 2026
  License   BSD-3-Clause
  Tags      scikit-learn · feature-engineering · feature-selection · feature-extraction
```

</details>

<details><summary>🟡 <b>5</b> <b><a href="https://github.com/NVIDIA-Merlin/NVTabular">NVTabular</a></b> <code>⭐ 1.2K</code> <code>Apache-2.0</code> GPU-accelerated feature engineering for terabyte tabular data</summary>

<br>

GPU-accelerated feature engineering and preprocessing for terabyte-scale tabular data with automatic hashing, categorification, and normalization (NVIDIA). **Quiet - no commits for 6+ months.**

```
  Score     48/100
  Stars     ⭐ 1,154 (+1 last 28d, +1 last 7d)
  Activity  🟡 May 2026
  Release   📦 Aug 2023
  License   Apache-2.0
  Tags      feature-engineering · gpu · feature-selection · nvidia · preprocessing
```

</details>

<details><summary>🟡 <b>6</b> <b><a href="https://github.com/cod3licious/autofeat">AutoFeat</a></b> <code>⭐ 546</code> <code>MIT</code> Sklearn-compatible non-linear feature generation and selection</summary>

<br>

Scikit-learn-compatible automated feature engineering and selection that generates non-linear features and selects robust subsets. **Quiet - no commits for 6+ months.**

```
  Score     45/100
  Stars     ⭐ 546 (0 last 28d, 0 last 7d)
  Activity  🟡 Jan 2026
  License   MIT
  Tags      automl · automated-machine-learning · feature-engineering · feature-selection · automated-feature-engineering
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/scikit-learn-contrib/boruta_py">Boruta</a></i> <code>⭐ 1.6K</code> <code>BSD-3-Clause</code> All-relevant feature selection via random forest shadows</summary>

<br>

*All-relevant feature selection wrapper using random forest shadow features to identify important predictors. **Reference for all-relevant feature selection; slow maintenance upstream. Feature-engine offers maintained selection transformers.***

```
  Score     49/100
  Stars     ⭐ 1,637 (n/a)
  Activity  🔴 Nov 2025 - unmaintained 12+ months
  Release   📦 Aug 2024
  License   BSD-3-Clause
  Tags      scikit-learn · tabular-data · feature-engineering · random-forest · feature-selection
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/noahho/CAAFE">CAAFE</a></i> <code>⭐ 208</code> <code>Other</code> LLM generates semantically meaningful features with explanations</summary>

<br>

*LLM-powered context-aware feature engineering that generates semantically meaningful features with explanations. **Research code behind the LLM feature-engineering paper.***

```
  Score     40/100
  Stars     ⭐ 208 (n/a)
  Activity  🔴 Dec 2024 - unmaintained 12+ months
  License   Other
  Tags      automl · feature-engineering · tabpfn
```

</details>

<details><summary>🔴 🗄️ <i><a href="https://github.com/alteryx/featuretools">Featuretools</a></i> <code>⭐ 7.7K</code> <code>BSD-3-Clause</code> Deep feature synthesis for relational and temporal data</summary>

<br>

*Deep feature synthesis for automatically creating meaningful features from relational and temporal data (Alteryx). **Archived. Still the reference for deep feature synthesis, but no longer maintained upstream; Feature-engine covers maintained feature creation.***

```
  Score     0/100
  Stars     ⭐ 7,697 (n/a)
  Activity  🔴 Dec 2026 - archived
  Release   📦 May 2024
  License   BSD-3-Clause
  Tags      automl · automated-machine-learning · scikit-learn · feature-engineering · automated-feature-engineering
```

</details>


**[⬆ Back to Contents](#contents)**

## Tabular Foundation Models

*Pretrained models that replace traditional tabular AutoML pipelines with a single forward pass or zero-shot inference on structured data.*

<details><summary>🟢 🥇 <b><a href="https://github.com/PriorLabs/TabPFN">TabPFN</a></b> <code>⭐ 8.7K</code> <code>↗️ +122</code> <code>Apache-2.0</code> Beats tuned XGBoost in 2.8 seconds flat</summary>

<br>

Tabular foundation model that predicts in a single forward pass without per-dataset training and outperforms tuned gradient-boosted trees on small and medium tables (Nature). Recent versions scale to a million rows; the code is Apache-2.0 while newer model weights carry a non-commercial license, with commercial licensing from Prior Labs.

```
  Score     73/100
  Stars     ⭐ 8,681 (+122 last 28d, +28 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      tabular-data · foundation-models · tabpfn
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/google-research/tabfm">TabFM</a></b> <code>⭐ 2.9K</code> <code>↗️ +21</code> <code>Apache-2.0</code> Pretrained tabular foundation model from Google</summary>

<br>

Pretrained tabular foundation model from Google Research for regression and classification without per-dataset training.

```
  Score     68/100
  Stars     ⭐ 2,889 (+21 last 28d, +4 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Jul 2026
  License   Apache-2.0
  Tags      tabular-data · classification · regression · google · foundation-model
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/soda-inria/tabicl">TabICL</a></b> <code>⭐ 1.6K</code> <code>↗️ +47</code> <code>Other</code> Tabular foundation model 10x faster than TabPFN</summary>

<br>

Open tabular foundation model (TabICLv2, ICML 2026) with released weights and pre-training code, competitive with tuned gradient-boosted trees on TabArena without per-dataset tuning.

```
  Score     66/100
  Stars     ⭐ 1,564 (+47 last 28d, +8 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      tabular-data · foundation-models · tabular-methods
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/limix-ldm-ai/LimiX">LimiX</a></b> <code>⭐ 4.4K</code> <code>Other</code> Joint variable + missingness modeling with LDM scaling laws</summary>

<br>

Structured-data foundation model that jointly models variables and missingness via a Latent Distribution Model, introducing LDM scaling laws for tabular data.

```
  Score     64/100
  Stars     ⭐ 4,442 (+9 last 28d, +4 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Nov 2026
  License   Other
  Tags      tabular-data · foundation-models · structured-data
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/layer6ai-labs/TabDPT-inference">TabDPT</a></b> <code>⭐ 133</code> <code>Apache-2.0</code> Scaling tabular foundation models on real data</summary>

<br>

Scales tabular foundation models via pretraining on real data; inference code from &quot;TabDPT, Scaling Tabular Foundation Models on Real Data&quot; (Layer 6 AI).

```
  Score     58/100
  Stars     ⭐ 133 (+2 last 28d, 0 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      tabular-data · foundation-models
```

</details>

<details><summary>🟡 <b>6</b> <b><a href="https://github.com/yandex-research/tabm">TabM</a></b> <code>⭐ 1.2K</code> <code>Apache-2.0</code> Efficient MLP ensemble for top tabular performance</summary>

<br>

Parameter-efficient ensemble of MLPs based on BatchEnsemble, achieving top performance among tabular deep learning models without attention complexity (ICLR 2025, Yandex). **Research code behind the TabM paper rather than a pretrained model; TabICL and TabPFN cover pretrained tabular modeling.**

```
  Score     53/100
  Stars     ⭐ 1,160 (+8 last 28d, +2 last 7d)
  Activity  🟡 Nov 2026
  Release   📦 Aug 2025
  License   Apache-2.0
  Tags      tabular-data · neural-networks
```

</details>

<details><summary>🟡 <b>7</b> <b><a href="https://github.com/SAP-samples/sap-rpt-1-oss">ConTextTab</a></b> <code>⭐ 198</code> <code>Apache-2.0</code> Semantics-aware ICL trained on real tables</summary>

<br>

Semantics-aware tabular in-context learner (SAP-RPT-1) trained on real-world tabular data rather than purely synthetic priors. **Quiet - no commits for 6+ months.**

```
  Score     43/100
  Stars     ⭐ 198 (+1 last 28d, 0 last 7d)
  Activity  🟡 Jun 2026
  Release   📦 Nov 2025
  License   Apache-2.0
  Tags      tabular-data · foundation-models
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/soda-inria/carte">CARTE</a></i> <code>⭐ 177</code> <code>BSD-3-Clause</code> LLM-powered representation for heterogeneous tabular data</summary>

<br>

*Context-aware tabular representation using pretrained language models for data with heterogeneous columns. **Research code behind the CARTE paper.***

```
  Score     41/100
  Stars     ⭐ 177 (n/a)
  Activity  🔴 Aug 2025 - unmaintained 12+ months
  License   BSD-3-Clause
  Tags      transformers · classification · regression
```

</details>


**[⬆ Back to Contents](#contents)**

## AutoML Benchmarks

*Standardised benchmarks and evaluation harnesses for comparing AutoML systems and ML agents across tasks and datasets.*

<details><summary>🟢 🥇 <b><a href="https://github.com/SalesforceAIResearch/gift-eval">GIFT-Eval</a></b> <code>⭐ 296</code> <code>↗️ +11</code> <code>Apache-2.0</code> Time-series forecasting benchmark across seven domains</summary>

<br>

Benchmark for general time-series forecasting across seven domains and frequencies from seconds to years, with a non-leaking pretraining split and a public leaderboard.

```
  Score     65/100
  Stars     ⭐ 296 (+11 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  License   Apache-2.0
  Tags      time-series · forecasting · evaluation · foundation-models · benchmark
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/autogluon/tabarena">TabArena</a></b> <code>⭐ 389</code> <code>Apache-2.0</code> Living leaderboard for tabular ML best practices</summary>

<br>

Living benchmark for tabular ML with continuously maintained leaderboard and best-practice evaluation (NeurIPS 2025 Spotlight).

```
  Score     63/100
  Stars     ⭐ 389 (+9 last 28d, +1 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      automl · tabular-data · benchmark · autogluon
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/LAMDA-Tabular/TALENT">TALENT</a></b> <code>⭐ 874</code> <code>MIT</code> Benchmark toolkit for 35+ tabular deep methods</summary>

<br>

Comprehensive toolkit and benchmark for tabular learning covering 35+ deep methods across 300 datasets.

```
  Score     62/100
  Stars     ⭐ 874 (0 last 28d, +1 last 7d)
  Activity  🟢 Dec 2026
  License   MIT
  Tags      tabular-data · tabular-methods
```

</details>

<details><summary>🟡 <b>4</b> <b><a href="https://github.com/openai/mle-bench">MLE-Bench</a></b> <code>⭐ 1.8K</code> <code>↗️ +24</code> <code>Other</code> 75 Kaggle competitions for evaluating ML agents</summary>

<br>

Benchmark using 75 Kaggle competitions to evaluate ML engineering agents (OpenAI). **Quiet - minimal recent development.**

```
  Score     52/100
  Stars     ⭐ 1,831 (+24 last 28d, +5 last 7d)
  Activity  🟡 Dec 2026
  License   Other
  Tags      agents · openai · evaluation · benchmark · ml-engineering
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/D-X-Y/NAS-Bench-201">NAS-Bench-201</a></i> <code>⭐ 650</code> <code>MIT</code> 15,625 architectures across three datasets for fair NAS</summary>

<br>

*Reproducible benchmark with 15,625 evaluated architectures across three datasets for fair NAS comparison. **Deprecated upstream in favour of NATS-Bench, which extends the same search space but is unmaintained too; the benchmark data stays the standard reference for comparing NAS methods.***

```
  Score     46/100
  Stars     ⭐ 650 (n/a)
  Activity  🔴 Oct 2025 - unmaintained 12+ months
  License   MIT
  Tags      automl · dataset · nas
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/openml/automlbenchmark">AMLB</a></i> <code>⭐ 473</code> <code>MIT</code> Standard benchmark comparing AutoML frameworks across 104 tasks</summary>

<br>

*Standard AutoML benchmark comparing frameworks across 104 classification and regression tasks (OpenML). **TabArena is the maintained successor for tabular benchmarking.***

```
  Score     45/100
  Stars     ⭐ 473 (n/a)
  Activity  🔴 Apr 2025 - unmaintained 12+ months
  Release   📦 Sep 2023
  License   MIT
  Tags      automl · benchmark
```

</details>

<details><summary>🔴 🗄️ <i><a href="https://github.com/google-research/nasbench">NAS-Bench-101</a></i> <code>⭐ 720</code> <code>Apache-2.0</code> 423,624 evaluated neural architectures for NAS research</summary>

<br>

*Benchmark dataset with 423,624 evaluated neural architectures for efficient NAS research (Google). **Archived. Reference benchmark; NAS-Bench-201 extends benchmarking to weight-sharing NAS methods, which this search space cannot evaluate directly.***

```
  Score     0/100
  Stars     ⭐ 720 (n/a)
  Activity  🔴 Nov 2019 - archived
  License   Apache-2.0
  Tags      automl · tensorflow · benchmark · neural-architecture-search · dataset
```

</details>


**[⬆ Back to Contents](#contents)**

## Automated Fine-Tuning

*Tools that automate adapting large language models to specific tasks and domains via SFT, LoRA, QLoRA, DPO, RLHF, and related methods.*

<details><summary>🟢 🥇 <b><a href="https://github.com/unslothai/unsloth">Unsloth</a></b> <code>⭐ 85.5K</code> <code>↗️ +4992</code> <code>Apache-2.0</code> Fine-tune LLMs 2x faster with 70% less VRAM</summary>

<br>

Fine-tune LLMs, TTS, and embedding models 2x faster with 70% less VRAM through optimized kernels, now with a desktop app for running and training models.

```
  Score     90/100
  Stars     ⭐ 85,540 (+4992 last 28d, +686 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      openai · agent · llms · fine-tuning · llama
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/hiyouga/LlamaFactory">LLaMA-Factory</a></b> <code>⭐ 76.7K</code> <code>↗️ +407</code> <code>Apache-2.0</code> Unified fine-tuning for 100+ LLMs with web UI</summary>

<br>

Unified fine-tuning framework for 100+ LLMs and VLMs with Full, LoRA, QLoRA, and DoRA methods plus web UI (ACL 2024).

```
  Score     79/100
  Stars     ⭐ 76,737 (+407 last 28d, +84 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 May 2026
  License   Apache-2.0
  Tags      agent · large-language-models · fine-tuning · transformers · llama
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/huggingface/lerobot">LeRobot</a></b> <code>⭐ 29.8K</code> <code>↗️ +589</code> <code>Apache-2.0</code> End-to-end learning for robotics</summary>

<br>

Hugging Face's end-to-end library for robotics learning with pretrained policies, datasets, and simulation environments for imitation and RL.

```
  Score     78/100
  Stars     ⭐ 29,760 (+589 last 28d, +147 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      reinforcement-learning
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/microsoft/agent-lightning">Agent Lightning</a></b> <code>⭐ 19.4K</code> <code>↗️ +348</code> <code>MIT</code> Train and optimize agents with reinforcement learning</summary>

<br>

Trainer that turns agent execution traces into reinforcement-learning signal, optimizing the underlying models with almost zero changes to existing agent code - works with any agent framework (Microsoft).

```
  Score     77/100
  Stars     ⭐ 19,363 (+348 last 28d, +237 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      mlops · fine-tuning · optimization · reinforcement-learning
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/huggingface/trl">TRL</a></b> <code>⭐ 20.1K</code> <code>↗️ +246</code> <code>Apache-2.0</code> RLHF, DPO, and GRPO trainers for LLM alignment</summary>

<br>

Transformer Reinforcement Learning with SFT, DPO, RLHF, and GRPO trainers for alignment and preference tuning (Hugging Face).

```
  Score     76/100
  Stars     ⭐ 20,111 (+246 last 28d, +53 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      fine-tuning · transformers · reinforcement-learning · huggingface · rlhf
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/verl-project/verl">verl</a></b> <code>⭐ 24.7K</code> <code>↗️ +271</code> <code>Apache-2.0</code> Flexible RL post-training framework for LLMs</summary>

<br>

Flexible and efficient reinforcement-learning post-training framework for LLMs (HybridFlow), combining FSDP or Megatron training with vLLM or SGLang rollouts (originated at ByteDance Seed).

```
  Score     76/100
  Stars     ⭐ 24,685 (+271 last 28d, +46 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/huggingface/peft">PEFT</a></b> <code>⭐ 22.1K</code> <code>↗️ +147</code> <code>Apache-2.0</code> Standard LoRA and parameter-efficient fine-tuning library</summary>

<br>

Standard library for parameter-efficient fine-tuning - LoRA, QLoRA, Spectrum, and more. Deeply integrated with the Hugging Face ecosystem.

```
  Score     75/100
  Stars     ⭐ 22,080 (+147 last 28d, +40 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      fine-tuning · transformers · lora · peft · diffusion
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/modelscope/ms-swift">ms-swift</a></b> <code>⭐ 16.4K</code> <code>↗️ +185</code> <code>Apache-2.0</code> Fine-tune 600+ LLMs and 300+ multimodal models</summary>

<br>

ModelScope framework for continued pretraining, SFT, DPO, and GRPO of 600+ LLMs and 300+ multimodal models with PEFT or full-parameter training.

```
  Score     75/100
  Stars     ⭐ 16,382 (+185 last 28d, +36 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      qwen · deepseek · multimodal · lora · moe
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/Lightning-AI/litgpt">LitGPT</a></b> <code>⭐ 13.8K</code> <code>↗️ +38</code> <code>Apache-2.0</code> Pretrain, fine-tune, and deploy 20+ LLM architectures</summary>

<br>

Recipes for pretraining, fine-tuning, and deploying 20+ LLM architectures on your own data (Lightning AI).

```
  Score     73/100
  Stars     ⭐ 13,806 (+38 last 28d, +8 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      llms · large-language-models · artificial-intelligence · llm-inference
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/axolotl-ai-cloud/axolotl">Axolotl</a></b> <code>⭐ 12.8K</code> <code>↗️ +71</code> <code>Apache-2.0</code> Production-grade multi-GPU fine-tuning framework</summary>

<br>

Production-grade fine-tuning with multi-GPU support, sequence parallelism, and multimodal capabilities.

```
  Score     73/100
  Stars     ⭐ 12,828 (+71 last 28d, +19 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      fine-tuning
```

</details>

<details><summary>🟢 <b>11</b> <b><a href="https://github.com/OpenPipe/ART">OpenPipe ART</a></b> <code>⭐ 11.0K</code> <code>↗️ +101</code> <code>Apache-2.0</code> GRPO training for multi-step agents</summary>

<br>

Agent Reinforcement Trainer: trains multi-step LLM agents on real tasks with GRPO using trajectories from their own runs.

```
  Score     73/100
  Stars     ⭐ 10,981 (+101 last 28d, +25 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      agent · llms · reinforcement-learning · agentic-ai · qwen
```

</details>

<details><summary>🟢 <b>12</b> <b><a href="https://github.com/OpenRLHF/OpenRLHF">OpenRLHF</a></b> <code>⭐ 10.2K</code> <code>↗️ +54</code> <code>Apache-2.0</code> Scalable Ray-based RLHF and agentic RL framework</summary>

<br>

Ray-based scalable framework for RLHF and agentic RL training of LLMs with PPO, REINFORCE++, DAPO, and vLLM-accelerated rollouts.

```
  Score     72/100
  Stars     ⭐ 10,245 (+54 last 28d, +12 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      large-language-models · transformers · reinforcement-learning · vllm
```

</details>

<details><summary>🟢 <b>13</b> <b><a href="https://github.com/oumi-ai/oumi">Oumi</a></b> <code>⭐ 9.5K</code> <code>↗️ +17</code> <code>Apache-2.0</code> End-to-end open fine-tuning, evaluation, and deployment</summary>

<br>

Open platform for fine-tuning (SFT and RL), evaluating, and deploying open LLMs and VLMs from a single config.

```
  Score     71/100
  Stars     ⭐ 9,457 (+17 last 28d, +8 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      llms · fine-tuning · inference · llama · llm-evaluation
```

</details>

<details><summary>🟢 <b>14</b> <b><a href="https://github.com/h2oai/h2o-llmstudio">H2O LLM Studio</a></b> <code>⭐ 5.2K</code> <code>Apache-2.0</code> No-code GUI for LLM fine-tuning and RLHF</summary>

<br>

No-code GUI for fine-tuning LLMs with SFT, DPO, and RLHF, plus experiment tracking and one-click Hugging Face Hub export (H2O.ai).

```
  Score     68/100
  Stars     ⭐ 5,200 (-1 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      fine-tuning · generative-ai · llama · gpt · chatgpt
```

</details>

<details><summary>🟢 <b>15</b> <b><a href="https://github.com/meta-pytorch/torchtune">torchtune</a></b> <code>⭐ 5.8K</code> <code>↗️ +19</code> <code>BSD-3-Clause</code> Native PyTorch LLM fine-tuning with YAML configs</summary>

<br>

Native PyTorch library for fine-tuning LLMs with composable building blocks and YAML configs (Meta). **No longer actively maintained upstream; TRL and Axolotl cover post-training for new work.**

```
  Score     64/100
  Stars     ⭐ 5,845 (+19 last 28d, +5 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Apr 2025
  License   BSD-3-Clause
  Tags      fine-tuning · meta
```

</details>

<details><summary>🟡 <b>16</b> <b><a href="https://github.com/huggingface/autotrain-advanced">Hugging Face AutoTrain</a></b> <code>⭐ 4.6K</code> <code>Apache-2.0</code> No-code LLM and vision-language model training</summary>

<br>

No-code training for LLMs, vision-language models, text classification, and tabular data (Hugging Face). **Quiet - minimal recent development.**

```
  Score     57/100
  Stars     ⭐ 4,623 (+2 last 28d, +1 last 7d)
  Activity  🟡 Oct 2026
  License   Apache-2.0
  Tags      natural-language-processing · huggingface
```

</details>

<details><summary>🟡 <b>17</b> <b><a href="https://github.com/OptimalScale/LMFlow">LMFlow</a></b> <code>⭐ 8.5K</code> <code>Apache-2.0</code> Extensible fine-tuning toolkit, NAACL 2024 award</summary>

<br>

Extensible toolkit for fine-tuning and inference of large foundation models, NAACL 2024 Best Demo Award. **Quiet - minimal recent development.**

```
  Score     55/100
  Stars     ⭐ 8,475 (-6 last 28d, +1 last 7d)
  Activity  🟡 Aug 2026
  Release   📦 Jul 2025
  License   Apache-2.0
  Tags      chatgpt · transformer · language-model · pretrained-models
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/mosaicml/llm-foundry">LLM Foundry</a></i> <code>⭐ 4.5K</code> <code>Apache-2.0</code> Composable pretraining and fine-tuning for foundation models</summary>

<br>

*Composable building blocks for pretraining, fine-tuning, and evaluating foundation models with efficient distributed training (Databricks). **Archived by Databricks; LitGPT and TRL cover pretraining and fine-tuning for new work.***

```
  Score     0/100
  Stars     ⭐ 4,466 (n/a)
  Activity  🔴 Mar 2026 - archived
  Release   📦 Jul 2025
  License   Apache-2.0
  Tags      nlp · neural-networks
```

</details>

---

<details><summary>🏢 <b><a href="https://adaptionlabs.ai">Adaption AutoScientist</a></b> Automates the research loop behind model training</summary>

<br>

Managed service from Adaption that automates the research loop behind model training and alignment. It optimizes the data and training recipe, trains a model with SFT or DPO (LoRA or full fine-tuning), evaluates it, and repeats until it reaches a target win rate.

```
  Vendor    Adaption
  Pricing   pay-as-you-go
```

</details>


**[⬆ Back to Contents](#contents)**

## Automated Prompt Optimization

*Systematic optimization of prompts, instructions, and demonstrations to improve LLM performance without manual tuning.*

<details><summary>🟢 🥇 <b><a href="https://github.com/gepa-ai/gepa">GEPA</a></b> <code>⭐ 8.0K</code> <code>↗️ +386</code> <code>MIT</code> Reflective Pareto prompt evolution, ICLR 2026 Oral</summary>

<br>

Genetic-Pareto reflective prompt optimizer - outperforms RL methods like GRPO by up to 20% while using 35x fewer rollouts; available as dspy.GEPA (ICLR 2026 Oral).

```
  Score     79/100
  Stars     ⭐ 8,029 (+386 last 28d, +113 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Jul 2026
  License   MIT
  Tags      optimization · prompt-optimization · evolutionary-algorithms
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/stanfordnlp/dspy">DSPy</a></b> <code>⭐ 39.7K</code> <code>↗️ +387</code> <code>MIT</code> Automatic prompt optimizers replacing hand-written prompts</summary>

<br>

Declarative framework replacing hand-written prompts with automatic optimizers - GPT-3.5 with DSPy outperforms expert prompts by up to 46% (Stanford NLP).

```
  Score     78/100
  Stars     ⭐ 39,707 (+387 last 28d, +105 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      nlp · prompt-optimization · dspy
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/SylphAI-Inc/AdalFlow">AdalFlow</a></b> <code>⭐ 4.2K</code> <code>MIT</code> Auto-optimizing library for LM workflows and prompts</summary>

<br>

PyTorch-like library for building and auto-optimizing LM workflows, with a unified auto-differentiative framework for zero-shot and few-shot prompt optimization.

```
  Score     68/100
  Stars     ⭐ 4,245 (+9 last 28d, +5 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Nov 2026
  License   MIT
  Tags      agent · generative-ai · rag · nlp · framework
```

</details>

<details><summary>🟡 <b>4</b> <b><a href="https://github.com/SalesforceAIResearch/promptomatix">Promptomatix</a></b> <code>⭐ 982</code> <code>Apache-2.0</code> Task descriptions to optimized prompts automatically</summary>

<br>

DSPy-powered automatic prompt optimization that transforms task descriptions into optimized prompts with cost-aware objectives (Salesforce). **Quiet - no commits for 6+ months.**

```
  Score     48/100
  Stars     ⭐ 982 (+4 last 28d, +4 last 7d)
  Activity  🟡 Jun 2026
  Release   📦 Jul 2025
  License   Apache-2.0
  Tags      automl · nlp · prompt-optimization
```

</details>

<details><summary>🟡 <b>5</b> <b><a href="https://github.com/meta-llama/prompt-ops">Prompt-Ops</a></b> <code>⭐ 981</code> <code>MIT</code> CLI for building and managing prompts at scale</summary>

<br>

Open-source command-line tool for building, optimizing, and managing prompts at scale (Meta). **Quiet - no commits for 6+ months.**

```
  Score     48/100
  Stars     ⭐ 981 (+1 last 28d, 0 last 7d)
  Activity  🟡 Dec 2025
  License   MIT
  Tags      llama · prompt-engineering · prompt-optimization · meta
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/microsoft/PromptWizard">PromptWizard</a></i> <code>⭐ 4.0K</code> <code>MIT</code> Agent-driven self-evolving prompt optimization</summary>

<br>

*Task-aware agent-driven prompt optimization using self-evolving critique and synthesis (Microsoft). **DSPy and GEPA are the maintained optimizers.***

```
  Score     53/100
  Stars     ⭐ 4,041 (n/a)
  Activity  🔴 Aug 2025 - unmaintained 12+ months
  License   MIT
  Tags      automl · prompt-engineering · prompt-optimization · microsoft
```

</details>

<details><summary>🔴 🗄️ <i><a href="https://github.com/zou-group/textgrad">TextGrad</a></i> <code>⭐ 3.8K</code> <code>MIT</code> Gradient-like optimization of AI via text feedback</summary>

<br>

*Automatic differentiation via text feedback, enabling gradient-like optimization of compound AI systems (Nature 2024). **GEPA and DSPy carry this line of work forward.***

```
  Score     53/100
  Stars     ⭐ 3,824 (n/a)
  Activity  🔴 Jul 2025 - historical
  Release   📦 Dec 2024
  License   MIT
  Tags      large-language-models · prompt-optimization
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/Eladlev/AutoPrompt">AutoPrompt</a></i> <code>⭐ 3.0K</code> <code>Apache-2.0</code> Intent-based iterative prompt calibration with synthetic data</summary>

<br>

*Intent-based prompt calibration using synthetic data generation for iterative prompt refinement. **Unmaintained - no commit on the default branch, release or tag for 12+ months.***

```
  Score     52/100
  Stars     ⭐ 3,023 (n/a)
  Activity  🔴 Dec 2025 - unmaintained 12+ months
  Release   📦 Mar 2024
  License   Apache-2.0
  Tags      prompt-engineering · synthetic-dataset-generation
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/beeevita/EvoPrompt">EvoPrompt</a></i> <code>⭐ 257</code> <code>MIT</code> Evolutionary algorithms for discrete prompt optimization</summary>

<br>

*Connects LLMs with evolutionary algorithms for discrete prompt optimization with up to 25% improvement over manual prompts. **Still the reference implementation of evolutionary prompt search; GEPA and DSPy cover maintained prompt optimization.***

```
  Score     44/100
  Stars     ⭐ 257 (n/a)
  Activity  🔴 Sep 2025 - unmaintained 12+ months
  License   MIT
  Tags      prompt-optimization · evolutionary-algorithms · research · genetic-algorithms
```

</details>


**[⬆ Back to Contents](#contents)**

## Agent Frameworks

*Libraries and SDKs for building multi-agent systems, conversational agents, tool-using agents, and agentic workflows. Also includes agent infrastructure like tool protocols, browser control, and sandboxes.*

<details><summary>🟢 🥇 <b><a href="https://github.com/deepseek-ai/deepseek-harness">DeepSeek Harness</a></b> <code>⭐ 301.6K</code> <code>MIT</code> DeepSeek's agent harness, built entirely from plugins</summary>

<br>

Open-source agent harness from DeepSeek in which every part, down to the agent loop, is a replaceable plugin. Runs from a local web UI, a desktop app, the command line, or an SDK. In developer preview, with breaking changes announced.

```
  Score     92/100
  Stars     ⭐ 301,559 (+3015 last 6d)
  Activity  🟢 Dec 2026
  License   MIT
  Tags      ai-agents · typescript · deepseek · agent-harness
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/openclaw/openclaw">OpenClaw</a></b> <code>⭐ 397.0K</code> <code>↗️ +1493</code> <code>MIT</code> Self-hosted personal AI assistant on your channels</summary>

<br>

Self-hosted personal AI assistant that answers on 15+ channels you already use - WhatsApp, Telegram, Slack, Discord, iMessage - with voice on macOS/iOS/Android and a live Canvas. The fastest-growing open-source project of 2026.

```
  Score     85/100
  Stars     ⭐ 396,965 (+1493 last 28d, +412 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agents · self-hosted · voice
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/NousResearch/hermes-agent">Hermes Agent</a></b> <code>⭐ 276.9K</code> <code>↗️ +9640</code> <code>Other</code> Self-improving agent that learns skills from experience</summary>

<br>

Self-improving agent with a built-in learning loop - it creates skills from experience, searches its own past conversations, and builds a model of you across sessions. Runs anywhere from a $5 VPS to a GPU cluster (Nous Research).

```
  Score     85/100
  Stars     ⭐ 276,850 (+9640 last 28d, +1784 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      skills · agent-memory · ai-agent · assistant
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/browser-use/browser-use">Browser Use</a></b> <code>⭐ 124.6K</code> <code>↗️ +2153</code> <code>MIT</code> LLM-driven browser automation framework</summary>

<br>

Playwright-powered agent harness that makes websites accessible to LLMs so they can navigate, fill forms, and automate tasks across real browsers.

```
  Score     83/100
  Stars     ⭐ 124,558 (+2153 last 28d, +532 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      ai-agents · browser-automation · browser-use · playwright
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b> <code>⭐ 46.9K</code> <code>↗️ +1288</code> <code>MIT</code> Stateful graph runtime for agents</summary>

<br>

LangChain's graph-based runtime for building stateful, resilient agents with checkpointing, human-in-the-loop, and controllable multi-actor workflows.

```
  Score     82/100
  Stars     ⭐ 46,908 (+1288 last 28d, +313 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agents · openai · ai-agents · generative-ai · rag
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/langchain-ai/langchain">LangChain</a></b> <code>⭐ 151.3K</code> <code>↗️ +1099</code> <code>MIT</code> The original LLM framework, evolved for agents</summary>

<br>

The framework that defined LLM application development, now an agent engineering platform with the largest integration ecosystem in the space. Pairs with LangGraph when you need production-grade control.

```
  Score     82/100
  Stars     ⭐ 151,288 (+1099 last 28d, +264 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agents · openai · framework · anthropic · orchestration
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/bytedance/deer-flow">DeerFlow</a></b> <code>⭐ 87.0K</code> <code>↗️ +951</code> <code>MIT</code> Super-agent harness with sub-agents and sandboxes</summary>

<br>

Open-source super-agent harness that orchestrates sub-agents, memory, and sandboxes through extensible skills - the 2.0 rewrite topped GitHub Trending in February 2026 (ByteDance).

```
  Score     81/100
  Stars     ⭐ 86,951 (+951 last 28d, +282 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   MIT
  Tags      skills · agent-memory · multi-agent · deep-research · agent-harness
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/langflow-ai/langflow">Langflow</a></b> <code>⭐ 157.6K</code> <code>↗️ +529</code> <code>MIT</code> Visual builder for agents and workflows</summary>

<br>

Platform for building and deploying AI agents and workflows with a visual canvas, Python-extensible components, and built-in API and MCP servers that expose every flow as a tool.

```
  Score     81/100
  Stars     ⭐ 157,566 (+529 last 28d, +161 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agents · large-language-models · generative-ai · chatgpt · multiagent
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/crewAIInc/crewAI">CrewAI</a></b> <code>⭐ 62.3K</code> <code>↗️ +950</code> <code>MIT</code> Role-playing specialist agents for complex workflows</summary>

<br>

Multi-agent framework orchestrating role-playing specialist agents for complex AI workflows.

```
  Score     80/100
  Stars     ⭐ 62,336 (+950 last 28d, +240 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agents · llms · ai-agents · aiagentframework
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/Mintplex-Labs/anything-llm">AnythingLLM</a></b> <code>⭐ 69.7K</code> <code>↗️ +932</code> <code>MIT</code> Local-first all-in-one agent and RAG workspace</summary>

<br>

All-in-one local-first AI workspace - chat with documents, run agents, and keep every byte on your own hardware, with desktop and Docker distributions and multi-user support.

```
  Score     80/100
  Stars     ⭐ 69,719 (+932 last 28d, +256 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      ai-agents · rag · self-hosted · multimodal · local-ai
```

</details>

<details><summary>🟢 <b>11</b> <b><a href="https://github.com/livekit/agents">LiveKit Agents</a></b> <code>⭐ 16.1K</code> <code>↗️ +679</code> <code>Apache-2.0</code> Realtime voice and video agent framework</summary>

<br>

Framework for building realtime voice, video, and multimodal AI agents on the LiveKit WebRTC stack, with STT, LLM, and TTS pipelines and telephony support.

```
  Score     80/100
  Stars     ⭐ 16,092 (+679 last 28d, +155 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · openai · voice · video · real-time
```

</details>

<details><summary>🟢 <b>12</b> <b><a href="https://github.com/pipecat-ai/pipecat">Pipecat</a></b> <code>⭐ 18.2K</code> <code>↗️ +712</code> <code>BSD-2-Clause</code> Python framework for realtime voice agents</summary>

<br>

Open-source Python framework for voice agents and realtime multimodal apps, composing transports, STT, LLM, and TTS services into streaming pipelines (maintained by Daily).

```
  Score     80/100
  Stars     ⭐ 18,244 (+712 last 28d, +230 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   BSD-2-Clause
  Tags      voice · chatbots · real-time
```

</details>

<details><summary>🟢 <b>13</b> <b><a href="https://github.com/openai/openai-agents-python">OpenAI Agents SDK</a></b> <code>⭐ 31.6K</code> <code>↗️ +675</code> <code>MIT</code> OpenAI's multi-agent and voice-agent SDK</summary>

<br>

Lightweight framework for multi-agent workflows with handoffs, guardrails, tracing, and voice-agent support across Python and JavaScript (OpenAI).

```
  Score     79/100
  Stars     ⭐ 31,625 (+675 last 28d, +175 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      openai · agent · ai-agents · multi-agent · agents-sdk
```

</details>

<details><summary>🟢 <b>14</b> <b><a href="https://github.com/langgenius/dify">Dify</a></b> <code>⭐ 163.9K</code> <code>↗️ +1703</code> <code>Other</code> Visual platform for production agentic workflows</summary>

<br>

Production-ready platform for building agentic workflows visually, with built-in RAG pipelines, model management, and observability. The go-to self-hosted choice for shipping LLM apps without glue code.

```
  Score     79/100
  Stars     ⭐ 163,868 (+1703 last 28d, +420 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      llmops · rag · self-hosted · orchestration · workflow
```

</details>

<details><summary>🟢 <b>15</b> <b><a href="https://github.com/HKUDS/nanobot">nanobot</a></b> <code>⭐ 51.0K</code> <code>↗️ +588</code> <code>MIT</code> Lightweight AI agent for tools and workflows</summary>

<br>

Lightweight open-source AI agent for your tools, chats, and workflows - pip-installable and refreshingly small compared to heavyweight agent platforms (HKU Data Science Lab).

```
  Score     79/100
  Stars     ⭐ 51,049 (+588 last 28d, +134 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      open-source · ai-agent · assistant · workflows
```

</details>

<details><summary>🟢 <b>16</b> <b><a href="https://github.com/langchain-ai/deepagents">Deep Agents</a></b> <code>⭐ 32.3K</code> <code>↗️ +591</code> <code>MIT</code> Batteries-included long-horizon agent harness on LangGraph</summary>

<br>

Batteries-included, model-agnostic agent harness from LangChain, built on LangGraph, with planning, subagents, filesystem tools, and defaults tuned for long-horizon work.

```
  Score     79/100
  Stars     ⭐ 32,286 (+591 last 28d, +147 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      typescript · langchain · deepagents · langgraph
```

</details>

<details><summary>🟢 <b>17</b> <b><a href="https://github.com/pydantic/pydantic-ai">Pydantic AI</a></b> <code>⭐ 22.0K</code> <code>↗️ +514</code> <code>MIT</code> Typed agents the Pydantic way</summary>

<br>

Agent framework from the Pydantic team that brings typed validation, dependency injection, and structured outputs to LLM apps across providers.

```
  Score     78/100
  Stars     ⭐ 21,985 (+514 last 28d, +138 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      genai · agent-framework · pydantic
```

</details>

<details><summary>🟢 <b>18</b> <b><a href="https://github.com/Significant-Gravitas/AutoGPT">AutoGPT</a></b> <code>⭐ 188.8K</code> <code>↗️ +564</code> <code>Other</code> The original autonomous agent, now a platform</summary>

<br>

The project that ignited the autonomous-agent wave in 2023, now a full platform for building, deploying, and monitoring continuous agents with a visual workflow builder.

```
  Score     78/100
  Stars     ⭐ 188,795 (+564 last 28d, +135 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      autonomous-agents · orchestration · no-code
```

</details>

<details><summary>🟢 <b>19</b> <b><a href="https://github.com/run-llama/llama_index">LlamaIndex</a></b> <code>⭐ 53.4K</code> <code>↗️ +332</code> <code>MIT</code> Document agents and retrieval over private data</summary>

<br>

Framework for building document agents over private data, covering ingestion, parsing, indexing, and retrieval for RAG and agentic workflows.

```
  Score     78/100
  Stars     ⭐ 53,416 (+332 last 28d, +95 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   MIT
  Tags      agents · rag · framework · data · llamaindex
```

</details>

<details><summary>🟢 <b>20</b> <b><a href="https://github.com/huggingface/smolagents">smolagents</a></b> <code>⭐ 31.0K</code> <code>↗️ +423</code> <code>Apache-2.0</code> Barebones code-writing agents library</summary>

<br>

Hugging Face's minimalist agent library where agents reason by writing and executing Python code rather than emitting JSON tool calls.

```
  Score     77/100
  Stars     ⭐ 31,021 (+423 last 28d, +94 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · huggingface
```

</details>

<details><summary>🟢 <b>21</b> <b><a href="https://github.com/google/adk-python">Google ADK for Python</a></b> <code>⭐ 22.9K</code> <code>↗️ +411</code> <code>Apache-2.0</code> Google's production agent development kit</summary>

<br>

Google's code-first Python toolkit for building, evaluating, and deploying production AI agents with the same stack powering Gemini and Agentspace.

```
  Score     77/100
  Stars     ⭐ 22,863 (+411 last 28d, +97 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · llms · ai-agents · agentic-ai · multi-agent
```

</details>

<details><summary>🟢 <b>22</b> <b><a href="https://github.com/agno-agi/agno">Agno</a></b> <code>⭐ 43.6K</code> <code>↗️ +305</code> <code>Apache-2.0</code> Full-stack framework for building agent platforms</summary>

<br>

Full-stack framework (formerly Phidata) for building and operating agent platforms with memory, knowledge, and human-in-the-loop control, known for fast agent instantiation and a built-in UI.

```
  Score     77/100
  Stars     ⭐ 43,647 (+305 last 28d, +76 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · developer-tools · agent-memory · multi-agent · framework
```

</details>

<details><summary>🟢 <b>23</b> <b><a href="https://github.com/PrefectHQ/fastmcp">FastMCP</a></b> <code>⭐ 29.2K</code> <code>Apache-2.0</code> The Pythonic way to give agents tools</summary>

<br>

Python framework for Model Context Protocol servers, clients, and interactive apps: declare a tool as a function, and its schema, validation, and documentation are generated. FastMCP 1.0 became part of the official MCP Python SDK.

```
  Score     77/100
  Stars     ⭐ 29,157 (+76 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · mcp · model-context-protocol
```

</details>

<details><summary>🟢 <b>24</b> <b><a href="https://github.com/e2b-dev/E2B">E2B</a></b> <code>⭐ 15.4K</code> <code>↗️ +330</code> <code>Apache-2.0</code> Secure code sandboxes for agents</summary>

<br>

Open-source secure cloud sandboxes that give AI agents isolated Linux VMs to run generated code, browsers, and real-world developer tools.

```
  Score     76/100
  Stars     ⭐ 15,405 (+330 last 28d, +88 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      openai · agent · ai-agents · gpt · typescript
```

</details>

<details><summary>🟢 <b>25</b> <b><a href="https://github.com/strands-agents/harness-sdk">Strands Agents</a></b> <code>⭐ 9.6K</code> <code>↗️ +259</code> <code>Apache-2.0</code> AWS model-driven agents SDK, 14M downloads</summary>

<br>

Model-driven SDK that builds agents in a few lines of code - 14M+ downloads, Python and TypeScript builds, deploys to Bedrock AgentCore, Lambda, Fargate, or Kubernetes (AWS).

```
  Score     76/100
  Stars     ⭐ 9,580 (+259 last 28d, +29 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agent · typescript · multi-agent · agents-sdk · aws
```

</details>

<details><summary>🟢 <b>26</b> <b><a href="https://github.com/deepset-ai/haystack">Haystack</a></b> <code>⭐ 27.3K</code> <code>↗️ +202</code> <code>Apache-2.0</code> Modular pipelines for production LLM apps</summary>

<br>

Orchestration framework for production LLM applications, composing retrieval, routing, memory, and generation into explicit modular pipelines.

```
  Score     76/100
  Stars     ⭐ 27,338 (+202 last 28d, +44 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · rag · mcp · agentic-ai · framework
```

</details>

<details><summary>🟢 <b>27</b> <b><a href="https://github.com/browserbase/stagehand">Stagehand</a></b> <code>⭐ 26.4K</code> <code>↗️ +236</code> <code>MIT</code> AI browser automation SDK mixing code and prompts</summary>

<br>

Browserbase's SDK for AI browser automation that mixes natural-language actions with Playwright code, with extraction, caching, and self-healing steps.

```
  Score     76/100
  Stars     ⭐ 26,433 (+236 last 28d, +49 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agents · ai-agents · typescript · browser-automation · playwright
```

</details>

<details><summary>🟢 <b>28</b> <b><a href="https://github.com/anthropics/claude-agent-sdk-python">Claude Agent SDK</a></b> <code>⭐ 8.9K</code> <code>↗️ +220</code> <code>MIT</code> Claude Code's agent loop as a library</summary>

<br>

Anthropic's SDK for Python and TypeScript that exposes the Claude Code agent loop - file and shell tools, subagents, hooks, MCP, and permissions - as a library (Anthropic).

```
  Score     75/100
  Stars     ⭐ 8,894 (+220 last 28d, +61 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
```

</details>

<details><summary>🟢 <b>29</b> <b><a href="https://github.com/Fosowl/agenticSeek">AgenticSeek</a></b> <code>⭐ 27.8K</code> <code>↗️ +61</code> <code>GPL-3.0</code> Fully local autonomous agent, no API bills</summary>

<br>

Fully local autonomous agent - a self-hosted Manus alternative that thinks, browses the web, and writes code with no API keys and no monthly bill.

```
  Score     74/100
  Stars     ⭐ 27,781 (+61 last 28d, +22 last 7d)
  Activity  🟢 Dec 2026
  License   GPL-3.0
  Tags      autonomous-agents · self-hosted · voice · browser-automation · local-ai
```

</details>

<details><summary>🟢 <b>30</b> <b><a href="https://github.com/mastra-ai/mastra">Mastra</a></b> <code>⭐ 30.4K</code> <code>↗️ +482</code> <code>Other</code> TypeScript agent framework with typed workflows</summary>

<br>

TypeScript framework for AI agents with typed workflows, tool calling, memory, and evaluations, deployable to standard Node and edge runtimes.

```
  Score     74/100
  Stars     ⭐ 30,402 (+482 last 28d, +80 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      agents · mcp · typescript · evals · javascript
```

</details>

<details><summary>🟢 <b>31</b> <b><a href="https://github.com/vercel/ai">Vercel AI SDK</a></b> <code>⭐ 28.8K</code> <code>↗️ +481</code> <code>Other</code> TypeScript toolkit for AI apps and agents</summary>

<br>

TypeScript toolkit from the creators of Next.js with a unified provider API, tool calling, streaming UI hooks, and built-in agent abstractions.

```
  Score     74/100
  Stars     ⭐ 28,773 (+481 last 28d, +101 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      openai · generative-ai · artificial-intelligence · typescript · anthropic
```

</details>

<details><summary>🟢 <b>32</b> <b><a href="https://github.com/camel-ai/camel">CAMEL</a></b> <code>⭐ 18.2K</code> <code>↗️ +86</code> <code>Apache-2.0</code> Multi-agent framework for agent societies research</summary>

<br>

Research-driven multi-agent framework from the CAMEL-AI community for studying and scaling role-playing agent societies, with toolkits, memory, and data-generation pipelines.

```
  Score     74/100
  Stars     ⭐ 18,170 (+86 last 28d, +22 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Mar 2026
  License   Apache-2.0
  Tags      agent · large-language-models · artificial-intelligence · natural-language-processing · multi-agent-systems
```

</details>

<details><summary>🟢 <b>33</b> <b><a href="https://github.com/microsoft/agent-framework">Microsoft Agent Framework</a></b> <code>⭐ 529</code> <code>↗️ +526</code> <code>MIT</code> Unified Semantic Kernel plus AutoGen successor</summary>

<br>

Unified 1.0 SDK (April 2026) that merges Semantic Kernel and AutoGen into a single production-ready framework for agents and multi-agent workflows (Microsoft). **GitHub dropped its stars when Microsoft briefly made the repository private during a security review, so the star count restarted from zero and says nothing about adoption.**

```
  Score     73/100
  Stars     ⭐ 529 (+526 last 28d, +84 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agent · multi-agent · autogen
```

</details>

<details><summary>🟢 <b>34</b> <b><a href="https://github.com/ag2ai/ag2">AG2</a></b> <code>⭐ 5.2K</code> <code>↗️ +61</code> <code>Apache-2.0</code> Community fork of AutoGen for multi-agent systems</summary>

<br>

Community-governed open-source fork of AutoGen, led by its original creators, for building multi-agent systems with conversation patterns, tool use, and code execution across LLM providers.

```
  Score     71/100
  Stars     ⭐ 5,155 (+61 last 28d, +17 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      llms · mcp · open-source · agentic-ai · multi-agent
```

</details>

<details><summary>🟡 <b>35</b> <b><a href="https://github.com/microsoft/magentic-ui">Magentic-UI</a></b> <code>⭐ 10.1K</code> <code>↗️ +17</code> <code>MIT</code> Human-in-the-loop web agent prototype</summary>

<br>

Microsoft Research prototype for a human-centered web agent with co-planning, action previews, and transparent browser control built on AutoGen. **Quiet - minimal recent development.**

```
  Score     63/100
  Stars     ⭐ 10,146 (+17 last 28d, +5 last 7d)
  Activity  🟡 Nov 2026
  Release   📦 May 2026
  License   MIT
  Tags      agents · autogen · browser-use · ui
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/FlowiseAI/Flowise">Flowise</a></i> <code>⭐ 55.6K</code> <code>Other</code> Build AI agents visually, deploy as APIs</summary>

<br>

*Visual drag-and-drop builder for AI agents and LLM workflows - wire up chains, tools, and memory in the browser and deploy as APIs without writing orchestration code. **Archived upstream after its acquisition by Workday; Langflow and Dify are the maintained visual builders.***

```
  Score     0/100
  Stars     ⭐ 55,631 (n/a)
  Activity  🔴 Aug 2026 - archived
  Release   📦 Jul 2026
  License   Other
  Tags      agents · workflow · javascript · chatbot · low-code
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/daytonaio/daytona">Daytona</a></i> <code>⭐ 71.0K</code> Elastic secure sandboxes for AI-generated code</summary>

<br>

*Secure and elastic infrastructure for running AI-generated code in isolated sandboxes with near-instant cold starts. The open-source repository is frozen; development continues in Daytona's hosted platform. **Archived upstream after core development went private; E2B is the maintained open-source sandbox.***

```
  Score     0/100
  Stars     ⭐ 71,040 (n/a)
  Activity  🔴 Jun 2026 - archived
  Release   📦 Jun 2026
  License   -
  Tags      developer-tools · self-hosted · ai-runtime · sandbox
```

</details>


**[⬆ Back to Contents](#contents)**

## Agent Memory and Context

*Memory and context layers that let agents remember across sessions, retrieve from private knowledge, and keep a long context affordable.*

<details><summary>🟢 🥇 <b><a href="https://github.com/hindsightai/hindsight">Hindsight</a></b> <code>⭐ 76.8K</code> <code>↗️ +12594</code> <code>MIT</code> Agent memory that learns, not just remembers</summary>

<br>

Agent memory engine built for learning rather than plain recall - backed by a published paper and SDKs for Python and TypeScript, positioning itself as the post-RAG approach to agent memory.

```
  Score     91/100
  Stars     ⭐ 76,850 (+12594 last 28d, +1291 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agents · typescript · agent-memory · learning
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/thedotmack/claude-mem">claude-mem</a></b> <code>⭐ 124.4K</code> <code>↗️ +3570</code> <code>Apache-2.0</code> Persistent compressed memory across coding-agent sessions</summary>

<br>

Persistent memory plugin for coding agents - captures what the agent does in a session, compresses it with AI, and injects relevant context into future sessions across Claude Code, Codex, Gemini CLI, OpenCode and others.

```
  Score     85/100
  Stars     ⭐ 124,392 (+3570 last 28d, +718 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      ai-agents · developer-tools · agent-memory · context
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/mem0ai/mem0">Mem0</a></b> <code>⭐ 71.1K</code> <code>↗️ +1362</code> <code>Apache-2.0</code> Universal memory layer for agents</summary>

<br>

Universal memory layer that gives AI agents persistent, personalized long-term memory with extraction, retrieval, and graph-backed storage.

```
  Score     82/100
  Stars     ⭐ 71,079 (+1362 last 28d, +299 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      agents · ai-agents · rag · chatgpt · genai
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/infiniflow/ragflow">RAGFlow</a></b> <code>⭐ 96.2K</code> <code>Apache-2.0</code> RAG engine grown into an agent context layer</summary>

<br>

Retrieval-augmented generation engine that extracts knowledge from complex documents with template-based chunking, then serves it to agents through a context engine and pre-built agent templates.

```
  Score     82/100
  Stars     ⭐ 96,151 (+367 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · rag · self-hosted · context
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/headroomlabs-ai/headroom">Headroom</a></b> <code>⭐ 82.7K</code> <code>Apache-2.0</code> Local context compression for LLM agents</summary>

<br>

Compresses tool outputs, logs, files, and retrieved chunks on your machine before they reach the model. The project measures 21-57% fewer input tokens on four agent scenarios, and little gain on prose.

```
  Score     81/100
  Stars     ⭐ 82,691 (+246 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      ai-agents · developer-tools · context
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/getzep/graphiti">Graphiti</a></b> <code>⭐ 34.0K</code> <code>↗️ +789</code> <code>Apache-2.0</code> Temporal knowledge-graph memory for agents</summary>

<br>

Framework for building real-time, temporally aware knowledge graphs that give AI agents evolving memory, developed by Zep.

```
  Score     80/100
  Stars     ⭐ 33,989 (+789 last 28d, +265 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · llms · rag
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/volcengine/OpenViking">OpenViking</a></b> <code>⭐ 44.2K</code> <code>AGPL-3.0</code> Context database organized as a filesystem</summary>

<br>

Context database from ByteDance's Volcano Engine that keeps an agent's knowledge, memory, and skills in one virtual filesystem. Agents browse it with file commands, and people can inspect and edit what is stored.

```
  Score     80/100
  Stars     ⭐ 44,186 (+229 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   AGPL-3.0
  Tags      rag · skills · agent-memory · context
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/topoteretes/cognee">Cognee</a></b> <code>⭐ 34.2K</code> <code>Apache-2.0</code> Self-hosted knowledge-graph memory for agents</summary>

<br>

Self-hosted memory platform that turns documents, code, and conversations into a knowledge graph agents can search across sessions. Works with an LLM API key or with small local models on a CPU.

```
  Score     78/100
  Stars     ⭐ 34,247 (+119 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      rag · agent-memory · self-hosted · knowledge-graph
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/HKUDS/LightRAG">LightRAG</a></b> <code>⭐ 41.3K</code> <code>MIT</code> Knowledge-graph RAG with dual-level retrieval</summary>

<br>

Lightweight knowledge-graph RAG framework that combines graph and vector retrieval at two levels, for detailed facts and for broader concepts, with incremental updates and deletion (EMNLP 2025).

```
  Score     78/100
  Stars     ⭐ 41,348 (+86 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      rag · knowledge-graph
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/supermemoryai/supermemory">Supermemory</a></b> <code>⭐ 32.3K</code> <code>MIT</code> Memory API that updates and forgets facts</summary>

<br>

Memory and context engine that extracts facts from conversations, keeps user profiles current, resolves contradictions, and forgets expired information. Offered as a hosted API or self-hosted with the same interface.

```
  Score     76/100
  Stars     ⭐ 32,333 (+46 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Oct 2026
  License   MIT
  Tags      rag · typescript · agent-memory · self-hosted · context
```

</details>

<details><summary>🟢 <b>11</b> <b><a href="https://github.com/MemTensor/MemOS">MemOS</a></b> <code>⭐ 12.7K</code> <code>Apache-2.0</code> Unified, inspectable long-term memory for agents</summary>

<br>

Memory operating system for LLMs and agents with one API to add, retrieve, edit, and delete graph-structured memory across text, images, and tool traces, in the cloud or on the device.

```
  Score     74/100
  Stars     ⭐ 12,719 (+39 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      rag · agent-memory · knowledge-graph · long-term-memory
```

</details>

<details><summary>🟡 <b>12</b> <b><a href="https://github.com/letta-ai/letta">Letta</a></b> <code>⭐ 25.9K</code> <code>↗️ +252</code> <code>Apache-2.0</code> Stateful agents with editable long-term memory</summary>

<br>

Stateful agents framework from the team behind MemGPT - agents get editable long-term memory that persists across sessions, served via REST APIs with a visual development environment. **Quiet - minimal recent development.**

```
  Score     68/100
  Stars     ⭐ 25,850 (+252 last 28d, +58 last 7d)
  Activity  🟡 Oct 2026
  Release   📦 May 2026
  License   Apache-2.0
  Tags      agent-memory · framework · rest-api
```

</details>


**[⬆ Back to Contents](#contents)**

## Agent Skills

*Reusable skills that teach agents how to do a task, the open SKILL.md format behind them, and tools that install and train them.*

<details><summary>🟢 🥇 <b><a href="https://github.com/obra/superpowers">Superpowers</a></b> <code>⭐ 344.8K</code> <code>MIT</code> Spec-first, test-first skills for coding agents</summary>

<br>

Development methodology for coding agents built from composable skills: the agent refines a spec, gets sign-off, writes a plan, then implements it test-first through reviewed subagents.

```
  Score     91/100
  Stars     ⭐ 344,814 (+2801 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      developer-tools · skills · coding-agents
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/vercel-labs/skills">skills CLI</a></b> <code>⭐ 45.5K</code> <code>MIT</code> One installer for skills across coding agents</summary>

<br>

Command-line installer for agent skills from Git repositories, URLs, or local folders. Supports Claude Code, Codex, OpenCode, Cursor, and dozens of other agents, with a lockfile to restore a project's skills.

```
  Score     89/100
  Stars     ⭐ 45,460 (+847 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      ai-agents · skills · cli · typescript
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/addyosmani/agent-skills">Agent Skills by Addy Osmani</a></b> <code>⭐ 127.1K</code> <code>MIT</code> Senior-engineer workflows as agent skills</summary>

<br>

Engineering skills that package workflows, quality gates, and best practices for every phase of development, from spec and plan to test, review, and ship.

```
  Score     87/100
  Stars     ⭐ 127,111 (+963 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      developer-tools · skills · coding-agents
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/K-Dense-AI/scientific-agent-skills">Scientific Agent Skills</a></b> <code>⭐ 62.0K</code> <code>MIT</code> Skills for scientific packages and databases</summary>

<br>

Skill collection for scientific work in biology, chemistry, medicine, physics, and data analysis, each one documenting a specific package, data source, or workflow for the agent.

```
  Score     87/100
  Stars     ⭐ 62,008 (+694 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Oct 2026
  License   MIT
  Tags      skills · data-analysis · ai-scientist
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/anthropics/skills">Anthropic Skills</a></b> <code>⭐ 213.0K</code> Reference skills published by Anthropic</summary>

<br>

Anthropic's own skills for Claude, from document creation to web app testing and MCP server generation, published as working examples of the format.

```
  Score     82/100
  Stars     ⭐ 212,997 (+2305 last 6d)
  Activity  🟢 Dec 2026
  License   -
  Tags      ai-agents · mcp · skills · claude
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/microsoft/SkillOpt">SkillOpt</a></b> <code>⭐ 20.4K</code> <code>MIT</code> Trains agent skills without touching model weights</summary>

<br>

Trains a skill document the way a model is trained: an optimizer model turns scored runs into small edits and keeps only those that improve a held-out validation score, without touching model weights (NeurIPS 2026, Microsoft).

```
  Score     79/100
  Stars     ⭐ 20,366 (+139 last 6d)
  Activity  🟢 Dec 2026
  Release   📦 Jul 2026
  License   MIT
  Tags      skills · optimization · prompt-optimization
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/huggingface/skills">Hugging Face Skills</a></b> <code>⭐ 11.6K</code> <code>Apache-2.0</code> Train, evaluate and publish models from an agent</summary>

<br>

Skills for AI and ML tasks such as dataset creation, model training, and evaluation, built around the hf command line and the Hugging Face Hub.

```
  Score     74/100
  Stars     ⭐ 11,579 (+31 last 6d)
  Activity  🟢 Dec 2026
  License   Apache-2.0
  Tags      evaluation · fine-tuning · skills · huggingface · datasets
```

</details>

<details><summary>🟡 <b>8</b> <b><a href="https://github.com/Orchestra-Research/AI-Research-SKILLs">AI Research Skills</a></b> <code>⭐ 15.5K</code> <code>MIT</code> Research engineering skills, from fine-tuning to papers</summary>

<br>

Skill library that teaches agents AI research engineering, covering fine-tuning, post-training, distributed training, inference, evaluation, and paper writing. **Quiet - no commits for 6+ months.**

```
  Score     73/100
  Stars     ⭐ 15,500 (+130 last 6d)
  Activity  🟡 Jun 2026
  Release   📦 Jun 2026
  License   MIT
  Tags      mlops · fine-tuning · skills · distributed-training
```

</details>

<details><summary>🟡 <b>9</b> <b><a href="https://github.com/agentskills/agentskills">Agent Skills Specification</a></b> <code>⭐ 28.5K</code> <code>Apache-2.0</code> The open SKILL.md format for agents</summary>

<br>

The open format for agent skills: a folder with a SKILL.md file, plus optional scripts and references, that an agent loads when a task needs it. Covers the specification and its documentation. **Quiet - minimal recent development.**

```
  Score     70/100
  Stars     ⭐ 28,488 (+144 last 6d)
  Activity  🟡 Nov 2026
  License   Apache-2.0
  Tags      ai-agents · skills
```

</details>


**[⬆ Back to Contents](#contents)**

## Coding Agents

*Ready-to-use AI agents that autonomously write, debug, refactor, and review software code.*

<details><summary>🟢 🥇 <b><a href="https://github.com/anomalyco/opencode">OpenCode</a></b> <code>⭐ 237.1K</code> <code>↗️ +6916</code> <code>MIT</code> Terminal-native, model-agnostic coding agent</summary>

<br>

Terminal-native AI coding agent that is model-agnostic and scriptable for headless workflows, breakout 2026 OSS entry.

```
  Score     88/100
  Stars     ⭐ 237,109 (+6916 last 28d, +2161 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agent · cli · coding-agent · terminal
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/earendil-works/pi">pi</a></b> <code>⭐ 130.2K</code> <code>↗️ +5273</code> <code>MIT</code> Minimal extensible terminal coding agent and toolkit</summary>

<br>

Minimal, extensible terminal coding agent and agent toolkit with a unified multi-provider LLM API, agent runtime, TUI library, and TypeScript SDK; also the harness embedded by OpenClaw.

```
  Score     88/100
  Stars     ⭐ 130,151 (+5273 last 28d, +2173 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/openai/codex">Codex</a></b> <code>⭐ 140.4K</code> <code>↗️ +3508</code> <code>Apache-2.0</code> Terminal coding agent from OpenAI</summary>

<br>

OpenAI's terminal coding agent that reads, edits, and runs code in a local sandbox, with the same agent available in the IDE and on the web.

```
  Score     85/100
  Stars     ⭐ 140,394 (+3508 last 28d, +924 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      openai · agent · cli · coding-agent · terminal
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/SWE-agent/mini-swe-agent">mini-swe-agent</a></b> <code>⭐ 11.0K</code> <code>↗️ +760</code> <code>MIT</code> 100-line agent that supersedes SWE-agent</summary>

<br>

Minimalist roughly 100-line coding agent from the SWE-agent team that matches SWE-agent's benchmark performance with far simpler code, and is now the team's primary agent.

```
  Score     84/100
  Stars     ⭐ 10,966 (+760 last 28d, +235 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agent · agentic-ai · ai-agent
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/OpenHands/OpenHands">OpenHands</a></b> <code>⭐ 96.6K</code> <code>↗️ +1955</code> <code>MIT</code> Open-source platform for AI software development agents</summary>

<br>

Open-source platform for AI software development agents with a CLI, local GUI, SDK, and cloud deployment, and a leading open-source result on SWE-bench.

```
  Score     83/100
  Stars     ⭐ 96,572 (+1955 last 28d, +581 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      openai · agent · developer-tools · artificial-intelligence · gpt
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/aaif-goose/goose">Goose</a></b> <code>⭐ 58.3K</code> <code>↗️ +1149</code> <code>Apache-2.0</code> Local MCP-based engineering agent</summary>

<br>

Local, extensible AI agent that handles complex engineering tasks end-to-end via the Model Context Protocol.

```
  Score     81/100
  Stars     ⭐ 58,312 (+1149 last 28d, +338 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agent · mcp · model-context-protocol
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/google-gemini/gemini-cli">Gemini CLI</a></b> <code>⭐ 110.3K</code> <code>↗️ +912</code> <code>Apache-2.0</code> Google's open-source agentic terminal for Gemini</summary>

<br>

Open-source agentic CLI bringing Gemini models and ReAct-style tool use directly to the terminal (Google).

```
  Score     81/100
  Stars     ⭐ 110,342 (+912 last 28d, +193 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agent · cli · terminal · google · gemini
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/cline/cline">Cline</a></b> <code>⭐ 72.4K</code> <code>↗️ +407</code> <code>Apache-2.0</code> Approval-gated autonomous agent inside VS Code</summary>

<br>

Autonomous VS Code extension with Plan and Act modes where every file edit, terminal command, and browser action requires explicit approval.

```
  Score     79/100
  Stars     ⭐ 72,411 (+407 last 28d, +141 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agent · developer-tools · autonomous-agents · coding-agent · vscode-extension
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/QwenLM/qwen-code">Qwen Code</a></b> <code>⭐ 31.6K</code> <code>↗️ +581</code> <code>Apache-2.0</code> Terminal coding agent tuned for Qwen3-Coder</summary>

<br>

Terminal coding agent from the Qwen team, adapted for Qwen3-Coder models with parser and tool support tuned for agentic workflows.

```
  Score     78/100
  Stars     ⭐ 31,632 (+581 last 28d, +123 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      developer-tools · mcp · cli · typescript · qwen
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/openinterpreter/openinterpreter">Open Interpreter</a></b> <code>⭐ 69.1K</code> <code>↗️ +128</code> <code>Apache-2.0</code> Coding agent for low-cost open models</summary>

<br>

Terminal coding agent optimized for low-cost and open-weight models, rebuilt in Rust from the project that popularized letting an LLM run code locally.

```
  Score     78/100
  Stars     ⭐ 69,138 (+128 last 28d, +27 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      qwen · coding-agent · deepseek · rust · kimi
```

</details>

<details><summary>🟢 <b>11</b> <b><a href="https://github.com/anthropics/claude-code">Claude Code</a></b> <code>⭐ 160.8K</code> <code>↗️ +3162</code> Anthropic's terminal-native agentic coding tool</summary>

<br>

Terminal-native coding agent that reads your codebase, edits files, and runs commands, shipping as a CLI plus IDE extensions with subagents, hooks, and MCP support (Anthropic).

```
  Score     77/100
  Stars     ⭐ 160,774 (+3162 last 28d, +802 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   -
  Tags      agent · cli · coding-agent · anthropic · terminal
```

</details>

<details><summary>🟢 <b>12</b> <b><a href="https://github.com/Kilo-Org/kilocode">Kilo Code</a></b> <code>⭐ 28.4K</code> <code>↗️ +260</code> <code>MIT</code> Agentic coding for VS Code and JetBrains</summary>

<br>

Agentic coding platform for VS Code and JetBrains that plans, edits across files, and runs commands, with model choice spanning several providers.

```
  Score     76/100
  Stars     ⭐ 28,427 (+260 last 28d, +57 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      cli · ai-coding · jetbrains · vscode
```

</details>

<details><summary>🟢 <b>13</b> <b><a href="https://github.com/charmbracelet/crush">Crush</a></b> <code>⭐ 29.9K</code> <code>↗️ +644</code> <code>Other</code> Glamorous terminal coding agent from Charm</summary>

<br>

Terminal-native coding agent with the signature glamorous TUI - model-agnostic, with LSP integration and MCP support, from the makers of Bubble Tea (Charm).

```
  Score     75/100
  Stars     ⭐ 29,885 (+644 last 28d, +85 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      mcp · cli · agentic-ai · coding-agent · terminal
```

</details>

<details><summary>🟡 <b>14</b> <b><a href="https://github.com/continuedev/continue">Continue</a></b> <code>⭐ 36.8K</code> <code>↗️ +160</code> <code>Apache-2.0</code> Open-source IDE assistant with CI-enforceable AI checks</summary>

<br>

Open-source IDE assistant and CLI that supports source-controlled AI checks enforceable in CI, across VS Code, JetBrains, and terminal. **Quiet - minimal recent development.**

```
  Score     70/100
  Stars     ⭐ 36,752 (+160 last 28d, +44 last 7d)
  Activity  🟡 Jul 2026
  Release   📦 Jun 2026
  License   Apache-2.0
  Tags      developer-tools · open-source · chatgpt · copilot · jetbrains
```

</details>

<details><summary>🟡 <b>15</b> <b><a href="https://github.com/Aider-AI/aider">Aider</a></b> <code>⭐ 50.6K</code> <code>↗️ +316</code> <code>Apache-2.0</code> AI pair programmer editing your local repository</summary>

<br>

AI pair programmer in the terminal that edits code directly in your local repository. **Quiet - no commits for 6+ months.**

```
  Score     65/100
  Stars     ⭐ 50,637 (+316 last 28d, +76 last 7d)
  Activity  🟡 May 2026
  Release   📦 Aug 2025
  License   Apache-2.0
  Tags      openai · llama · chatgpt · cli · anthropic
```

</details>

<details><summary>🟡 <b>16</b> <b><a href="https://github.com/SWE-agent/SWE-agent">SWE-agent</a></b> <code>⭐ 21.1K</code> <code>↗️ +153</code> <code>MIT</code> Autonomous agent solving real GitHub issues</summary>

<br>

Autonomous agent that solves real GitHub issues by reading, editing, and testing code (NeurIPS 2024). **Its maintainers say mini-swe-agent has superseded it and recommend that for new work.**

```
  Score     60/100
  Stars     ⭐ 21,050 (+153 last 28d, +39 last 7d)
  Activity  🟡 Jul 2026
  Release   📦 May 2025
  License   MIT
  Tags      agent · developer-tools
```

</details>

---

<details><summary>🔴 🗄️ <i><a href="https://github.com/AutoCodeRoverSG/auto-code-rover">AutoCodeRover</a></i> <code>⭐ 3.1K</code> <code>Other</code> Structure-aware autonomous code repair and patching</summary>

<br>

*Structure-aware autonomous program repair combining code search with LLM-based patching. **No activity for over a year; kept as an influential program-repair agent. OpenHands and mini-swe-agent are the maintained alternatives.***

```
  Score     48/100
  Stars     ⭐ 3,109 (n/a)
  Activity  🔴 Apr 2025 - historical
  Release   📦 Sep 2024
  License   Other
  Tags      agents · autonomous-agents
```

</details>

---

<details><summary>🏢 <b><a href="https://cursor.com">Cursor</a></b> Market-defining AI-native VS Code fork</summary>

<br>

VS Code fork built around deeply integrated AI chat, autocomplete, and multi-file editing - the market-defining commercial IDE for agentic coding (Anysphere).

```
  Vendor    Anysphere
  Pricing   freemium
```

</details>

<details><summary>🏢 <b><a href="https://devin.ai/desktop">Devin Desktop</a></b> Agentic IDE from Cognition, formerly Windsurf</summary>

<br>

Agentic IDE from Cognition, the continuation of Windsurf, pairing an editor with a background coding agent.

```
  Vendor    Cognition
  Pricing   freemium
```

</details>

<details><summary>🏢 <b><a href="https://devin.ai">Devin</a></b> End-to-end autonomous software engineer</summary>

<br>

Autonomous software engineer that plans, codes, tests, and deploys end-to-end, running in a cloud sandbox with browser and shell access (Cognition).

```
  Vendor    Cognition
  Pricing   subscription
```

</details>

<details><summary>🏢 <b><a href="https://github.com/features/copilot">GitHub Copilot</a></b> GitHub's IDE, CLI and cloud coding agent</summary>

<br>

GitHub's AI coding assistant spanning IDE completion and chat, a CLI, and a cloud coding agent that takes assigned issues, opens pull requests, and can hand tasks to third-party agents (GitHub, Microsoft).

```
  Vendor    GitHub
  Pricing   freemium
```

</details>

<details><summary>🏢 <b><a href="https://kiro.dev">Kiro</a></b> AWS spec-driven agentic IDE and CLI</summary>

<br>

AWS agentic coding tool, available as IDE, CLI, web and mobile, that turns prompts into specs and uses parallel agents to build and validate code (AWS).

```
  Vendor    AWS
  Pricing   freemium
```

</details>


**[⬆ Back to Contents](#contents)**

## ML and Research Agents

*Ready-to-use agents that autonomously run ML experiments, design studies, or conduct scientific research end-to-end.*

<details><summary>🟢 🥇 <b><a href="https://github.com/Companion-Inc/feynman">Feynman</a></b> <code>⭐ 10.8K</code> <code>↗️ +672</code> <code>MIT</code> Terminal research agent for papers, audits and experiments</summary>

<br>

Open-source terminal research agent with workflows for deep research, literature review, paper audit against public code, replication plans and bounded autoresearch experiment loops.

```
  Score     83/100
  Stars     ⭐ 10,832 (+672 last 28d, +575 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      cli · ai-agent · research
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/assafelovic/gpt-researcher">GPT Researcher</a></b> <code>⭐ 31.4K</code> <code>↗️ +370</code> <code>Apache-2.0</code> Autonomous deep-research report agent</summary>

<br>

Autonomous research agent that plans queries, scrapes sources, and writes cited multi-page reports using any LLM with optional MCP server mode.

```
  Score     77/100
  Stars     ⭐ 31,377 (+370 last 28d, +107 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agent · llms · mcp · research · automation
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/microsoft/RD-Agent">R&amp;D-Agent</a></b> <code>⭐ 16.0K</code> <code>↗️ +417</code> <code>MIT</code> Microsoft multi-agent R&amp;D loop for data-driven AI</summary>

<br>

Multi-agent framework automating the full R&amp;D loop for data-driven AI (hypothesis, implementation, evaluation, iteration); evaluated on MLE-Bench with a 35.1% any-medal rate (Microsoft).

```
  Score     76/100
  Stars     ⭐ 15,972 (+417 last 28d, +130 last 7d)
  Activity  🟢 Sep 2026
  Release   📦 Sep 2026
  License   MIT
  Tags      agents · multi-agent · mle-bench · autonomous-research · llm-agents
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/algorithmicsuperintelligence/openevolve">OpenEvolve</a></b> <code>⭐ 8.1K</code> <code>↗️ +243</code> <code>Apache-2.0</code> LLM-guided evolutionary program search</summary>

<br>

Open implementation of AlphaEvolve that evolves whole programs with an LLM-guided evolutionary loop against a user-supplied evaluator.

```
  Score     76/100
  Stars     ⭐ 8,142 (+243 last 28d, +65 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      coding-agent · evolutionary-algorithms · genetic-algorithms
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/SakanaAI/ShinkaEvolve">ShinkaEvolve</a></b> <code>⭐ 1.6K</code> <code>↗️ +79</code> <code>Apache-2.0</code> Sample-efficient LLM program evolution</summary>

<br>

Sample-efficient program evolution framework from Sakana AI, reaching competitive solutions in far fewer evaluations than prior evolutionary search.

```
  Score     73/100
  Stars     ⭐ 1,637 (+79 last 28d, +8 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      evolutionary-algorithms
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/HKUDS/AI-Researcher">AI-Researcher</a></b> <code>⭐ 6.0K</code> <code>↗️ +64</code> <code>MIT</code> Full research lifecycle from literature to experiments</summary>

<br>

Autonomous agent automating the full research lifecycle from literature review to experimentation (NeurIPS 2025 Spotlight). **The repository now points to Novix, a hosted production version; R&amp;D-Agent is the maintained open-source alternative.**

```
  Score     71/100
  Stars     ⭐ 5,981 (+64 last 28d, +18 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      ai-researcher
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/ruc-datalab/DeepAnalyze">DeepAnalyze</a></b> <code>⭐ 4.9K</code> <code>↗️ +45</code> <code>MIT</code> Agentic LLM for autonomous data science</summary>

<br>

Agentic LLM for autonomous data science that plans analyses, writes and runs code, and produces a full analysis report from a raw dataset.

```
  Score     70/100
  Stars     ⭐ 4,899 (+45 last 28d, +12 last 7d)
  Activity  🟢 Nov 2026
  License   MIT
  Tags      agent · agentic-ai · data-analysis · deep-research · jupyter
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/Future-House/paper-qa">PaperQA</a></b> <code>⭐ 9.8K</code> <code>↗️ +121</code> <code>Apache-2.0</code> High-accuracy RAG over scientific literature</summary>

<br>

High-accuracy retrieval-augmented generation for answering questions from scientific literature.

```
  Score     69/100
  Stars     ⭐ 9,837 (+121 last 28d, +34 last 7d)
  Activity  🟢 Oct 2026
  Release   📦 Aug 2026
  License   Apache-2.0
  Tags      rag · search
```

</details>

<details><summary>🟡 <b>9</b> <b><a href="https://github.com/aiming-lab/AutoResearchClaw">AutoResearchClaw</a></b> <code>⭐ 15.1K</code> <code>↗️ +119</code> <code>MIT</code> Idea-to-paper research pipeline with human co-pilot mode</summary>

<br>

23-stage autonomous research pipeline that turns a topic into a conference-style paper with literature search, sandboxed experiments, statistical analysis and multi-agent review; supports human-in-the-loop modes (UNC AIMING Lab). **Quiet - minimal recent development.**

```
  Score     66/100
  Stars     ⭐ 15,137 (+119 last 28d, +31 last 7d)
  Activity  🟡 Aug 2026
  Release   📦 May 2026
  License   MIT
  Tags      scientific-discovery · autonomous-research · llm-agents
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/SakanaAI/AI-Scientist-v2">AI-Scientist-v2</a></b> <code>⭐ 7.7K</code> <code>↗️ +95</code> <code>Other</code> First AI paper accepted at peer-reviewed workshop</summary>

<br>

Second generation using agentic tree search, producing the first AI-generated paper accepted at a peer-reviewed workshop.

```
  Score     63/100
  Stars     ⭐ 7,667 (+95 last 28d, +13 last 7d)
  Activity  🟢 Dec 2026
  License   Other
  Tags      agents · autonomous-agents · automated-research · scientific-discovery
```

</details>

<details><summary>🟢 <b>11</b> <b><a href="https://github.com/WecoAI/aideml">AIDE</a></b> <code>⭐ 1.7K</code> <code>↗️ +32</code> <code>MIT</code> Tree-search ML agent behind MLE-Bench baselines</summary>

<br>

ML engineering agent that runs tree search over generated solution scripts; the reference scaffold in the MLE-Bench paper and the base of many later Kaggle-style agents (Weco AI).

```
  Score     62/100
  Stars     ⭐ 1,671 (+32 last 28d, +6 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Nov 2025
  License   MIT
  Tags      ai-agents · automated-machine-learning · autonomous-agents
```

</details>

<details><summary>🟡 <b>12</b> <b><a href="https://github.com/SakanaAI/AI-Scientist">AI-Scientist</a></b> <code>⭐ 15.2K</code> <code>↗️ +126</code> <code>Other</code> Fully automated discovery from idea to paper</summary>

<br>

Fully automated open-ended scientific discovery from idea generation to experiment execution to paper writing (Sakana AI). **Quiet - minimal recent development.**

```
  Score     61/100
  Stars     ⭐ 15,187 (+126 last 28d, +24 last 7d)
  Activity  🟡 Dec 2026
  License   Other
  Tags      agents · autonomous-agents · research · automated-research · scientific-discovery
```

</details>

<details><summary>🟢 <b>13</b> <b><a href="https://github.com/aibuildai-inc/AI-Build-AI">AIBuildAI</a></b> <code>⭐ 388</code> <code>MIT</code> Top-tier MLE-Bench agent, 63.1% medal rate</summary>

<br>

Hierarchical agent system for autonomous AI model development; reported a 63.1% any-medal rate on the OpenAI MLE-Bench leaderboard (March 2026), ahead of AIDE, R&amp;D-Agent and MLE-STAR; distributed as prebuilt Linux binaries with paid tiers (AIBuildAI Inc).

```
  Score     61/100
  Stars     ⭐ 388 (+3 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   MIT
  Tags      agents · autonomous-agents · multi-agent · mle-bench
```

</details>

<details><summary>🟡 <b>14</b> <b><a href="https://github.com/karpathy/autoresearch">AutoResearch</a></b> <code>⭐ 103.1K</code> <code>↗️ +2258</code> Agents run 100 ML experiments overnight autonomously</summary>

<br>

Minimal script enabling AI agents to autonomously run ~100 ML experiments overnight at ~12/hour, finding genuine improvements that transfer to larger models (Karpathy, March 2026). **The README states MIT, but the repository has no license file.**

```
  Score     60/100
  Stars     ⭐ 103,085 (+2258 last 28d, +394 last 7d)
  Activity  🟡 Mar 2026
  License   -
  Tags      agents · autonomous-agents · research · automated-research
```

</details>

<details><summary>🟢 <b>15</b> <b><a href="https://github.com/InternScience/MLEvolve">MLEvolve</a></b> <code>⭐ 484</code> <code>↗️ +11</code> <code>Apache-2.0</code> Progressive search + experience memory for ML agents</summary>

<br>

End-to-end ML algorithm design and optimization via progressive search and experience-driven memory; tracked on the MLE-Bench leaderboard alongside AIDE and R&amp;D-Agent.

```
  Score     58/100
  Stars     ⭐ 484 (+11 last 28d, +3 last 7d)
  Activity  🟢 Dec 2026
  License   Apache-2.0
  Tags      agents · automl · mle-bench
```

</details>

<details><summary>🟡 <b>16</b> <b><a href="https://github.com/autogluon/autogluon-assistant">AutoGluon Assistant</a></b> <code>⭐ 319</code> <code>Apache-2.0</code> Multi-agent end-to-end multimodal ML automation</summary>

<br>

Multi-agent system that turns a raw multimodal dataset and a plain-language objective into a trained AutoGluon pipeline end to end (MLZero). **Quiet - minimal recent development.**

```
  Score     50/100
  Stars     ⭐ 319 (+5 last 28d, +1 last 7d)
  Activity  🟡 Sep 2026
  Release   📦 Mar 2026
  License   Apache-2.0
  Tags      automl · multi-agent · multimodal
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/stanford-oval/storm">STORM</a></i> <code>⭐ 32.1K</code> <code>MIT</code> LLM researches topics and writes full articles</summary>

<br>

*LLM-powered knowledge curation that researches topics and generates full articles with citations (Stanford). **Still the reference for cited, Wikipedia-style article generation; GPT Researcher covers maintained deep research.***

```
  Score     61/100
  Stars     ⭐ 32,104 (n/a)
  Activity  🔴 Sep 2025 - unmaintained 12+ months
  Release   📦 Jan 2025
  License   MIT
  Tags      large-language-models · nlp · deep-research · retrieval-augmented-generation · agentic-rag
```

</details>


**[⬆ Back to Contents](#contents)**

## LLM Evaluation and Testing

*Frameworks for automated evaluation, testing, benchmarking, and red-teaming of language models, RAG pipelines, and agentic systems.*

<details><summary>🟢 🥇 <b><a href="https://github.com/harbor-framework/harbor">Harbor</a></b> <code>⭐ 8.5K</code> <code>↗️ +889</code> <code>Apache-2.0</code> Sandboxed agent evaluation framework behind Terminal-Bench</summary>

<br>

Framework from the creators of Terminal-Bench for evaluating and optimizing agents in containerized and cloud sandboxes, running Claude Code, OpenHands, Codex CLI and custom agents against shared benchmarks and generating RL rollouts.

```
  Score     83/100
  Stars     ⭐ 8,481 (+889 last 28d, +204 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      evals
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/promptfoo/promptfoo">Promptfoo</a></b> <code>⭐ 28.9K</code> <code>↗️ +1095</code> <code>MIT</code> Test and red-team LLMs with CI/CD integration</summary>

<br>

Test and red-team LLM applications with automated evaluations, CI/CD integration, and vulnerability scanning. **Now part of OpenAI; the project remains open source under the MIT license.**

```
  Score     82/100
  Stars     ⭐ 28,948 (+1095 last 28d, +263 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      llmops · evaluation · rag · llm-evaluation · prompt-engineering
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/confident-ai/deepeval">DeepEval</a></b> <code>⭐ 20.5K</code> <code>↗️ +784</code> <code>Apache-2.0</code> Pytest-style LLM evaluation with 14+ metrics</summary>

<br>

Pytest-like framework with 14+ evaluation metrics for RAG, fine-tuning, and alignment assessment.

```
  Score     81/100
  Stars     ⭐ 20,523 (+784 last 28d, +149 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      llm-evaluation · evaluation-framework · evaluation-metrics
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/UKGovernmentBEIS/inspect_ai">Inspect AI</a></b> <code>⭐ 3.7K</code> <code>↗️ +320</code> <code>MIT</code> Reproducible sandboxed LLM evals, 100+ prebuilt</summary>

<br>

Framework for reproducible LLM evals with sandboxed agent execution, 100+ prebuilt evaluations, and VS Code integration (UK AI Safety Institute).

```
  Score     80/100
  Stars     ⭐ 3,693 (+320 last 28d, +96 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      evaluation · llm-evaluation · framework · ai-safety · benchmarking
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/vibrantlabsai/ragas">RAGAS</a></b> <code>⭐ 16.7K</code> <code>↗️ +229</code> <code>Apache-2.0</code> Evaluate RAG retrieval and generation quality</summary>

<br>

Evaluation framework for RAG quality assessment measuring both retrieval and generation with LLM-based and traditional metrics.

```
  Score     75/100
  Stars     ⭐ 16,712 (+229 last 28d, +56 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      llmops · evaluation
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/EleutherAI/lm-evaluation-harness">lm-evaluation-harness</a></b> <code>⭐ 14.8K</code> <code>↗️ +209</code> <code>MIT</code> Standard few-shot LLM evaluation across hundreds of benchmarks</summary>

<br>

Standard framework for few-shot evaluation of language models across hundreds of benchmarks (EleutherAI).

```
  Score     75/100
  Stars     ⭐ 14,769 (+209 last 28d, +52 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Aug 2026
  License   MIT
  Tags      transformer · evaluation-framework · language-model
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/open-compass/opencompass">OpenCompass</a></b> <code>⭐ 7.7K</code> <code>↗️ +71</code> <code>Apache-2.0</code> One-stop evaluation for 100+ LLMs and benchmarks</summary>

<br>

One-stop evaluation platform supporting 100+ models across academic and real-world benchmarks.

```
  Score     72/100
  Stars     ⭐ 7,728 (+71 last 28d, +18 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      openai · evaluation · chatgpt · benchmark · llama3
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/Giskard-AI/giskard-oss">Giskard</a></b> <code>⭐ 6.0K</code> <code>↗️ +58</code> <code>Apache-2.0</code> Evals and red teaming for agentic systems</summary>

<br>

Open-source evals, red teaming, and test generation for LLM agents and RAG, with a dynamic multi-turn vulnerability scanner; the v2 line for tabular ML models is no longer maintained.

```
  Score     71/100
  Stars     ⭐ 6,034 (+58 last 28d, +15 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      mlops · llmops · llm-evaluation · llm-security · llm-eval
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/langwatch/langwatch">LangWatch</a></b> <code>⭐ 5.1K</code> <code>↗️ +52</code> <code>Apache-2.0</code> Trace, test, and govern LLM apps and agents</summary>

<br>

Open-source platform to trace, test, and govern LLM applications and AI agents in production, with evaluations, agent simulations, and quality guardrails.

```
  Score     70/100
  Stars     ⭐ 5,110 (+52 last 28d, +19 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      openai · llmops · evaluation · prompt-engineering · gpt
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/coze-dev/coze-loop">Coze Loop</a></b> <code>⭐ 5.8K</code> <code>↗️ +32</code> <code>Apache-2.0</code> Full-lifecycle agent evaluation and optimization</summary>

<br>

Full-lifecycle agent optimization platform covering prompt development, evaluation, and observability with tracing for agent applications (ByteDance Coze team).

```
  Score     70/100
  Stars     ⭐ 5,835 (+32 last 28d, +5 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Jan 2026
  License   Apache-2.0
  Tags      llmops · evaluation · prompt-engineering · agent-evaluation
```

</details>

<details><summary>🟢 <b>11</b> <b><a href="https://github.com/Marker-Inc-Korea/AutoRAG">AutoRAG</a></b> <code>⭐ 6.2K</code> <code>Apache-2.0</code> AutoML-style search for optimal RAG pipelines</summary>

<br>

AutoML-style framework for RAG optimization that automatically finds the best retrieval, generation, and prompt pipeline configuration; the original Python tool now lives in the repository's legacy directory. **Repository now hosts AutoRAG 2.0, a file-search desktop agent; the RAG AutoML tool continues in maintenance mode under legacy/.**

```
  Score     69/100
  Stars     ⭐ 6,180 (-1 last 28d, -239 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      automl · evaluation · rag · llm-evaluation · open-source
```

</details>

<details><summary>🟢 <b>12</b> <b><a href="https://github.com/truera/trulens">TruLens</a></b> <code>⭐ 3.7K</code> <code>↗️ +27</code> <code>MIT</code> OpenTelemetry tracing and evaluation for RAG agents</summary>

<br>

OpenTelemetry-based tracing and evaluation for RAG and agent workflows with built-in feedback functions (Snowflake/TruEra).

```
  Score     69/100
  Stars     ⭐ 3,735 (+27 last 28d, +7 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      llmops · llms · ai-agents · llm-evaluation · neural-networks
```

</details>

<details><summary>🟢 <b>13</b> <b><a href="https://github.com/EvolvingLMMs-Lab/lmms-eval">lmms-eval</a></b> <code>⭐ 4.5K</code> <code>↗️ +28</code> <code>Other</code> Multimodal model evaluation across text, image, video, audio</summary>

<br>

Unified evaluation toolkit for large multimodal models across text, image, video, and audio tasks, modelled on lm-evaluation-harness (LMMs-Lab).

```
  Score     65/100
  Stars     ⭐ 4,541 (+28 last 28d, +7 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      large-language-models · evaluation · llm-evaluation · benchmark · multimodal
```

</details>

<details><summary>🟢 <b>14</b> <b><a href="https://github.com/huggingface/lighteval">LightEval</a></b> <code>⭐ 2.6K</code> <code>↗️ +26</code> <code>MIT</code> Powers the Open LLM Leaderboard, 1000+ tasks</summary>

<br>

All-in-one LLM evaluation toolkit powering the Open LLM Leaderboard, supporting 1000+ tasks across multiple backends (Hugging Face).

```
  Score     63/100
  Stars     ⭐ 2,621 (+26 last 28d, +8 last 7d)
  Activity  🟢 Oct 2026
  Release   📦 Nov 2025
  License   MIT
  Tags      evaluation · huggingface
```

</details>

<details><summary>🟡 <b>15</b> <b><a href="https://github.com/stanford-crfm/helm">HELM</a></b> <code>⭐ 3.0K</code> <code>↗️ +21</code> <code>Apache-2.0</code> Holistic reproducible LLM evaluation from Stanford CRFM</summary>

<br>

Stanford CRFM framework for Holistic Evaluation of Language Models, running standardized scenarios and metrics across accuracy, robustness, fairness, and efficiency with public leaderboards. **Quiet - no commits for 6+ months.**

```
  Score     59/100
  Stars     ⭐ 3,000 (+21 last 28d, +6 last 7d)
  Activity  🟡 Jun 2026
  Release   📦 Apr 2026
  License   Apache-2.0
```

</details>

<details><summary>🟡 <b>16</b> <b><a href="https://github.com/ShishirPatil/gorilla">Gorilla</a></b> <code>⭐ 13.1K</code> <code>↗️ +27</code> <code>Apache-2.0</code> Function-calling models and BFCL leaderboard</summary>

<br>

UC Berkeley project training and evaluating LLMs for function and tool calling, home of the Berkeley Function-Calling Leaderboard (BFCL). **Quiet - no commits for 6+ months.**

```
  Score     57/100
  Stars     ⭐ 13,113 (+27 last 28d, +4 last 7d)
  Activity  🟡 Mar 2026
  Release   📦 Jul 2025
  License   Apache-2.0
  Tags      chatgpt · api
```

</details>

---

<details><summary>🟡 🗄️ <i><a href="https://github.com/openai/evals">OpenAI Evals</a></i> <code>⭐ 20.0K</code> <code>Other</code> OpenAI's reference LLM eval framework and benchmark registry</summary>

<br>

*Reference framework and open registry of LLM benchmarks from OpenAI - the original eval harness many downstream frameworks build on. **OpenAI now runs evals in its dashboard; Inspect AI and DeepEval cover open-source evals for new work.***

```
  Score     56/100
  Stars     ⭐ 20,019 (n/a)
  Activity  🟡 Apr 2026 - historical
  License   Other
  Tags      openai · evaluation · llm-evaluation · gpt · benchmark
```

</details>


**[⬆ Back to Contents](#contents)**

## LLM Gateways and Routers

*Gateways and routers that proxy, load-balance, cache, and intelligently select between LLM providers - unifying model access, controlling cost, and improving reliability.*

<details><summary>🟢 🥇 <b><a href="https://github.com/agentgateway/agentgateway">agentgateway</a></b> <code>⭐ 7.1K</code> <code>↗️ +548</code> <code>Apache-2.0</code> Open-source LLM, MCP, and A2A proxy for agents</summary>

<br>

Linux Foundation open-source proxy for agent-to-LLM, agent-to-tool (MCP), and agent-to-agent (A2A) traffic with an OpenAI-compatible LLM gateway, budget controls, failover, and policy.

```
  Score     82/100
  Stars     ⭐ 7,090 (+548 last 28d, +122 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · mcp · kubernetes · ai-gateway · rust
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/maximhq/bifrost">Bifrost</a></b> <code>⭐ 10.7K</code> <code>↗️ +593</code> <code>Apache-2.0</code> Enterprise AI gateway with &lt;100µs overhead at 5K RPS</summary>

<br>

High-performance open-source AI gateway with adaptive load balancing, cluster mode, guardrails, MCP gateway support, and 1000+ model support (Maxim AI).

```
  Score     81/100
  Stars     ⭐ 10,718 (+593 last 28d, +142 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      ai-gateway · rust · gateway · guardrails · llm-gateway
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b> <code>⭐ 66.3K</code> <code>↗️ +2103</code> <code>Other</code> Unified API gateway for 100+ LLMs</summary>

<br>

Unified API gateway for 100+ LLMs with load balancing, cost tracking, and automatic fallback routing.

```
  Score     80/100
  Stars     ⭐ 66,283 (+2103 last 28d, +848 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      openai · llmops · langchain · anthropic · ai-gateway
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/vllm-project/semantic-router">vLLM Semantic Router</a></b> <code>⭐ 7.0K</code> <code>↗️ +393</code> <code>Apache-2.0</code> Semantic request-to-model router from the vLLM project</summary>

<br>

Open decision layer from the vLLM project that classifies each request and routes it to the right model or compute path, with semantic caching and safety filtering.

```
  Score     80/100
  Stars     ⭐ 6,984 (+393 last 28d, +161 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      inference · kubernetes · transformer · vllm · ai-gateway
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/katanemo/plano">Plano</a></b> <code>⭐ 7.2K</code> <code>↗️ +32</code> <code>Apache-2.0</code> AI-native proxy with smart LLM routing for agents</summary>

<br>

AI-native proxy and data plane for agentic apps with smart LLM routing, orchestration, guardrails, and observability (Katanemo).

```
  Score     70/100
  Stars     ⭐ 7,161 (+32 last 28d, +10 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      openai · llmops · llms · generative-ai · llm-inference
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/ulab-uiuc/LLMRouter">LLMRouter</a></b> <code>⭐ 3.1K</code> <code>↗️ +42</code> <code>MIT</code> 16+ LLM router implementations with unified evaluation</summary>

<br>

Unified library with 16+ router implementations and standardized evaluation via command-line interface.

```
  Score     69/100
  Stars     ⭐ 3,145 (+42 last 28d, +10 last 7d)
  Activity  🟢 Dec 2026
  License   MIT
  Tags      inference · research · llm-routing · model-selection
```

</details>

<details><summary>🟡 <b>7</b> <b><a href="https://github.com/Portkey-AI/gateway">Portkey Gateway</a></b> <code>⭐ 13.6K</code> <code>↗️ +108</code> <code>MIT</code> AI gateway routing and caching across 200+ LLMs</summary>

<br>

AI gateway for intelligent routing, caching, load balancing, and fallbacks across 200+ LLMs. **Portkey was acquired by Palo Alto Networks and folded into its AI security platform; open-source gateway activity has slowed since, and LiteLLM and Bifrost cover self-hosted gateways for new work.**

```
  Score     59/100
  Stars     ⭐ 13,574 (+108 last 28d, +37 last 7d)
  Activity  🟡 May 2026
  Release   📦 Jan 2026
  License   MIT
  Tags      openai · llmops · llms · generative-ai · mcp
```

</details>

---

<details><summary>🔴 🗄️ <i><a href="https://github.com/lm-sys/RouteLLM">RouteLLM</a></i> <code>⭐ 5.8K</code> <code>Apache-2.0</code> LLM routers cutting costs 85% without quality loss</summary>

<br>

*Framework for training and serving LLM routers that reduce costs by up to 85% without quality loss (LMSYS). **LiteLLM and LLMRouter cover routing for new work.***

```
  Score     56/100
  Stars     ⭐ 5,807 (n/a)
  Activity  🔴 Aug 2024 - historical
  License   Apache-2.0
  Tags      inference · serving · llm-routing · cost-optimization
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/tensorzero/tensorzero">TensorZero</a></i> <code>⭐ 11.7K</code> <code>Apache-2.0</code> LLMOps platform with gateway, evals, and A/B testing</summary>

<br>

*Open-source LLMOps platform unifying an LLM gateway, observability, evaluation, optimization, and experimentation with A/B testing across models. **Archived upstream; LiteLLM and Bifrost cover gateway routing for new work.***

```
  Score     0/100
  Stars     ⭐ 11,706 (n/a)
  Activity  🔴 Jun 2026 - archived
  Release   📦 Jun 2026
  License   Apache-2.0
  Tags      mlops · openai · llmops · llms · large-language-models
```

</details>

---

<details><summary>🏢 <b><a href="https://openrouter.ai/">OpenRouter</a></b> Hosted gateway to 600+ models behind one API</summary>

<br>

Hosted AI gateway and marketplace exposing 600+ models from 80+ providers behind one OpenAI-compatible API with automatic fallbacks, provider routing, and unified billing.

```
  Vendor    OpenRouter
  Pricing   pay-as-you-go
```

</details>


**[⬆ Back to Contents](#contents)**

## Automated Monitoring and Observability

*Automated drift detection, performance monitoring, and quality observability for models deployed in production.*

<details><summary>🟢 🥇 <b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b> <code>⭐ 39.1K</code> <code>↗️ +1126</code> <code>Other</code> Open-source LLM tracing, evals, and prompt management</summary>

<br>

Open-source LLM engineering platform with tracing, evaluations, prompt management, and cost analytics (ClickHouse).

```
  Score     77/100
  Stars     ⭐ 39,142 (+1126 last 28d, +262 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      openai · llmops · large-language-models · evaluation · llm-evaluation
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/comet-ml/opik">Opik</a></b> <code>⭐ 23.7K</code> <code>↗️ +209</code> <code>Apache-2.0</code> LLM tracing, evaluation, and monitoring platform</summary>

<br>

LLM observability and evaluation platform with agent tracing, online evaluation, prompt management, and dashboards, fully Apache-2.0 and self-hostable (Comet).

```
  Score     76/100
  Stars     ⭐ 23,739 (+209 last 28d, +53 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      openai · llmops · evaluation · llm-evaluation · prompt-engineering
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/Arize-ai/phoenix">Phoenix</a></b> <code>⭐ 12.8K</code> <code>↗️ +353</code> <code>Other</code> OpenTelemetry-native AI observability and evaluation</summary>

<br>

AI observability platform with OpenTelemetry-native tracing and LLM evaluation, source-available under the Elastic License 2.0 (Arize).

```
  Score     73/100
  Stars     ⭐ 12,843 (+353 last 28d, +96 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      agents · openai · llmops · llms · llm-evaluation
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/traceloop/openllmetry">OpenLLMetry</a></b> <code>⭐ 7.6K</code> <code>↗️ +44</code> <code>Apache-2.0</code> OpenTelemetry observability with auto-instrumentation for LLMs</summary>

<br>

OpenTelemetry-based observability for LLM applications with automatic instrumentation for LangChain, LlamaIndex, and OpenAI SDK. **Traceloop is now part of ServiceNow; OpenLLMetry remains Apache-2.0 and its semantic conventions are part of OpenTelemetry.**

```
  Score     71/100
  Stars     ⭐ 7,605 (+44 last 28d, +17 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      llmops · generative-ai · ml · open-source · observability
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/evidentlyai/evidently">Evidently</a></b> <code>⭐ 8.2K</code> <code>↗️ +84</code> <code>Apache-2.0</code> ML and LLM observability with 100+ production metrics</summary>

<br>

ML and LLM observability with 100+ metrics for evaluating, testing, and monitoring any AI system in production.

```
  Score     70/100
  Stars     ⭐ 8,176 (+84 last 28d, +7 last 7d)
  Activity  🟢 Sep 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      mlops · llmops · generative-ai · hacktoberfest · data-quality
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/Helicone/helicone">Helicone</a></b> <code>⭐ 6.3K</code> <code>↗️ +40</code> <code>Apache-2.0</code> One-line LLM observability for cost and latency tracking</summary>

<br>

LLM observability platform with one-line integration for cost tracking, latency analysis, prompt versioning, and usage dashboards (YC W23). **Acquired by Mintlify, with no release in over a year; Langfuse and OpenLLMetry cover LLM observability for new work.**

```
  Score     69/100
  Stars     ⭐ 6,336 (+40 last 28d, +12 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Aug 2025
  License   Apache-2.0
  Tags      openai · llmops · large-language-models · evaluation · llm-evaluation
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/whylabs/whylogs">WhyLogs</a></i> <code>⭐ 2.8K</code> <code>Apache-2.0</code> Lightweight drift detection without storing raw data</summary>

<br>

*Lightweight data logging library that profiles datasets for drift detection without storing raw data. **WhyLabs open-sourced its platform and stopped developing whylogs; Evidently covers drift and data quality for new work.***

```
  Score     52/100
  Stars     ⭐ 2,843 (n/a)
  Activity  🔴 Jan 2025 - unmaintained 12+ months
  Release   📦 Dec 2024
  License   Apache-2.0
  Tags      mlops · data-quality · analytics · dataset · data-pipeline
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/NannyML/nannyml">NannyML</a></i> <code>⭐ 2.2K</code> <code>Apache-2.0</code> Estimate model performance without ground truth labels</summary>

<br>

*Estimate model performance without ground truth labels and link data drift directly to accuracy degradation. **Evidently covers post-deployment monitoring for new work.***

```
  Score     51/100
  Stars     ⭐ 2,166 (n/a)
  Activity  🔴 Jul 2025 - unmaintained 12+ months
  Release   📦 Jul 2025
  License   Apache-2.0
  Tags      mlops · ml · data-analysis · jupyter-notebook · data-drift
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/deepchecks/deepchecks">Deepchecks</a></i> <code>⭐ 4.1K</code> <code>Other</code> Holistic ML validation suite for data and models</summary>

<br>

*Holistic ML validation covering data integrity, drift detection, and model evaluation in a single suite. **Unmaintained - no commit on the default branch, release or tag for 12+ months. Maintained in this section: Evidently and OpenLLMetry.***

```
  Score     49/100
  Stars     ⭐ 4,076 (n/a)
  Activity  🔴 Nov 2025 - unmaintained 12+ months
  Release   📦 Dec 2024
  License   Other
  Tags      mlops · ml · jupyter-notebook · pandas-dataframe · data-drift
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/SeldonIO/alibi-detect">Alibi Detect</a></i> <code>⭐ 2.6K</code> <code>Other</code> Outlier, adversarial, and drift detection across data types</summary>

<br>

*Outlier, adversarial, and drift detection algorithms for tabular, text, image, and time-series data (Seldon). **Unmaintained - no commit on the default branch, release or tag for 12+ months. Maintained in this section: Evidently.***

```
  Score     47/100
  Stars     ⭐ 2,559 (n/a)
  Activity  🔴 Dec 2025 - unmaintained 12+ months
  Release   📦 Dec 2025
  License   Other
  Tags      time-series · tabular-data · data-drift · images
```

</details>


**[⬆ Back to Contents](#contents)**

## Automated AI Safety

*Tools for automated safety testing, alignment evaluation, jailbreak detection, and guardrails on deployed AI systems.*

<details><summary>🟢 🥇 <b><a href="https://github.com/NVIDIA/garak">Garak</a></b> <code>⭐ 13.6K</code> <code>↗️ +3325</code> <code>Apache-2.0</code> LLM vulnerability scanner with 100+ attack modules</summary>

<br>

LLM vulnerability scanner with 100+ attack modules covering prompt injection, data leakage, and jailbreaking.

```
  Score     84/100
  Stars     ⭐ 13,580 (+3325 last 28d, +2330 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      llm-evaluation · llm-security
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/microsoft/PyRIT">PyRIT</a></b> <code>⭐ 5.5K</code> <code>↗️ +263</code> <code>MIT</code> Automated red teaming for generative AI</summary>

<br>

Automated red-teaming framework for generative AI that runs multi-turn attack strategies against a target and scores the responses for risk.

```
  Score     78/100
  Stars     ⭐ 5,468 (+263 last 28d, +58 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   MIT
  Tags      generative-ai · responsible-ai · ai-red-team · red-team-tools
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/Tencent/AI-Infra-Guard">AI-Infra-Guard</a></b> <code>⭐ 8.1K</code> <code>↗️ +306</code> <code>Apache-2.0</code> Full-stack AI red teaming for agents, MCP, and infra</summary>

<br>

Tencent Zhuque Lab full-stack AI red-teaming platform that scans agents, MCP servers, agent skills, and AI infrastructure for vulnerabilities and runs LLM jailbreak evaluations.

```
  Score     77/100
  Stars     ⭐ 8,117 (+306 last 28d, +106 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agent · llm-evaluation · agentic-ai · llm-security · ai-safety
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/NVIDIA-NeMo/Guardrails">NeMo Guardrails</a></b> <code>⭐ 7.9K</code> <code>↗️ +276</code> <code>Other</code> Programmable topical and safety rails for LLM conversations</summary>

<br>

Programmable safety rails for LLM-based conversational systems with topical and safety controls (NVIDIA).

```
  Score     73/100
  Stars     ⭐ 7,890 (+276 last 28d, +151 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Other
  Tags      agents · llms · generative-ai · llm-security · guardrails
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/confident-ai/deepteam">DeepTeam</a></b> <code>⭐ 3.2K</code> <code>↗️ +52</code> <code>Apache-2.0</code> Systematic red-teaming for LLM vulnerabilities</summary>

<br>

Red-teaming framework for systematically testing LLM vulnerabilities across multiple attack vectors.

```
  Score     70/100
  Stars     ⭐ 3,183 (+52 last 28d, +14 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2025
  License   Apache-2.0
  Tags      hacktoberfest · llm-safety
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/guardrails-ai/guardrails">Guardrails AI</a></b> <code>⭐ 7.7K</code> <code>↗️ +71</code> <code>Apache-2.0</code> Structural and semantic validation guardrails for LLM outputs</summary>

<br>

Framework for adding structural and semantic validation guardrails to LLM outputs.

```
  Score     68/100
  Stars     ⭐ 7,726 (+71 last 28d, +22 last 7d)
  Activity  🟢 Aug 2026
  Release   📦 Aug 2026
  License   Apache-2.0
  Tags      openai · foundation-model · gpt-3
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/meta-llama/PurpleLlama">PurpleLlama</a></b> <code>⭐ 4.5K</code> <code>↗️ +47</code> <code>Other</code> Meta's Llama Guard, LlamaFirewall, and CyberSecEval suite</summary>

<br>

Meta's open trust-and-safety suite bundling Llama Guard input/output safeguards, LlamaFirewall for agent security, CyberSecEval cyber-risk benchmarks, and Code Shield.

```
  Score     66/100
  Stars     ⭐ 4,546 (+47 last 28d, +11 last 7d)
  Activity  🟢 Dec 2026
  License   Other
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/protectai/llm-guard">LLM Guard</a></i> <code>⭐ 3.2K</code> <code>MIT</code> Input/output scanners for prompt injection and leakage</summary>

<br>

*Security toolkit with input/output scanners for prompt injection, data leakage, toxic content, and other safety risks in production LLM applications. **Archived upstream after Protect AI's acquisition by Palo Alto Networks; Guardrails AI and NeMo Guardrails cover input and output scanning for new work.***

```
  Score     0/100
  Stars     ⭐ 3,235 (n/a)
  Activity  🔴 Jul 2026 - archived
  License   MIT
  Tags      llmops · large-language-models · transformers · prompt-engineering · chatgpt
```

</details>


**[⬆ Back to Contents](#contents)**

## Time-Series AutoML

*Automated forecasting, classification, and anomaly detection for temporal data, including modern time-series foundation models.*

<details><summary>🟢 🥇 <b><a href="https://github.com/google-research/timesfm">TimesFM</a></b> <code>⭐ 36.7K</code> <code>↗️ +862</code> <code>Apache-2.0</code> Zero-shot time-series forecasting foundation model</summary>

<br>

Pretrained decoder-only time-series foundation model for zero-shot forecasting, with TimesFM 3.0 adding multivariate support and availability in BigQuery ML (Google).

```
  Score     80/100
  Stars     ⭐ 36,736 (+862 last 28d, +161 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Aug 2026
  License   Apache-2.0
  Tags      time-series · forecasting · foundation-models · google · pretrained-models
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/amazon-science/chronos-forecasting">Chronos</a></b> <code>⭐ 6.6K</code> <code>↗️ +261</code> <code>Apache-2.0</code> Pretrained probabilistic forecasting on unseen time-series</summary>

<br>

Family of pretrained time-series foundation models, including Chronos-2 with zero-shot univariate, multivariate, and covariate-informed probabilistic forecasting (Amazon).

```
  Score     77/100
  Stars     ⭐ 6,638 (+261 last 28d, +34 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      time-series · forecasting · large-language-models · transformers · artificial-intelligence
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/meta/prophet">Prophet</a></b> <code>⭐ 20.6K</code> <code>↗️ +61</code> <code>MIT</code> Automated additive forecasting with seasonality and holidays</summary>

<br>

Additive forecasting procedure with automatic handling of seasonality, holidays, and trend changes, built for analysts and large-scale automated forecasting (Meta).

```
  Score     74/100
  Stars     ⭐ 20,574 (+61 last 28d, +8 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      forecasting · r
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/sktime/sktime">sktime</a></b> <code>⭐ 10.2K</code> <code>↗️ +59</code> <code>BSD-3-Clause</code> Unified sklearn-compatible time-series ML toolkit</summary>

<br>

Unified framework for time-series forecasting, classification, regression, and clustering with scikit-learn-compatible interfaces.

```
  Score     72/100
  Stars     ⭐ 10,170 (+59 last 28d, +25 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   BSD-3-Clause
  Tags      time-series · forecasting · scikit-learn · hacktoberfest · anomaly-detection
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/unit8co/darts">Darts</a></b> <code>⭐ 9.6K</code> <code>↗️ +39</code> <code>Apache-2.0</code> Unified API for 30+ forecasting models with backtesting</summary>

<br>

Unified API for 30+ forecasting models from ARIMA to transformers, with backtesting and ensembling built in.

```
  Score     71/100
  Stars     ⭐ 9,642 (+39 last 28d, +9 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Oct 2026
  License   Apache-2.0
  Tags      time-series · forecasting · anomaly-detection
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/Nixtla/statsforecast">Nixtla StatsForecast</a></b> <code>⭐ 5.1K</code> <code>↗️ +66</code> <code>Apache-2.0</code> Lightning-fast AutoARIMA and AutoETS at scale</summary>

<br>

Lightning-fast statistical models including AutoARIMA, AutoETS, and AutoCES for millions of time series.

```
  Score     71/100
  Stars     ⭐ 5,059 (+66 last 28d, +20 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Jul 2026
  License   Apache-2.0
  Tags      automl · time-series · forecasting · statistics · arima
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/Nixtla/neuralforecast">Nixtla NeuralForecast</a></b> <code>⭐ 4.4K</code> <code>↗️ +42</code> <code>Apache-2.0</code> Production neural forecasting with 30+ models</summary>

<br>

Production-ready neural forecasting with 30+ state-of-the-art models including N-BEATS, TFT, and PatchTST.

```
  Score     70/100
  Stars     ⭐ 4,370 (+42 last 28d, +13 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      time-series · forecasting · neural-network · transformer · deep-neural-networks
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/sktime/pytorch-forecasting">PyTorch Forecasting</a></b> <code>⭐ 5.0K</code> <code>↗️ +26</code> <code>MIT</code> PyTorch Lightning toolkit for neural time-series forecasting</summary>

<br>

High-level PyTorch Lightning API for time series forecasting with TFT, N-HiTS, DeepAR, and built-in hyperparameter tuning.

```
  Score     69/100
  Stars     ⭐ 5,038 (+26 last 28d, +2 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Jun 2026
  License   MIT
  Tags      forecasting · artificial-intelligence · hacktoberfest · gpu · neural-networks
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/aeon-toolkit/aeon">aeon</a></b> <code>⭐ 1.5K</code> <code>↗️ +23</code> <code>BSD-3-Clause</code> Next-generation time-series ML for all task types</summary>

<br>

Next-generation time-series ML toolkit for classification, regression, clustering, and anomaly detection.

```
  Score     67/100
  Stars     ⭐ 1,509 (+23 last 28d, +7 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   BSD-3-Clause
  Tags      time-series · forecasting · artificial-intelligence · scikit-learn · neural-network
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/WenjieDu/PyPOTS">PyPOTS</a></b> <code>⭐ 2.1K</code> <code>BSD-3-Clause</code> 50+ models for missing-value time-series analysis</summary>

<br>

Toolbox with 50+ deep learning models for partially-observed time-series imputation, classification, and clustering.

```
  Score     66/100
  Stars     ⭐ 2,107 (+5 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   BSD-3-Clause
  Tags      time-series · forecasting · data-analysis · neural-networks · classification
```

</details>

<details><summary>🟢 <b>11</b> <b><a href="https://github.com/Nixtla/mlforecast">Nixtla MLForecast</a></b> <code>⭐ 1.3K</code> <code>↗️ +19</code> <code>Apache-2.0</code> Scalable LightGBM and XGBoost time-series forecasting</summary>

<br>

Scalable ML-based forecasting with LightGBM, XGBoost, and distributed backends via Dask, Spark, and Ray.

```
  Score     66/100
  Stars     ⭐ 1,331 (+19 last 28d, +9 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Jul 2026
  License   Apache-2.0
  Tags      time-series · forecasting · xgboost · lightgbm
```

</details>

<details><summary>🟢 <b>12</b> <b><a href="https://github.com/awslabs/gluonts">GluonTS</a></b> <code>⭐ 5.3K</code> <code>↗️ +11</code> <code>Apache-2.0</code> Probabilistic time series modeling toolkit from Amazon</summary>

<br>

Toolkit for probabilistic time series modeling in PyTorch with deep forecasting models, evaluation utilities, and pretrained model support (Amazon).

```
  Score     66/100
  Stars     ⭐ 5,278 (+11 last 28d, +3 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Jul 2026
  License   Apache-2.0
  Tags      time-series · forecasting · artificial-intelligence · neural-networks · timeseries
```

</details>

<details><summary>🟢 <b>13</b> <b><a href="https://github.com/skforecast/skforecast">skforecast</a></b> <code>⭐ 1.6K</code> <code>↗️ +10</code> <code>BSD-3-Clause</code> Sklearn-compatible multi-step forecasting with gradient boosting</summary>

<br>

Scikit-learn-compatible multi-step forecasting with XGBoost, LightGBM, CatBoost, and feature engineering utilities.

```
  Score     65/100
  Stars     ⭐ 1,561 (+10 last 28d, +5 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   BSD-3-Clause
  Tags      time-series · forecasting · scikit-learn · xgboost · lightgbm
```

</details>

<details><summary>🟢 <b>14</b> <b><a href="https://github.com/winedarksea/AutoTS">AutoTS</a></b> <code>⭐ 1.4K</code> <code>MIT</code> Genetic algorithm AutoML for time-series forecasting</summary>

<br>

Genetic algorithm-based automated model selection, ensembling, and anomaly detection for time-series data.

```
  Score     64/100
  Stars     ⭐ 1,437 (+3 last 28d, 0 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Nov 2026
  License   MIT
  Tags      automl · time-series · forecasting · feature-engineering · preprocessing
```

</details>

<details><summary>🟢 <b>15</b> <b><a href="https://github.com/ibm-granite/granite-tsfm">Granite-TSFM</a></b> <code>⭐ 928</code> <code>Apache-2.0</code> Compact mixers rivaling billion-parameter forecasting models</summary>

<br>

Compact pretrained Tiny Time Mixers that rival billion-parameter models for zero/few-shot multivariate forecasting (IBM, NeurIPS 2024).

```
  Score     62/100
  Stars     ⭐ 928 (+1 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Oct 2026
  License   Apache-2.0
  Tags      time-series · forecasting · foundation-models
```

</details>

<details><summary>🟡 <b>16</b> <b><a href="https://github.com/SalesforceAIResearch/uni2ts">Moirai</a></b> <code>⭐ 1.6K</code> <code>↗️ +11</code> <code>Apache-2.0</code> Universal multivariate time-series forecasting transformer</summary>

<br>

Universal time-series forecasting transformer family with multivariate support, including Moirai-MoE and Moirai 2.0 (Salesforce). **Quiet - no commits for 6+ months.**

```
  Score     51/100
  Stars     ⭐ 1,644 (+11 last 28d, -1 last 7d)
  Activity  🟡 Jun 2026
  Release   📦 Nov 2025
  License   Apache-2.0
  Tags      time-series · forecasting · transformers · pre-training
```

</details>

<details><summary>🟡 <b>17</b> <b><a href="https://github.com/Time-MoE/Time-MoE">Time-MoE</a></b> <code>⭐ 1.0K</code> <code>Apache-2.0</code> Billion-scale sparse MoE time-series foundation model</summary>

<br>

First billion-scale time-series foundation model using sparse mixture-of-experts, trained on 300B+ time points (ICLR 2025 Spotlight). **Quiet - no commits for 6+ months.**

```
  Score     48/100
  Stars     ⭐ 1,017 (+4 last 28d, +1 last 7d)
  Activity  🟡 Mar 2026
  License   Apache-2.0
  Tags      time-series
```

</details>

---

<details><summary>🔴 🗄️ <i><a href="https://github.com/time-series-foundation-models/lag-llama">Lag-Llama</a></i> <code>⭐ 1.6K</code> <code>Apache-2.0</code> First open-source probabilistic time-series foundation model</summary>

<br>

*First open-source foundation model for univariate probabilistic time-series forecasting based on a decoder-only transformer (NeurIPS 2024). **Chronos and TimesFM are the maintained foundation models here.***

```
  Score     50/100
  Stars     ⭐ 1,611 (n/a)
  Activity  🔴 Jun 2025 - historical
  License   Apache-2.0
  Tags      time-series · forecasting · transformers · llama · foundation-models
```

</details>


**[⬆ Back to Contents](#contents)**

## Automated Data Preprocessing

*Automated cleaning, transformation, imputation, and quality assessment for raw data before training.*

<details><summary>🟢 🥇 <b><a href="https://github.com/data-privacy-stack/presidio">Presidio</a></b> <code>⭐ 12.9K</code> <code>↗️ +750</code> <code>MIT</code> PII detection and anonymization framework</summary>

<br>

PII detection and anonymization framework that redacts, masks, and de-identifies sensitive data across text, images, and structured records.

```
  Score     83/100
  Stars     ⭐ 12,873 (+750 last 28d, +441 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Oct 2026
  License   MIT
  Tags      transformers · nlp · guardrails · privacy
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/NVIDIA-NeMo/Curator">NeMo Curator</a></b> <code>⭐ 2.0K</code> <code>↗️ +95</code> <code>Apache-2.0</code> GPU-scale LLM data curation toolkit</summary>

<br>

NVIDIA's GPU-accelerated toolkit for scalable LLM data curation with quality filtering, exact and semantic deduplication, and PII redaction.

```
  Score     74/100
  Stars     ⭐ 1,975 (+95 last 28d, +68 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Oct 2026
  License   Apache-2.0
  Tags      large-language-models · fine-tuning · data-quality · data-curation · data-processing
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/fivetran/great_expectations">Great Expectations</a></b> <code>⭐ 12.0K</code> <code>↗️ +52</code> <code>Apache-2.0</code> Programmable data validation for pipeline quality</summary>

<br>

Programmable data validation and documentation framework for maintaining pipeline quality.

```
  Score     72/100
  Stars     ⭐ 12,011 (+52 last 28d, +10 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      mlops · data-quality · data-engineering · exploratory-data-analysis · data-profiling
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/datajuicer/data-juicer">Data-Juicer</a></b> <code>⭐ 7.4K</code> <code>↗️ +78</code> <code>Apache-2.0</code> 200+ operators for foundation-model data processing</summary>

<br>

Data processing system for foundation models with 200+ operators for filtering, cleaning, deduplicating, and synthesizing text, image, audio, and video data (Alibaba).

```
  Score     72/100
  Stars     ⭐ 7,365 (+78 last 28d, +15 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      llms · large-language-models · foundation-models · data-analysis · synthetic-data
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/Data-Centric-AI-Community/fg-data-profiling">ydata-profiling</a></b> <code>⭐ 13.8K</code> <code>↗️ +12</code> <code>MIT</code> One-line EDA profiling for Pandas and Spark</summary>

<br>

One-line data quality profiling and exploratory analysis for Pandas and Spark DataFrames.

```
  Score     71/100
  Stars     ⭐ 13,778 (+12 last 28d, +3 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Sep 2026
  License   MIT
  Tags      hacktoberfest · data-analysis · data-quality · exploratory-data-analysis · jupyter-notebook
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/microsoft/data-formulator">Data Formulator</a></b> <code>⭐ 17.9K</code> <code>↗️ +138</code> <code>MIT</code> AI-driven data transformation and charts</summary>

<br>

Microsoft Research tool that uses AI to iteratively transform, reshape, and visualize tabular data through a concept-driven chart authoring UI.

```
  Score     71/100
  Stars     ⭐ 17,855 (+138 last 28d, +69 last 7d)
  Activity  🟢 Aug 2026
  Release   📦 Aug 2026
  License   MIT
  Tags      visualization
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/unionai-oss/pandera">Pandera</a></b> <code>⭐ 4.6K</code> <code>↗️ +39</code> <code>MIT</code> Statistical schema validation for dataframes</summary>

<br>

Statistical data testing and validation for dataframes with expressive schema definitions.

```
  Score     70/100
  Stars     ⭐ 4,581 (+39 last 28d, +10 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      pandas · data-cleaning · data-validation · data-processing · dataframes
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/huggingface/datatrove">datatrove</a></b> <code>⭐ 3.5K</code> <code>↗️ +42</code> <code>Apache-2.0</code> Large-scale text filtering and deduplication pipelines</summary>

<br>

Library to process, filter, and deduplicate text data at very large scale with platform-agnostic pipelines running locally, on Slurm, or on Ray (Hugging Face).

```
  Score     69/100
  Stars     ⭐ 3,484 (+42 last 28d, +14 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/Renumics/spotlight">Spotlight</a></b> <code>⭐ 1.3K</code> <code>MIT</code> Interactive auditing of unstructured ML datasets</summary>

<br>

Interactive visualization tool for auditing and understanding unstructured ML datasets covering images, audio, and text.

```
  Score     64/100
  Stars     ⭐ 1,292 (+3 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      hacktoberfest · computer-vision · exploratory-data-analysis · timeseries · data-curation
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/pyjanitor-devs/pyjanitor">pyjanitor</a></b> <code>⭐ 1.5K</code> <code>MIT</code> Fluent method-chaining data cleaning for pandas</summary>

<br>

Clean APIs for data cleaning with a fluent method-chaining interface for pandas DataFrames, inspired by the R Janitor package.

```
  Score     64/100
  Stars     ⭐ 1,505 (+1 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      hacktoberfest · data · pandas · dataframe
```

</details>

<details><summary>🟡 <b>11</b> <b><a href="https://github.com/fbdesignpro/sweetviz">SweetViz</a></b> <code>⭐ 3.1K</code> <code>MIT</code> High-density EDA visualizations in two lines of code</summary>

<br>

High-density EDA visualizations and target analysis reports generated in two lines of code. **Quiet - no commits for 6+ months.**

```
  Score     57/100
  Stars     ⭐ 3,136 (+3 last 28d, -1 last 7d)
  Activity  🟡 Apr 2026
  Release   📦 Apr 2026
  License   MIT
  Tags      data-analysis · exploratory-data-analysis · pandas · data-profiling · data-visualization
```

</details>


**[⬆ Back to Contents](#contents)**

## Automated Data Labeling

*Programmatic and semi-automated tools for labeling training data, including weak supervision and active learning.*

<details><summary>🟢 🥇 <b><a href="https://github.com/HumanSignal/label-studio">Label Studio</a></b> <code>⭐ 28.9K</code> <code>↗️ +147</code> <code>Apache-2.0</code> ML-assisted labeling for text, images, audio, video</summary>

<br>

Multi-type data labeling platform with ML-assisted annotation and LLM integration for text, images, audio, and video.

```
  Score     76/100
  Stars     ⭐ 28,941 (+147 last 28d, +33 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      mlops · computer-vision · dataset · image-classification · annotation
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/cvat-ai/cvat">CVAT</a></b> <code>⭐ 17.4K</code> <code>↗️ +146</code> <code>MIT</code> Open-source annotation with automatic model-assisted labeling</summary>

<br>

Open-source annotation platform for image, video, audio, and 3D data with model-assisted and automatic annotation using foundation and detection models.

```
  Score     74/100
  Stars     ⭐ 17,380 (+146 last 28d, +45 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      computer-vision · object-detection · dataset · image-classification · annotation
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/CVHub520/X-AnyLabeling">X-AnyLabeling</a></b> <code>⭐ 11.2K</code> <code>↗️ +160</code> <code>GPL-3.0</code> SAM-powered annotation for auto-segmentation and detection</summary>

<br>

AI-assisted annotation with Segment Anything and other foundation models for automatic segmentation, detection, and classification pre-labeling.

```
  Score     73/100
  Stars     ⭐ 11,226 (+160 last 28d, +32 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   GPL-3.0
  Tags      artificial-intelligence · computer-vision · object-detection · image-classification · yolo
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/voxel51/fiftyone">FiftyOne</a></b> <code>⭐ 11.4K</code> <code>↗️ +86</code> <code>Apache-2.0</code> Refine visual datasets with model-driven curation</summary>

<br>

Open-source toolkit for curating and refining visual datasets, with automated label-mistake detection, embeddings-based selection, and model-assisted labeling workflows.

```
  Score     73/100
  Stars     ⭐ 11,444 (+86 last 28d, +22 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      developer-tools · artificial-intelligence · computer-vision · data-quality · object-detection
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/opendatalab/labelU">LabelU</a></b> <code>⭐ 1.7K</code> <code>↗️ +10</code> <code>Apache-2.0</code> Multi-modal annotation for image, audio, and video</summary>

<br>

Multi-modal annotation toolbox supporting image, audio, and video with configurable templates and collaborative labeling workflows.

```
  Score     66/100
  Stars     ⭐ 1,728 (+10 last 28d, +2 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      computer-vision · annotation · labeling-tool · data-labeling · video
```

</details>

<details><summary>🟡 <b>6</b> <b><a href="https://github.com/cleanlab/cleanlab">Cleanlab</a></b> <code>⭐ 11.8K</code> <code>↗️ +36</code> <code>Apache-2.0</code> Automatically find and fix label errors in datasets</summary>

<br>

Data-centric AI toolkit for finding and fixing label errors, outliers, and data quality issues automatically. **Quiet - no commits for 6+ months.**

```
  Score     58/100
  Stars     ⭐ 11,799 (+36 last 28d, +4 last 7d)
  Activity  🟡 Jan 2026
  Release   📦 Jan 2026
  License   Apache-2.0
  Tags      data-quality · anomaly-detection · datasets · exploratory-data-analysis · annotation
```

</details>

<details><summary>🟡 <b>7</b> <b><a href="https://github.com/HumanSignal/Adala">Adala</a></b> <code>⭐ 1.7K</code> <code>Apache-2.0</code> Autonomous LLM agent iteratively improving labeling quality</summary>

<br>

Autonomous data labeling agent that uses LLMs to label data, learn from ground truth, and iteratively improve labeling quality (Label Studio team). **No stable release for 24+ months.**

```
  Score     58/100
  Stars     ⭐ 1,652 (0 last 28d, 0 last 7d)
  Activity  🟡 Dec 2026
  Release   📦 Nov 2023
  License   Apache-2.0
  Tags      agent · autonomous-agents · gpt-4
```

</details>

<details><summary>🟡 <b>8</b> <b><a href="https://github.com/snorkel-team/snorkel">Snorkel</a></b> <code>⭐ 6.0K</code> <code>Apache-2.0</code> Write labeling functions instead of hand-labeling data</summary>

<br>

Programmatic labeling via weak supervision - write labeling functions instead of hand-labeling. **Quiet - no commits for 6+ months.**

```
  Score     54/100
  Stars     ⭐ 6,038 (+7 last 28d, +2 last 7d)
  Activity  🟡 Apr 2026
  Release   📦 Feb 2024
  License   Apache-2.0
  Tags      labeling · weak-supervision · data-augmentation
```

</details>

<details><summary>🟡 <b>9</b> <b><a href="https://github.com/autodistill/autodistill">Autodistill</a></b> <code>⭐ 2.8K</code> <code>↗️ +12</code> <code>Apache-2.0</code> Distill foundation models into task-specific labelers</summary>

<br>

Automated image labeling by distilling foundation model knowledge into smaller task-specific models (Roboflow). **Label Studio and X-AnyLabeling are the maintained labeling tools.**

```
  Score     52/100
  Stars     ⭐ 2,817 (+12 last 28d, 0 last 7d)
  Activity  🟡 Sep 2026
  Release   📦 Feb 2024
  License   Apache-2.0
  Tags      foundation-models · computer-vision · multimodal · object-detection · image-classification
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/argilla-io/argilla">Argilla</a></i> <code>⭐ 5.3K</code> <code>Apache-2.0</code> Collaborative human and AI feedback for LLM development</summary>

<br>

*Collaboration platform for collecting and managing human and AI feedback for NLP and LLM development. **Label Studio is the maintained labeling platform.***

```
  Score     55/100
  Stars     ⭐ 5,253 (n/a)
  Activity  🔴 Aug 2025 - unmaintained 12+ months
  Release   📦 Mar 2025
  License   Apache-2.0
  Tags      mlops · developer-tools · nlp · langchain · natural-language-processing
```

</details>


**[⬆ Back to Contents](#contents)**

## Synthetic Data Generation

*Automated creation of artificial training data that preserves statistical properties of real datasets, with optional privacy guarantees.*

<details><summary>🟢 🥇 <b><a href="https://github.com/NVIDIA-NeMo/DataDesigner">NeMo Data Designer</a></b> <code>⭐ 2.5K</code> <code>↗️ +55</code> <code>Apache-2.0</code> Generates and evaluates synthetic data for LLM pipelines</summary>

<br>

Generates high-quality synthetic data from scratch or seed data with built-in evaluation and quality control for LLM training pipelines (NVIDIA).

```
  Score     70/100
  Stars     ⭐ 2,491 (+55 last 28d, +18 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      mcp · agentic-ai · multimodal · synthetic-data · nvidia
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/bespokelabsai/curator">Curator</a></b> <code>⭐ 1.8K</code> <code>↗️ +14</code> <code>Apache-2.0</code> Pipeline synthetic data curation with LLM quality filtering</summary>

<br>

Pipeline-oriented synthetic data curation for post-training and structured data extraction with built-in quality filtering from LLMs.

```
  Score     66/100
  Stars     ⭐ 1,777 (+14 last 28d, +6 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Oct 2026
  License   Apache-2.0
  Tags      agents · fine-tuning · natural-language-processing · synthetic-data · instruction-tuning
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/sdv-dev/SDV">SDV</a></b> <code>⭐ 3.6K</code> <code>↗️ +11</code> <code>Other</code> Synthetic tabular data vault with multiple generative models</summary>

<br>

Synthetic Data Vault with multiple generative models (GaussianCopula, CTGAN, TVAE) for single-table, multi-table, and sequential data.

```
  Score     64/100
  Stars     ⭐ 3,623 (+11 last 28d, +2 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      time-series · generative-ai · synthetic-data · data-generation
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/argilla-io/distilabel">Distilabel</a></i> <code>⭐ 3.5K</code> <code>Apache-2.0</code> Synthetic data generation with Self-Instruct and EvolInstruct</summary>

<br>

*Framework for synthetic data generation, AI feedback, and instruction tuning using Self-Instruct and EvolInstruct techniques. **Community-maintained after its original authors moved on; Curator and NeMo Data Designer are the maintained synthetic-data pipelines.***

```
  Score     54/100
  Stars     ⭐ 3,503 (n/a)
  Activity  🔴 Dec 2025 - unmaintained 12+ months
  Release   📦 Jan 2025
  License   Apache-2.0
  Tags      openai · llms · huggingface · synthetic-data · rlhf
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/meta-llama/synthetic-data-kit">Synthetic Data Kit</a></i> <code>⭐ 1.7K</code> <code>MIT</code> LLM-generated training data at scale for fine-tuning</summary>

<br>

*Toolkit for generating high-quality synthetic datasets to fine-tune models with LLM-generated training data at scale (Meta). **Unmaintained upstream; Curator and NeMo Data Designer are the maintained synthetic-data pipelines.***

```
  Score     51/100
  Stars     ⭐ 1,668 (n/a)
  Activity  🔴 Oct 2025 - unmaintained 12+ months
  License   MIT
  Tags      data · generation
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/datadreamer-dev/DataDreamer">DataDreamer</a></i> <code>⭐ 1.1K</code> <code>MIT</code> Reproducible LLM pipelines for synthetic data and training</summary>

<br>

*Reproducible LLM workflows for prompting, synthetic data generation, and model training in one pipeline. **Curator and NeMo Data Designer cover synthetic data generation.***

```
  Score     48/100
  Stars     ⭐ 1,127 (n/a)
  Activity  🔴 Feb 2025 - unmaintained 12+ months
  Release   📦 Feb 2025
  License   MIT
  Tags      openai · llmops · llms · fine-tuning · transformers
```

</details>


**[⬆ Back to Contents](#contents)**

## Automated Model Compression

*Automated quantization, pruning, distillation, and low-rank compression for efficient inference.*

<details><summary>🟢 🥇 <b><a href="https://github.com/NVIDIA/Model-Optimizer">NVIDIA Model Optimizer</a></b> <code>⭐ 5.9K</code> <code>↗️ +182</code> <code>Apache-2.0</code> Quantization and pruning optimized for TensorRT and vLLM</summary>

<br>

Library of model optimization techniques including quantization, pruning, distillation, sparsity, speculative decoding, and neural architecture search, with export to TensorRT-LLM, vLLM, and SGLang (NVIDIA).

```
  Score     75/100
  Stars     ⭐ 5,880 (+182 last 28d, +31 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      inference · quantization · model-compression · nvidia · pruning
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/bitsandbytes-foundation/bitsandbytes">bitsandbytes</a></b> <code>⭐ 8.6K</code> <code>↗️ +17</code> <code>MIT</code> De facto 4-bit and 8-bit LLM quantization for PyTorch</summary>

<br>

De facto standard for k-bit quantization of LLMs in PyTorch - enables 4-bit and 8-bit inference and training, the backbone for QLoRA.

```
  Score     71/100
  Stars     ⭐ 8,577 (+17 last 28d, -3 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      quantization · qlora
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/vllm-project/llm-compressor">LLM Compressor</a></b> <code>⭐ 4.1K</code> <code>↗️ +56</code> <code>Apache-2.0</code> Transformers-compatible compression optimized for vLLM</summary>

<br>

Transformers-compatible compression library optimized for efficient vLLM inference.

```
  Score     70/100
  Stars     ⭐ 4,057 (+56 last 28d, +11 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      quantization · compression
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/huggingface/optimum">Optimum</a></b> <code>⭐ 3.6K</code> <code>↗️ +22</code> <code>Apache-2.0</code> Hardware-optimized Transformers inference and quantization</summary>

<br>

Toolkit for accelerating Transformers inference with hardware-optimized quantization, pruning, and graph optimization for ONNX Runtime, OpenVINO, and more (Hugging Face).

```
  Score     68/100
  Stars     ⭐ 3,560 (+22 last 28d, +11 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      inference · transformers · quantization · optimization · onnx
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/intel/neural-compressor">Intel Neural Compressor</a></b> <code>⭐ 2.7K</code> <code>↗️ +14</code> <code>Apache-2.0</code> Unified quantization and pruning across PyTorch and ONNX</summary>

<br>

Unified quantization, sparsity, pruning, and distillation across PyTorch, TensorFlow, and ONNX (Intel).

```
  Score     67/100
  Stars     ⭐ 2,748 (+14 last 28d, +6 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      large-language-models · quantization · pruning · awq · gptq
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/microsoft/Olive">Olive</a></b> <code>⭐ 108</code> <code>MIT</code> End-to-end model optimization for CPU, GPU, and NPU</summary>

<br>

End-to-end model optimization automating fine-tuning, conversion, quantization, and graph optimization for CPUs, GPUs, and NPUs (Microsoft). **GitHub dropped its stars when Microsoft temporarily made the repository private during a security review, so the star count restarted from zero and says nothing about adoption.**

```
  Score     67/100
  Stars     ⭐ 108 (+107 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Jun 2026
  License   MIT
  Tags      fine-tuning · inference · quantization · optimization · model-compression
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/intel/auto-round">AutoRound</a></b> <code>⭐ 1.7K</code> <code>↗️ +20</code> <code>Apache-2.0</code> Accurate LLM weight quantization via signed gradient descent</summary>

<br>

Sign-gradient-descent weight-only quantization for LLMs and VLMs that reaches near quantization-aware-training accuracy at post-training cost, exporting to GPTQ, AWQ, and GGUF formats (Intel).

```
  Score     67/100
  Stars     ⭐ 1,732 (+20 last 28d, +5 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      llms · transformers · quantization · vllm · sglang
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/pytorch/ao">torchao</a></b> <code>⭐ 3.1K</code> <code>↗️ +19</code> <code>Other</code> PyTorch-native quantization and sparsity</summary>

<br>

PyTorch-native quantization and sparsity library covering int4, int8, float8, and MX formats for both training and inference.

```
  Score     64/100
  Stars     ⭐ 3,059 (+19 last 28d, +8 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Aug 2026
  License   Other
  Tags      inference · quantization · transformer · cuda · sparsity
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/qualcomm/aimet">AIMET</a></b> <code>⭐ 2.8K</code> <code>↗️ +20</code> <code>Other</code> Quantization and compression toolkit for on-device NPUs</summary>

<br>

Advanced quantization and compression toolkit for PyTorch and ONNX models targeting efficient on-device deployment on Qualcomm and other NPUs (Qualcomm).

```
  Score     64/100
  Stars     ⭐ 2,772 (+20 last 28d, +6 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      quantization · open-source · pruning · deep-neural-networks · compression
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/ModelCloud/GPTQModel">GPTQModel</a></b> <code>⭐ 1.3K</code> <code>↗️ +26</code> <code>Other</code> LLM quantization for CUDA, ROCm, and Apple Silicon</summary>

<br>

LLM quantization toolkit with support for NVIDIA CUDA, AMD ROCm, Intel, and Apple Silicon backends.

```
  Score     63/100
  Stars     ⭐ 1,324 (+26 last 28d, +6 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      transformers · quantization · vllm · peft · sglang
```

</details>

---

<details><summary>🟢 🗄️ <i><a href="https://github.com/VainF/Torch-Pruning">Torch-Pruning</a></i> <code>⭐ 3.4K</code> <code>MIT</code> Structural pruning for any PyTorch model</summary>

<br>

*Structural pruning framework for any PyTorch model including LLMs, YOLO, ViT, and diffusion models (CVPR 2023). **Still the reference for dependency-graph structural pruning; Intel Neural Compressor and NVIDIA Model Optimizer cover production use.***

```
  Score     65/100
  Stars     ⭐ 3,381 (n/a)
  Activity  🟢 Dec 2026 - historical
  Release   📦 Sep 2025
  License   MIT
  Tags      transformers · model-compression · pruning
```

</details>

<details><summary>🔴 🗄️ <i><a href="https://github.com/mit-han-lab/llm-awq">LLM-AWQ</a></i> <code>⭐ 3.7K</code> <code>MIT</code> Lossless 4-bit LLM quantization via activation awareness</summary>

<br>

*Activation-aware weight quantization achieving lossless 4-bit compression for LLMs (MIT HAN Lab, MLSys 2024 Best Paper). **Superseded by LLM Compressor for production quantization.***

```
  Score     53/100
  Stars     ⭐ 3,692 (n/a)
  Activity  🔴 Jul 2025 - historical
  License   MIT
  Tags      inference · quantization · model-compression · awq
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/mit-han-lab/tinyengine">TinyEngine</a></i> <code>⭐ 975</code> <code>MIT</code> Inference engine for NAS models on microcontrollers</summary>

<br>

*Memory-efficient inference engine for NAS-optimized models on microcontrollers (MIT HAN Lab). **Reference implementation behind the TinyML papers.***

```
  Score     49/100
  Stars     ⭐ 975 (n/a)
  Activity  🔴 Nov 2024 - unmaintained 12+ months
  License   MIT
  Tags      quantization · neural-architecture-search · cpp
```

</details>


**[⬆ Back to Contents](#contents)**

## MLOps and Experiment Tracking

*Platforms for managing the ML lifecycle - experiment tracking, model registry, pipeline orchestration, and feature stores.*

<details><summary>🟢 🥇 <b><a href="https://github.com/mlflow/mlflow">MLflow</a></b> <code>⭐ 30.7K</code> <code>↗️ +1673</code> <code>Apache-2.0</code> End-to-end ML lifecycle with experiment tracking and registry</summary>

<br>

End-to-end ML lifecycle platform with experiment tracking, model registry, and integrated prompt optimization.

```
  Score     85/100
  Stars     ⭐ 30,707 (+1673 last 28d, +1391 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · mlops · openai · llmops · evaluation
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/apache/airflow">Apache Airflow</a></b> <code>⭐ 48.1K</code> <code>↗️ +347</code> <code>Apache-2.0</code> Python-defined workflow orchestration for data and ML pipelines</summary>

<br>

Platform to programmatically author, schedule, and monitor workflows as Python DAGs, the most widely deployed orchestrator for data and ML pipelines (Apache).

```
  Score     78/100
  Stars     ⭐ 48,110 (+347 last 28d, +107 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      mlops · orchestration · workflow · data-engineering · automation
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/ray-project/ray">Ray</a></b> <code>⭐ 44.7K</code> <code>↗️ +251</code> <code>Apache-2.0</code> Unified distributed AI compute; see Ray Tune for HPO</summary>

<br>

Unified AI compute engine for distributed training, tuning, and model serving with Ray Train, Ray Tune, and Ray Serve.

```
  Score     77/100
  Stars     ⭐ 44,665 (+251 last 28d, +89 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      hyperparameter-optimization · large-language-models · tensorflow · optimization · reinforcement-learning
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/PrefectHQ/prefect">Prefect</a></b> <code>⭐ 24.4K</code> <code>↗️ +138</code> <code>Apache-2.0</code> Modern data workflow automation with retries and caching</summary>

<br>

Modern data workflow automation with retries, caching, and real-time logging.

```
  Score     75/100
  Stars     ⭐ 24,398 (+138 last 28d, +33 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      data · orchestration · workflow · observability · automation
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/dagster-io/dagster">Dagster</a></b> <code>⭐ 16.6K</code> <code>↗️ +101</code> <code>Apache-2.0</code> Asset-centric ML pipeline orchestration with lineage tracking</summary>

<br>

Asset-centric orchestration built for ML pipelines with data lineage tracking and observability.

```
  Score     74/100
  Stars     ⭐ 16,599 (+101 last 28d, +30 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      mlops · orchestration · workflow · data-engineering · analytics
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/treeverse/dvc">DVC</a></b> <code>⭐ 16.1K</code> <code>↗️ +55</code> <code>Apache-2.0</code> Git-like version control for data and ML models</summary>

<br>

Version control for data and models with built-in experiment tracking and pipeline management.

```
  Score     73/100
  Stars     ⭐ 16,066 (+55 last 28d, +5 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      developer-tools · unstructured-data · reproducibility
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/wandb/wandb">W&amp;B</a></b> <code>⭐ 11.4K</code> <code>↗️ +59</code> <code>MIT</code> Experiment tracking and visualization for ML teams</summary>

<br>

Experiment tracking, visualization, and collaboration platform for ML teams (Weights and Biases).

```
  Score     72/100
  Stars     ⭐ 11,407 (+59 last 28d, +43 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      mlops · hyperparameter-optimization · tensorflow · reinforcement-learning · hyperparameter-search
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/Netflix/metaflow">Metaflow</a></b> <code>⭐ 10.4K</code> <code>↗️ +61</code> <code>Apache-2.0</code> Human-centric framework for real-life ML projects at scale</summary>

<br>

Human-centric framework for managing real-life data science and ML projects at scale (Netflix).

```
  Score     72/100
  Stars     ⭐ 10,431 (+61 last 28d, +17 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Apache-2.0
  Tags      agents · mlops · llmops · generative-ai · ml
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/feast-dev/feast">Feast</a></b> <code>⭐ 7.4K</code> <code>↗️ +45</code> <code>Apache-2.0</code> Open-source feature store for real-time and batch ML</summary>

<br>

Open-source feature store for managing and serving ML features in real-time and batch inference.

```
  Score     71/100
  Stars     ⭐ 7,415 (+45 last 28d, +9 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      mlops · ml · data-quality · data-engineering · big-data
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/clearml/clearml">ClearML</a></b> <code>⭐ 7.0K</code> <code>↗️ +43</code> <code>Apache-2.0</code> Unified experiment manager and pipeline orchestrator</summary>

<br>

Unified experiment manager, pipeline orchestrator, and data/model management platform.

```
  Score     71/100
  Stars     ⭐ 6,995 (+43 last 28d, +9 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      mlops · machinelearning · deeplearning · k8s
```

</details>

<details><summary>🟢 <b>11</b> <b><a href="https://github.com/zenml-io/zenml">ZenML</a></b> <code>⭐ 5.7K</code> <code>↗️ +31</code> <code>Apache-2.0</code> Portable production-ready ML pipelines on any infrastructure</summary>

<br>

Framework for building portable, production-ready ML pipelines that run on any infrastructure.

```
  Score     70/100
  Stars     ⭐ 5,675 (+31 last 28d, +4 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · automl · mlops · llmops · ml
```

</details>

<details><summary>🟢 <b>12</b> <b><a href="https://github.com/flyteorg/flyte">Flyte</a></b> <code>⭐ 7.8K</code> <code>↗️ +11</code> <code>Apache-2.0</code> Type-safe Kubernetes-native orchestration for ML pipelines</summary>

<br>

Type-safe, Kubernetes-native orchestration for ML pipelines, agents, and real-time inference, written in pure Python with reproducible, versioned executions.

```
  Score     70/100
  Stars     ⭐ 7,815 (+11 last 28d, +1 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      agents · mlops · mcp · reinforcement-learning · workflow
```

</details>

<details><summary>🟢 <b>13</b> <b><a href="https://github.com/tensorflow/tensorboard">TensorBoard</a></b> <code>⭐ 7.3K</code> <code>↗️ +13</code> <code>Apache-2.0</code> Visualization toolkit for training metrics and runs</summary>

<br>

Visualization toolkit for tracking and comparing training metrics, graphs, embeddings, and profiles across TensorFlow, PyTorch, and JAX runs.

```
  Score     70/100
  Stars     ⭐ 7,264 (+13 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
```

</details>

<details><summary>🟢 <b>14</b> <b><a href="https://github.com/kedro-org/kedro">Kedro</a></b> <code>⭐ 11.1K</code> <code>↗️ +25</code> <code>Other</code> Reproducible, maintainable ML pipelines with clean patterns</summary>

<br>

Framework for reproducible, maintainable ML pipelines with clean coding patterns.

```
  Score     68/100
  Stars     ⭐ 11,093 (+25 last 28d, 0 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      mlops · hacktoberfest · pipeline · experiment-tracking · machine-learning-engineering
```

</details>

<details><summary>🟢 <b>15</b> <b><a href="https://github.com/tensorflow/tfx">TFX</a></b> <code>⭐ 2.2K</code> <code>Apache-2.0</code> End-to-end production ML pipeline platform from Google</summary>

<br>

End-to-end platform for deploying production ML pipelines with data validation, transformation, training, evaluation, and serving components (Google).

```
  Score     66/100
  Stars     ⭐ 2,191 (+2 last 28d, +1 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      tensorflow
```

</details>

<details><summary>🟡 <b>16</b> <b><a href="https://github.com/kubeflow/kubeflow">Kubeflow</a></b> <code>⭐ 16.0K</code> <code>↗️ +42</code> <code>Apache-2.0</code> Kubernetes ML toolkit for portable scalable pipelines</summary>

<br>

ML toolkit on Kubernetes for building portable, scalable ML pipelines and training workflows. **Quiet - minimal recent development.**

```
  Score     64/100
  Stars     ⭐ 16,027 (+42 last 28d, +12 last 7d)
  Activity  🟡 Sep 2026
  Release   📦 Apr 2026
  License   Apache-2.0
  Tags      ml · tensorflow · kubernetes · jupyter · kubeflow
```

</details>

<details><summary>🟡 <b>17</b> <b><a href="https://github.com/aimhubio/aim">Aim</a></b> <code>⭐ 6.3K</code> <code>↗️ +12</code> <code>Apache-2.0</code> Self-hosted experiment tracker for 10,000+ training runs</summary>

<br>

Self-hosted experiment tracker with a high-performance UI that handles 10,000+ training runs. **Quiet - no commits for 6+ months.**

```
  Score     55/100
  Stars     ⭐ 6,314 (+12 last 28d, +4 last 7d)
  Activity  🟡 Dec 2025
  Release   📦 May 2025
  License   Apache-2.0
  Tags      mlops · ml · tensorflow · prompt-engineering · data-visualization
```

</details>


**[⬆ Back to Contents](#contents)**

## Model Serving

*General-purpose model serving, packaging, and inference infrastructure for ML, DL, and multi-framework deployments.*

<details><summary>🟢 🥇 <b><a href="https://github.com/openvinotoolkit/openvino">OpenVINO</a></b> <code>⭐ 14.0K</code> <code>↗️ +692</code> <code>Apache-2.0</code> Intel inference optimization for CPU, GPU, and edge</summary>

<br>

Inference optimization and deployment toolkit for CPUs, GPUs, and edge accelerators (Intel).

```
  Score     81/100
  Stars     ⭐ 13,953 (+692 last 28d, +47 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      generative-ai · inference · transformers · nlp · computer-vision
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/google-ai-edge/LiteRT">LiteRT</a></b> <code>⭐ 3.8K</code> <code>↗️ +159</code> <code>Apache-2.0</code> Google's on-device inference runtime, successor to TensorFlow Lite</summary>

<br>

Google's on-device inference framework and successor to TensorFlow Lite, with GPU and NPU acceleration and direct PyTorch and JAX model conversion.

```
  Score     75/100
  Stars     ⭐ 3,791 (+159 last 28d, +29 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/triton-inference-server/server">Triton Inference Server</a></b> <code>⭐ 11.2K</code> <code>↗️ +57</code> <code>BSD-3-Clause</code> Multi-framework inference server for production deployment</summary>

<br>

Multi-framework inference serving for TensorRT, PyTorch, ONNX, and custom backends (NVIDIA).

```
  Score     72/100
  Stars     ⭐ 11,227 (+57 last 28d, +7 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   BSD-3-Clause
  Tags      inference · gpu
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/microsoft/onnxruntime">ONNX Runtime</a></b> <code>⭐ 340</code> <code>MIT</code> Cross-platform inference accelerator via ONNX format</summary>

<br>

Cross-platform inference accelerator supporting PyTorch, TensorFlow, scikit-learn, and XGBoost via the ONNX format (Microsoft). **GitHub dropped its stars when Microsoft briefly made the repository private during a security review, so the star count restarted from zero and says nothing about adoption.**

```
  Score     71/100
  Stars     ⭐ 340 (+101 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   MIT
  Tags      tensorflow · scikit-learn · neural-networks · onnx
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/bentoml/BentoML">BentoML</a></b> <code>⭐ 9.0K</code> <code>↗️ +45</code> <code>Apache-2.0</code> Python framework for production inference APIs and pipelines</summary>

<br>

Build production-ready inference APIs, batch jobs, and multi-model pipelines with unified Python framework.

```
  Score     71/100
  Stars     ⭐ 8,999 (+45 last 28d, +9 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Oct 2026
  License   Apache-2.0
  Tags      mlops · llmops · generative-ai · llm-inference · multimodal
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/kserve/kserve">KServe</a></b> <code>⭐ 6.4K</code> <code>↗️ +77</code> <code>Apache-2.0</code> Kubernetes-native model serving with canary rollouts</summary>

<br>

Kubernetes-native standardized model serving with canary rollouts, autoscaling, and multi-framework support (CNCF Incubating).

```
  Score     71/100
  Stars     ⭐ 6,357 (+77 last 28d, +17 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      mlops · tensorflow · artificial-intelligence · hacktoberfest · llm-inference
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/replicate/cog">Cog</a></b> <code>⭐ 9.5K</code> <code>Apache-2.0</code> Package ML models as Docker containers with auto APIs</summary>

<br>

Package ML models as standard Docker containers with auto-generated HTTP APIs and GPU setup for reproducible, portable deployment (Replicate).

```
  Score     70/100
  Stars     ⭐ 9,505 (+7 last 28d, +7 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Oct 2026
  License   Apache-2.0
  Tags      tensorflow · cuda
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/tensorflow/serving">TensorFlow Serving</a></b> <code>⭐ 6.4K</code> <code>Apache-2.0</code> Production serving system for TensorFlow models</summary>

<br>

Flexible, high-performance serving system for TensorFlow models in production, with versioned model management and gRPC and REST APIs (Google).

```
  Score     69/100
  Stars     ⭐ 6,369 (+3 last 28d, +1 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      ml · tensorflow · neural-network · serving · deep-neural-networks
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/Lightning-AI/LitServe">LitServe</a></b> <code>⭐ 4.0K</code> <code>↗️ +11</code> <code>Apache-2.0</code> Minimal high-performance Python AI serving framework</summary>

<br>

Minimal, high-performance Python framework for AI model serving (Lightning AI).

```
  Score     68/100
  Stars     ⭐ 4,039 (+11 last 28d, +1 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      developer-tools · artificial-intelligence · serving · api · rest-api
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/pytorch/executorch">ExecuTorch</a></b> <code>⭐ 5.3K</code> <code>↗️ +66</code> <code>Other</code> On-device AI inference with 50KB runtime footprint</summary>

<br>

On-device AI inference for mobile, embedded, and edge platforms with a 50KB base runtime footprint (Meta).

```
  Score     67/100
  Stars     ⭐ 5,268 (+66 last 28d, +20 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Other
  Tags      neural-network · gpu
```

</details>


**[⬆ Back to Contents](#contents)**

## LLM Inference Runtimes

*High-performance inference engines optimised specifically for serving large language models.*

<details><summary>🟢 🥇 <b><a href="https://github.com/ggml-org/llama.cpp">llama.cpp</a></b> <code>⭐ 141.0K</code> <code>↗️ +4294</code> <code>MIT</code> C/C++ LLM inference, foundation for local apps</summary>

<br>

LLM inference in C/C++ with broad hardware support - the foundation for most local LLM applications.

```
  Score     86/100
  Stars     ⭐ 141,044 (+4294 last 28d, +982 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      ggml
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/ollama/ollama">Ollama</a></b> <code>⭐ 191.7K</code> <code>↗️ +3075</code> <code>MIT</code> Docker-like local LLM runner for fast prototyping</summary>

<br>

Docker-like local LLM runner for getting models up and running quickly for prototyping.

```
  Score     85/100
  Stars     ⭐ 191,697 (+3075 last 28d, +769 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      llms · llama · qwen · deepseek · gpt-oss
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/vllm-project/vllm">vLLM</a></b> <code>⭐ 99.8K</code> <code>↗️ +1851</code> <code>Apache-2.0</code> High-throughput PagedAttention engine for production LLMs</summary>

<br>

High-throughput LLM serving engine with PagedAttention, powering most open-source LLM deployments in production.

```
  Score     83/100
  Stars     ⭐ 99,760 (+1851 last 28d, +505 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      openai · inference · llama · gpt · qwen
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/sgl-project/sglang">SGLang</a></b> <code>⭐ 40.3K</code> <code>↗️ +1047</code> <code>Apache-2.0</code> High-performance LLM serving with constrained decoding</summary>

<br>

High-performance LLM serving framework powering 400K+ GPUs with best-in-class structured and constrained decoding.

```
  Score     81/100
  Stars     ⭐ 40,266 (+1047 last 28d, +194 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      inference · llama · reinforcement-learning · qwen · deepseek
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/mudler/LocalAI">LocalAI</a></b> <code>⭐ 51.2K</code> <code>↗️ +568</code> <code>MIT</code> Self-hosted OpenAI-compatible local inference server</summary>

<br>

Self-hosted, OpenAI-compatible local inference server that runs LLMs, vision, and audio models on consumer hardware through multiple backends such as llama.cpp and vLLM.

```
  Score     79/100
  Stars     ⭐ 51,196 (+568 last 28d, +164 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      agents · llama · mcp · object-detection · distributed
```

</details>

<details><summary>🟢 <b>6</b> <b><a href="https://github.com/exo-explore/exo">exo</a></b> <code>⭐ 49.0K</code> <code>↗️ +335</code> <code>Apache-2.0</code> Distributed LLM inference across everyday devices</summary>

<br>

Runs frontier LLMs by pooling everyday devices such as Macs and GPUs into one cluster with automatic model partitioning and an OpenAI-compatible API.

```
  Score     78/100
  Stars     ⭐ 48,989 (+335 last 28d, +90 last 7d)
  Activity  🟢 Nov 2026
  Release   📦 Apr 2026
  License   Apache-2.0
```

</details>

<details><summary>🟢 <b>7</b> <b><a href="https://github.com/ml-explore/mlx-lm">MLX LM</a></b> <code>⭐ 8.1K</code> <code>↗️ +300</code> <code>MIT</code> LLM inference and tuning on Apple silicon</summary>

<br>

Runs and fine-tunes language models on Apple silicon via MLX, with quantization and unified-memory execution across the Mac line.

```
  Score     77/100
  Stars     ⭐ 8,101 (+300 last 28d, +62 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Oct 2026
  License   MIT
  Tags      llms · inference · quantization
```

</details>

<details><summary>🟢 <b>8</b> <b><a href="https://github.com/mlc-ai/mlc-llm">MLC LLM</a></b> <code>⭐ 23.7K</code> <code>↗️ +279</code> <code>Apache-2.0</code> Universal LLM deployment engine built on ML compilation</summary>

<br>

Machine learning compiler and high-performance deployment engine that runs LLMs natively on NVIDIA, AMD, Apple, and Intel GPUs as well as phones and browsers.

```
  Score     76/100
  Stars     ⭐ 23,722 (+279 last 28d, +181 last 7d)
  Activity  🟢 Dec 2026
  License   Apache-2.0
  Tags      language-model
```

</details>

<details><summary>🟢 <b>9</b> <b><a href="https://github.com/kvcache-ai/ktransformers">KTransformers</a></b> <code>⭐ 19.8K</code> <code>↗️ +115</code> <code>Apache-2.0</code> Heterogeneous GPU/CPU inference for MoE models</summary>

<br>

Heterogeneous inference framework that places experts across GPU and CPU, running large mixture-of-experts models on constrained hardware.

```
  Score     74/100
  Stars     ⭐ 19,827 (+115 last 28d, +20 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      inference · quantization · optimization
```

</details>

<details><summary>🟢 <b>10</b> <b><a href="https://github.com/llm-d/llm-d">llm-d</a></b> <code>⭐ 5.6K</code> <code>↗️ +165</code> <code>Apache-2.0</code> Kubernetes-native distributed LLM inference</summary>

<br>

Kubernetes-native distributed inference stack with prefix-cache-aware routing and disaggregated serving, built on vLLM and the Gateway API.

```
  Score     74/100
  Stars     ⭐ 5,556 (+165 last 28d, +41 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      inference · kubernetes · gpu · cncf
```

</details>

<details><summary>🟢 <b>11</b> <b><a href="https://github.com/LMCache/LMCache">LMCache</a></b> <code>⭐ 12.7K</code> <code>↗️ +182</code> <code>Apache-2.0</code> KV cache layer for faster LLM serving</summary>

<br>

KV cache layer that shares and offloads attention caches across GPU, CPU, and storage for vLLM and SGLang, cutting time to first token.

```
  Score     74/100
  Stars     ⭐ 12,710 (+182 last 28d, +37 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Apache-2.0
  Tags      inference · vllm · cuda · amd
```

</details>

<details><summary>🟢 <b>12</b> <b><a href="https://github.com/mozilla-ai/llamafile">llamafile</a></b> <code>⭐ 27.0K</code> <code>↗️ +243</code> <code>Other</code> Run LLMs from a single portable executable</summary>

<br>

Distributes and runs LLMs as a single portable executable by combining llama.cpp with Cosmopolitan Libc, now maintained by Mozilla.ai.

```
  Score     72/100
  Stars     ⭐ 26,998 (+243 last 28d, +55 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      local-ai · gguf
```

</details>

<details><summary>🟢 <b>13</b> <b><a href="https://github.com/NVIDIA/TensorRT-LLM">TensorRT-LLM</a></b> <code>⭐ 15.4K</code> <code>↗️ +251</code> <code>Other</code> NVIDIA's high-performance LLM inference with custom kernels</summary>

<br>

High-performance LLM inference library with custom attention kernels, speculative decoding, and MoE support (NVIDIA).

```
  Score     71/100
  Stars     ⭐ 15,412 (+251 last 28d, +88 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Nov 2026
  License   Other
  Tags      cuda · llm-serving · moe · blackwell
```

</details>

<details><summary>🟢 <b>14</b> <b><a href="https://github.com/InternLM/lmdeploy">LMDeploy</a></b> <code>⭐ 8.2K</code> <code>↗️ +23</code> <code>Apache-2.0</code> Compress, deploy, and serve LLMs and vision models</summary>

<br>

Toolkit for compressing, deploying, and serving large language and vision-language models.

```
  Score     71/100
  Stars     ⭐ 8,186 (+23 last 28d, +5 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Sep 2026
  License   Apache-2.0
  Tags      llama · llm-inference · llama3 · llama2
```

</details>

<details><summary>🟢 <b>15</b> <b><a href="https://github.com/ai-dynamo/dynamo">NVIDIA Dynamo</a></b> <code>⭐ 8.8K</code> <code>↗️ +187</code> <code>Other</code> Datacenter-scale disaggregated inference serving</summary>

<br>

Datacenter-scale distributed inference server with disaggregated prefill and decode, KV-cache-aware routing, and multi-backend support.

```
  Score     70/100
  Stars     ⭐ 8,781 (+187 last 28d, +32 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   Other
  Tags      llm-inference · kubernetes · vllm · rust · sglang
```

</details>

<details><summary>🟢 <b>16</b> <b><a href="https://github.com/ModelTC/LightLLM">LightLLM</a></b> <code>⭐ 4.4K</code> <code>↗️ +19</code> <code>Apache-2.0</code> Lightweight LLM serving with continuous batching</summary>

<br>

Lightweight LLM inference and serving framework with continuous batching, tensor parallelism, and efficient memory management.

```
  Score     69/100
  Stars     ⭐ 4,398 (+19 last 28d, +11 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Aug 2026
  License   Apache-2.0
  Tags      llama · nlp · gpt · model-serving
```

</details>

<details><summary>🟡 <b>17</b> <b><a href="https://github.com/microsoft/BitNet">BitNet</a></b> <code>⭐ 43.1K</code> <code>↗️ +531</code> <code>MIT</code> Official inference framework for 1-bit LLMs</summary>

<br>

Official inference framework for 1-bit LLMs (bitnet.cpp) with optimized CPU and GPU kernels for lossless 2-bit-per-weight inference (Microsoft). **Quiet - minimal recent development.**

```
  Score     63/100
  Stars     ⭐ 43,089 (+531 last 28d, +170 last 7d)
  Activity  🟡 Jul 2026
  License   MIT
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://loraexchange.ai/">LoRAX</a></i> <code>⭐ 3.8K</code> <code>Apache-2.0</code> <code>as of 2026-12-07</code> Thousands of LoRA adapters on a single GPU</summary>

<br>

*Multi-LoRA inference server that scales to thousands of fine-tuned LLMs on a single GPU (Predibase). **Archived by Predibase and since taken off GitHub, so the link goes to its documentation and the figures are the last public measurement; vLLM and SGLang serve multiple LoRA adapters per base model for new work.***

```
  Score     0/100
  Stars     ⭐ 3,829 (n/a)
  Activity  🔴 May 2026 - archived
  Release   📦 Jan 2025
  License   Apache-2.0
  Tags      llmops · fine-tuning · transformers · llama · gpt
```

</details>


**[⬆ Back to Contents](#contents)**

## Papers and Surveys

*Foundational surveys and recent papers on AutoML methods, agentic ML, and benchmarking.*

<details><summary>📄 <b><a href="https://arxiv.org/abs/1908.00709">AutoML: A Survey of the State-of-the-Art (2021)</a></b> Comprehensive survey of the full AutoML pipeline</summary>

<br>

Comprehensive survey covering the full AutoML pipeline including data preparation, feature engineering, HPO, and NAS with benchmark comparisons.

```
  Authors   He, X., Zhao, K., Chu, X.
  Venue     Knowledge-Based Systems
  Year      2021
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/1611.01578">Neural Architecture Search with Reinforcement Learning (2017)</a></b> Seminal RL-based NAS paper that launched the field</summary>

<br>

Seminal paper introducing NAS using an RNN controller trained with reinforcement learning to generate competitive architectures on CIFAR-10.

```
  Authors   Zoph, B., Le, Q. V.
  Venue     ICLR 2017
  Year      2017
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/1808.05377">Neural Architecture Search: A Survey (2019)</a></b> Canonical NAS survey with three-dimension taxonomy</summary>

<br>

Canonical NAS survey categorizing methods along three dimensions - search space, search strategy, and performance estimation strategy.

```
  Authors   Elsken, T., Metzen, J. H., Hutter, F.
  Venue     JMLR
  Year      2019
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2006.02903">A Comprehensive Survey of Neural Architecture Search: Challenges and Solutions (2021)</a></b> NAS survey across early RL to modern gradient methods</summary>

<br>

Survey reviewing NAS methods from earliest algorithms through modern gradient-based approaches with comparative analysis across datasets.

```
  Authors   Ren, P., Xiao, Y., Chang, X. et al.
  Venue     ACM Computing Surveys
  Year      2021
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2304.05405">Efficient Automation of Neural Network Design: A Survey on Differentiable NAS (2024)</a></b> Differentiable NAS survey with challenge-based taxonomy</summary>

<br>

Survey of differentiable NAS methods building on DARTS, proposing a challenge-based taxonomy for classifying DNAS techniques.

```
  Authors   Heuillet, A., Nasser, A., Arioui, H. et al.
  Venue     ACM Computing Surveys
  Year      2024
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2007.15745">On Hyperparameter Optimization of Machine Learning Algorithms: Theory and Practice (2020)</a></b> HPO survey covering theory, libraries, and benchmarks</summary>

<br>

Survey of state-of-the-art HPO techniques, libraries, and benchmark experiments comparing Bayesian, evolutionary, and bandit-based methods.

```
  Authors   Yang, L., Shami, A.
  Venue     Neurocomputing
  Year      2020
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2107.05847">Hyperparameter Optimization: Foundations, Algorithms, Best Practices, and Open Challenges (2023)</a></b> HPO foundations, best practices, and open challenges</summary>

<br>

In-depth review of HPO foundations including Bayesian optimization, Hyperband, racing, and practical guidance on integrating HPO with ML pipelines.

```
  Authors   Bischl, B., Binder, M., Lang, M. et al.
  Venue     WIREs DMKD
  Year      2023
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/1904.12054">Benchmark and Survey of Automated Machine Learning Frameworks (2021)</a></b> Combined AutoML survey and benchmark on 137 datasets</summary>

<br>

Combined survey and benchmark of AutoML techniques across the full ML pipeline evaluated on 137 datasets from established suites.

```
  Authors   Zoller, M.-A., Huber, M. F.
  Venue     JAIR
  Year      2021
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2207.12560">AMLB: an AutoML Benchmark (2024)</a></b> Open benchmark of 9 AutoML frameworks on 104 tasks</summary>

<br>

Open benchmark comparing 9 AutoML frameworks across 104 classification and regression tasks with multi-faceted accuracy and runtime analysis.

```
  Authors   Gijsbers, P., Bueno, M. L. P., Coors, S. et al.
  Venue     JMLR
  Year      2024
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2004.05439">Meta-Learning in Neural Networks: A Survey (2021)</a></b> Meta-learning survey with taxonomy and applications</summary>

<br>

Comprehensive meta-learning survey with a new taxonomy, relationships to transfer learning and HPO, and applications to few-shot learning.

```
  Authors   Hospedales, T., Antoniou, A., Micaelli, P. et al.
  Venue     IEEE TPAMI
  Year      2021
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2110.01889">Deep Neural Networks and Tabular Data: A Survey (2022)</a></b> Deep learning for tabular data survey and benchmarks</summary>

<br>

Survey of deep learning for tabular data categorizing data transformations, specialized architectures, and regularization approaches with empirical comparisons.

```
  Authors   Borisov, V., Leemann, T., Sesler, K. et al.
  Venue     IEEE TNNLS
  Year      2022
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2003.06505">AutoGluon-Tabular: Robust and Accurate AutoML for Structured Data (2020)</a></b> Multi-layer stacking ensembles for tabular AutoML</summary>

<br>

Technical paper introducing multi-layer stacking ensembles for tabular AutoML that outperformed TPOT, H2O, and AutoWEKA across 50 benchmarks.

```
  Authors   Erickson, N., Mueller, J., Shirkov, A. et al.
  Venue     AutoML Workshop ICML 2020
  Year      2020
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2207.01848">TabPFN: A Transformer That Solves Small Tabular Classification Problems in a Second (2023)</a></b> In-context transformer for small tabular classification</summary>

<br>

In-context-learning transformer for tabular classification matching AutoML systems on small datasets with up to 5700x GPU speedups.

```
  Authors   Hollmann, N., Muller, S., Eggensperger, K. et al.
  Venue     ICLR 2023
  Year      2023
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2308.05566">AutoGluon-TimeSeries: AutoML for Probabilistic Time Series Forecasting (2023)</a></b> AutoML for probabilistic time series forecasting</summary>

<br>

Open-source AutoML library for probabilistic time-series forecasting combining statistical, ML, and deep learning models via ensembling on 29 benchmarks.

```
  Authors   Shchur, O., Turkmen, C., Erickson, N. et al.
  Venue     AutoML Conference 2023
  Year      2023
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2403.07815">Chronos: Learning the Language of Time Series (2024)</a></b> Pretrained foundation models for time series</summary>

<br>

Pretrained probabilistic time-series foundation models tokenizing values for T5-based transformers achieving strong zero-shot forecasting across 42 datasets.

```
  Authors   Ansari, A. F., Stella, L., Turkmen, C. et al.
  Venue     TMLR
  Year      2024
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2108.07258">On the Opportunities and Risks of Foundation Models (2021)</a></b> Foundational report defining foundation models</summary>

<br>

Stanford CRFM report defining foundation models and analyzing their capabilities, technical principles, applications, and societal impact.

```
  Authors   Bommasani, R., Hudson, D. A., Adeli, E. et al.
  Venue     Stanford CRFM Report
  Year      2021
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2403.14608">Parameter-Efficient Fine-Tuning for Large Models: A Comprehensive Survey (2024)</a></b> Comprehensive PEFT survey for large models</summary>

<br>

Survey of PEFT methods for LLMs and vision models covering algorithms, computational overhead, applications, and real-world system design.

```
  Authors   Han, Z., Gao, C., Liu, J. et al.
  Venue     arXiv preprint
  Year      2024
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2309.07864">The Rise and Potential of Large Language Model Based Agents: A Survey (2025)</a></b> LLM agents survey with brain-perception-action framework</summary>

<br>

Comprehensive survey on LLM-based agents presenting a brain-perception-action framework with applications across single-agent, multi-agent, and agent societies.

```
  Authors   Xi, Z., Chen, W., Guo, X. et al.
  Venue     Science China Info Sciences
  Year      2025
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2308.11432">A Survey on Large Language Model based Autonomous Agents (2024)</a></b> Unified framework survey on LLM autonomous agents</summary>

<br>

Unified framework survey on LLM-based autonomous agents across social science, natural science, and engineering with evaluation strategies.

```
  Authors   Wang, L., Ma, C., Feng, X. et al.
  Venue     Frontiers of Computer Science
  Year      2024
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2410.02958">AutoML-Agent: A Multi-Agent LLM Framework for Full-Pipeline AutoML (2025)</a></b> Multi-agent LLM framework for full-pipeline AutoML</summary>

<br>

Multi-agent LLM framework spanning data retrieval to deployment using retrieval-augmented planning, parallel specialized agents, and multi-stage verification.

```
  Authors   Trirat, P., Jeong, W., Hwang, S. J.
  Venue     ICML 2025
  Year      2025
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2310.03302">MLAgentBench: Evaluating Language Agents on Machine Learning Experimentation (2024)</a></b> Benchmark of 13 ML tasks evaluating LLM agents</summary>

<br>

Benchmark of 13 ML tasks evaluating LLM-driven agents across file I/O, code execution, and iterative ReAct-style experimentation.

```
  Authors   Huang, Q., Vora, J., Liang, P. et al.
  Venue     ICML 2024
  Year      2024
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2303.10158">Data-centric Artificial Intelligence: A Survey (2025)</a></b> Survey of data-centric AI across the data lifecycle</summary>

<br>

Survey of data-centric AI covering training data development, inference data development, and data maintenance with automation and collaboration views.

```
  Authors   Zha, D., Bhat, Z. P., Lai, K.-H. et al.
  Venue     ACM Computing Surveys
  Year      2025
```

</details>

<details><summary>📄 <b><a href="https://www.nature.com/articles/s41586-026-10265-5">Towards End-to-End Automation of AI Research (2026)</a></b> The AI Scientist published in Nature</summary>

<br>

Nature paper describing The AI Scientist system, which automates idea generation, experiments, paper writing and automated review, and shows paper quality rising as foundation models improve.

```
  Authors   Lu, C., Lu, C., Lange, R. T. et al.
  Venue     Nature
  Year      2026
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2410.07095">MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering (2025)</a></b> Kaggle-based benchmark for ML engineering agents</summary>

<br>

Benchmark of 75 Kaggle competitions for ML engineering agents; the reference setup in which AIDE with o1-preview reached a bronze medal in 17.3% of competitions.

```
  Authors   Chan, J. S., Chowdhury, N., Jaffe, O. et al.
  Venue     ICLR 2025
  Year      2025
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2306.08107">AutoML in the Age of Large Language Models: Current Challenges, Future Opportunities and Risks (2024)</a></b> Position paper on AutoML meeting large language models</summary>

<br>

Position paper on the two-way relationship between AutoML and LLMs, covering LLM-assisted AutoML, AutoML for LLMs and the associated risks.

```
  Authors   Tornede, A., Deng, D., Eimer, T. et al.
  Venue     TMLR
  Year      2024
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2506.13131">AlphaEvolve: A Coding Agent for Scientific and Algorithmic Discovery (2025)</a></b> Evolutionary coding agent for algorithm discovery</summary>

<br>

Google DeepMind report on an LLM-driven evolutionary coding agent that discovers and optimizes algorithms against automated evaluators.

```
  Authors   Novikov, A., Vu, N., Eisenberger, M. et al.
  Venue     Google DeepMind white paper
  Year      2025
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/1806.09055">DARTS: Differentiable Architecture Search (2019)</a></b> Gradient-based NAS that made search cheap</summary>

<br>

Introduces continuous relaxation of the architecture search space so that architectures can be optimized by gradient descent, cutting NAS cost by orders of magnitude.

```
  Authors   Liu, H., Simonyan, K., Yang, Y.
  Venue     ICLR 2019
  Year      2019
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/1603.06560">Hyperband: A Novel Bandit-Based Approach to Hyperparameter Optimization (2018)</a></b> Bandit-based early stopping for HPO</summary>

<br>

Bandit-based early-stopping method that allocates resources adaptively across random hyperparameter configurations.

```
  Authors   Li, L., Jamieson, K., DeSalvo, G. et al.
  Venue     JMLR
  Year      2018
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/1907.10902">Optuna: A Next-generation Hyperparameter Optimization Framework (2019)</a></b> Define-by-run HPO framework design paper</summary>

<br>

Describes define-by-run search spaces, efficient sampling and pruning, and a lightweight distributed architecture for hyperparameter optimization.

```
  Authors   Akiba, T., Sano, S., Yanase, T. et al.
  Venue     KDD 2019
  Year      2019
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2310.03714">DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines (2024)</a></b> Compiling LM pipelines with automatic prompt optimizers</summary>

<br>

Programming model that expresses LM pipelines as declarative modules and compiles them with optimizers that bootstrap demonstrations and tune prompts.

```
  Authors   Khattab, O., Singhvi, A., Maheshwari, P. et al.
  Venue     ICLR 2024
  Year      2024
```

</details>

<details><summary>📄 <b><a href="https://www.nature.com/articles/s41586-024-08328-6">Accurate Predictions on Small Data with a Tabular Foundation Model (2025)</a></b> TabPFN v2 in Nature, tabular foundation model</summary>

<br>

Nature paper introducing TabPFN v2, a tabular foundation model that matches strongly tuned ensembles on datasets up to 10,000 samples in seconds and supports fine-tuning and data generation.

```
  Authors   Hollmann, N., Muller, S., Purucker, L. et al.
  Venue     Nature
  Year      2025
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2507.19457">GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning (2026)</a></b> Reflective prompt evolution against reinforcement learning</summary>

<br>

Prompt optimizer that reflects on its own runs in natural language. Across six tasks it beats the GRPO reinforcement learning method by 6% on average while using up to 35x fewer rollouts.

```
  Authors   Agrawal, L. A., Tan, S., Soylu, D. et al.
  Venue     ICLR 2026 (Oral)
  Year      2026
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2602.12670">SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks (2026)</a></b> Measures what curated skills add to an agent</summary>

<br>

Benchmark of 87 tasks in 8 domains that runs agents with and without curated skills. Skills raise the average pass rate from 33.9% to 50.5%, and small focused skills beat exhaustive bundles.

```
  Authors   Li, X., Liu, Y., Chen, W. et al.
  Venue     NeurIPS 2026
  Year      2026
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2605.23904">SkillOpt: Executive Strategy for Self-Evolving Agent Skills (2026)</a></b> Training agent skills like model weights</summary>

<br>

Treats a skill document as the trainable state of a frozen agent, with bounded edits, a textual learning rate, and validation gates. Best or tied in all 52 model, benchmark, and harness combinations tested.

```
  Authors   Yang, Y., Gong, Z., Huang, W. et al.
  Venue     NeurIPS 2026
  Year      2026
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2507.05257">Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions (2026)</a></b> MemoryAgentBench, four core abilities of agent memory</summary>

<br>

Introduces MemoryAgentBench, which tests agents with memory on four abilities: accurate retrieval, test-time learning, long-range understanding, and selective forgetting.

```
  Authors   Hu, Y., Wang, Y., McAuley, J.
  Venue     ICLR 2026
  Year      2026
```

</details>

<details><summary>📄 <b><a href="https://arxiv.org/abs/2605.13986">TabPFN-3: Technical Report (2026)</a></b> Tabular foundation model at a million rows</summary>

<br>

Tabular foundation model pretrained only on synthetic data that scales to a million training rows. On TabArena one forward pass outperforms tuned and ensembled baselines.

```
  Authors   Grinsztajn, L., Flöge, K., Key, O. et al.
  Venue     arXiv
  Year      2026
```

</details>


**[⬆ Back to Contents](#contents)**

## Related Awesome Lists

*Complementary awesome lists covering adjacent ML / AI topics.*

<details><summary>🟢 🥇 <b><a href="https://github.com/josephmisiti/awesome-machine-learning">awesome-machine-learning</a></b> <code>⭐ 75.0K</code> <code>↗️ +101</code> <code>Other</code> ML frameworks and libraries organized by language</summary>

<br>

Curated list of ML frameworks, libraries, and software organized by language.

```
  Score     74/100
  Stars     ⭐ 75,043 (+101 last 28d, +9 last 7d)
  Activity  🟢 Dec 2026
  License   Other
  Tags      awesome · curated-list
```

</details>

<details><summary>🟢 🥈 <b><a href="https://github.com/EthicalML/awesome-production-machine-learning">awesome-production-machine-learning</a></b> <code>⭐ 21.2K</code> <code>↗️ +69</code> <code>MIT</code> Tools for deploying and scaling ML in production</summary>

<br>

Curated list of tools for deploying, monitoring, and scaling ML in production.

```
  Score     74/100
  Stars     ⭐ 21,197 (+69 last 28d, +23 last 7d)
  Activity  🟢 Dec 2026
  Release   📦 Dec 2026
  License   MIT
  Tags      mlops · awesome · data-mining · responsible-ai · ml-ops
```

</details>

<details><summary>🟢 🥉 <b><a href="https://github.com/steven2358/awesome-generative-ai">awesome-generative-ai</a></b> <code>⭐ 12.9K</code> <code>↗️ +55</code> <code>CC0-1.0</code> Modern generative AI projects and services curated</summary>

<br>

Curated list of modern generative AI projects and services.

```
  Score     73/100
  Stars     ⭐ 12,929 (+55 last 28d, +22 last 7d)
  Activity  🟢 Dec 2026
  License   CC0-1.0
  Tags      large-language-models · generative-ai · artificial-intelligence · awesome
```

</details>

<details><summary>🟢 <b>4</b> <b><a href="https://github.com/tensorchord/Awesome-LLMOps">Awesome-LLMOps</a></b> <code>⭐ 6.0K</code> <code>CC0-1.0</code> LLMOps tools for building and running LLM apps</summary>

<br>

Curated list of LLMOps tools covering serving, fine-tuning, orchestration, evaluation, observability and security.

```
  Score     69/100
  Stars     ⭐ 5,994 (+9 last 28d, +2 last 7d)
  Activity  🟢 Nov 2026
  License   CC0-1.0
  Tags      mlops · llmops · awesome-list
```

</details>

<details><summary>🟢 <b>5</b> <b><a href="https://github.com/kelvins/awesome-mlops">awesome-mlops</a></b> <code>⭐ 5.3K</code> <code>↗️ +13</code> MLOps tools organised by pipeline stage</summary>

<br>

Curated list of MLOps tools organised by pipeline stage.

```
  Score     61/100
  Stars     ⭐ 5,338 (+13 last 28d, +4 last 7d)
  Activity  🟢 Dec 2026
  License   -
  Tags      mlops · ml · awesome · machine-learning-engineering
```

</details>

<details><summary>🟡 <b>6</b> <b><a href="https://github.com/lukasmasuch/best-of-ml-python">best-of-ml-python</a></b> <code>⭐ 23.9K</code> <code>CC-BY-SA-4.0</code> Python ML libraries ranked by project quality</summary>

<br>

Ranked list of Python ML libraries scored on project quality across dozens of categories. **Quiet - minimal recent development.**

```
  Score     60/100
  Stars     ⭐ 23,893 (+8 last 28d, 0 last 7d)
  Activity  🟡 Oct 2026
  Release   📦 Nov 2025
  License   CC-BY-SA-4.0
  Tags      automl · ml · tensorflow · nlp · scikit-learn
```

</details>

---

<details><summary>🔴 💤 <i><a href="https://github.com/Hannibal046/Awesome-LLM">awesome-llm</a></i> <code>⭐ 27.6K</code> <code>CC0-1.0</code> LLM resources covering papers, tools, and applications</summary>

<br>

*Curated list of large language model resources covering papers, tools, and applications. **Kept as a reference index; see awesome-generative-ai for a maintained one.***

```
  Score     60/100
  Stars     ⭐ 27,576 (n/a)
  Activity  🔴 Jul 2025 - unmaintained 12+ months
  License   CC0-1.0
  Tags      large-language-models · nlp · awesome · curated-list
```

</details>

<details><summary>🔴 💤 <i><a href="https://github.com/ChristosChristofidis/awesome-deep-learning">awesome-deep-learning</a></i> <code>⭐ 29.3K</code> Deep learning tutorials, projects, and communities</summary>

<br>

*Curated list of deep learning tutorials, projects, and communities. **Kept as a reference index; see awesome-machine-learning for a maintained one.***

```
  Score     52/100
  Stars     ⭐ 29,319 (n/a)
  Activity  🔴 May 2025 - unmaintained 12+ months
  License   -
  Tags      neural-network · awesome
```

</details>


**[⬆ Back to Contents](#contents)**

## Research Notes by Topic

<details>
<summary><b>Surveys</b></summary>

- [Automated Machine Learning: Past, Present and Future](https://link.springer.com/article/10.1007/s10462-024-10726-1) - Comprehensive survey covering search spaces, search strategies, HPO, and NAS (2024, Artificial Intelligence Review).
- [AutoML: A Survey of the State-of-the-Art](https://arxiv.org/abs/1908.00709) - Foundational survey on NAS, HPO, and feature engineering that established the modern AutoML taxonomy.
- [Eight Years of AutoML: Categorisation, Review and Trends](https://link.springer.com/article/10.1007/s10115-023-01935-1) - Historical review tracing the evolution of AutoML through 2023 (Knowledge and Information Systems).
- [AutoML to Date and Beyond](https://dl.acm.org/doi/10.1145/3470918) - ACM Computing Surveys overview of open challenges and future directions in AutoML.
- [Advances in Neural Architecture Search](https://academic.oup.com/nsr/article/11/8/nwae282/7740455) - Survey of weight sharing, evaluation estimation, and efficient NAS paradigms (2024, National Science Review).

</details>

<details>
<summary><b>LLM and AutoML</b></summary>

- [AutoML-Agent: A Multi-Agent LLM Framework for Full-Pipeline AutoML](https://arxiv.org/abs/2410.02958) - Multi-agent framework outperforming single-agent approaches across 14 datasets (2025, ICML).
- [AutoML in the Age of Large Language Models](https://openreview.net/forum?id=cAthubStyG) - Analysis of how LLMs reshape AutoML and the symbiotic relationship between them.
- [CAAFE: Context-Aware Automated Feature Engineering](https://arxiv.org/abs/2305.03403) - LLM-powered feature generation improving ROC AUC across 14 datasets (2023, NeurIPS).
- [Large Language Model Agent for Hyper-Parameter Optimization](https://arxiv.org/abs/2402.01881) - Using LLM agents as hyperparameter optimizers via reasoning (2024).
- [LLMs as In-Context Meta-Learners for Model and Hyperparameter Selection](https://arxiv.org/abs/2510.26510) - Prompting LLMs with dataset metadata to recommend algorithms and hyperparameters (2025, NeurIPS).
- [OCTree: Optimized Feature Generation via LLMs with Decision Tree Reasoning](https://proceedings.neurips.cc/paper_files/paper/2024/file/a7ebe2e8d8cfd2fcec6cd77f9e6fd34d-Paper-Conference.pdf) - LLM-driven tabular feature generation guided by decision tree reasoning (2024, NeurIPS).

</details>

<details>
<summary><b>Foundation Models for Data</b></summary>

- [Accurate Predictions on Small Data with a Tabular Foundation Model](https://www.nature.com/articles/s41586-024-08328-6) - TabPFN v2 achieving 100% win rate against default XGBoost on small datasets (2024, Nature).
- [TabPFN-3: Technical Report](https://arxiv.org/abs/2605.13986) - One forward pass beating tuned and ensembled baselines on TabArena, scaling to a million training rows (2026).
- [TabPFN-2.5: Advancing the State of the Art](https://arxiv.org/abs/2511.08667) - Scaling to 50K data points with 87% win rate against XGBoost (2025).
- [TabM: Advancing Tabular Deep Learning with Parameter-Efficient Ensembling](https://proceedings.iclr.cc/paper_files/paper/2025/hash/c1ba41c694834aeef91ae161711d4939-Abstract-Conference.html) - BatchEnsemble-based MLP achieving top tabular deep learning performance (2025, ICLR).
- [TABULA-8B: Large Scale Transfer Learning for Tabular Data](https://arxiv.org/abs/2406.12031) - Fine-tuned Llama 3-8B on 2.1B table rows surpassing XGBoost and TabPFN in zero/few-shot settings (2024, NeurIPS).
- [LoCalPFN: Retrieval and Fine-Tuning for In-Context Tabular Models](https://proceedings.neurips.cc/paper_files/paper/2024/hash/c40daf14d7a6469e65116507c21faeb7-Abstract-Conference.html) - Combining retrieval with task-specific fine-tuning to establish new state-of-the-art on 95 OpenML datasets (2024, NeurIPS).
- [Mitra: Mixed Synthetic Priors for Tabular Foundation Models](https://arxiv.org/abs/2510.21204) - Outperforming TabPFNv2 and TabICL across classification and regression (2025, NeurIPS).
- [TabArena: A Living Benchmark for Tabular Data](https://arxiv.org/abs/2506.16791) - Continuously maintained tabular benchmark finding deep learning catches up with ensembling (2025, NeurIPS Spotlight).

</details>

<details>
<summary><b>Automated Prompt Optimization</b></summary>

- [GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning](https://arxiv.org/abs/2507.19457) - Natural-language reflection beating GRPO by 6% on average with up to 35x fewer rollouts (2026, ICLR Oral).
- [DSPy: Compiling Declarative Language Model Calls](https://arxiv.org/abs/2310.03714) - Programming framework where GPT-3.5 with DSPy outperforms expert prompts by up to 46% (2024, ICLR).
- [TextGrad: Automatic Differentiation via Text](https://arxiv.org/abs/2406.07496) - Backpropagating textual feedback to optimize compound AI systems (2024, Nature).
- [MIPRO: Multi-Stage LM Program Optimization](https://arxiv.org/abs/2406.11695) - Data-aware instruction generation using Bayesian Optimization for multi-stage pipelines (2024).
- [Trace is the Next AutoDiff](https://arxiv.org/abs/2406.16218) - Unified framework treating execution traces as gradients for prompt, HPO, and code optimization (2024, NeurIPS).

</details>

<details>
<summary><b>Neural Architecture Search</b></summary>

- [EvoPrompting: Language Models for Code-Level NAS](https://arxiv.org/abs/2302.14838) - LLMs as mutation operators for evolutionary NAS, outperforming human designs (2023, NeurIPS).
- [FunSearch: Mathematical Discoveries from Program Search](https://www.nature.com/articles/s41586-023-06924-6) - LLM-driven evolutionary program search discovering new mathematical constructions (2024, Nature).
- [RZ-NAS: Enhancing LLM-guided NAS via Reflective Zero-Cost Strategy](https://openreview.net/forum?id=9UExQpH078) - LLMs with training-free zero-cost metrics for efficient architecture search (2025, ICML).

</details>

<details>
<summary><b>Hyperparameter Optimization</b></summary>

- [The Road Less Scheduled](https://proceedings.neurips.cc/paper_files/paper/2024/hash/136b9a13861308c8948cd308ccd02658-Abstract-Conference.html) - Eliminates learning rate schedules entirely; won the MLCommons 2024 AlgoPerf Self-Tuning track (2024, NeurIPS Oral).
- [In-Context Freeze-Thaw Bayesian Optimization](https://arxiv.org/abs/2404.16795) - Transformer-based learning curve extrapolation 10-100x faster than deep GP surrogates (2024, ICML).

</details>

<details>
<summary><b>Agent Memory and Skills</b></summary>

- [SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks](https://arxiv.org/abs/2602.12670) - Curated skills raising the average pass rate from 33.9% to 50.5% across 87 tasks (2026, NeurIPS).
- [SkillOpt: Executive Strategy for Self-Evolving Agent Skills](https://arxiv.org/abs/2605.23904) - Training a skill document with bounded edits and validation gates while the model stays frozen (2026, NeurIPS).
- [Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions](https://arxiv.org/abs/2507.05257) - MemoryAgentBench, testing retrieval, test-time learning, long-range understanding, and selective forgetting (2026, ICLR).
- [SoK: Agentic Skills](https://arxiv.org/abs/2602.20867) - Seven design patterns for how skills are packaged, executed, and distributed (2026).

</details>

<details>
<summary><b>Automated Data Science Agents</b></summary>

- [Towards End-to-End Automation of AI Research](https://www.nature.com/articles/s41586-026-10265-5) - The AI Scientist in Nature, automating ideas, experiments, writing, and review (2026, Nature).
- [The AI Scientist: Fully Automated Scientific Discovery](https://arxiv.org/abs/2408.06292) - First system automating the full research lifecycle from ideation to paper writing (2024, Sakana AI).
- [Data Interpreter: An LLM Agent for Data Science](https://arxiv.org/abs/2402.18679) - Hierarchical graph modeling achieving 0.95 on ML tasks, up from 0.86 baseline (2025, ACL Findings).
- [AIDE: AI-Driven Exploration in the Space of Code](https://arxiv.org/abs/2502.13138) - Tree-search ML agent outperforming 50% of human Kaggle competitors (2025).
- [OpenHands: An Open Platform for AI Software Developers](https://arxiv.org/abs/2407.16741) - Open platform achieving 53% on SWE-Bench Verified (2024).
- [DS-Agent: Automated Data Science by Empowering LLMs with Case-Based Reasoning](https://arxiv.org/abs/2402.17453) - LLM agents with case-based reasoning from Kaggle expert knowledge for automated ML model building (2024, ICML).
- [MLR-Bench: Evaluating AI Agents on Open-Ended ML Research](https://arxiv.org/abs/2505.19955) - 201 research tasks revealing agents fabricate experimental results in ~80% of cases (2025, NeurIPS).

</details>

<details>
<summary><b>AutoML Benchmarks</b></summary>

- [AMLB: An AutoML Benchmark](https://arxiv.org/abs/2207.12560) - Standard evaluation framework comparing 9 AutoML systems across 104 tasks (2024, JMLR).
- [MLE-bench: Evaluating ML Agents on ML Engineering](https://arxiv.org/abs/2410.07095) - 75 Kaggle competitions as benchmark for ML engineering agents (2024, OpenAI).
- [MLAgentBench: Evaluating Language Agents on ML Experimentation](https://arxiv.org/abs/2310.03302) - 13 ML tasks revealing long-term planning as key challenge for agents (2024, ICML).
- [MLGym: A New Framework for ML Research Agents](https://arxiv.org/abs/2502.14499) - First Gym environment showing agents find hyperparameters but struggle with novel hypotheses (2025, Meta).

</details>

<details>
<summary><b>Meta-Learning</b></summary>

- [SML-AutoML: A Smart Meta-Learning AutoML Framework](https://www.oajaiml.com/uploads/archivepdf/134544176.pdf) - Integrating meta-learning from past pipeline performance for 5%+ improvement over baselines (2024).
- [PriorBand: Practical HPO in the Age of Deep Learning](https://arxiv.org/abs/2306.12370) - Using expert beliefs and cheap proxy tasks for efficient optimization in 10 training runs (2023, NeurIPS).

</details>

**[⬆ Back to Contents](#contents)**

## Books and Courses

- [Automated Machine Learning (Springer)](https://www.automl.org/book/) - The definitive AutoML textbook by Hutter, Kotthoff, and Vanschoren covering methods, systems, and challenges.
- [MIT EfficientML.ai](https://hanlab.mit.edu/course) - Course on efficient ML and neural architecture search by Song Han at MIT.
- [AutoML.org](https://www.automl.org/) - Research portal and resources from the AutoML group at University of Freiburg and Leibniz University Hannover.

**[⬆ Back to Contents](#contents)**

## Conferences and Communities

- [AutoML Conference](https://automl.cc/) - Annual conference dedicated to AutoML research.
- [OpenML](https://www.openml.org/) - Open science platform for sharing ML experiments, datasets, tasks, and flows.
- [Hugging Face Papers](https://huggingface.co/papers) - Daily-curated ML papers with linked models, datasets, and demos. Successor to Papers With Code.
- [MLE-Bench Leaderboard](https://github.com/openai/mle-bench#leaderboard) - Public leaderboard for ML engineering agents competing on Kaggle tasks.

**[⬆ Back to Contents](#contents)**

## Contributing

Contributions welcome! Read the [contributing guidelines](CONTRIBUTING.md) first.
