## [1.10.2](https://github.com/LevButkovskiy/scanup-node/compare/v1.10.1...v1.10.2) (2026-12-13)


### Bug Fixes

* **security:** protect tokens and bound network checks ([#17](https://github.com/LevButkovskiy/scanup-node/issues/17)) ([baeda63](https://github.com/LevButkovskiy/scanup-node/commit/baeda63a63a768c018483245c061a70c164c1085))

## [1.10.1](https://github.com/LevButkovskiy/scanup-node/compare/v1.10.0...v1.10.1) (2026-12-09)


### Bug Fixes

* **security:** close low-severity audit findings across api, web and node ([#16](https://github.com/LevButkovskiy/scanup-node/issues/16)) ([a1c8765](https://github.com/LevButkovskiy/scanup-node/commit/a1c87658cbe97da693a15dfb4034d9430a11d08b))

# [1.10.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.9.2...v1.10.0) (2026-11-29)


### Features

* **monitors:** warn before ssl certificate expires ([#15](https://github.com/LevButkovskiy/scanup-node/issues/15)) ([d03ebb0](https://github.com/LevButkovskiy/scanup-node/commit/d03ebb0abe4580dbe52950e886f82da93635b703))

## [1.9.2](https://github.com/LevButkovskiy/scanup-node/compare/v1.9.1...v1.9.2) (2026-11-27)


### Bug Fixes

* **api-client:** honor plain Retry-After on 429 and in poll backoff ([#14](https://github.com/LevButkovskiy/scanup-node/issues/14)) ([aeba5b5](https://github.com/LevButkovskiy/scanup-node/commit/aeba5b57660f62cdd1141312f30455ee88c676f0))

## [1.9.1](https://github.com/LevButkovskiy/scanup-node/compare/v1.9.0...v1.9.1) (2026-11-23)


### Bug Fixes

* **nodes:** stop revoked nodes via NODE_REVOKED and show last request in admin ([#13](https://github.com/LevButkovskiy/scanup-node/issues/13)) ([c0a2468](https://github.com/LevButkovskiy/scanup-node/commit/c0a24687c6e9f48a1d8736994001f8f497cdc2c6))

# [1.9.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.8.1...v1.9.0) (2026-11-12)


### Features

* **monitors:** check monitors from multiple regions with rechecks and degraded status ([#12](https://github.com/LevButkovskiy/scanup-node/issues/12)) ([3037284](https://github.com/LevButkovskiy/scanup-node/commit/30372846dcae017366cd457c3bfe98877d90a53f))

## [1.8.1](https://github.com/LevButkovskiy/scanup-node/compare/v1.8.0...v1.8.1) (2026-11-08)


### Bug Fixes

* **monitors:** block monitor checks to private network addresses ([b148b76](https://github.com/LevButkovskiy/scanup-node/commit/b148b76dba4b976df59e89550aacbcff8f6c0459))

# [1.8.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.7.0...v1.8.0) (2026-11-08)


### Features

* **monitors:** add icmp ping monitor type ([5219882](https://github.com/LevButkovskiy/scanup-node/commit/5219882e3d95dc6568963ba29b9b433e62821d80))

# [1.7.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.6.2...v1.7.0) (2026-11-05)


### Features

* **nodes:** add node load metrics to admin nodes page ([67583bb](https://github.com/LevButkovskiy/scanup-node/commit/67583bb5f3d22eb4bb6991caa3bf6356c1e80a86))

## [1.6.2](https://github.com/LevButkovskiy/scanup-node/compare/v1.6.1...v1.6.2) (2026-11-04)


### Bug Fixes

* **node:** stop reporting failed checks when result submission fails ([#8](https://github.com/LevButkovskiy/scanup-node/issues/8)) ([1e16d95](https://github.com/LevButkovskiy/scanup-node/commit/1e16d953fa4a2343e286fb5911526815b96e66e3))

## [1.6.1](https://github.com/LevButkovskiy/scanup-node/compare/v1.6.0...v1.6.1) (2026-11-04)


### Bug Fixes

* **node:** keep per-address causes in network error messages ([#7](https://github.com/LevButkovskiy/scanup-node/issues/7)) ([0b3d29f](https://github.com/LevButkovskiy/scanup-node/commit/0b3d29f6e17d7b20dee00914221efdf558c40e8c))

# [1.6.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.5.2...v1.6.0) (2026-11-04)


### Features

* **tools:** add multi-node website availability check ([17cb0a7](https://github.com/LevButkovskiy/scanup-node/commit/17cb0a72143d861ff62d3736c50b2414baf1886f))

## [1.5.2](https://github.com/LevButkovskiy/scanup-node/compare/v1.5.1...v1.5.2) (2026-11-04)


### Bug Fixes

* **http-ping:** use probe timeout as the connect timeout ([#6](https://github.com/LevButkovskiy/scanup-node/issues/6)) ([c67006b](https://github.com/LevButkovskiy/scanup-node/commit/c67006b24496016edf228ab6c336f58d97fc3611))

## [1.5.1](https://github.com/LevButkovskiy/scanup-node/compare/v1.5.0...v1.5.1) (2026-10-23)


### Bug Fixes

* **deps:** require Node >= 24.22.1 ([0b9ae6b](https://github.com/LevButkovskiy/scanup-node/commit/0b9ae6b6df9d67de532e4e53c6701f1b0ecae522))

# [1.5.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.4.0...v1.5.0) (2026-09-18)


### Features

* retry on EAI_AGAIN ([1815f08](https://github.com/LevButkovskiy/scanup-node/commit/1815f08196c7950727feee5007facc511718dd18))

# [1.4.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.3.0...v1.4.0) (2026-08-14)


### Features

* http ping authorization ([e824be8](https://github.com/LevButkovskiy/scanup-node/commit/e824be8f6f706354ad42626552a8cf0e5496ba71))

# [1.3.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.2.1...v1.3.0) (2026-08-14)


### Features

* node improvements ([f030e3a](https://github.com/LevButkovskiy/scanup-node/commit/f030e3a9ef2ca0ab453312555223d770ba1c3d3f))

## [1.2.1](https://github.com/LevButkovskiy/scanup-node/compare/v1.2.0...v1.2.1) (2026-08-13)


### Bug Fixes

* capabilities names ([d00f3b1](https://github.com/LevButkovskiy/scanup-node/commit/d00f3b1c4b2d897b866dc1691f539f944c81c295))

# [1.2.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.1.0...v1.2.0) (2026-08-13)


### Features

* node tools ([4fb259c](https://github.com/LevButkovskiy/scanup-node/commit/4fb259c4e857d8ff7c80e739c7acaaa509c8e860))

# [1.1.0](https://github.com/LevButkovskiy/scanup-node/compare/v1.0.1...v1.1.0) (2026-07-27)


### Features

* nodeTokenRejectedError ([9835c9b](https://github.com/LevButkovskiy/scanup-node/commit/9835c9b6b05ccfe2d54e91c8f9dcf28dd75a3d77))

## [1.0.1](https://github.com/LevButkovskiy/scanup-node/compare/v1.0.0...v1.0.1) (2026-07-20)


### Bug Fixes

* push release commit/tag with a PAT so it triggers docker-publish ([b2ac58f](https://github.com/LevButkovskiy/scanup-node/commit/b2ac58fcf9000f15b74f99254394ab68690eb0c9))

# 1.0.0 (2026-07-20)


### Features

* automate versioning with semantic-release ([412837f](https://github.com/LevButkovskiy/scanup-node/commit/412837fda6b8557e6648ef38ab94eff441875816))
* license under AGPL-3.0 and publish Docker image to GHCR ([5603eaa](https://github.com/LevButkovskiy/scanup-node/commit/5603eaaf19bee4c0f15dce2f49e5578e0856e030))
