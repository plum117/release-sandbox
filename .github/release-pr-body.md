## Release

| Package | Current | New |
|---|---|---|
{{packages}}

Started by @{{actor}} with `releaseType: {{releaseType}}`.

## Next steps
- [ ] Review the versions and the release notes below
- [ ] Squash merge this PR when `unit (24.x)` passes. The merge starts [NPM Publish]({{publishUrl}}).
- [ ] A `project-publishers` member approves the `release` environment on that run
- [ ] Check npm, the tags {{tags}}, and the GitHub releases

If NPM Publish fails, use "Re-run failed jobs". Each step skips itself when it is already done.

## Release notes preview

{{notes}}
