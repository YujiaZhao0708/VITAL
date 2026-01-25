# VITAL Benchmark
### Toward Trustworthy Interaction Understanding in Mixed Traffic  
**A Difficulty-Aware and Causal-Consistent Benchmark for Vision-Language Models**

[![Paper](https://img.shields.io/badge/Paper-TITS%202025-blue)](#)
[![Status](https://img.shields.io/badge/Status-Release%20upon%20acceptance%2Fpublication-orange)](#status)
[![Task](https://img.shields.io/badge/Task-Structured%20Causal%20Schema%20Prediction-purple)](#task)

> **VITAL** (Vision-Language Interaction Trustworthiness Assessment with Leveled Difficulty) evaluates **planning-relevant trustworthiness** of VLMs in **mixed-traffic VRU interactions** via **structured causal interaction schemas**, **difficulty stratification (L1–L4)**, **hierarchical failure taxonomy (F1–F8)**, and a **causal-consistency probing ladder (C0/C1/C2)**. :contentReference[oaicite:3]{index=3}

---

## 🔥 News
- **Code + processed annotations + scenario configs** will be released **upon acceptance / publication**. :contentReference[oaicite:4]{index=4}
- Project page: `https://github.com/YujiaZhao0708/VITAL` :contentReference[oaicite:5]{index=5}

---

## Status
🚧 **Release upon acceptance / publication**

---

## Table of Contents
- [Overview](#overview)
- [VITAL-8K Dataset](#vital-8k-dataset)
- [Task](#task)
- [Difficulty Stratification (L1–L4)](#difficulty-stratification-l1l4)
- [Failure Taxonomy (F1–F8)](#failure-taxonomy-f1f8)
- [Causal Consistency Probing (C0/C1/C2)](#causal-consistency-probing-c0c1c2)
- [What will be released](#what-will-be-released)
- [License](#license)
- [Contact](#contact)
- [Citation](#citation)

---

## Overview
Current benchmarks can produce an **average-score illusion**: models may look strong on aggregate while failing in **long-tail, safety-critical** cases. VITAL addresses this by shifting evaluation from surface metrics to **evidence-grounded causal reasoning** with built-in diagnosis tools. :contentReference[oaicite:6]{index=6}

<p align="center">
  <!-- Recommended: add paper figures here -->
  <!-- <img src="assets/fig1.png" width="85%"> -->
  <!-- <br>Fig. 1: From average accuracy to causal trustworthiness. -->
</p>

---

## VITAL-8K Dataset
**VITAL-8K** contains **8,720 ego-centric mixed-traffic VRU interaction instances**, annotated under a **tiered consensus protocol** to support **schema-level** evaluation. :contentReference[oaicite:7]{index=7} :contentReference[oaicite:8]{index=8}  
All samples are derived from **publicly accessible sources** (e.g., DADA, CycleCrash, CAP) plus additional collected videos; we will release a **full sample manifest** and **reproducible preprocessing scripts** to reconstruct evaluation clips from original sources. :contentReference[oaicite:9]{index=9}

---

## Task
We cast trustworthy interaction understanding as a **structured prediction** problem.  
Given an ego-centric video sequence **V**, the model predicts a **causal interaction schema**:

\[
\hat{S}=\langle E_{onset}, C_{chain}, T_{order}, O_{crit}, A_{social}\rangle
\]

- **Eonset**: onset time + onset event  
- **Cchain**: causal evolution chain  
- **Torder**: chronological validity over causal elements  
- **Ocrit**: terminal safety-critical outcome  
- **Asocial**: social context / implied intent  

This design forces models to commit to **explicit causal hypotheses** rather than only fluent free-form description. :contentReference[oaicite:10]{index=10}

---

## Difficulty Stratification (L1–L4)
To reveal long-tail robustness gaps, VITAL assigns each instance a composite difficulty score **Dscore** that decomposes difficulty into three axes:
- **Evidence observability** (perceptual ambiguity)
- **Causal reasoning depth**
- **Behavioral uncertainty**  
and stratifies samples into four levels via quartiles (**L1–L4**). :contentReference[oaicite:11]{index=11} :contentReference[oaicite:12]{index=12}

**Level definitions** (paper-aligned):
- **L1 (Basic)**: low ambiguity, short causal chains, limited variability  
- **L2 (Standard)**: typical urban interactions, moderate observability  
- **L3 (Complex)**: dominated by at least one hard factor (low observability / multi-step causal reasoning / frequent mode switching)  
- **L4 (Extreme)**: jointly low observability + deep causal structure + high uncertainty; stress-test for brittle reasoning and hallucinated causal attributions :contentReference[oaicite:13]{index=13}

---

## Failure Taxonomy (F1–F8)
To diagnose root causes beyond accuracy, VITAL defines a **three-tier failure taxonomy**:
- **Tier 1**: temporal & structural deviations  
- **Tier 2**: semantic hallucinations & causal fabrication  
- **Tier 3**: safety-critical misinterpretations :contentReference[oaicite:14]{index=14}

Failures (F1–F8) include (examples):
- **F1** onset blindness (temporal lag)
- **F2** chain collapse (reasoning shallowness)
- **F3** chain fabrication (structural hallucination)
- **F4** order inversion (causal reversal)
- **F5** causal gap (connectivity failure)
- **F6** criticality misclassification
- **F7** awareness inversion (theory-of-mind failure)
- **F8** narrative hallucination (attribute error) :contentReference[oaicite:15]{index=15}

---

## Causal Consistency Probing (C0/C1/C2)
Beyond “what errors occur”, VITAL probes **why** they occur using a **three-level constraint ladder** inspired by a hierarchy of causation:
- **C0: Free generation**
- **C1: Structural conditioning** — enforces causal flow *Eonset → Cchain → Ocrit*, discouraging premature outcome guessing; targets structural deviations like chain collapse / order inversion :contentReference[oaicite:16]{index=16}
- **C2: Evidence grounding** — requires semantic assertions be supported by observable evidence; otherwise output `Unknown` (counter-hallucination), directly targeting fabrication & narrative hallucination :contentReference[oaicite:17]{index=17}

---

## What will be released
Upon acceptance/publication, we will release:
- **Evaluation code** for structured causal schema prediction
- **Processed annotations** + **benchmark splits** + **scenario configuration files**
- **Preprocessing scripts** and **clip reproduction manifest**
- **Baselines** and **inference wrappers** for evaluated VLMs :contentReference[oaicite:18]{index=18} :contentReference[oaicite:19]{index=19}

---

## License
TBD (will be clarified upon release).

---

## Contact
For questions / collaborations, please open an issue or contact the authors.

---

## Citation
If you find this work useful, please cite:
```bibtex
@article{zhao2025vital,
  title={Toward Trustworthy Interaction Understanding in Mixed Traffic: A Difficulty-Aware and Causal-Consistent Benchmark for Vision-Language Models},
  author={...},
  journal={IEEE Transactions on Intelligent Transportation Systems},
  year={2025}
}
