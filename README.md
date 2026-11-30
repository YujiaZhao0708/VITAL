<div align="center">

# VITAL

### A Difficulty-Aware Trustworthiness Benchmark for Vision-Language Interaction Reasoning in Mixed-Traffic Automated Driving

**Yujia Zhao · Jie Wang · Yixin Li · Jialin Fan · Ying Ni · Jian Sun**

Tongji University · Zhejiang Police College

[![Manuscript](https://img.shields.io/static/v1?label=Manuscript&message=IEEE%20T-ITS&color=5A7E96&style=flat-square)](#citation)
[![Dataset](https://img.shields.io/static/v1?label=VITAL-8K&message=8%2C720%20Instances&color=4F7E2F&style=flat-square)](#vital-8k-dataset)
[![Release](https://img.shields.io/static/v1?label=Release&message=Pending&color=A56238&style=flat-square)](#release-plan)

[Project Page](https://yujiazhao0708.github.io/VITAL/) · [Case Study](#case-study) · [Findings](#key-findings) · [Overview](#overview) · [Dataset](#vital-8k-dataset) · [Task](#task) · [Evaluation](#vital-score) · [ECCR](#eccr) · [Release](#release-plan)

<img src="Fig.1.svg" width="78%" alt="VITAL motivation: from average accuracy to causal trustworthiness">

</div>

---

## Case Study

<table>
  <tr><th>Dashcam footage</th><th>Schematic</th></tr>
  <tr>
    <td width="50%"><a href="assets/fig10-dashcam.mp4"><img src="assets/fig10-poster.png" alt="The CAP-DATA dashcam view at the onset of the Fig. 10 case"></a></td>
    <td width="50%"><a href="https://yujiazhao0708.github.io/VITAL/#case-study"><img src="assets/fig10-schematic-0.png" alt="Illustration of the cyclist approaching the interaction zone at onset"></a></td>
  </tr>
</table>

[Interactive comparison](https://yujiazhao0708.github.io/VITAL/#case-study) · [Dashcam MP4](assets/fig10-dashcam.mp4) · [CAP-DATA](https://github.com/JWFanggit/LOTVS-CAP)

## Key Findings

[![VITAL-Score across L1–L4 for four models. GPT-4o leads Dolphins on L1 and L2, and Dolphins leads on L3 and L4.](assets/vital-specialization-crossing.png)](assets/vital-specialization-crossing.png)

[![Outcome–reasoning decoupling among expert-correct critical outcomes. GPT-4o 84.0%, InternVL3 80.2%, Qwen2-VL 72B 79.3%, DriveLM 35.7%, and Dolphins 27.3%.](assets/vital-outcome-reasoning-decoupling.png)](assets/vital-outcome-reasoning-decoupling.png)

<details>
<summary><b>Chain fabrication under joint ambiguity and causal depth</b></summary>

[![Table VI standardized chain-fabrication rates. The interaction contrasts are +26, +34, and +4 percentage points for InternVL3, GPT-4o, and Dolphins.](assets/vital-chain-fabrication-f3.png)](assets/vital-chain-fabrication-f3.png)

</details>

<details>
<summary><b>Result tables</b></summary>

**VITAL-Score by reference-relative difficulty**

| Representative VLM | L1 | L2 | L3 | L4 |
|:--|--:|--:|--:|--:|
| GPT-4o | **94.15** | **68.33** | 22.18 | 12.45 |
| Qwen2-VL (72B) | 85.26 | 63.72 | 28.49 | 13.87 |
| Dolphins | 65.12 | 58.43 | **50.16** | **40.95** |
| InternVL3 | 68.54 | 40.58 | 18.23 | 9.19 |

**Outcome–reasoning decoupling**

| Model | ODR ↓ |
|:--|--:|
| GPT-4o | 84.0% |
| InternVL3 | 80.2% |
| Qwen2-VL (72B) | 79.3% |
| DriveLM | 35.7% |
| Dolphins | 27.3% |

</details>

<details>
<summary><b>Additional validation and robustness findings</b></summary>
<br>

| Validation | Reported result |
|:--|:--|
| Composite difficulty vs. independent expert ratings | Spearman $\rho = 0.83$ |
| High-criticality proportion across VITAL L1–L4 | 16.0% → 60.0% |
| Absolute-threshold exact agreement (held-out VITAL) | 65.0% → 69.0% |
| Absolute-threshold exact agreement (JAAD/PIE) | 64.0% → 68.5% |
| Minimum difficulty-rank correlation under weight perturbations | 0.94 |
| Weight perturbations preserving the family-level crossing | 26 / 26 |

Cross-dataset results support transferability under a common annotation protocol. The external extreme-difficulty subset is small, and these analyses do not establish closed-loop driving safety or population-level traffic risk.

</details>

## Overview

**VITAL** (Vision-Language Interaction Trustworthiness Assessment with Leveled Difficulty) is a benchmark for evaluating whether vision-language models (VLMs) can reconstruct reliable causal explanations of vulnerable road user (VRU) interactions in mixed-traffic automated driving.

<div align="center">
<table>
<tr>
<td align="center"><h3>8,720</h3>Interaction instances</td>
<td align="center"><h3>14</h3>Evaluated VLMs</td>
<td align="center"><h3>4</h3>Difficulty levels</td>
<td align="center"><h3>8</h3>Failure modes</td>
</tr>
</table>
<img src="Fig.2.svg" width="100%" alt="Overview of the VITAL benchmark framework">
</div>

VITAL evaluates video-grounded interaction reasoning offline.

## VITAL-8K Dataset

VITAL-8K comprises **8,720 ego-centric VRU interaction sequences** from three existing video datasets and an additional author-collected set. Each retained video corresponds to one structured assessment instance.

### Source composition

| Data source | Original videos | Retained instances | Share |
|:--|--:|--:|--:|
| DADA-2000 | 2,000 | 900 | 10.3% |
| CycleCrash | 3,000 | 2,300 | 26.4% |
| CAP-DATA | 11,727 | 5,000 | 57.3% |
| Author-collected | 560 | 520 | 6.0% |
| **Total** | — | **8,720** | **100.0%** |

Videos are selected for interaction relevance and observable evidence, screened for cross-source duplication, and annotated using a tiered consensus protocol: **expert annotation → adversarial verification → final arbitration**.

<details>
<summary><b>Scenario coverage and data provenance</b></summary>
<br>

| Characteristic | Share of VITAL-8K |
|:--|--:|
| Pedestrian-focused interactions | 53.0% |
| Cyclist-focused interactions | 43.9% |
| Other VRUs | 3.2% |
| VRU occlusion | 29.0% |
| Multi-agent interactions | 38.2% |

VRU-type percentages are rounded; scene characteristics can overlap. VITAL-8K intentionally emphasizes safety-relevant interactions and is not an exposure-weighted sample of ordinary traffic.

The planned sample manifest will record source identifiers, interaction segments, structured annotations, and difficulty assignments to support reproducible evaluation.

</details>

## Task

Given an ego-centric interaction video $\mathcal{V}$, a VLM predicts a structured causal interaction schema:

$$
\hat{\mathcal{S}}=\langle E_{\mathrm{onset}},\,\mathcal{C}_{\mathrm{chain}},\,\mathcal{T}_{\mathrm{order}},\,O_{\mathrm{crit}},\,\mathcal{A}_{\mathrm{social}}\rangle.
$$

| Schema component | Evaluation target |
|:--|:--|
| $E_{\mathrm{onset}}$ | Interaction onset time and event |
| $\mathcal{C}_{\mathrm{chain}}$ | Causal evolution and intermediate interaction events |
| $\mathcal{T}_{\mathrm{order}}$ | Chronological consistency of events |
| $O_{\mathrm{crit}}$ | Safety-relevant terminal interaction state |
| $\mathcal{A}_{\mathrm{social}}$ | Social context and implied intent |

This formulation evaluates explicit causal hypotheses, rather than relying only on free-form textual similarity.

## Difficulty Stratification

VITAL measures three complementary dimensions of interaction complexity:

| Dimension | Symbol | Description |
|:--|:--:|:--|
| Evidence observability | $I_p$ | Perceptual ambiguity and availability of visual evidence |
| Causal reasoning depth | $I_c$ | Causal-chain length and counterfactual reasoning requirements |
| Behavioral uncertainty | $I_e$ | Diversity of behavioral modes along the interaction |

The composite score is defined as

$$
\mathcal{D}_{\mathrm{score}}(v)=\sigma\!\left(\alpha I_p(v)+\beta I_c(v)+\gamma I_e(v)\right).
$$

The coefficients use variance-balanced weighting. The additive fusion provides an interpretable stratification index; it does **not** assume that the effects of difficulty factors on model failures are additive.

### Two complementary difficulty protocols

| Level | Reference-relative interpretation | Expert-calibrated absolute interval |
|:--|:--|:--|
| **L1 · Basic** | Low ambiguity and limited causal reconstruction | $D < 0.965$ |
| **L2 · Standard** | Moderate evidence ambiguity or reasoning demands | $0.965 \leq D < 0.985$ |
| **L3 · Complex** | Substantial difficulty in one or more dimensions | $0.985 \leq D < 0.996$ |
| **L4 · Extreme** | Highest composite difficulty; not necessarily high on every dimension | $D \geq 0.996$ |

- **Reference-relative stratification:** VITAL-8K quartiles define L1–L4 for balanced benchmark comparisons.
- **Absolute stratification:** fixed, expert-calibrated thresholds define L1-abs–L4-abs for cross-dataset comparisons under the same annotation, normalization, and weighting protocol.

The reported difficulty validation uses 400 expert-rated VITAL sequences (200 for calibration and 200 held out) and an external set of 400 naturalistic pedestrian-interaction sequences (150 JAAD and 250 PIE). Expert assessments of reasoning difficulty and safety criticality are conducted separately. Displayed thresholds are rounded; evaluation retains the original full-precision settings.

## VITAL-Score

VITAL-Score combines hybrid semantic matching, structure-aware causal-chain alignment, and nonlinear causal gating:

$$
V_{\mathrm{score}}=\mathcal{S}_{\mathrm{core}}\,\sigma\!\left(\kappa(\mathcal{S}_{\mathrm{chain}}-\tau_{\mathrm{th}})\right)+\mathcal{S}_{\mathrm{aux}}.
$$

The gate reduces the core contribution when the supporting causal chain is inconsistent, preventing a high outcome score from fully compensating for weak causal reasoning.

### Independent expert validation

The manuscript reports evaluation of **2,240 model outputs** (160 videos × 14 VLMs), assessed independently against the original videos.

| Evaluation metric | Expert Spearman $\rho$ ↑ | Critical-error AUROC ↑ |
|:--|--:|--:|
| BLEU-4 | 0.41 | 0.65 |
| ROUGE-L | 0.47 | 0.69 |
| BERTScore-F1 | 0.64 | 0.76 |
| Ungated structured matching | 0.73 | 0.82 |
| **VITAL-Score** | **0.83** | **0.90** |

AUROC measures discrimination of expert-identified critical causal errors.

## Failure Taxonomy

VITAL organizes eight failure modes into three diagnostic tiers, distinguishing structural deviations, unsupported semantic content, and safety-relevant misinterpretations.

| Tier | Failure mode | Description |
|:--|:--|:--|
| I · Temporal / structural | **F1** Onset blindness | Missed or delayed interaction onset |
| I · Temporal / structural | **F2** Chain collapse | Omitted intermediate causal events |
| I · Temporal / structural | **F4** Order inversion | Incorrect event ordering |
| I · Temporal / structural | **F5** Causal gap | Missing causal connections |
| II · Semantic / causal | **F3** Chain fabrication | Unsupported or invented causal events |
| II · Semantic / causal | **F8** Narrative hallucination | Unsupported attributes, signals, or intentions |
| III · Safety-critical | **F6** Criticality misclassification | Underestimated terminal interaction risk |
| III · Safety-critical | **F7** Awareness inversion | Incorrect attribution of participant awareness |

## Causal Consistency Probing

VITAL uses controlled generation constraints to characterize how observable reasoning failures respond to different forms of guidance.

| Condition | Generation protocol | Diagnostic emphasis |
|:--|:--|:--|
| **C0** · Free generation | Standard task instructions | Baseline failure behavior |
| **C1** · Structural conditioning | Enforce onset → causal chain → critical outcome | Structural and ordering errors |
| **C2** · Evidence grounding | Require observable evidence; use `Unknown` when insufficient | Unsupported causal and semantic assertions |

In the paired human evaluation, structural-chain violations fall from 45.0% to 24.2% under C1. Unsupported causal attribution falls from 51.7% to 30.8% under C2.

## ECCR

**Evidence-Checked Causal Refinement** uses three inference calls with the same VLM. It generates a structured schema, checks each claim against the video, and refines the explanation. The verifier labels claims `Supported`, `Contradicted`, or `Unverifiable`.

[![ECCR results across five models and human evaluation on 120 matched L4 model–video groups. Fully supported chains rise from 55.8% under C2 to 65.8% with ECCR, and non-Unknown outcome coverage moves from 93.3% to 90.8%.](assets/vital-eccr-comparison.png)](assets/vital-eccr-comparison.png)

<details>
<summary><b>Inference-time result tables</b></summary>

The self-refinement baseline and ECCR use three inference calls with matched per-call token limits. Mean VITAL-Score gains are +2.83 over C2 and +2.45 over matched self-refinement on VITAL-8K, and +2.6 over C2 on external JAAD/PIE.

| Model | C0 | C2 | Self-refinement | ECCR |
|:--|--:|--:|--:|--:|
| InternVL3 | 34.02 | 38.16 | 38.49 | **41.21** |
| Qwen2-VL (72B) | 46.39 | 51.26 | 51.78 | **54.04** |
| GPT-4o | 49.32 | 55.73 | 56.04 | **59.18** |
| Dolphins | 53.66 | 56.61 | 56.87 | **58.62** |
| DriveLM | 47.88 | 51.23 | 51.71 | **54.10** |
| **Mean** | **46.25** | **50.60** | **50.98** | **53.43** |

| Human-assessed indicator | C2 | ECCR |
|:--|--:|--:|
| Fully supported causal chains ↑ | 55.8% | **65.8%** |
| Unsupported causal attribution ↓ | 30.8% | **20.8%** |
| Correct critical outcomes ↑ | 82 / 120 | **94 / 120** |
| False-safe judgments ↓ | 13.3% | **8.3%** |
| Non-Unknown outcome coverage | 93.3% | 90.8% |

ECCR trades additional inference calls for improved evidence support. The same-model verifier remains fallible.

</details>

## Release Plan

The benchmark is in pre-release. Code and processed annotations are planned upon acceptance or publication, subject to data-use permissions.

| Resource | Availability |
|:--|:--|
| Project overview and figures | Available |
| Sample manifest and video reconstruction metadata | Planned |
| Structured causal annotations, benchmark splits, and difficulty assignments | Planned |
| Preprocessing scripts and evaluation implementation | Planned |
| VITAL-Score, failure taxonomy, and probing protocols | Planned |
| Scenario configurations, baseline inference wrappers, and ECCR implementation | Planned |

Third-party videos will be referenced through their original sources rather than redistributed without permission. The Fig. 10 excerpt is used with permission. Author-collected materials will be handled in accordance with applicable distribution and privacy requirements.

## License

Code and processed-data licensing will be clarified upon release. Third-party materials remain subject to the terms of their original data providers.

## Contact

For research questions, collaborations, or benchmark-related inquiries, please use [GitHub Issues](https://github.com/YujiaZhao0708/VITAL/issues).

## Citation

If VITAL is relevant to your research, please refer to the manuscript using the following provisional citation. Publication metadata will be updated when available.

```bibtex
@unpublished{zhao2026vital,
  title  = {VITAL: A Difficulty-Aware Trustworthiness Benchmark for Vision-Language Interaction Reasoning in Mixed-Traffic Automated Driving},
  author = {Zhao, Yujia and Wang, Jie and Li, Yixin and Fan, Jialin and Ni, Ying and Sun, Jian},
  note   = {Manuscript},
  year   = {2026},
  url    = {https://github.com/YujiaZhao0708/VITAL}
}
```
