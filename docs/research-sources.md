# Research and reading set

V1 uses Designai's existing seven-area roadmap as its curriculum scaffold and
adds a focused set of public sources for cloud architecture, ML operations,
AI risk, LLM security, evaluation, and explainable engineering.

This is a curated starting set, not a claim to have read every page, paper,
transcript, or video ever published about system design. Source pages evolve;
recheck them before using a vendor-specific recommendation in a production
design.

## Architecture and operations

- [AWS Well-Architected Framework](https://aws.amazon.com/architecture/well-architected/)
  — operational excellence, security, reliability, performance, cost, and
  sustainability trade-offs.
- [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)
  — cloud architecture pillars and AI/ML perspectives.
- [Google Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml)
  — practical ML engineering guidance on simple baselines, metrics, robust
  infrastructure, and serving behavior.

## Research and risk

- Sculley et al., [Hidden Technical Debt in Machine Learning Systems](https://papers.neurips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems.pdf)
  — system-level debt such as entanglement, hidden feedback loops, data
  dependencies, and boundary erosion.
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
  and [Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence)
  — lifecycle risk-management practices for trustworthy AI systems.
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
  — a shared threat vocabulary for LLM application security.

## Evaluation and videos

- [OpenAI evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
  — representative datasets, explicit success criteria, comparisons, and
  continuous evaluation.
- [Machine Learning: Technical Debt, and You](https://www.youtube.com/watch?v=V18AsBIHlWs)
  — D. Sculley's talk; the site includes short transcript-derived takeaways on
  system-level debt and monitoring.
- [Rules of ML](https://www.youtube.com/watch?v=VfcY0edoSLU)
  — Martin Zinkevich's talk; the site highlights chapters on metrics, simple
  first models, infrastructure, and serving-time behavior.

## Designai source material

The local curriculum follows the Designai roadmap on traditional system design,
production AI architecture, AI infrastructure, inference, LLM security,
evaluation/observability, and cost optimization. Its skill and Python tool
catalogue informed the 12 checkpoint topics in `site/src/app.ts`.

