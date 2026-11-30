<div align="center">

# VITAL

### A Difficulty-Aware Trustworthiness Benchmark for Vision-Language Interaction Reasoning in Mixed-Traffic Automated Driving

**Yujia Zhao · Jie Wang · Yixin Li · Jialin Fan · Ying Ni · Jian Sun**

Tongji University · Zhejiang Police College

[![Manuscript](https://img.shields.io/static/v1?label=Manuscript&message=IEEE%20T-ITS&color=3478D4&style=flat-square)](#citation)
[![Dataset](https://img.shields.io/static/v1?label=VITAL-8K&message=8%2C720%20Instances&color=3478D4&style=flat-square)](#vital-8k-dataset)
[![Models](https://img.shields.io/static/v1?label=VLMs&message=14%20Models&color=64748B&style=flat-square)](#key-findings)
[![Difficulty](https://img.shields.io/static/v1?label=Difficulty&message=L1-L4&color=64748B&style=flat-square)](#difficulty-stratification)
[![Release](https://img.shields.io/static/v1?label=Release&message=Pending&color=C48A36&style=flat-square)](#release-plan)

**From surface-level accuracy to evidence-grounded causal trustworthiness.**

[Overview](#overview) · [Dataset](#vital-8k-dataset) · [Task](#task) · [Evaluation](#vital-score) · [Findings](#key-findings) · [ECCR](#eccr) · [Release](#release-plan)

<img src="Fig.1.svg" width="88%" alt="VITAL motivation: from average accuracy to causal trustworthiness">

<sub>From average-score evaluation to difficulty-aware, evidence-grounded diagnosis.</sub>

</div>

---

## Overview

**VITAL** (Vision-Language Interaction Trustworthiness Assessment with Leveled Difficulty) is a benchmark for evaluating whether vision-language models (VLMs) can reconstruct reliable causal explanations of vulnerable road user (VRU) interactions in mixed-traffic automated driving.

Existing evaluations can conceal an **average-score illusion**: a model may produce a correct outcome or a well-formed response while failing to reconstruct the underlying interaction process. VITAL addresses this gap through structured prediction, difficulty-conditioned evaluation, fine-grained failure diagnosis, and diagnostic-driven reasoning refinement.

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
<br>
<sub>VITAL framework: structured interaction schemas, quantitative difficulty stratification, hierarchical failure taxonomy, and causal-consistency probing.</sub>
</div>

VITAL is designed for **video-grounded interaction reasoning**, rather than closed-loop vehicle control or direct certification of driving safety.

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
| Urban road environment | 73.7% |
| Low-illumination conditions | 19.7% |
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

<sub>Reported manuscript results. AUROC measures discrimination of expert-identified critical causal errors.</sub>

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

In the reported paired human evaluation, C1 reduces structural-chain violations from 45.0% to 24.2%; C2 further reduces unsupported causal attribution from 51.7% to 30.8%. These conditions characterize output-level responses rather than directly identifying internal neural causal mechanisms.

## Key Findings

Selected results from the revised manuscript highlight three complementary patterns.

### 1. Difficulty-dependent specialization crossing

General-purpose models perform strongly on routine interactions, whereas driving-specialized models can be more resilient in challenging causal-reasoning regimes.

| Representative VLM | L1 | L2 | L3 | L4 |
|:--|--:|--:|--:|--:|
| GPT-4o | **94.15** | **68.33** | 22.18 | 12.45 |
| Qwen2-VL (72B) | 85.26 | 63.72 | 28.49 | 13.87 |
| Dolphins | 65.12 | 58.43 | **50.16** | **40.95** |
| InternVL3 | 68.54 | 40.58 | 18.23 | 9.19 |

<sub>VITAL-Score on the reference-relative difficulty levels. Best scores among these four models are bold.</sub>

### 2. Joint ambiguity–causal-depth amplification

When perceptual ambiguity and causal depth are simultaneously high, representative general-purpose models exhibit a stronger descriptive joint increase in chain-fabrication rates than Dolphins.

| Model | Joint high-difficulty F3 rate | Interaction contrast |
|:--|--:|--:|
| InternVL3 | 84.0% | +26 pp |
| GPT-4o | 83.0% | +34 pp |
| Dolphins | 18.0% | +4 pp |

The interaction contrast is measured on the probability scale; it describes an observed association and is not a direct identification of the model's internal reasoning mechanism.

### 3. Outcome–reasoning decoupling

A correct terminal-state prediction does not guarantee a supported causal explanation. Among expert-correct outcomes, the reported **outcome–reasoning decoupling rate (ODR)** is:

| Model | ODR ↓ |
|:--|--:|
| GPT-4o | 84.0% |
| InternVL3 | 80.2% |
| Qwen2-VL (72B) | 79.3% |
| DriveLM | 35.7% |
| Dolphins | 27.3% |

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

## ECCR

**Evidence-Checked Causal Refinement (ECCR)** translates VITAL's failure diagnosis into a training-free inference-time refinement procedure. It uses the same VLM backbone for three calls without accessing benchmark reference annotations at inference time.

<div align="center">
<table>
<tr>
<td align="center" width="30%"><b>01 · Generate</b><br>Produce a structured causal schema under C1.</td>
<td align="center" width="5%">→</td>
<td align="center" width="30%"><b>02 · Verify</b><br>Audit claims against visual evidence and temporal consistency.</td>
<td align="center" width="5%">→</td>
<td align="center" width="30%"><b>03 · Refine</b><br>Preserve supported claims; correct or abstain on unsupported details.</td>
</tr>
</table>
</div>

Claim-level verification assigns one of three states: `Supported`, `Contradicted`, or `Unverifiable`. Unlike single-pass C2, ECCR explicitly uses these verification states for targeted correction.

### Inference-time comparison

| Model | C0 | C2 | Self-refinement | ECCR |
|:--|--:|--:|--:|--:|
| InternVL3 | 34.02 | 38.16 | 38.49 | **41.21** |
| Qwen2-VL (72B) | 46.39 | 51.26 | 51.78 | **54.04** |
| GPT-4o | 49.32 | 55.73 | 56.04 | **59.18** |
| Dolphins | 53.66 | 56.61 | 56.87 | **58.62** |
| DriveLM | 47.88 | 51.23 | 51.71 | **54.10** |
| **Mean** | **46.25** | **50.60** | **50.98** | **53.43** |

<sub>Reported VITAL-Score comparison. The self-refinement baseline and ECCR use three inference calls with matched per-call token limits.</sub>

**Mean gains:** +2.83 points over C2, +2.45 over matched self-refinement, and +2.6 over C2 on the external JAAD/PIE evaluation.

On 120 matched extreme-difficulty model–video groups, the manuscript reports the following human-assessed changes from C2 to ECCR:

| Human-assessed indicator | C2 | ECCR |
|:--|--:|--:|
| Fully supported causal chains ↑ | 55.8% | **65.8%** |
| Unsupported causal attribution ↓ | 30.8% | **20.8%** |
| Correct critical outcomes ↑ | 82 / 120 | **94 / 120** |
| False-safe judgments ↓ | 13.3% | **8.3%** |
| Non-Unknown outcome coverage | 93.3% | 90.8% |

ECCR trades additional inference calls for improved evidence support. Its same-model verifier remains fallible, and the method cannot recover genuinely missing observations.

## Release Plan

> **Status:** The project is currently in its pre-release stage. The planned code and processed annotations will be made available upon acceptance or publication, subject to applicable permissions.

| Resource | Availability |
|:--|:--|
| Project overview and framework figures | Available in this repository |
| Sample manifest and video reconstruction metadata | Planned |
| Structured causal annotations, benchmark splits, and difficulty assignments | Planned |
| Preprocessing scripts and evaluation implementation | Planned |
| VITAL-Score, failure taxonomy, and probing protocols | Planned |
| Scenario configurations, baseline inference wrappers, and ECCR implementation | Planned |

Third-party videos will be referenced through their original sources rather than redistributed without permission. Author-collected materials will be handled in accordance with applicable distribution and privacy requirements.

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

---

<div align="center">

**VITAL** · Difficulty-aware evaluation · Evidence-grounded reasoning · Trustworthy mixed-traffic interaction understanding

</div>
