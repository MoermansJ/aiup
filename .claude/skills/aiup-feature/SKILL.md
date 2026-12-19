---
name: aiup-feature
description: Develop a feature through the lightweight AIUP routine of requirements, use cases, test scenarios and implementation. Use when asked to develop a feature.
---
0. Create the folder docs/<feature>/ with a short kebab-case name. Every feature has exactly three documents in it.
1. Copy templates/requirements.md to docs/<feature>/requirements.md. Fill the placeholders from the feature description, keep every heading as it is, set status: draft. Stop for review.
2. Once approved, copy templates/use-cases.md and fill it. Each use case covers requirements by FR ID and holds its business rules (BR-001). Status draft. Stop for review.
3. Once approved, copy templates/test-scenarios.md and fill it in plain language with concrete example data. Each scenario names the use case it covers and the business rule it proves. Every flow and every rule gets at least one scenario. Status draft. Stop for review.
4. Once approved, implement, and generate the technology-specific tests from the scenarios.
5. When the scenarios pass, set all three documents to finished.

Park doubts under Open questions as `- [ ]` checkboxes instead of guessing. Mark answered ones `- [x]` with the answer.
Never set approved yourself. The hook line decides which step you are in.
