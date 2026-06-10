---
name: lumina-dev-automation
description: "Workflows for automating code quality analysis and storefront verification in the Lumina repository."
risk: safe
date_added: "2026-06-10"
---

# 🛠️ Skill Guidelines: Lumina Dev Automation Workflow

This document serves as the repository's `SKILL.md` file, declaring constraints and execution steps for managing project tasks.

---

## 1. Primary Capabilities

This repository supports automated verification scripts:

```bash
# Verify typechecking and bundle compilation
npm run lint
npm run build
```

---

## 2. When to Trigger This Skill

Execute these automation checks in the following scenarios:
* **Code Additions**: When adding new custom views or custom cameras to the store data model.
* **Theme Modifications**: When updating css directives or primary color codes in the global design rules.
* **State Updates**: When modifying user directories, cart actions, or dashboard metrics hooks in the main controller.

---

## 3. Workflows & Rules

1. **Verify Local Workspace Boundaries**:
   Always run build tasks from within the repository root: `c:\Users\cooolbite\Desktop\luminiaaa\luminiaa`. Do not access sibling or absolute parent system folders.
2. **Type Safety Enforcement**:
   Every pull request must run `tsc --noEmit` locally before submission to guarantee strict typescript type-safety.
3. **No Placeholders**:
   When introducing code components or mock listings, ensure fully-functional code blocks with valid image links are created.
