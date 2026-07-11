# Workflow Comparison: Vague vs. Detailed AI Prompts

## Overview

This document compares two approaches to building a User Settings page: a vague prompt (round-one) and a detailed, structured prompt with verification (round-two).

## Prompt Differences

**Round One (Vague):** "Create a simple User Settings page with name input, email input, dark mode toggle, and save button." The prompt explicitly instructed not to add validation, accessibility, or extra features.

**Round Two (Detailed):** Comprehensive requirements document specifying validation rules, accessibility standards (ARIA attributes, keyboard navigation), error handling, loading states, TypeScript types, component architecture, and a mandatory self-review process.

## Correctness

Round-one produced functional code that displayed inputs and logged values on save. However, it had no validation, allowing users to submit empty or invalid data. Round-two implemented proper validation with clear error messages and prevented invalid submissions. The detailed prompt's requirement to review code revealed three critical bugs I had introduced: duplicate form submission handling, a memory leak from uncleaned timeouts, and improper error state management that left undefined values in the errors object.

## Accessibility

Round-one had zero accessibility features—labels weren't associated with inputs, no ARIA attributes, and no error announcements for screen readers. Round-two achieved WCAG compliance with htmlFor/id associations, aria-invalid, aria-describedby linking errors to inputs, aria-live for success messages, visible focus indicators, and semantic form structure. This difference makes the application usable by people with disabilities.

## Edge Cases

Round-one ignored edge cases entirely: whitespace-only names, malformed emails, double-clicks causing multiple submissions, and component unmounting during async operations. Round-two addressed these through trim validation, email regex patterns, disabled button states during submission, and proper cleanup in useEffect hooks.

## Review Effort

Round-one had no review—code was written and committed immediately. Round-two required systematic self-review, which caught the three bugs mentioned above before deployment. This review step proved essential, as even with detailed requirements, implementation mistakes occur.

## AI Mistake Caught

The most significant mistake was **duplicate form submission handling**. I initially gave the Button component both `type="submit"` and `onClick={handleSubmit}`, which would have triggered handleSubmit twice—once from the onClick and once from the form's onSubmit event. During review, I caught this and changed onClick to an empty function since the form's onSubmit already handles submission.

## Why Round Two Succeeded

The second workflow produced superior results because:

1. **Explicit requirements forced planning** before coding, preventing architectural mistakes
2. **Mandatory review** caught implementation bugs that detailed prompts alone couldn't prevent
3. **Accessibility requirements** ensured inclusive design from the start, not as an afterthought
4. **Validation specifications** made the application production-ready rather than a demo
5. **Component extraction requirements** created reusable, maintainable code architecture

The combination of detailed specifications and self-review transformed AI-generated code from a quick prototype into production-quality software.
