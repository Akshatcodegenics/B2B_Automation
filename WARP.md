# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a B2B automation research project focused on identifying, researching, and documenting a powerful real-world B2B operational use case for automation. This is a research and documentation project - **do not build any automation solutions**.

**Key Constraint:** This is purely research and documentation work. The goal is to produce a comprehensive analysis document, not to implement any automation.

## Repository Structure

```
├── README.md                    # Project overview and requirements
├── automation-use-case.md       # Main deliverable (template/work-in-progress)
├── research/
│   └── research-notes.md        # Research findings and evidence collection
├── planning/
│   ├── project-plan.md          # Structured project plan with phases
│   └── use-case-ideas.md        # Brainstormed automation opportunities
└── assets/                      # Supporting documents and diagrams (if needed)
```

## Development Workflow

Since this is a documentation project, development primarily involves:

1. **Research Phase**: Gather evidence and validate use cases
2. **Documentation Phase**: Complete the 9-section deliverable document
3. **Review Phase**: Ensure document meets assignment criteria

### Common Commands

Since this is a documentation project with no build system, typical development involves:

```bash
# Navigate to specific sections
cd planning    # For brainstorming and project planning
cd research    # For evidence collection and validation
```

**Primary work file:** `automation-use-case.md` - this is the main deliverable that needs to be completed.

## Project Requirements

The final document must include all 9 required sections:
1. Title & One-Line Summary
2. Problem & Evidence
3. Stakeholders  
4. KPIs & Impact
5. Multi-Step Use Case
6. Development Approach
7. Failure Modes
8. Security & Privacy
9. Rollout Plan

### Success Criteria (by weight)
- Strong real-world relevance and evidence (30%)
- Well-defined multi-step workflow (25%) 
- Clear KPIs & measurable impact (20%)
- Development approach that engineers can execute (15%)
- Failure modes & security considerations (10%)

## Use Case Selection Guidelines

When evaluating potential automation opportunities:

**Must-have characteristics:**
- Multi-step complexity (3+ distinct steps)
- Recurring nature (daily/weekly/monthly processes)
- High business impact (significant time/cost/error savings)
- Clearly B2B focused (business-to-business scenarios)
- Technically feasible (realistic automation with existing APIs/tools)

**Target departments:** Finance & Accounting, Sales & Account Management, Marketing (B2B), Customer Support/Success, Procurement/IT Operations

## Evidence Requirements

Every use case must be supported by credible evidence:
- Statistical data showing problem scope/impact
- Industry research reports or surveys
- Case studies from companies experiencing the issue
- Professional interviews or primary research

**Important:** Do not make up statistics or create fictional evidence. Use only real, verifiable sources.

## Document Quality Standards

- **No single-step or trivial processes** - focus on complex, multi-step workflows
- **Credible evidence required** - cite all sources and provide verifiable proof points
- **Technical realism** - ensure proposed solutions are implementable with current technology
- **Measurable impact** - provide specific, quantifiable business benefits
- **Professional presentation** - maintain high documentation standards throughout

## File Editing Guidelines

When working with the template files:
- `automation-use-case.md` contains the structured template - replace placeholder content with real research
- `planning/use-case-ideas.md` contains initial brainstorming - use this for evaluation and selection
- `research/research-notes.md` is for collecting evidence and validating choices
- Keep the 9-section structure intact - do not modify section headings or organization

## Research Resources

The planning files suggest investigating:
- Industry reports (McKinsey, Deloitte, etc.)
- Case studies from automation vendors  
- Professional forums and communities
- Academic research papers
- Trade publications

Focus on finding credible, recent sources that demonstrate real business pain points and automation opportunities.
