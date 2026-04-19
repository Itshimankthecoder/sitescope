# Graph Report - .  (2026-04-19)

## Corpus Check
- Corpus is ~4,634 words - fits in a single context window. You may not need a graph.

## Summary
- 39 nodes · 28 edges · 15 communities detected
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Audit Report Rendering|Audit Report Rendering]]
- [[_COMMUNITY_Score Visualization Components|Score Visualization Components]]
- [[_COMMUNITY_Section Accordion UI|Section Accordion UI]]
- [[_COMMUNITY_Audit History Page|Audit History Page]]
- [[_COMMUNITY_Home Dashboard|Home Dashboard]]
- [[_COMMUNITY_Audit Detail Page|Audit Detail Page]]
- [[_COMMUNITY_Audit Loading Screen|Audit Loading Screen]]
- [[_COMMUNITY_Finding Card Component|Finding Card Component]]
- [[_COMMUNITY_Priority List Component|Priority List Component]]
- [[_COMMUNITY_App Entry Point|App Entry Point]]
- [[_COMMUNITY_Document Shell|Document Shell]]
- [[_COMMUNITY_Create Audit API|Create Audit API]]
- [[_COMMUNITY_Run Audit API|Run Audit API]]
- [[_COMMUNITY_Next.js Config|Next.js Config]]
- [[_COMMUNITY_Supabase Client|Supabase Client]]

## God Nodes (most connected - your core abstractions)
1. `handler()` - 3 edges
2. `buildHtml()` - 3 edges
3. `getColor()` - 2 edges
4. `ScoreCircle()` - 2 edges
5. `getScoreColor()` - 2 edges
6. `SectionAccordion()` - 2 edges
7. `getScoreColor()` - 2 edges
8. `gradeColor()` - 2 edges
9. `AuditPage()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `ScoreCircle()` --calls--> `getColor()`  [INFERRED]
  components\ScoreCircle.js → components\MiniScoreGrid.js

## Communities

### Community 0 - "Audit Report Rendering"
Cohesion: 0.47
Nodes (3): buildHtml(), getScoreColor(), handler()

### Community 1 - "Score Visualization Components"
Cohesion: 0.4
Nodes (2): getColor(), ScoreCircle()

### Community 2 - "Section Accordion UI"
Cohesion: 1.0
Nodes (2): getScoreColor(), SectionAccordion()

### Community 3 - "Audit History Page"
Cohesion: 0.67
Nodes (0): 

### Community 4 - "Home Dashboard"
Cohesion: 0.67
Nodes (0): 

### Community 5 - "Audit Detail Page"
Cohesion: 1.0
Nodes (2): AuditPage(), gradeColor()

### Community 6 - "Audit Loading Screen"
Cohesion: 1.0
Nodes (0): 

### Community 7 - "Finding Card Component"
Cohesion: 1.0
Nodes (0): 

### Community 8 - "Priority List Component"
Cohesion: 1.0
Nodes (0): 

### Community 9 - "App Entry Point"
Cohesion: 1.0
Nodes (0): 

### Community 10 - "Document Shell"
Cohesion: 1.0
Nodes (0): 

### Community 11 - "Create Audit API"
Cohesion: 1.0
Nodes (0): 

### Community 12 - "Run Audit API"
Cohesion: 1.0
Nodes (0): 

### Community 13 - "Next.js Config"
Cohesion: 1.0
Nodes (0): 

### Community 14 - "Supabase Client"
Cohesion: 1.0
Nodes (0): 

## Knowledge Gaps
- **Thin community `Audit Loading Screen`** (2 nodes): `AuditLoadingScreen()`, `AuditLoadingScreen.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Finding Card Component`** (2 nodes): `FindingCard.js`, `FindingCard()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Priority List Component`** (2 nodes): `PriorityList.js`, `PriorityList()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `App Entry Point`** (2 nodes): `App()`, `_app.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Document Shell`** (2 nodes): `Document()`, `_document.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Create Audit API`** (2 nodes): `handler()`, `create-audit.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Run Audit API`** (2 nodes): `run-audit.js`, `handler()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Next.js Config`** (1 nodes): `next.config.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Supabase Client`** (1 nodes): `supabase.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Not enough signal to generate questions. This usually means the corpus has no AMBIGUOUS edges, no bridge nodes, no INFERRED relationships, and all communities are tightly cohesive. Add more files or run with --mode deep to extract richer edges._