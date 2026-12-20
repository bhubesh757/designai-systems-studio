# Designai Systems Studio — v1 spec

## Problem

System design material is spread across concepts that can feel abstract to new
learners. People need a visual path from fundamentals to production AI systems,
with interactive examples that make trade-offs visible.

## Users

- Beginners learning how web systems fit together.
- Builders moving from a working prototype to a reliable service.
- Experienced engineers practising architecture choices for AI workloads.

## V1 scope

- A responsive, static learning site that can run on GitHub Pages without a
  backend, account, API key, or third-party runtime dependency.
- A guided curriculum from systems foundations through production AI and SDLC.
- An animated request trace and an interactive architecture lab.
- Plain-language lesson cards with one mental model, one trade-off, and one
  checkpoint each.
- Searchable modules, local progress, reduced-motion support, and a curated
  source library.
- A GitHub Actions Pages workflow and a source ZIP for handoff.

## Out of scope

- User accounts, synced progress, certificates, grading, AI chat, or paid APIs.
- A claim that v1 covers every system-design resource ever published.
- Vendor-specific deployment recipes presented as universal rules.

## Learning areas

1. Requirements, workload, and capacity estimates.
2. APIs, service boundaries, and request flow.
3. Databases, indexes, caching, consistency, and partitioning.
4. Queues, events, and asynchronous work.
5. Reliability, security, observability, and failure handling.
6. AI architecture: models, prompts, retrieval, and context.
7. RAG ingestion, retrieval, permissions, and citations.
8. Inference, GPU memory, batching, and model serving.
9. Agent harnesses, tools, permissions, checkpoints, and limits.
10. Evaluation, traces, and safety.
11. Cost, capacity, routing, and optimization.
12. AI SDLC: spec, design, build, verify, release, and learn.

## Acceptance criteria

- A learner can identify a beginner-to-advanced path from the landing page.
- The architecture diagram can switch between classic, RAG, and agent systems.
- A request trace can be started, stepped through, reset, and understood without
  animation or a mouse.
- The lab explains how traffic and a component failure change the design.
- Lesson details and completion state work without a backend and persist locally.
- The site works at desktop and narrow mobile widths and respects reduced motion.
- Core content and diagrams remain usable when JavaScript is unavailable, where
  practical; interactive controls have visible labels and keyboard focus.
- The site can be published as static files from GitHub Actions.

## Risks and limits

- Interactive capacity numbers are teaching illustrations, not load-test results.
- External references can move or evolve; the sources page should be revisited.
- Browser-local progress does not sync between devices.
- GitHub Pages is currently unavailable for the private reference repository
  under its existing plan. V1 will use a separate website-only repository.

