## Summary

<!-- Describe what this PR does and why. Link any related issues. -->

## Evidence

### Before

<!-- Screenshots or recordings of the current behavior. Required for UI/UX changes. -->

| Desktop | Mobile |
|---------|--------|
| _screenshot_ | _screenshot_ |

### After

<!-- Screenshots or recordings of the new behavior. Required for UI/UX changes. -->

| Desktop | Mobile |
|---------|--------|
| _screenshot_ | _screenshot_ |

## Merge Danger

<!-- List anything risky about this merge: breaking changes, migrations, env var additions, dependency upgrades, etc. Write "None" if this is a safe merge. -->

- [ ] This PR introduces breaking changes
- [ ] This PR requires environment variable changes
- [ ] This PR modifies shared components used elsewhere

## Preview

<!-- Paste the Vercel/Vite preview URL or describe how to test locally. -->

**Preview URL:** <!-- e.g. https://wmsu-rdec-git-branch-name.vercel.app -->

**Local testing:**
```bash
npm install
npm run dev
# Navigate to: http://localhost:5173/...
```

## Pull Request Checklist

- [ ] Summary clearly describes the problem solved or feature added
- [ ] UI/UX changes include before & after screenshots (desktop + mobile)
- [ ] `npm run build` runs without errors
- [ ] `npm run lint` passes without warnings
- [ ] E2E tests pass (`npm run test:e2e`)
- [ ] No console errors or warnings in the browser
- [ ] Tested on Chrome and at least one other browser
- [ ] Accessibility checked (contrast, keyboard navigation, semantic HTML)
- [ ] No hardcoded secrets or credentials committed
