---
id: 0001
title: Playwright Core Concepts - The 20%
date: 2026-12-06
tags:
  - playwright
  - testing
  - e2e
  - fundamentals
  - typescript
language: TypeScript
---

# Learning Record: Playwright Core Concepts (TypeScript)

## Key Insights

### Core Abstractions (TypeScript + Playwright)
1. **Browser → Context → Page** - Tests run in isolated browser contexts
2. **page.locator()** - Single API for finding elements (typed as `Locator`)
3. **async/await** - All operations are async, TypeScript enforces this

### TypeScript + Playwright Benefits
- Full type safety on `page`, `locator`, and all methods
- Autocomplete for every Playwright API method
- Compile-time error detection (not runtime)

### The Magic That Makes Playwright Different
- **Auto-waiting**: No more `sleep()` or race conditions
- **Retry-ability**: Assertions retry until timeout
- **Strict mode**: Types catch issues at compile time

## TypeScript-Specific Learnings
- Import pattern: `import { test, expect } from '@playwright/test'`
- Fixture typing: `{ page }` automatically typed as `Page`
- Locator chain: `.locator().click().waitFor()` - all typed

## Primary Resources Consulted
- [Playwright official docs](https://playwright.dev/docs/intro)
- TypeScript Handbook for async/await patterns

## Next Focus
- Advanced locators (has-text, regex, frame locators)
- Test organization and fixtures