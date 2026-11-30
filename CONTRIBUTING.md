# Contributing

## Workflow

1. Create or select an issue.
2. Update the relevant requirement in `docs/01-REQUIREMENTS.md`.
3. Implement the change in `index.html` or `database.js`.
4. Update affected design docs and `docs/12-TRACEABILITY_MATRIX.md`.
5. Add or update test cases in `docs/07-TEST_PLAN.md`.
6. Run the smoke checklist.
7. Update `CHANGELOG.md`.
8. Commit and push.

## Code style

- Plain JavaScript, ES2017 compatible.
- Named constants for domain data.
- Small helper functions for repeated logic.
- Escape all dynamic HTML with `esc()`.
- Validate all external input.
- Never commit API keys or real personal data.

## Commit messages

Use short imperative messages:

```text
Add resource checklist to triage result
Fix ride ticket id linking
Update deployment docs for new headers
```

## Pull request checklist

- [ ] Requirement updated.
- [ ] Design docs updated.
- [ ] Tests updated and passing.
- [ ] No console errors.
- [ ] Persistence verified.
- [ ] Security negative tests passed.
- [ ] Changelog updated.
