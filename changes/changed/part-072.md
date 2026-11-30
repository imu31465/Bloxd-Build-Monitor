# Changed — Bundle Modifications Report (Part 072 / 171)

- **Updated at**: `2026-12-01T05:29 JST`
- **Part**: `72 / 171` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (u1vbvt.471173eb → qj933q.ae719458 · continued)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (414 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 310. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9446` → after: `L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9446) · [Before (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9446)

```diff
-           oC = null !== (CC = null === (DC = lC.bootstrap) || void 0 === DC ? void 0 : DC.featureFlags) && void 0 !== CC ? CC : {};
+           Ts = null !== (ss = null === (Qs = fs.bootstrap) || void 0 === Qs ? void 0 : Qs.featureFlags) && void 0 !== ss ? ss : {};
```

#### 311. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9449` → after: `L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9449) · [Before (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9449)

```diff
-           const CC = null !== (aC = null === (PC = lC.bootstrap) || void 0 === PC ? void 0 : PC.featureFlagPayloads) && void 0 !== aC ? aC : {},
+           const ss = null !== (ws = null === (Ds = fs.bootstrap) || void 0 === Ds ? void 0 : Ds.featureFlagPayloads) && void 0 !== ws ? ws : {},
```

#### 312. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9462-L9463` → after: `L9462-L9463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9462-L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9462-L9463) · [Before (L9462-L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9462-L9463)

```diff
-         const PC = (null == lC ? void 0 : lC.merge) && null !== (oC = this._prop("$enabled_feature_flags")) && void 0 !== oC ? oC : {},
-           AC = (null == lC ? void 0 : lC.merge) && null !== (aC = this._prop("$feature_flag_payloads")) && void 0 !== aC ? aC : {},
+         const Ds = (null == fs ? void 0 : fs.merge) && null !== (Ts = this._prop("$enabled_feature_flags")) && void 0 !== Ts ? Ts : {},
+           Ks = (null == fs ? void 0 : fs.merge) && null !== (ws = this._prop("$feature_flag_payloads")) && void 0 !== ws ? ws : {},
```

#### 313. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9500-L9501` → after: `L9500-L9501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9500-L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9500-L9501) · [Before (L9500-L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9500-L9501)

```diff
-             LC = wl(aC) ? null !== (PC = null == CC ? void 0 : CC.enabled) && void 0 !== PC && PC : !!aC,
-             vC = wl(aC) ? null == CC ? void 0 : CC.variant : "string" == typeof aC ? aC : void 0,
+             Fs = hf(ws) ? null !== (Ds = null == ss ? void 0 : ss.enabled) && void 0 !== Ds && Ds : !!ws,
+             vs = hf(ws) ? null == ss ? void 0 : ss.variant : "string" == typeof ws ? ws : void 0,
```

#### 314. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9505` → after: `L9505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9505) · [Before (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9505)

```diff
-               variant: LC ? null != vC ? vC : null == CC ? void 0 : CC.variant : void 0
+               variant: Fs ? null != vs ? vs : null == ss ? void 0 : ss.variant : void 0
```

#### 315. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9631` → after: `L9631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9631) · [Before (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9631)

```diff
-           hC = CC => {
+           as = ss => {
```

#### 316. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9633` → after: `L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9633) · [Before (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9633)

```diff
-             const aC = null !== (DC = CC.json) && void 0 !== DC ? DC : {},
+             const ws = null !== (Qs = ss.json) && void 0 !== Qs ? Qs : {},
```

#### 317. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9639-L9641` → after: `L9639-L9641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9639-L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9639-L9641) · [Before (L9639-L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9639-L9641)

```diff
-             CC.error ? KC.push(CC.error instanceof Error && "AbortError" === CC.error.name ? "timeout" : CC.error instanceof Error ? Jh : "unknown_error") : 200 !== CC.statusCode && KC.push(`api_error_${CC.statusCode}`), aC.errorsWhileComputingFlags && KC.push("errors_while_compu … [truncated]
-             const hC = !!(null === (lC = aC.quotaLimited) || void 0 === lC ? void 0 : lC.includes("feature_flags"));
-             hC && KC.push("quota_limited"), this._set({
+             ss.error ? ls.push(ss.error instanceof Error && "AbortError" === ss.error.name ? "timeout" : ss.error instanceof Error ? za : "unknown_error") : 200 !== ss.statusCode && ls.push(`api_error_${ss.statusCode}`), ws.errorsWhileComputingFlags && ls.push("errors_while_compu … [truncated]
+             const as = !!(null === (fs = ws.quotaLimited) || void 0 === fs ? void 0 : fs.includes("feature_flags"));
+             as && ls.push("quota_limited"), this._set({
```

#### 318. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9643` → after: `L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9643) · [Before (L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9643)

```diff
-             }), hC ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : oC.disable_flags || this._receivedFeatureFlags … [truncated]
+             }), as ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Ts.disable_flags || this._receivedFeatureFlags … [truncated]
```

#### 319. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9652` → after: `L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9652) · [Before (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9652)

```diff
-         let rC = null !== (DC = this._config.requestMaxRetries) && void 0 !== DC ? DC : 1;
+         let As = null !== (Qs = this._config.requestMaxRetries) && void 0 !== Qs ? Qs : 1;
```

#### 320. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9666` → after: `L9666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9666) · [Before (L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9666)

```diff
-                 hC(CC)
+                 as(ss)
```

#### 321. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9687` → after: `L9687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9687) · [Before (L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9687)

```diff
-         return null !== (lC = null == oC ? void 0 : oC.variant) && void 0 !== lC ? lC : null == oC ? void 0 : oC.enabled
+         return null !== (fs = null == Ts ? void 0 : Ts.variant) && void 0 !== fs ? fs : null == Ts ? void 0 : Ts.enabled
```

#### 322. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9726` → after: `L9726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9726) · [Before (L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9726)

```diff
-           var hC, kC, QC, rC, XC, RC, EC, xC, nC, wC, uC, jC, SC;
+           var as, Bs, Os, As, es, ns, Ns, cs, Gs, Cs, ks, hs, Zs;
```

#### 323. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9733` → after: `L9733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9733) · [Before (L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9733)

```diff
-             lC = [...null !== (hC = this._prop("$feature_flag_errors")) && void 0 !== hC ? hC : []];
+             fs = [...null !== (as = this._prop("$feature_flag_errors")) && void 0 !== as ? as : []];
```

#### 324. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9738` → after: `L9738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9738) · [Before (L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9738)

```diff
-             $feature_flag_payload: null != PC ? PC : null,
+             $feature_flag_payload: null != Ds ? Ds : null,
```

#### 325. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9741-L9742` → after: `L9741-L9742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9741-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9741-L9742) · [Before (L9741-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9741-L9742)

```diff
-             $feature_flag_bootstrapped_response: null !== (kC = null === (QC = this._config.bootstrap) || void 0 === QC || null === (QC = QC.featureFlags) || void 0 === QC ? void 0 : QC[CC]) && void 0 !== kC ? kC : null,
-             $feature_flag_bootstrapped_payload: null !== (rC = null === (XC = this._config.bootstrap) || void 0 === XC || null === (XC = XC.featureFlagPayloads) || void 0 === XC ? void 0 : XC[CC]) && void 0 !== rC ? rC : null,
+             $feature_flag_bootstrapped_response: null !== (Bs = null === (Os = this._config.bootstrap) || void 0 === Os || null === (Os = Os.featureFlags) || void 0 === Os ? void 0 : Os[ss]) && void 0 !== Bs ? Bs : null,
+             $feature_flag_bootstrapped_payload: null !== (As = null === (es = this._config.bootstrap) || void 0 === es || null === (es = es.featureFlagPayloads) || void 0 === es ? void 0 : es[ss]) && void 0 !== As ? As : null,
```

#### 326. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9746` → after: `L9746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9746) · [Before (L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9746)

```diff
-           const cC = null !== (xC = null == DC || null === (nC = DC.reason) || void 0 === nC ? void 0 : nC.description) && void 0 !== xC ? xC : null == DC || null === (wC = DC.reason) || void 0 === wC ? void 0 : wC.code;
+           const Hs = null !== (cs = null == Qs || null === (Gs = Qs.reason) || void 0 === Gs ? void 0 : Gs.description) && void 0 !== cs ? cs : null == Qs || null === (Cs = Qs.reason) || void 0 === Cs ? void 0 : Cs.code;
```

#### 327. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9752` → after: `L9752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9752) · [Before (L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9752)

```diff
-           variant: "string" == typeof aC ? aC : void 0,
+           variant: "string" == typeof ws ? ws : void 0,
```

#### 328. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9836` → after: `L9836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9836) · [Before (L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9836)

```diff
-                     return [CC, null !== (DC = lC[CC].variant) && void 0 !== DC ? DC : lC[CC].enabled]
+                     return [ss, null !== (Qs = fs[ss].variant) && void 0 !== Qs ? Qs : fs[ss].enabled]
```

#### 329. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9866` → after: `L9866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9866) · [Before (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9866)

```diff
-               [hC]: !1
+               [as]: !1
```

#### 330. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9904` → after: `L9904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9904) · [Before (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9904)

```diff
-             [hC]: !0 === CC.minimalFlagCalledEvents
+             [as]: !0 === ss.minimalFlagCalledEvents
```

#### 331. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9978` → after: `L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L9978) · [Before (L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L9978)

```diff
-             [`$feature_enrollment/${CC}`]: DC
+             [`$feature_enrollment/${ss}`]: Qs
```

#### 332. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10016` → after: `L10016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10016) · [Before (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10016)

```diff
-           const aC = DC ? `&${DC.map((CC=>`stage=${CC}`)).join("&")}` : "";
+           const ws = Qs ? `&${Qs.map((ss=>`stage=${ss}`)).join("&")}` : "";
```

#### 333. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10019` → after: `L10019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10019) · [Before (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10019)

```diff
-             const CC = yield oC.sendRequest(`/api/early_access_features/?token=${oC.projectToken}${aC}`, {
+             const ss = yield Ts.sendRequest(`/api/early_access_features/?token=${Ts.projectToken}${ws}`, {
```

#### 334. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10111` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10111) · [Before (L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10111)

```diff
-         this._requestGeneration++, this._settleReloads(this._pendingReloads, "NC"), this._settleReloads(this._activeReloads, "NC"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
+         this._requestGeneration++, this._settleReloads(this._pendingReloads, "wQ"), this._settleReloads(this._activeReloads, "wQ"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
```

#### 335. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10125-L10126` → after: `L10125-L10126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10125-L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10125-L10126) · [Before (L10125-L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10125-L10126)

```diff
-               featureFlags: null !== (lC = null === (oC = CC.bootstrap) || void 0 === oC ? void 0 : oC.featureFlags) && void 0 !== lC ? lC : void 0,
-               featureFlagPayloads: null !== (aC = null === (PC = CC.bootstrap) || void 0 === PC ? void 0 : PC.featureFlagPayloads) && void 0 !== aC ? aC : void 0
+               featureFlags: null !== (fs = null === (Ts = ss.bootstrap) || void 0 === Ts ? void 0 : Ts.featureFlags) && void 0 !== fs ? fs : void 0,
+               featureFlagPayloads: null !== (ws = null === (Ds = ss.bootstrap) || void 0 === Ds ? void 0 : Ds.featureFlagPayloads) && void 0 !== ws ? ws : void 0
```

#### 336. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10133` → after: `L10133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10133) · [Before (L10133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10133)

```diff
-             refreshIntervalMs: null !== (AC = CC.remote_config_refresh_interval_ms) && void 0 !== AC ? AC : 3e5,
+             refreshIntervalMs: null !== (Ks = ss.remote_config_refresh_interval_ms) && void 0 !== Ks ? Ks : 3e5,
```

#### 337. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10136` → after: `L10136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10136) · [Before (L10136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10136)

```diff
-             requestMaxRetries: Math.max(0, null !== (KC = CC.feature_flag_request_max_retries) && void 0 !== KC ? KC : 1),
+             requestMaxRetries: Math.max(0, null !== (ls = ss.feature_flag_request_max_retries) && void 0 !== ls ? ls : 1),
```

#### 338. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10138` → after: `L10138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10138) · [Before (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10138)

```diff
-             evaluationContexts: null !== (LC = null !== (vC = CC.evaluation_contexts) && void 0 !== vC ? vC : CC.evaluation_environments) && void 0 !== LC ? LC : [],
+             evaluationContexts: null !== (Fs = null !== (vs = ss.evaluation_contexts) && void 0 !== vs ? vs : ss.evaluation_environments) && void 0 !== Fs ? Fs : [],
```

#### 339. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10173-L10176` → after: `L10173-L10176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10173-L10176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10173-L10176) · [Before (L10173-L10176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10173-L10176)

```diff
-       const vC = null !== (lC = null == CC ? void 0 : CC.flushIntervalMs) && void 0 !== lC ? lC : 3e3,
-         bC = null !== (oC = null == CC ? void 0 : CC.maxBufferSize) && void 0 !== oC ? oC : 100,
-         cC = (null == DC ? void 0 : DC.consoleCapture) ? void 0 : null !== (aC = null == CC ? void 0 : CC.maxLogsPerInterval) && void 0 !== aC ? aC : 1e3,
-         hC = wl(cC) ? Math.max(bC, 2048) : Math.max(bC, cC),
+       const vs = null !== (fs = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== fs ? fs : 3e3,
+         Us = null !== (Ts = null == ss ? void 0 : ss.maxBufferSize) && void 0 !== Ts ? Ts : 100,
+         Hs = (null == Qs ? void 0 : Qs.consoleCapture) ? void 0 : null !== (ws = null == ss ? void 0 : ss.maxLogsPerInterval) && void 0 !== ws ? ws : 1e3,
+         as = hf(Hs) ? Math.max(Us, 2048) : Math.max(Us, Hs),
```

#### 340. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10198-L10200` → after: `L10198-L10200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10198-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10198-L10200) · [Before (L10198-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10198-L10200)

```diff
-         serviceName: null !== (PC = null !== (AC = null == kC ? void 0 : kC["service.name"]) && void 0 !== AC ? AC : null == CC ? void 0 : CC.serviceName) && void 0 !== PC ? PC : null == DC ? void 0 : DC.serviceNameDefault,
-         serviceVersion: null !== (KC = null == kC ? void 0 : kC["service.version"]) && void 0 !== KC ? KC : null == CC ? void 0 : CC.serviceVersion,
-         environment: null !== (LC = null == kC ? void 0 : kC["deployment.environment"]) && void 0 !== LC ? LC : null == CC ? void 0 : CC.environment,
+         serviceName: null !== (Ds = null !== (Ks = null == Bs ? void 0 : Bs["service.name"]) && void 0 !== Ks ? Ks : null == ss ? void 0 : ss.serviceName) && void 0 !== Ds ? Ds : null == Qs ? void 0 : Qs.serviceNameDefault,
+         serviceVersion: null !== (ls = null == Bs ? void 0 : Bs["service.version"]) && void 0 !== ls ? ls : null == ss ? void 0 : ss.serviceVersion,
+         environment: null !== (Fs = null == Bs ? void 0 : Bs["deployment.environment"]) && void 0 !== Fs ? Fs : null == ss ? void 0 : ss.environment,
```

#### 341. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10205` → after: `L10205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10205) · [Before (L10205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10205)

```diff
-         maxQueueSize: hC,
+         maxQueueSize: as,
```

#### 342. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10221` → after: `L10221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10221) · [Before (L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10221)

```diff
-         const lC = CC instanceof Error ? CC : new Error(DC);
+         const fs = ss instanceof Error ? ss : new Error(Qs);
```

#### 343. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10465` → after: `L10465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10465) · [Before (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10465)

```diff
-             CC === Ll.LogsQueue && DC(null != lC ? lC : [])
+             ss === Uf.LogsQueue && Qs(null != fs ? fs : [])
```

#### 344. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10506` → after: `L10506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10506) · [Before (L10506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10506)

```diff
-               error: new Error(`logs request failed with status ${lC}`)
+               error: new Error(`logs request failed with status ${fs}`)
```

#### 345. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10512` → after: `L10512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10512) · [Before (L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10512)

```diff
-               error: null !== (DC = CC.error) && void 0 !== DC ? DC : new Error(`logs request failed with status ${lC}`)
+               error: null !== (Qs = ss.error) && void 0 !== Qs ? Qs : new Error(`logs request failed with status ${fs}`)
```

#### 346. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10575-L10576` → after: `L10575-L10576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10575-L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10575-L10576) · [Before (L10575-L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10575-L10576)

```diff
-             hC = FL(DC.url);
-           if (hC && "http:" !== hC.protocol && "https:" !== hC.protocol) return;
+             as = EF(Qs.url);
+           if (as && "http:" !== as.protocol && "https:" !== as.protocol) return;
```

#### 347. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10578` → after: `L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10578) · [Before (L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10578)

```diff
-               url: (null == hC ? void 0 : hC.href) || DC.url,
+               url: (null == as ? void 0 : as.href) || Qs.url,
```

#### 348. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10585` → after: `L10585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10585) · [Before (L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10585)

```diff
-               const DC = rk.has(CC) ? CC : "_OTHER";
+               const Qs = yB.has(ss) ? ss : "_OTHER";
```

#### 349. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10591` → after: `L10591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10591) · [Before (L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10591)

```diff
-             })(kC.method)), hC ? (CC => {
+             })(Bs.method)), as ? (ss => {
```

#### 350. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10599` → after: `L10599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10599) · [Before (L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10599)

```diff
-             })(hC) : {}), bC ? {
+             })(as) : {}), Us ? {
```

#### 351. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10623` → after: `L10623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10623) · [Before (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10623)

```diff
-           const [lC, oC] = aC, PC = yk(null !== (LC = null !== (vC = null == oC ? void 0 : oC.method) && void 0 !== vC ? vC : null == lC ? void 0 : lC.method) && void 0 !== LC ? LC : "GET", null !== (bC = null == lC ? void 0 : lC.url) && void 0 !== bC ? bC : lC);
+           const [fs, Ts] = ws, Ds = eB(null !== (Fs = null !== (vs = null == Ts ? void 0 : Ts.method) && void 0 !== vs ? vs : null == fs ? void 0 : fs.method) && void 0 !== Fs ? Fs : "GET", null !== (Us = null == fs ? void 0 : fs.url) && void 0 !== Us ? Us : fs);
```

#### 352. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10735` → after: `L10735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10735) · [Before (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10735)

```diff
-           return DC = DC.replace(fP, sP), DC = DC.replace(GP, sP), DC = DC.replace(gP, `$1${sP}`), DC = DC.replace(YP, hA), DC = DC.replace(zP, sP), DC = DC.replace(pP, `$1${sP}`), DC = DC.replace(CA, `$1${sP}`), DC
+           return Qs = Qs.replace(RD, JD), Qs = Qs.replace(PD, JD), Qs = Qs.replace(oD, `$1${JD}`), Qs = Qs.replace(sK, AK), Qs = Qs.replace(SD, JD), Qs = Qs.replace(fK, `$1${JD}`), Qs = Qs.replace(TK, `$1${JD}`), Qs
```

#### 353. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10775` → after: `L10775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10775) · [Before (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10775)

```diff
-             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (CC = null === (DC = this._lazyLoadedSessionRecording) || void 0 === DC ? void 0 : DC.status) && void 0 !== CC ? CC : this._recordingSta … [truncated]
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ss = null === (Qs = this._lazyLoadedSessionRecording) || void 0 === Qs ? void 0 : Qs.status) && void 0 !== ss ? ss : this._recordingSta … [truncated]
```

#### 354. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10846-L10847` → after: `L10846-L10847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10846-L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10846-L10847) · [Before (L10846-L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10846-L10847)

```diff
-             const lC = sl(CC) ? CC : parseFloat(CC);
-             return "number" != typeof(oC = lC) || !Number.isFinite(oC) || 0 > oC || oC > 1 ? (hh.warn(`${DC} must be between 0 and 1. Ignoring invalid value:`, CC), null) : lC;
+             const fs = Jf(ss) ? ss : parseFloat(ss);
+             return "number" != typeof(Ts = fs) || !Number.isFinite(Ts) || 0 > Ts || Ts > 1 ? (Aa.warn(`${Qs} must be between 0 and 1. Ignoring invalid value:`, ss), null) : fs;
```

#### 355. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10859` → after: `L10859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10859) · [Before (L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10859)

```diff
-                     AC = null != aC ? aC : PC;
+                     Ks = null != ws ? ws : Ds;
```

#### 356. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10910` → after: `L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L10910) · [Before (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L10910)

```diff
-               DC = "object" == typeof CC ? CC : JSON.parse(CC)
+               Qs = "object" == typeof ss ? ss : JSON.parse(ss)
```

#### 357. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11024` → after: `L11024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11024) · [Before (L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11024)

```diff
-             } : xl(CC) ? CC : {}
+             } : Cf(ss) ? ss : {}
```

#### 358. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11048` → after: `L11048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11048) · [Before (L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11048)

```diff
-               tA.error(`Error capturing ${CC} pageview`, DC)
+               VK.error(`Error capturing ${ss} pageview`, Qs)
```

#### 359. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11112` → after: `L11112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11112) · [Before (L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11112)

```diff
-               clearInterval(null !== (CC = this._flushInterval) && void 0 !== CC ? CC : void 0), this._removeListeners(), this.getAndClearBuffer()
+               clearInterval(null !== (ss = this._flushInterval) && void 0 !== ss ? ss : void 0), this._removeListeners(), this.getAndClearBuffer()
```

#### 360. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11160` → after: `L11160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11160) · [Before (L11160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11160)

```diff
-                     KC = null === (aC = null !== (PC = null === (AC = oC.ownerDocument) || void 0 === AC ? void 0 : AC.defaultView) && void 0 !== PC ? PC : zD) || void 0 === aC ? void 0 : aC.getComputedStyle(oC).position
+                     ls = null === (ws = null !== (Ds = null === (Ks = Ts.ownerDocument) || void 0 === Ks ? void 0 : Ks.defaultView) && void 0 !== Ds ? Ds : oQ) || void 0 === ws ? void 0 : ws.getComputedStyle(Ts).position
```

#### 361. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11217-L11218` → after: `L11217-L11218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11217-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11217-L11218) · [Before (L11217-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11217-L11218)

```diff
-                 [`$web_vitals_${DC.name}_event`]: Ea({}, DC),
-                 [`$web_vitals_${DC.name}_value`]: DC.value
+                 [`$web_vitals_${Qs.name}_event`]: jw({}, Qs),
+                 [`$web_vitals_${Qs.name}_value`]: Qs.value
```

#### 362. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11236` → after: `L11236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11236) · [Before (L11236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11236)

```diff
-               const aC = sl(CC.navigationId) || "string" == typeof CC.navigationId ? `navigation:${CC.navigationId}` : `url:${oC}`;
+               const ws = Jf(ss.navigationId) || "string" == typeof ss.navigationId ? `navigation:${ss.navigationId}` : `url:${Ts}`;
```

#### 363. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11282` → after: `L11282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11282) · [Before (L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11282)

```diff
-             return Bl(lC) ? (null === (DC = this._instance.persistence) || void 0 === DC ? void 0 : DC.props.$web_vitals_allowed_metrics) || Kh : lC
+             return tf(fs) ? (null === (Qs = this._instance.persistence) || void 0 === Qs ? void 0 : Qs.props.$web_vitals_allowed_metrics) || Ua : fs
```

#### 364. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11289` → after: `L11289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11289) · [Before (L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11289)

```diff
-             return Ul(CC) ? CC ? Kh : [] : Rl(CC) ? CC : Lh
+             return uf(ss) ? ss ? Ua : [] : Gf(ss) ? ss : Ha
```

#### 365. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11300` → after: `L11300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11300) · [Before (L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11300)

```diff
-             return CC > 0 && 6e4 >= CC ? Ah : CC
+             return ss > 0 && 6e4 >= ss ? va : ss
```

#### 366. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11306` → after: `L11306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11306) · [Before (L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11306)

```diff
-             return Ul(DC) ? DC : this._enabledServerSide
+             return uf(Qs) ? Qs : this._enabledServerSide
```

#### 367. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11364-L11365` → after: `L11364-L11365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11364-L11365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11364-L11365) · [Before (L11364-L11365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11364-L11365)

```diff
-                 refillRate: null !== (DC = null !== (lC = CC.exceptionRateLimiterRefillRate) && void 0 !== lC ? lC : CC.__exceptionRateLimiterRefillRate) && void 0 !== DC ? DC : 1,
-                 bucketSize: null !== (oC = null !== (aC = CC.exceptionRateLimiterBucketSize) && void 0 !== aC ? aC : CC.__exceptionRateLimiterBucketSize) && void 0 !== oC ? oC : 10
+                 refillRate: null !== (Qs = null !== (fs = ss.exceptionRateLimiterRefillRate) && void 0 !== fs ? fs : ss.__exceptionRateLimiterRefillRate) && void 0 !== Qs ? Qs : 1,
+                 bucketSize: null !== (Ts = null !== (ws = ss.exceptionRateLimiterBucketSize) && void 0 !== ws ? ws : ss.__exceptionRateLimiterBucketSize) && void 0 !== Ts ? Ts : 10
```

#### 368. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11414` → after: `L11414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11414) · [Before (L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11414)

```diff
-               const aC = null !== (DC = null == CC || null === (lC = CC.$exception_list) || void 0 === lC || null === (lC = lC[0]) || void 0 === lC ? void 0 : lC.type) && void 0 !== DC ? DC : "Exception";
+               const ws = null !== (Qs = null == ss || null === (fs = ss.$exception_list) || void 0 === fs || null === (fs = fs[0]) || void 0 === fs ? void 0 : fs.type) && void 0 !== Qs ? Qs : "Exception";
```

#### 369. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11466` → after: `L11466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11466) · [Before (L11466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11466)

```diff
-                     const DC = CC.map((CC => `${CC.function}|${CC.filename}|${CC.lineno}|${CC.colno}|${CC.module}`));
+                     const Qs = ss.map((ss => `${ss.function}|${ss.filename}|${ss.lineno}|${ss.colno}|${ss.module}`));
```

#### 370. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11483` → after: `L11483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11483) · [Before (L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11483)

```diff
-             }("web:javascript", qa, Ja)), this._instance = CC, this._suppressionRules = null !== (DC = null === (lC = this._instance.persistence) || void 0 === lC ? void 0 : lC.get_property("$error_tracking_suppression_rules")) && void 0 !== DC ? DC : [], this._exceptionStepsConf … [truncated]
+             }("web:javascript", iw, zw)), this._instance = ss, this._suppressionRules = null !== (Qs = null === (fs = this._instance.persistence) || void 0 === fs ? void 0 : fs.get_property("$error_tracking_suppression_rules")) && void 0 !== Qs ? Qs : [], this._exceptionStepsConf … [truncated]
```

#### 371. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11493` → after: `L11493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11493) · [Before (L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11493)

```diff
-             const PC = null !== (DC = null === (lC = aC.errorTracking) || void 0 === lC ? void 0 : lC.suppressionRules) && void 0 !== DC ? DC : [],
+             const Ds = null !== (Qs = null === (fs = ws.errorTracking) || void 0 === fs ? void 0 : fs.suppressionRules) && void 0 !== Qs ? Qs : [],
```

#### 372. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11504` → after: `L11504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11504) · [Before (L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11504)

```diff
-             return null !== (CC = null != lC ? lC : DC) && void 0 !== CC && CC
+             return null !== (ss = null != fs ? fs : Qs) && void 0 !== ss && ss
```

#### 373. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11566` → after: `L11566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11566) · [Before (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11566)

```diff
-                   return "string" == typeof DC && DC.length > 0 ? DC : void 0
+                   return "string" == typeof Qs && Qs.length > 0 ? Qs : void 0
```

#### 374. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11586` → after: `L11586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11586) · [Before (L11586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11586)

```diff
-               return 0 === DC.length ? CC : Ea(Ea({}, CC), {}, {
+               return 0 === Qs.length ? ss : jw(jw({}, ss), {}, {
```

#### 375. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11604` → after: `L11604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11604) · [Before (L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11604)

```diff
-             return null !== (CC = null === (DC = this._instance.config.error_tracking) || void 0 === DC ? void 0 : DC.exception_steps) && void 0 !== CC ? CC : {}
+             return null !== (ss = null === (Qs = this._instance.config.error_tracking) || void 0 === Qs ? void 0 : Qs.exception_steps) && void 0 !== ss ? ss : {}
```

#### 376. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11636` → after: `L11636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11636) · [Before (L11636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11636)

```diff
-                 return null !== (DC = null === (lC = CC.stacktrace) || void 0 === lC ? void 0 : lC.frames) && void 0 !== DC ? DC : []
+                 return null !== (Qs = null === (fs = ss.stacktrace) || void 0 === fs ? void 0 : fs.frames) && void 0 !== Qs ? Qs : []
```

#### 377. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11659` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11659) · [Before (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11659)

```diff
-                 return oC ? lC === DC : lC.includes(DC)
+                 return Ts ? fs === Qs : fs.includes(Qs)
```

#### 378. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11680` → after: `L11680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11680) · [Before (L11680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11680)

```diff
-               const PC = null !== (DC = null === (lC = CC[0].stacktrace) || void 0 === lC ? void 0 : lC.frames) && void 0 !== DC ? DC : [],
+               const Ds = null !== (Qs = null === (fs = ss[0].stacktrace) || void 0 === fs ? void 0 : fs.frames) && void 0 !== Qs ? Qs : [],
```

#### 379. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11748` → after: `L11748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11748) · [Before (L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11748)

```diff
-                   const lC = `Product Tours API could not be loaded, status: ${oC}`;
+                   const fs = `Product Tours API could not be loaded, status: ${Ts}`;
```

#### 380. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11847` → after: `L11847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11847) · [Before (L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11847)

```diff
-               $set: hC
+               $set: as
```

#### 381. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11851-L11852` → after: `L11851-L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11851-L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11851-L11852) · [Before (L11851-L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11851-L11852)

```diff
-                 properties: Ea(Ea(Ea({}, CC.properties), hC ? {
-                   $set: Ea(Ea({}, null !== (DC = null === (lC = CC.properties) || void 0 === lC ? void 0 : lC.$set) && void 0 !== DC ? DC : {}), hC)
+                 properties: jw(jw(jw({}, ss.properties), as ? {
+                   $set: jw(jw({}, null !== (Qs = null === (fs = ss.properties) || void 0 === fs ? void 0 : fs.$set) && void 0 !== Qs ? Qs : {}), as)
```

#### 382. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11854` → after: `L11854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11854) · [Before (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11854)

```diff
-                   $set_once: Ea(Ea({}, null !== (oC = null === (aC = CC.properties) || void 0 === aC ? void 0 : aC.$set_once) && void 0 !== oC ? oC : {}), cC)
+                   $set_once: jw(jw({}, null !== (Ts = null === (ws = ss.properties) || void 0 === ws ? void 0 : ws.$set_once) && void 0 !== Ts ? Ts : {}), Hs)
```

#### 383. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11856` → after: `L11856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11856) · [Before (L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11856)

```diff
-                 elements_chain: null !== (PC = null === (AC = CC.properties) || void 0 === AC ? void 0 : AC.$elements_chain) && void 0 !== PC ? PC : "",
+                 elements_chain: null !== (Ds = null === (Ks = ss.properties) || void 0 === Ks ? void 0 : Ks.$elements_chain) && void 0 !== Ds ? Ds : "",
```

#### 384. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11879` → after: `L11879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11879) · [Before (L11879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11879)

```diff
-               hC = new WeakSet,
+               as = new WeakSet,
```

#### 385. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11888` → after: `L11888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11888) · [Before (L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11888)

```diff
-                 if (hC.has(CC)) return CC;
+                 if (as.has(ss)) return ss;
```

#### 386. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11890` → after: `L11890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11890) · [Before (L11890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11890)

```diff
-                 return DC && hC.add(DC), DC
+                 return Qs && as.add(Qs), Qs
```

#### 387. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11892` → after: `L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11892) · [Before (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11892)

```diff
-               rC = CC => CC.map((CC => "string" == typeof CC ? CC : QC(CC))).filter((CC => !Sl(CC)));
+               As = ss => ss.map((ss => "string" == typeof ss ? ss : Os(ss))).filter((ss => !df(ss)));
```

#### 388. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11950` → after: `L11950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11950) · [Before (L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11950)

```diff
-                 !DC.errored && this._bufferedInvocations.length && (Rh.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${CC.id}`), this._bufferedInvocations.forEach((CC => this._runWithPreparedSiteAppElements((() => {
+                 !Qs.errored && this._bufferedInvocations.length && (Ga.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ss.id}`), this._bufferedInvocations.forEach((ss => this._runWithPreparedSiteAppElements((() => {
```

#### 389. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11957` → after: `L11957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11957) · [Before (L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11957)

```diff
-               DC.errored = !aC, DC.loaded = !0, Rh.info(`Site app with id ${CC.id} ${aC?"loaded":"errored"}`), oC && lC()
+               Qs.errored = !ws, Qs.loaded = !0, Ga.info(`Site app with id ${ss.id} ${ws?"loaded":"errored"}`), Ts && fs()
```

#### 390. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11975` → after: `L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11975) · [Before (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11975)

```diff
-               Rh.error(`Error while processing buffered events PostHog app with config id ${CC.id}`, lC), DC.errored = !0
+               Ga.error(`Error while processing buffered events PostHog app with config id ${ss.id}`, fs), Qs.errored = !0
```

#### 391. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11997` → after: `L11997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L11997) · [Before (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L11997)

```diff
-               Rh.error(`Error while processing event ${CC.event} for site app ${lC.id}`, DC)
+               Ga.error(`Error while processing event ${ss.event} for site app ${fs.id}`, Qs)
```

#### 392. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12013` → after: `L12013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12013) · [Before (L12013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12013)

```diff
-                   Kl[`__$$ph_site_app_${KC}`] = this._instance, null === (PC = Kl.__PosthogExtensions__) || void 0 === PC || null === (AC = PC.loadSiteApp) || void 0 === AC || AC.call(PC, this._instance, LC, (CC => {
+                   vf[`__$$ph_site_app_${ls}`] = this._instance, null === (Ds = vf.__PosthogExtensions__) || void 0 === Ds || null === (Ks = Ds.loadSiteApp) || void 0 === Ks || Ks.call(Ds, this._instance, Fs, (ss => {
```

#### 393. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12041` → after: `L12041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12041) · [Before (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12041)

```diff
-             return null !== (CC = null !== (DC = this._instance.config.tracing_headers) && void 0 !== DC ? DC : this._instance.config.addTracingHeaders) && void 0 !== CC ? CC : this._instance.config.__add_tracing_headers
+             return null !== (ss = null !== (Qs = this._instance.config.tracing_headers) && void 0 !== Qs ? Qs : this._instance.config.addTracingHeaders) && void 0 !== ss ? ss : this._instance.config.__add_tracing_headers
```

#### 394. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12073` → after: `L12073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12073) · [Before (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12073)

```diff
-                 url: this._instance.requestRouter.endpointFor(null !== (oC = DC.target) && void 0 !== oC ? oC : "api", lC),
+                 url: this._instance.requestRouter.endpointFor(null !== (Ts = Qs.target) && void 0 !== Ts ? Ts : "api", fs),
```

#### 395. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12097` → after: `L12097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12097) · [Before (L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12097)

```diff
-             return null !== (CC = Kl.ph_toolbar_state) && void 0 !== CC ? CC : 0
+             return null !== (ss = vf.ph_toolbar_state) && void 0 !== ss ? ss : 0
```

#### 396. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12109` → after: `L12109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12109) · [Before (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12109)

```diff
-             CC = null !== (oC = CC) && void 0 !== oC ? oC : zD.location, lC = null !== (aC = lC) && void 0 !== aC ? aC : zD.history;
+             ss = null !== (Ts = ss) && void 0 !== Ts ? Ts : oQ.location, fs = null !== (ws = fs) && void 0 !== ws ? ws : oQ.history;
```

#### 397. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12215` → after: `L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12215) · [Before (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12215)

```diff
-               lC && oC && (CC._logInfo(`previewing web experiments ${lC} && ${oC}`), this.getWebExperiments((CC => {
+               fs && Ts && (ss._logInfo(`previewing web experiments ${fs} && ${Ts}`), this.getWebExperiments((ss => {
```

#### 398. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12236` → after: `L12236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12236) · [Before (L12236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12236)

```diff
-             aC && aC.length > 0 && (CC._logInfo(`Previewing web experiment [${aC[0].name}] with variant [${lC}]`), this._applyTransforms(aC[0].name, lC, aC[0].variants[lC].transforms))
+             ws && ws.length > 0 && (ss._logInfo(`Previewing web experiment [${ws[0].name}] with variant [${fs}]`), this._applyTransforms(ws[0].name, fs, ws[0].variants[fs].transforms))
```

#### 399. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12248` → after: `L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12248) · [Before (L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12248)

```diff
-               return !(null === (PC = DC.conditions) || void 0 === PC ? void 0 : PC.url) || Ck[null !== (AC = null === (KC = DC.conditions) || void 0 === KC ? void 0 : KC.urlMatchType) && void 0 !== AC ? AC : "icontains"](DC.conditions.url, CC)
+               return !(null === (Ds = Qs.conditions) || void 0 === Ds ? void 0 : Ds.url) || TB[null !== (Ks = null === (ls = Qs.conditions) || void 0 === ls ? void 0 : ls.urlMatchType) && void 0 !== Ks ? Ks : "icontains"](Qs.conditions.url, ss)
```

#### 400. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12263` → after: `L12263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12263) · [Before (L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12263)

```diff
-                 hC = !(null === (KC = CC.conditions) || void 0 === KC || null === (KC = KC.utm) || void 0 === KC ? void 0 : KC.utm_medium) || (null === (LC = CC.conditions) || void 0 === LC || null === (LC = LC.utm) || void 0 === LC ? void 0 : LC.utm_medium) == lC.utm_medium,
+                 as = !(null === (ls = ss.conditions) || void 0 === ls || null === (ls = ls.utm) || void 0 === ls ? void 0 : ls.utm_medium) || (null === (Fs = ss.conditions) || void 0 === Fs || null === (Fs = Fs.utm) || void 0 === Fs ? void 0 : Fs.utm_medium) == fs.utm_medium,
```

#### 401. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12265` → after: `L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12265) · [Before (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12265)

```diff
-               return DC && hC && kC && cC
+               return Qs && as && Bs && Hs
```

#### 402. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12271` → after: `L12271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12271) · [Before (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12271)

```diff
-             tA.info(`[WebExperiments] ${CC}`, lC)
+             VK.info(`[WebExperiments] ${ss}`, fs)
```

#### 403. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12277` → after: `L12277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12277) · [Before (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12277)

```diff
-                 CC._logInfo(`applying transform of variant ${lC} for experiment ${DC} `, oC);
+                 ss._logInfo(`applying transform of variant ${fs} for experiment ${Qs} `, Ts);
```

#### 404. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12303` → after: `L12303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12303) · [Before (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12303)

```diff
-             Bl(DC) || (Ul(DC) ? this._isConversationsEnabled = DC : (this._isConversationsEnabled = DC.enabled, this._remoteConfig = DC), this.loadIfEnabled())
+             tf(Qs) || (uf(Qs) ? this._isConversationsEnabled = Qs : (this._isConversationsEnabled = Qs.enabled, this._remoteConfig = Qs), this.loadIfEnabled())
```

#### 405. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12402` → after: `L12402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12402) · [Before (L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12402)

```diff
-             return null !== (CC = null === (DC = this._conversationsManager) || void 0 === DC ? void 0 : DC.getCurrentTicketId()) && void 0 !== CC ? CC : null
+             return null !== (ss = null === (Qs = this._conversationsManager) || void 0 === Qs ? void 0 : Qs.getCurrentTicketId()) && void 0 !== ss ? ss : null
```

#### 406. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12406` → after: `L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12406) · [Before (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12406)

```diff
-             return null !== (CC = null === (DC = this._conversationsManager) || void 0 === DC ? void 0 : DC.getWidgetSessionId()) && void 0 !== CC ? CC : null
+             return null !== (ss = null === (Qs = this._conversationsManager) || void 0 === Qs ? void 0 : Qs.getWidgetSessionId()) && void 0 !== ss ? ss : null
```

#### 407. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12508-L12510` → after: `L12508-L12510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12508-L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12508-L12510) · [Before (L12508-L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12508-L12510)

```diff
-                 serviceName: null !== (DC = null == AC ? void 0 : AC["service.name"]) && void 0 !== DC ? DC : null == CC ? void 0 : CC.serviceName,
-                 serviceVersion: null !== (lC = null == AC ? void 0 : AC["service.version"]) && void 0 !== lC ? lC : null == CC ? void 0 : CC.serviceVersion,
-                 environment: null !== (oC = null == AC ? void 0 : AC["deployment.environment"]) && void 0 !== oC ? oC : null == CC ? void 0 : CC.environment,
+                 serviceName: null !== (Qs = null == Ks ? void 0 : Ks["service.name"]) && void 0 !== Qs ? Qs : null == ss ? void 0 : ss.serviceName,
+                 serviceVersion: null !== (fs = null == Ks ? void 0 : Ks["service.version"]) && void 0 !== fs ? fs : null == ss ? void 0 : ss.serviceVersion,
+                 environment: null !== (Ts = null == Ks ? void 0 : Ks["deployment.environment"]) && void 0 !== Ts ? Ts : null == ss ? void 0 : ss.environment,
```

#### 408. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12513-L12514` → after: `L12513-L12514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12513-L12514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12513-L12514) · [Before (L12513-L12514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12513-L12514)

```diff
-                 flushIntervalMs: null !== (aC = null == CC ? void 0 : CC.flushIntervalMs) && void 0 !== aC ? aC : 1e4,
-                 maxSeriesPerFlush: null !== (PC = null == CC ? void 0 : CC.maxSeriesPerFlush) && void 0 !== PC ? PC : 1e3
+                 flushIntervalMs: null !== (ws = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== ws ? ws : 1e4,
+                 maxSeriesPerFlush: null !== (Ds = null == ss ? void 0 : ss.maxSeriesPerFlush) && void 0 !== Ds ? Ds : 1e3
```

#### 409. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12590` → after: `L12590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12590) · [Before (L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12590)

```diff
-                     error: new Error(`metrics request failed with status ${DC}`)
+                     error: new Error(`metrics request failed with status ${Qs}`)
```

#### 410. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12596` → after: `L12596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12596) · [Before (L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12596)

```diff
-                       error: null !== (lC = CC.error) && void 0 !== lC ? lC : new Error(`metrics request failed with status ${DC}`)
+                       error: null !== (fs = ss.error) && void 0 !== fs ? fs : new Error(`metrics request failed with status ${Qs}`)
```

#### 411. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12727` → after: `L12727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12727) · [Before (L12727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12727)

```diff
-                 let hC;
+                 let as;
```

#### 412. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12729` → after: `L12729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12729) · [Before (L12729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12729)

```diff
-                   hC = lC.apply(this === aC ? CC : this, cC)
+                   as = fs.apply(this === ws ? ss : this, Hs)
```

#### 413. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12733` → after: `L12733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12733) · [Before (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12733)

```diff
-                 return (kC = hC) && "function" == typeof kC.then ? Promise.resolve(hC).then((CC => (oC._captureToolCall(DC, aC, vC, sk(CC), bC), CC)), (CC => {
+                 return (Bs = as) && "function" == typeof Bs.then ? Promise.resolve(as).then((ss => (Ts._captureToolCall(Qs, ws, vs, tB(ss), Us), ss)), (ss => {
```

#### 414. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L12735` → after: `L12735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/290.js#L12735) · [Before (L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/290.js#L12735)

```diff
-                 })) : (oC._captureToolCall(DC, aC, vC, sk(hC), bC), hC);
+                 })) : (Ts._captureToolCall(Qs, ws, vs, tB(as), Us), as);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (u1vbvt.471173eb → qj933q.ae719458)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   42337: (CC, DC, lC) => {
+   42203: (ss, Qs, fs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L8-L11)

```diff
-     var oC = lC(5990),
-       aC = lC(38480),
-       PC = lC(1321),
-       AC = lC(38488);
+     var Ts = fs(5988),
+       ws = fs(38435),
+       Ds = fs(1272),
+       Ks = fs(38442);
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L17)

```diff
-         src: [`${PC.clientSideServerUrls.staticUrl}/sounds/music/${CC}.mp3`],
+         src: [`${Ds.clientSideServerUrls.staticUrl}/sounds/music/${ss}.mp3`],
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L22)

```diff
-         const DC = (0, aC.y)(CC);
+         const Qs = (0, ws.x)(ss);
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L28-L29)

```diff
-       const hC = DC ? bC.play() : bC.play(AC.c);
-       bC.volume(lC, hC), LC > 0 && bC.seek(LC, hC);
+       const as = Qs ? Us.play() : Us.play(Ks.c);
+       Us.volume(fs, as), Fs > 0 && Us.seek(Fs, as);
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L32)

```diff
-         return DC || CC > 0 ? CC : cC
+         return Qs || ss > 0 ? ss : Hs
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L36)

```diff
-           QC || (QC = !0, bC.off("play", yC, hC), bC.off("end", iC, hC), bC.off("loaderror", RC), bC.off("playerror", XC, hC), DC && bC.unload(), vC.onEnd(CC))
+           Os || (Os = !0, Us.off("play", Ms, as), Us.off("end", ys, as), Us.off("loaderror", ns), Us.off("playerror", es, as), Qs && Us.unload(), vs.onEnd(ss))
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L45)

```diff
-           console.error(`Could not play docs sound ${CC}`, lC), rC(!0)
+           console.error(`Could not play docs sound ${ss}`, fs), As(!0)
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L50)

```diff
-       return bC.on("play", yC, hC), bC.once("end", iC, hC), bC.once("loaderror", RC), bC.once("playerror", XC, hC), {
+       return Us.on("play", Ms, as), Us.once("end", ys, as), Us.once("loaderror", ns), Us.once("playerror", es, as), {
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L52)

```diff
-           bC.pause(hC)
+           Us.pause(as)
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L55)

```diff
-           bC.play(hC)
+           Us.play(as)
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L60)

```diff
-           bC.seek(DC > 0 ? Math.min(lC, DC) : lC, hC)
+           Us.seek(Qs > 0 ? Math.min(fs, Qs) : fs, as)
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L62-L63) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L62-L63)

```diff
-         ZE: () => {
-           const CC = bC.seek(hC);
+         oN: () => {
+           const ss = Us.seek(as);
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L68)

```diff
-           bC.volume(CC, hC)
+           Us.volume(ss, as)
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/291.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/291.js#L71)

```diff
-           QC || (bC.stop(hC), rC(!1))
+           Os || (Us.stop(as), As(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (u1vbvt.471173eb → qj933q.ae719458)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   42347: (CC, DC, lC) => {
+   42219: (ss, Qs, fs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L29` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L8-L29) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L8-L29)

```diff
-     lC(7655);
-     var oC = lC(81),
-       aC = lC(42352),
-       PC = lC(42639),
-       AC = lC(42747),
-       KC = lC(42788),
-       LC = lC(42810),
-       vC = lC(39266),
-       bC = lC(39136),
-       cC = lC(42937),
-       hC = lC(42983),
-       kC = (lC(43008), lC(1355)),
-       QC = lC(226),
-       rC = lC(1312),
-       yC = lC(22),
-       iC = lC(4038),
- ... (6 more removed lines; see GitHub link above)
+     fs(7603);
+     var Ts = fs(53),
+       ws = fs(42227),
+       Ds = fs(42484),
+       Ks = fs(42585),
+       ls = fs(42632),
+       Fs = fs(42650),
+       vs = fs(39164),
+       Us = fs(39044),
+       Hs = fs(42783),
+       as = fs(42845),
+       Bs = (fs(42871), fs(1303)),
+       Os = fs(192),
+       As = fs(1260),
+       Ms = fs(20),
+       ys = fs(4012),
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L84)

```diff
-       } = (0, rC.E)(), {
+       } = (0, As.D)(), {
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L86)

```diff
-       } = (0, yC.n)(["clientEscMenuOptions"]), LD = (0, oC.useRef)(null), vD = (0, oC.useRef)(null), bD = (0, oC.useRef)(null), cD = (0, iC.e)(LD), [hD, kD] = (0, oC.useState)(!1), [QD, rD] = (0, oC.useState)(!1), [yD, iD] = (0, oC.useState)(!0), XD = (0, oC.useRef)(!1), [RD, ED] … [truncated]
+       } = (0, Ms.o)(["clientEscMenuOptions"]), UQ = (0, Ts.useRef)(null), HQ = (0, Ts.useRef)(null), aQ = (0, Ts.useRef)(null), BQ = (0, ys.d)(UQ), [OQ, AQ] = (0, Ts.useState)(!1), [MQ, yQ] = (0, Ts.useState)(!1), [eQ, nQ] = (0, Ts.useState)(!0), NQ = (0, Ts.useRef)(!1), [cQ, GQ] … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L119)

```diff
-         tD = null !== SD && void 0 !== SD ? SD : qD,
+         iQ = null !== LQ && void 0 !== LQ ? LQ : mQ,
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L136)

```diff
-               return null !== (aC = null === (PC = DC.frequencies[CC + sD[0]]) || void 0 === PC || null === (AC = PC[lC + sD[1]]) || void 0 === AC ? void 0 : AC[oC + sD[2]]) && void 0 !== aC ? aC : 0
+               return null !== (ws = null === (Ds = Qs.frequencies[ss + tQ[0]]) || void 0 === Ds || null === (Ks = Ds[fs + tQ[1]]) || void 0 === Ks ? void 0 : Ks[Ts + tQ[2]]) && void 0 !== ws ? ws : 0
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L167)

```diff
-             }(tD.position, CD(tD), TD, ((DC, oC, aC) => (0, EC.F)(CC(DC, oC, aC), lC, dC)));
+             }(iQ.position, fQ(iQ), uQ, ((Qs, Ts, ws) => (0, Ns.x)(ss(Qs, Ts, ws), fs, Is)));
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L177)

```diff
-         } = (0, xC.e)({
+         } = (0, cs.g)({
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L180)

```diff
-           eh: CC => {
+           ra: ss => {
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L188)

```diff
-             }(null !== DC && void 0 !== DC ? DC : FD.current.fittedView, CC)))
+             }(null !== Qs && void 0 !== Qs ? Qs : VQ.current.fittedView, ss)))
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L198)

```diff
-             const lC = new aC.b(CC, !0, {
+             const fs = new ws.e(ss, !0, {
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L201-L202` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L201-L202) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L201-L202)

```diff
-               oC = new PC.e(lC),
-               [kC, QC, rC] = EC.S;
+               Ts = new Ds.d(fs),
+               [Bs, Os, As] = Ns.O;
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L204)

```diff
-             const yC = new AC.c("Heatmap3DCamera", bC.tQ.Zero(), oC);
+             const Ms = new Ks.e("Heatmap3DCamera", Us.rO.Zero(), Ts);
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L206)

```diff
-             const iC = new KC.b("Heatmap3DLight", new bC.tQ(.4, 1, -.6), oC);
+             const ys = new ls.b("Heatmap3DLight", new Us.rO(.4, 1, -.6), Ts);
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L210)

```diff
-             const RC = (0, cC.c)("Heatmap3DCells", {
+             const ns = (0, Hs.b)("Heatmap3DCells", {
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L213-L214` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L213-L214) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L213-L214)

```diff
-             RC.material = XC, RC.zr = !1, RC.qQ = !0, RC.isVisible = !1;
-             const xC = (0, cC.c)("Heatmap3DTranslucentCells", {
+             ns.material = es, ns.iA = !1, ns.JO = !0, ns.isVisible = !1;
+             const cs = (0, Hs.b)("Heatmap3DTranslucentCells", {
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L217)

```diff
-             xC.material = XC, xC.hasVertexAlpha = !0, xC.zr = !1, xC.qQ = !0, xC.isVisible = !1;
+             cs.material = es, cs.hasVertexAlpha = !0, cs.iA = !1, cs.JO = !0, cs.isVisible = !1;
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L220)

```diff
-             const wC = (0, cC.c)("Heatmap3DSchematicBlocks", {
+             const Cs = (0, Hs.b)("Heatmap3DSchematicBlocks", {
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L223-L224` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L223-L224) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L223-L224)

```diff
-             wC.material = nC, wC.zr = !1, wC.qQ = !0, wC.isVisible = !1;
-             const uC = (0, hC.c)("Heatmap3DTarget", {
+             Cs.material = Gs, Cs.iA = !1, Cs.JO = !0, Cs.isVisible = !1;
+             const ks = (0, as.b)("Heatmap3DTarget", {
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L227)

```diff
-             return uC.color = new vC.Color3(.06, .14, .23), uC.renderingGroupId = 1, uC.zr = !1, uC.isVisible = !1, {
+             return ks.color = new vs.Color3(.06, .14, .23), ks.renderingGroupId = 1, ks.iA = !1, ks.isVisible = !1, {
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L229)

```diff
-               mr: oC,
+               qA: Ts,
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L234)

```diff
-                 hy: new Float32Array(0),
+                 SA: new Float32Array(0),
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L253)

```diff
-           CC.fov !== DC.targetFieldOfView && (CC.fov += (DC.targetFieldOfView - CC.fov) * (CC.fov > DC.targetFieldOfView ? .3 : .2), Math.abs(DC.targetFieldOfView - CC.fov) < 5e-4 && (CC.fov = DC.targetFieldOfView), DC.needsRender = !0), DC.needsRender && (DC.mr.render(), DC.need … [truncated]
+           ss.fov !== Qs.targetFieldOfView && (ss.fov += (Qs.targetFieldOfView - ss.fov) * (ss.fov > Qs.targetFieldOfView ? .3 : .2), Math.abs(Qs.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = Qs.targetFieldOfView), Qs.needsRender = !0), Qs.needsRender && (Qs.qA.render(), Qs.need … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L277)

```diff
-             }(null !== CC && void 0 !== CC ? CC : FD.current.fittedView, DC.movementX * oC, DC.movementY * oC)))
+             }(null !== ss && void 0 !== ss ? ss : VQ.current.fittedView, Qs.movementX * Ts, Qs.movementY * Ts)))
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L287)

```diff
-         null !== CC && (CC.targetFieldOfView = MD * (nD ? jC : 1))
+         null !== ss && (ss.targetFieldOfView = pQ * (CQ ? hs : 1))
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L297)

```diff
-               vC = (0, EC.F)(CC, lC, oC);
+               vs = (0, Ns.x)(ss, fs, Ts);
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L299-L300` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L299-L300) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L299-L300)

```diff
-             const [bC, cC, hC] = (0, EC.t)((0, EC.M)(CC, lC)), kC = vC >= 1;
-             (kC ? aC : AC).push(DC.positions[3 * LC] + .5, DC.positions[3 * LC + 1] + .5, DC.positions[3 * LC + 2] + .5), (kC ? PC : KC).push(bC / 255, cC / 255, hC / 255, vC)
+             const [Us, Hs, as] = (0, Ns.q)((0, Ns.H)(ss, fs)), Bs = vs >= 1;
+             (Bs ? ws : Ks).push(Qs.positions[3 * Fs] + .5, Qs.positions[3 * Fs + 1] + .5, Qs.positions[3 * Fs + 2] + .5), (Bs ? Ds : ls).push(Us / 255, Hs / 255, as / 255, vs)
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L303)

```diff
-             hy: Float32Array.from(AC),
+             SA: Float32Array.from(Ks),
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L341)

```diff
-           const aC = (MC + 1) * QC.c.kc * Math.sqrt(3);
+           const ws = (ps + 1) * Os.i.BH * Math.sqrt(3);
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L358-L359` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L358-L359) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L358-L359)

```diff
-             width: `${cD.width}px`,
-             height: `${cD.height}px`
+             width: `${BQ.width}px`,
+             height: `${BQ.height}px`
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L381)

```diff
-             return xD && void 0 !== DC ? (CC.preventDefault(), void VC(DC)) : xD && (0, xC.c)("replayPlayPause", CC.code) && !(0, xC.c)("Zoom", CC.code) ? (CC.preventDefault(), void(CC.repeat || WC())) : xD && CC.code === ZC ? (CC.preventDefault(), void HC()) : xD && CC.code ===  … [truncated]
+             return jQ && void 0 !== Qs ? (ss.preventDefault(), void Ys(Qs)) : jQ && (0, cs.d)("replayPlayPause", ss.code) && !(0, cs.d)("Zoom", ss.code) ? (ss.preventDefault(), void(ss.repeat || bs())) : jQ && ss.code === ts ? (ss.preventDefault(), void gs()) : jQ && ss.code ===  … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L407)

```diff
-                 pitch: DC[1] < 0 ? qC : -qC
+                 pitch: Qs[1] < 0 ? ms : -ms
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L417)

```diff
-             }(null !== lC && void 0 !== lC ? lC : FD.current.fittedView, aD(eD), CC, DC)))
+             }(null !== fs && void 0 !== fs ? fs : VQ.current.fittedView, KQ(qQ), ss, Qs)))
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L425)

```diff
-             }(null !== CC && void 0 !== CC ? CC : FD.current.fittedView, aD(eD))))
+             }(null !== ss && void 0 !== ss ? ss : VQ.current.fittedView, KQ(qQ))))
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L433) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L433)

```diff
-             count: (0, kC.I)(JD.value)
+             count: (0, Bs.R)(EQ.value)
```

#### 36. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L442)

```diff
-             children: (0, wC.jsx)(RC.b, {
+             children: (0, Cs.jsx)(ns.e, {
```

#### 37. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L460)

```diff
-       } = (0, rC.E)(), LC = (0, oC.useRef)(null), vC = CD({
+       } = (0, As.D)(), Fs = (0, Ts.useRef)(null), vs = fQ({
```

#### 38. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L463) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L463)

```diff
-       }), bC = DD(DC), cC = vD(vC, bC), hC = VC + HC + 2, kC = OC.flatMap((CC => [1, -1].map((DC => {
+       }), Us = TQ(Qs), Hs = HQ(vs, Us), as = Ys + gs + 2, Bs = zs.flatMap((ss => [1, -1].map((Qs => {
```

#### 39. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L469-L470` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L469-L470) · [Before (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L469-L470)

```diff
-           endX: hC + LD(lC, bC) * VC,
-           endY: hC - LD(lC, cC) * VC,
+           endX: as + UQ(fs, Us) * Ys,
+           endY: as - UQ(fs, Hs) * Ys,
```

#### 40. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L476-L477` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L476-L477) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L476-L477)

```diff
-         width: 2 * hC,
-         height: 2 * hC,
+         width: 2 * as,
+         height: 2 * as,
```

#### 41. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L489) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L489)

```diff
-             side: null === aC ? null : null !== (DC = null === (lC = kC[Number(aC)]) || void 0 === lC ? void 0 : lC.direction) && void 0 !== DC ? DC : null,
+             side: null === ws ? null : null !== (Qs = null === (fs = Bs[Number(ws)]) || void 0 === fs ? void 0 : fs.direction) && void 0 !== Qs ? Qs : null,
```

#### 42. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L511-L512` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L511-L512) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L511-L512)

```diff
-               x1: hC,
-               y1: hC,
+               x1: as,
+               y1: as,
```

#### 43. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L524)

```diff
-               r: lC ? HC : HC - 1,
+               r: fs ? gs : gs - 1,
```

#### 44. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L530)

```diff
-                 children: `${KC("View from")} ${lC?"+":"\u2212"}${CC.name}`
+                 children: `${ls("View from")} ${fs?"+":"\u2212"}${ss.name}`
```

#### 45. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L543) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L543)

```diff
-           }, `${lC?"+":"-"}${CC.name}`)
+           }, `${fs?"+":"-"}${ss.name}`)
```

#### 46. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L547-L548` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L547-L548) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L547-L548)

```diff
-           cx: hC,
-           cy: hC,
+           cx: as,
+           cy: as,
```

#### 47. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L567)

```diff
-         KC = [0, 2].map((CC => Math.floor((AC[CC] + aC[CC]) / QC.c.kc))),
+         ls = [0, 2].map((ss => Math.floor((Ks[ss] + ws[ss]) / Os.i.BH))),
```

#### 48. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L574) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L574)

```diff
-         for (let oC = KC[DC] - MC; oC <= KC[DC] + MC + 1; oC++) lC.push(oC * QC.c.kc - aC[CC]);
+         for (let Ts = ls[Qs] - ps; Ts <= ls[Qs] + ps + 1; Ts++) fs.push(Ts * Os.i.BH - ws[ss]);
```

#### 49. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L577-L579` → after: `L577-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L577-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L577-L579) · [Before (L577-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L577-L579)

```diff
-       for (const vC of rC) iC.push([new bC.tQ(kC[0], yC, vC), new bC.tQ(kC[kC.length - 1], yC, vC)]);
-       for (const vC of kC) iC.push([new bC.tQ(vC, yC, rC[0]), new bC.tQ(vC, yC, rC[rC.length - 1])]);
-       const XC = (0, hC.c)("Heatmap3DChunkGrid", {
+       for (const vs of As) ys.push([new Us.rO(Bs[0], Ms, vs), new Us.rO(Bs[Bs.length - 1], Ms, vs)]);
+       for (const vs of Bs) ys.push([new Us.rO(vs, Ms, As[0]), new Us.rO(vs, Ms, As[As.length - 1])]);
+       const es = (0, as.b)("Heatmap3DChunkGrid", {
```

#### 50. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L581-L582` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L581-L582) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L581-L582)

```diff
-       }, CC.mr);
-       XC.color = new vC.Color3(.45, .6, .78), XC.zr = !1, XC.isVisible = cC, CC.chunkGrid = XC, CC.chunkGridCentre = KC, CC.needsRender = !0
+       }, ss.qA);
+       es.color = new vs.Color3(.45, .6, .78), es.iA = !1, es.isVisible = Hs, ss.chunkGrid = es, ss.chunkGridCentre = ls, ss.needsRender = !0
```

#### 51. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L586) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L586)

```diff
-       CC.wDC("matrix", function(CC, DC) {
+       ss.VQs("matrix", function(ss, Qs) {
```

#### 52. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L593)

```diff
-       }(DC, oC), 16, !0), CC.wDC("color", lC, 4, !0), CC.isVisible = oC > 0
+       }(Qs, Ts), 16, !0), ss.VQs("color", fs, 4, !0), ss.isVisible = Ts > 0
```

#### 53. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L606-L608` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L606-L608) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L606-L608)

```diff
-         const CC = lC.hy[3 * vC] - oC[0],
-           DC = lC.hy[3 * vC + 1] - oC[1],
-           aC = lC.hy[3 * vC + 2] - oC[2];
+         const ss = fs.SA[3 * vs] - Ts[0],
+           Qs = fs.SA[3 * vs + 1] - Ts[1],
+           ws = fs.SA[3 * vs + 2] - Ts[2];
```

#### 54. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L615)

```diff
-         KC.set(lC.hy.subarray(3 * CC, 3 * CC + 3), 3 * DC), LC.set(lC.colours.subarray(4 * CC, 4 * CC + 4), 4 * DC)
+         ls.set(fs.SA.subarray(3 * ss, 3 * ss + 3), 3 * Qs), Fs.set(fs.colours.subarray(4 * ss, 4 * ss + 4), 4 * Qs)
```

#### 55. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/292.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/292.js#L620)

```diff
-       const lC = (lC, oC, aC) => new bC.tQ(0 === lC ? CC[0] : DC[0], 0 === oC ? CC[1] : DC[1], 0 === aC ? CC[2] : DC[2]),
+       const fs = (fs, Ts, ws) => new Us.rO(0 === fs ? ss[0] : Qs[0], 0 === Ts ? ss[1] : Qs[1], 0 === ws ? ss[2] : Qs[2]),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (u1vbvt.471173eb → qj933q.ae719458)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (901 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   42756: (CC, DC, lC) => {
+   42593: (ss, Qs, fs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L6-L7)

```diff
-       d: () => yC,
-       g: () => RC
+       b: () => Ms,
+       c: () => ns
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L9-L21` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L9-L21) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L9-L21)

```diff
-     var oC = lC(42530),
-       aC = lC(42534),
-       PC = lC(42669),
-       AC = lC(39174),
-       KC = lC(39144),
-       LC = lC(42763),
-       vC = lC(40814),
-       bC = lC(39182),
-       cC = lC(42405),
-       hC = lC(40182),
-       kC = lC(39847),
-       QC = lC(42484),
-       rC = lC(42557);
+     var Ts = fs(42400),
+       ws = fs(42406),
+       Ds = fs(42498),
+       Ks = fs(39081),
+       ls = fs(39049),
+       Fs = fs(42601),
+       vs = fs(40759),
+       Us = fs(39095),
+       Hs = fs(42282),
+       as = fs(40111),
+       Bs = fs(39764),
+       Os = fs(42360),
+       As = fs(42422);
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L24)

```diff
-       let DC, lC, bC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC = LC.c,
+       let Qs, fs, Us, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs, us = Fs.b,
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L65)

```diff
-           if (this.mode === CC.PERSPECTIVE_CAMERA) this.fovMode === CC.FOVMODE_VERTICAL_FIXED ? (lC = 2 * this.minZ * Math.tan(this.fov / 2), DC = this.eQ().getAspectRatio(this) * lC) : (DC = 2 * this.minZ * Math.tan(this.fov / 2), lC = DC / this.eQ().getAspectRatio(this));
+           if (this.mode === ss.PERSPECTIVE_CAMERA) this.fovMode === ss.FOVMODE_VERTICAL_FIXED ? (fs = 2 * this.minZ * Math.tan(this.fov / 2), Qs = this.tO().getAspectRatio(this) * fs) : (Qs = 2 * this.minZ * Math.tan(this.fov / 2), fs = Qs / this.tO().getAspectRatio(this));
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L67-L68` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L67-L68) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L67-L68)

```diff
-             const CC = this.eQ().getRenderWidth() / 2,
-               oC = this.eQ().getRenderHeight() / 2;
+             const ss = this.tO().getRenderWidth() / 2,
+               Ts = this.tO().getRenderHeight() / 2;
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L123)

```diff
-           (0, QC.b)(), super(DC, aC, !1), this.inputs = (0, oC.k)(this, dC), this._position = (0, oC.k)(this, MC, KC.k.Zero()), this._upVector = ((0, oC.k)(this, IC), (0, oC.k)(this, eC, KC.k.Up())), this.oblique = ((0, oC.k)(this, qC), null), this._orthoLeft = null, this._orthoR … [truncated]
+           (0, Os.b)(), super(Qs, ws, !1), this.inputs = (0, Ts.l)(this, Is), this._position = (0, Ts.l)(this, ps, ls.m.Zero()), this._upVector = ((0, Ts.l)(this, xs), (0, Ts.l)(this, qs, ls.m.Up())), this.oblique = ((0, Ts.l)(this, ms), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L138)

```diff
-           return "ci"
+           return "oM"
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L167)

```diff
-           super._initCache(), this._cache.position = new KC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new KC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+           super._initCache(), this._cache.position = new ls.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new ls.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L170)

```diff
-           CC || super._updateCache(), this._cache.position.mF(this.position), this._cache.upVector.mF(this.upVector)
+           ss || super._updateCache(), this._cache.position.RJ(this.position), this._cache.upVector.RJ(this.upVector)
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L182)

```diff
-           const oC = this.eQ();
+           const Ts = this.tO();
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L217)

```diff
-           return !CC.isReusable() && this._postProcesses.indexOf(CC) > -1 ? (vC.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == DC || DC < 0 ? this._postProcesses.push(CC) : null === this._postProcesses[DC] ? this._postProcesses[DC] = CC : … [truncated]
+           return !ss.isReusable() && this._postProcesses.indexOf(ss) > -1 ? (vs.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Qs || Qs < 0 ? this._postProcesses.push(ss) : null === this._postProcesses[Qs] ? this._postProcesses[Qs] = ss : … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L220)

```diff
-           const DC = this._postProcesses.indexOf(CC); - 1 !== DC && (this._postProcesses[DC] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.RoC(), this._cascadePostProcessesToRigCams()
+           const Qs = this._postProcesses.indexOf(ss); - 1 !== Qs && (this._postProcesses[Qs] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.VTs(), this._cascadePostProcessesToRigCams()
```

#### 14. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L226)

```diff
-           return KC.d.Identity()
+           return ls.c.Identity()
```

#### 15. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L229)

```diff
-           return !CC && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.YV().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
+           return !ss && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.Rm().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L241-L243` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L241-L243) · [Before (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L241-L243)

```diff
-           const oC = this.eQ(),
-             aC = this.YV(),
-             PC = oC.FaC;
+           const Ts = this.tO(),
+             ws = this.Rm(),
+             Ds = Ts.UDs;
```

#### 17. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L246)

```diff
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = oC.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), DC = aC.useRightHandedSystem ? KC.d.PerspectiveFovRHToRef … [truncated]
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Ts.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Qs = ws.useRightHandedSystem ? ls.c.PerspectiveFovRHToRef … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L250)

```diff
-             aC.useRightHandedSystem ? this.oblique ? KC.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -CC, this.orthoRight ?? CC, this.orthoBottom ?? -DC, this.orthoTop ?? DC, PC ? lC : this.minZ, PC ? this.minZ : lC, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+             ws.useRightHandedSystem ? this.oblique ? ls.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Qs, this.orthoTop ?? Qs, Ds ? fs : this.minZ, Ds ? this.minZ : fs, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L258)

```diff
-           return (this.radius || (this.target ? KC.k.Distance(this.position, this.target) : this.position.length())) + CC
+           return (this.radius || (this.target ? ls.m.Distance(this.position, this.target) : this.position.length())) + ss
```

#### 20. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L276)

```diff
-           throw (0, cC.l)("Ray")
+           throw (0, Hs.i)("Ray")
```

#### 21. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L279)

```diff
-           throw (0, cC.l)("Ray")
+           throw (0, Hs.i)("Ray")
```

#### 22. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L283)

```diff
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.YV().stopAnimation(this), this.YV().removeCamera … [truncated]
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.Rm().stopAnimation(this), this.Rm().removeCamera … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L302)

```diff
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.YV().eQ().releaseRenderPassId(this.renderPassId), super.dispose(DC, lC)
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.Rm().tO().releaseRenderPassId(this.renderPassId), super.dispose(Qs, fs)
```

#### 24. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L339)

```diff
-           return KC.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.eQ().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+           return ls.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.tO().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L348)

```diff
-           for (let CC = 0; CC < this._rigCameras.length; CC++) this._rigCameras[CC].minZ = this.minZ, this._rigCameras[CC].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[CC].fov = this.fov, this._rigCameras[CC].upVector.mF(this.upVector);
+           for (let ss = 0; ss < this._rigCameras.length; ss++) this._rigCameras[ss].minZ = this.minZ, this._rigCameras[ss].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ss].fov = this.fov, this._rigCameras[ss].upVector.RJ(this.upVector);
```

#### 26. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L354)

```diff
-           return CC.uniqueId = this.uniqueId, CC.type = this.getClassName(), this.parent && this.parent._serializeAsParent(CC), this.inputs && this.inputs.serialize(CC), rC.e.AppendSerializedAnimations(this, CC), CC.Ey = this.serializeAnimationRanges(), CC.isEnabled = this.isEnab … [truncated]
+           return ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ss), this.inputs && this.inputs.serialize(ss), As.e.AppendSerializedAnimations(this, ss), ss.DM = this.serializeAnimationRanges(), ss.isEnabled = this.isEnab … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L358)

```diff
-           const oC = rC.e.Clone(CC.GetConstructorFromName(this.getClassName(), DC, this.YV(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           const Ts = As.e.Clone(ss.GetConstructorFromName(this.getClassName(), Qs, this.Rm(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
```

#### 28. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L362)

```diff
-           const DC = KC.k.Zero();
+           const Qs = ls.m.Zero();
```

#### 29. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L369)

```diff
-           KC.k.TransformNormalToRef(CC, this.getWorldMatrix(), DC)
+           ls.m.TransformNormalToRef(ss, this.getWorldMatrix(), Qs)
```

#### 30. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L374)

```diff
-           const AC = LC.c.Construct(DC, lC, oC, {
+           const Ks = Fs.b.Construct(Qs, fs, Ts, {
```

#### 31. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L384)

```diff
-           let CC = this.YV().useRightHandedSystem ? -1 : 1;
+           let ss = this.Rm().useRightHandedSystem ? -1 : 1;
```

#### 32. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L389)

```diff
-         DC = [(0, aC.F)("position")], lC = [(0, aC.F)("upVector")], bC = [(0, aC.J)()], yC = [(0, aC.J)()], iC = [(0, aC.J)()], XC = [(0, aC.J)()], RC = [(0, aC.J)()], EC = [(0, aC.J)()], xC = [(0, aC.J)()], nC = [(0, aC.J)()], wC = [(0, aC.J)()], uC = [(0, aC.J)()], jC = [(0, aC … [truncated]
+         Qs = [(0, ws.F)("position")], fs = [(0, ws.F)("upVector")], Us = [(0, ws.J)()], Ms = [(0, ws.J)()], ys = [(0, ws.J)()], es = [(0, ws.J)()], ns = [(0, ws.J)()], Ns = [(0, ws.J)()], cs = [(0, ws.J)()], Gs = [(0, ws.J)()], Cs = [(0, ws.J)()], ks = [(0, ws.J)()], hs = [(0, ws … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L399)

```diff
-         }, null, dC), (0, oC.g)(CC, null, yC, {
+         }, null, Is), (0, Ts.i)(ss, null, Ms, {
```

#### 34. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L409)

```diff
-         }, null, dC), (0, oC.g)(CC, null, iC, {
+         }, null, Is), (0, Ts.i)(ss, null, ys, {
```

#### 35. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L419)

```diff
-         }, null, dC), (0, oC.g)(CC, null, XC, {
+         }, null, Is), (0, Ts.i)(ss, null, es, {
```

#### 36. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L429)

```diff
-         }, null, dC), (0, oC.g)(CC, null, wC, {
+         }, null, Is), (0, Ts.i)(ss, null, Cs, {
```

#### 37. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L439)

```diff
-         }, null, dC), (0, oC.g)(CC, null, uC, {
+         }, null, Is), (0, Ts.i)(ss, null, ks, {
```

#### 38. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L449)

```diff
-         }, null, dC), (0, oC.g)(null, null, DC, {
+         }, null, Is), (0, Ts.i)(null, null, Qs, {
```

#### 39. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L462)

```diff
-         }, MC, IC), (0, oC.g)(null, null, lC, {
+         }, ps, xs), (0, Ts.i)(null, null, fs, {
```

#### 40. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L475)

```diff
-         }, eC, qC), (0, oC.g)(null, null, RC, {
+         }, qs, ms), (0, Ts.i)(null, null, ns, {
```

#### 41. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L488)

```diff
-         }, tC, FC), (0, oC.g)(null, null, EC, {
+         }, is, Vs), (0, Ts.i)(null, null, Ns, {
```

#### 42. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L501)

```diff
-         }, JC, OC), (0, oC.g)(null, null, xC, {
+         }, Es, zs), (0, Ts.i)(null, null, cs, {
```

#### 43. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L514` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L514) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L514)

```diff
-         }, VC, HC), (0, oC.g)(null, null, nC, {
+         }, Ys, gs), (0, Ts.i)(null, null, Gs, {
```

#### 44. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L527)

```diff
-         }, WC, mC), (0, oC.g)(null, null, jC, {
+         }, bs, Ws), (0, Ts.i)(null, null, hs, {
```

#### 45. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L540)

```diff
-         }, fC, GC), (0, oC.g)(null, null, SC, {
+         }, Xs, Rs), (0, Ts.i)(null, null, Zs, {
```

#### 46. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L553)

```diff
-         }, gC, zC), (0, oC.g)(null, null, BC, {
+         }, Ps, os), (0, Ts.i)(null, null, Ls, {
```

#### 47. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L566)

```diff
-         }, YC, NC), (0, oC.g)(null, null, sC, {
+         }, Ss, sQ), (0, Ts.i)(null, null, ds, {
```

#### 48. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L579)

```diff
-         }, pC, CD), (0, oC.g)(null, null, ZC, {
+         }, QQ, fQ), (0, Ts.i)(null, null, ts, {
```

#### 49. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L592)

```diff
-         }, DD, lD), (0, oC.g)(null, null, UC, {
+         }, TQ, wQ), (0, Ts.i)(null, null, rs, {
```

#### 50. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L612)

```diff
-         throw (0, cC.l)("UniversalCamera")
+         throw (0, Hs.i)("UniversalCamera")
```

#### 51. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L620)

```diff
-       if (void 0 !== CC.parentId && (aC._waitingParentId = CC.parentId), void 0 !== CC.parentInstanceIndex && (aC._waitingParentInstanceIndex = CC.parentInstanceIndex), aC.inputs && (aC.inputs.parse(CC), aC._setupInputs()), CC.upVector && (aC.upVector = KC.k.FromArray(CC.upVector … [truncated]
+       if (void 0 !== ss.parentId && (ws._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (ws._waitingParentInstanceIndex = ss.parentInstanceIndex), ws.inputs && (ws.inputs.parse(ss), ws._setupInputs()), ss.upVector && (ws.upVector = ls.m.FromArray(ss.upVector … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L629)

```diff
-             oC = (0, bC.e)("BABYLON.Animation");
+             Ts = (0, Us.d)("BABYLON.Animation");
```

#### 53. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L632)

```diff
-         LC.c.ParseAnimationRanges(aC, CC, DC)
+         Fs.b.ParseAnimationRanges(ws, ss, Qs)
```

#### 54. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L634)

```diff
-       return CC.autoAnimate && DC.beginAnimation(aC, CC.autoAnimateFrom, CC.autoAnimateTo, CC.autoAnimateLoop, CC.autoAnimateSpeed || 1), void 0 !== CC.isEnabled && aC.fn(CC.isEnabled), aC
+       return ss.autoAnimate && Qs.beginAnimation(ws, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), void 0 !== ss.isEnabled && ws.JG(ss.isEnabled), ws
```

#### 55. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L642)

```diff
-   42774: (CC, DC, lC) => {
+   42615: (ss, Qs, fs) => {
```

#### 56. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L644)

```diff
-       d: () => aC
+       b: () => ws
```

#### 57. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L646)

```diff
-     var oC = lC(39144);
+     var Ts = fs(39049);
```

#### 58. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L649)

```diff
-         this._cameraPosition = DC, this._behavior = lC, this.activeInput = !1, this.speed = 1, this.P_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
+         this._cameraPosition = Qs, this._behavior = fs, this.activeInput = !1, this.speed = 1, this.x_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L652)

```diff
-         const CC = this._scene.eQ().getDeltaTime(),
+         const ss = this._scene.tO().getDeltaTime(),
```

#### 60. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L654-L656` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L654-L656) · [Before (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L654-L656)

```diff
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.pCC(0), this.rotationDeltaCurrentFrame.pCC(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.ZDC(this._calculateCurrentVelocity(this._p … [truncated]
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.yQs(0), this.rotationDeltaCurrentFrame.yQs(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.WQs(this._calculateCurrentVelocity(this._p … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L659)

```diff
-         this._rotationVelocity.pCC(0), this.rotationAccumulatedPixels.pCC(0)
+         this._rotationVelocity.yQs(0), this.rotationAccumulatedPixels.yQs(0)
```

#### 62. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L662)

```diff
-         this._panVelocity.pCC(0), this.panAccumulatedPixels.pCC(0)
+         this._panVelocity.yQs(0), this.panAccumulatedPixels.yQs(0)
```

#### 63. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L671) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L671)

```diff
-         const DC = this._scene.eQ().getDeltaTime(),
+         const Qs = this._scene.tO().getDeltaTime(),
```

#### 64. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L682)

```diff
-         return CC > 0 ? CC : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+         return ss > 0 ? ss : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
```

#### 65. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L686)

```diff
-         const aC = this._scene.eQ().getDeltaTime(),
+         const ws = this._scene.tO().getDeltaTime(),
```

#### 66. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L692)

```diff
-           oC += DC / PC * (CC > 0 ? (1 - AC) / CC : 1)
+           Ts += Qs / Ds * (ss > 0 ? (1 - Ks) / ss : 1)
```

#### 67. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L698)

```diff
-   42778: (CC, DC, lC) => {
+   42619: (ss, Qs, fs) => {
```

#### 68. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L700)

```diff
-       e: () => oC
+       c: () => Ts
```

#### 69. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L812)

```diff
-   42752: (CC, DC, lC) => {
+   42587: (ss, Qs, fs) => {
```

#### 70. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L817-L826` → after: `L817-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L817-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L817-L826) · [Before (L817-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L817-L826)

```diff
-     var oC = lC(42530),
-       aC = lC(42534),
-       PC = lC(42756),
-       AC = lC(39144),
-       KC = lC(39147),
-       LC = lC(42772),
-       vC = lC(42763),
-       bC = lC(42774),
-       cC = lC(42778);
-     class hC extends bC.d {
+     var Ts = fs(42400),
+       ws = fs(42406),
+       Ds = fs(42593),
+       Ks = fs(39049),
+       ls = fs(39054),
+       Fs = fs(42607),
+       vs = fs(42601),
+       Us = fs(42615),
+       Hs = fs(42619);
+     class as extends Us.b {
```

#### 71. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L828)

```diff
-         super(CC, DC, lC), this.input = new cC.e({
+         super(ss, Qs, fs), this.input = new Hs.c({
```

#### 72. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L856-L857` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L856-L857) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L856-L857)

```diff
-     const kC = AC.d.Zero(),
-       QC = AC.e.Identity();
+     const Bs = Ks.c.Zero(),
+       Os = Ks.d.Identity();
```

#### 73. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L860)

```diff
-         let DC, lC, vC, bC, cC = PC.d,
+         let Qs, fs, vs, Us, Hs = Ds.b,
```

#### 74. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L877) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L877)

```diff
-             super(CC, DC, lC, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new AC.k(0, 0, 0), this.cameraRotation = new AC.i(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, oC.k)(this, rC, !1), this.rotation =  … [truncated]
+             super(ss, Qs, fs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Ks.m(0, 0, 0), this.cameraRotation = new Ks.k(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Ts.l)(this, As, !1), this.rotation =  … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L881-L882` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L881-L882) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L881-L882)

```diff
-             const DC = AC.g.tQ[0],
-               lC = AC.g.tQ[1];
+             const Qs = Ks.i.rO[0],
+               fs = Ks.i.rO[1];
```

#### 76. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L897)

```diff
-             return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.c … [truncated]
+             return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.c … [truncated]
```

#### 77. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L900` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L900) · [Before (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L900)

```diff
-             super._initCache(), this._cache.lockedTarget = new AC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new AC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new AC.e(Number.MAX_VALUE, Number.MAX … [truncated]
+             super._initCache(), this._cache.lockedTarget = new Ks.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Ks.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Ks.d(Number.MAX_VALUE, Number.MAX … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L905)

```diff
-             DC ? this._cache.lockedTarget ? this._cache.lockedTarget.mF(DC) : this._cache.lockedTarget = DC.clone() : this._cache.lockedTarget = null, this._cache.rotation.mF(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.mF(this.rotationQuaternion)
+             Qs ? this._cache.lockedTarget ? this._cache.lockedTarget.RJ(Qs) : this._cache.lockedTarget = Qs.clone() : this._cache.lockedTarget = null, this._cache.rotation.RJ(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.RJ(this.rotationQuaternion)
```

#### 79. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L913)

```diff
-             const CC = this.eQ();
+             const ss = this.tO();
```

#### 80. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L917)

```diff
-             this.upVector.normalize(), this._initialFocalDistance = CC.subtract(this.position).length(), this.position.z === CC.z && (this.position.z += KC.c), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.YV().useRightHandedSystem ? AC.d.LookAtR … [truncated]
+             this.upVector.normalize(), this._initialFocalDistance = ss.subtract(this.position).length(), this.position.z === ss.z && (this.position.z += ls.e), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.Rm().useRightHandedSystem ? Ks.c.LookAtR … [truncated]
```

#### 81. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L919` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L919) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L919)

```diff
-             AC.e.FromRotationMatrixToRef(kC, DC), DC.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
+             Ks.d.FromRotationMatrixToRef(Bs, Qs), Qs.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
```

#### 82. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L934-L935` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L934-L935) · [Before (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L934-L935)

```diff
-             if (this.parent) return this.parent.getWorldMatrix().invertToRef(AC.g.Matrix[0]), AC.k.TransformNormalToRef(this.cameraDirection, AC.g.Matrix[0], AC.g.tQ[0]), this._deferredPositionUpdate.addInPlace(AC.g.tQ[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this … [truncated]
-             this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.mF(this._deferredPositionUpdate)
+             if (this.parent) return this.parent.getWorldMatrix().invertToRef(Ks.i.Matrix[0]), Ks.m.TransformNormalToRef(this.cameraDirection, Ks.i.Matrix[0], Ks.i.rO[0]), this._deferredPositionUpdate.addInPlace(Ks.i.rO[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this … [truncated]
+             this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.RJ(this._deferredPositionUpdate)
```

#### 83. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L940) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L940)

```diff
-             CC.panAccumulatedPixels.addInPlace(this.cameraDirection), CC.rotationAccumulatedPixels.x += this.cameraRotation.x, CC.rotationAccumulatedPixels.y += this.cameraRotation.y, CC.computeCurrentFrameDeltas(), this.cameraDirection.mF(CC.panDeltaCurrentFrame), this.cameraRot … [truncated]
+             ss.panAccumulatedPixels.addInPlace(this.cameraDirection), ss.rotationAccumulatedPixels.x += this.cameraRotation.x, ss.rotationAccumulatedPixels.y += this.cameraRotation.y, ss.computeCurrentFrameDeltas(), this.cameraDirection.RJ(ss.panDeltaCurrentFrame), this.cameraRot … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L942)

```diff
-             !DC && Math.abs(this.cameraDirection.x) < lC && Math.abs(this.cameraDirection.y) < lC && Math.abs(this.cameraDirection.z) < lC && (this.cameraDirection.pCC(0), CC.resetPanVelocity());
+             !Qs && Math.abs(this.cameraDirection.x) < fs && Math.abs(this.cameraDirection.y) < fs && Math.abs(this.cameraDirection.z) < fs && (this.cameraDirection.yQs(0), ss.resetPanVelocity());
```

#### 85. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L946)

```diff
-             if (this._deferredUpdated = !1, this._deferredRotationUpdate.mF(this.rotation), this._deferredPositionUpdate.mF(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.mF(this.rotationQuaternion), aC && this._updatePosition(), PC) {
+             if (this._deferredUpdated = !1, this._deferredRotationUpdate.RJ(this.rotation), this._deferredPositionUpdate.RJ(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.RJ(this.rotationQuaternion), ws && this._updatePosition(), Ds) {
```

#### 86. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L951-L952` → after: `L951-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L951-L952) · [Before (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L951-L952)

```diff
-               if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.mF(this._deferredRotationUpdate), this.rotationQuaternion) {
-                 this._deferredRotationUpdate.lengthSquared() && (AC.e.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 :  … [truncated]
+               if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.RJ(this._deferredRotationUpdate), this.rotationQuaternion) {
+                 this._deferredRotationUpdate.lengthSquared() && (Ks.d.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 :  … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L955)

```diff
-             this.cameraDirection.pCC(0), this.cameraRotation.set(0, 0), super._checkInputs()
+             this.cameraDirection.yQs(0), this.cameraRotation.set(0, 0), super._checkInputs()
```

#### 88. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L958)

```diff
-             this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : AC.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+             this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Ks.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 89. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L961) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L961)

```diff
-             return AC.k.TransformNormalToRef(AC.k.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+             return Ks.m.TransformNormalToRef(Ks.m.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 90. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L964)

```diff
-             return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuat … [truncated]
+             return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuat … [truncated]
```

#### 91. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L967)

```diff
-             if (this.YV().useRightHandedSystem ? AC.d.LookAtRHToRef(CC, DC, lC, this._viewMatrix) : AC.d.LookAtLHToRef(CC, DC, lC, this._viewMatrix), this.parent) {
+             if (this.Rm().useRightHandedSystem ? Ks.c.LookAtRHToRef(ss, Qs, fs, this._viewMatrix) : Ks.c.LookAtLHToRef(ss, Qs, fs, this._viewMatrix), this.parent) {
```

#### 92. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L973-L975` → after: `L973-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L973-L975) · [Before (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L973-L975)

```diff
-             if (this.cameraRigMode !== PC.d.RIG_MODE_NONE) {
-               const lC = new CC(DC, this.position.clone(), this.YV());
-               return lC.isRigCamera = !0, lC.rigParent = this, this.cameraRigMode === PC.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new AC.e), lC._cameraRigParams = {}, lC.rotationQuaternion = new AC.e), lC.mode = this.mode, lC.orthoLeft = this.orthoL … [truncated]
+             if (this.cameraRigMode !== Ds.b.RIG_MODE_NONE) {
+               const fs = new ss(Qs, this.position.clone(), this.Rm());
+               return fs.isRigCamera = !0, fs.rigParent = this, this.cameraRigMode === Ds.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Ks.d), fs._cameraRigParams = {}, fs.rotationQuaternion = new Ks.d), fs.mode = this.mode, fs.orthoLeft = this.orthoL … [truncated]
```

#### 93. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L983-L989` → after: `L983-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L983-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L983-L989) · [Before (L983-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L983-L989)

```diff
-               case PC.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-               case PC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-               case PC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-               case PC.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-               case PC.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-                 const lC = this.cameraRigMode === PC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                   oC = this.cameraRigMode === PC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+               case Ds.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case Ds.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case Ds.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+               case Ds.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case Ds.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+                 const fs = this.cameraRigMode === Ds.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                   Ts = this.cameraRigMode === Ds.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
```

#### 94. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L993-L994` → after: `L993-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L993-L994) · [Before (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L993-L994)

```diff
-               case PC.d.RIG_MODE_VR:
-                 CC.rotationQuaternion && DC.rotationQuaternion && this.rotationQuaternion ? (CC.rotationQuaternion.mF(this.rotationQuaternion), DC.rotationQuaternion.mF(this.rotationQuaternion)) : (CC.rotation.mF(this.rotation), DC.rotation.mF(this.rotation)), CC.position.mF(this … [truncated]
+               case Ds.b.RIG_MODE_VR:
+                 ss.rotationQuaternion && Qs.rotationQuaternion && this.rotationQuaternion ? (ss.rotationQuaternion.RJ(this.rotationQuaternion), Qs.rotationQuaternion.RJ(this.rotationQuaternion)) : (ss.rotation.RJ(this.rotation), Qs.rotation.RJ(this.rotation)), ss.position.RJ(this … [truncated]
```

#### 95. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1001) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1001)

```diff
-             AC.d.TranslationToRef(-oC.x, -oC.y, -oC.z, CC._TargetTransformMatrix), CC._TargetTransformMatrix.multiplyToRef(AC.d.RotationAxis(lC.upVector, DC), CC._RigCamTransformMatrix), AC.d.TranslationToRef(oC.x, oC.y, oC.z, CC._TargetTransformMatrix), CC._RigCamTransformMatrix … [truncated]
+             Ks.c.TranslationToRef(-Ts.x, -Ts.y, -Ts.z, ss._TargetTransformMatrix), ss._TargetTransformMatrix.multiplyToRef(Ks.c.RotationAxis(fs.upVector, Qs), ss._RigCamTransformMatrix), Ks.c.TranslationToRef(Ts.x, Ts.y, Ts.z, ss._TargetTransformMatrix), ss._RigCamTransformMatrix … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1008)

```diff
-           DC = [(0, aC.J)()], lC = [(0, aC.F)()], vC = [(0, aC.J)()], bC = [(0, aC.x)("lockedTargetId")], (0, oC.g)(null, null, DC, {
+           Qs = [(0, ws.J)()], fs = [(0, ws.F)()], vs = [(0, ws.J)()], Us = [(0, ws.y)("lockedTargetId")], (0, Ts.i)(null, null, Qs, {
```

#### 97. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1021) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1021)

```diff
-           }, rC, yC), (0, oC.g)(null, null, lC, {
+           }, As, Ms), (0, Ts.i)(null, null, fs, {
```

#### 98. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1034)

```diff
-           }, iC, XC), (0, oC.g)(null, null, vC, {
+           }, ys, es), (0, Ts.i)(null, null, vs, {
```

#### 99. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1047) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1047)

```diff
-           }, RC, EC), (0, oC.g)(null, null, bC, {
+           }, ns, Ns), (0, Ts.i)(null, null, Us, {
```

#### 100. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1066)

```diff
-         })(), CC._RigCamTransformMatrix = new AC.d, CC._TargetTransformMatrix = new AC.d, CC._TargetFocalPoint = new AC.k, CC
+         })(), ss._RigCamTransformMatrix = new Ks.c, ss._TargetTransformMatrix = new Ks.c, ss._TargetFocalPoint = new Ks.m, ss
```

#### 101. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1071) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1071)

```diff
-       yC || (yC = !0, vC.c.AddNodeConstructor("TargetCamera", ((CC, DC) => () => new rC(CC, AC.k.Zero(), DC))))
+       Ms || (Ms = !0, vs.b.AddNodeConstructor("TargetCamera", ((ss, Qs) => () => new As(ss, Ks.m.Zero(), Qs))))
```

#### 102. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1074` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1074) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1074)

```diff
-   42475: (CC, DC, lC) => {
+   42358: (ss, Qs, fs) => {
```

#### 103. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1076` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1076) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1076)

```diff
-       c: () => PC
+       e: () => Ds
```

#### 104. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1078) · [Before (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1078)

```diff
-     var oC = lC(42421);
+     var Ts = fs(42294);
```

#### 105. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1099-L1101` → after: `L1099-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1099-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1099-L1101) · [Before (L1099-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1099-L1101)

```diff
-   42576: (CC, DC, lC) => {
-     var oC = lC(42421),
-       aC = lC(42585);
+   42434: (ss, Qs, fs) => {
+     var Ts = fs(42294),
+       ws = fs(42441);
```

#### 106. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1103` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1103) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1103)

```diff
-     PC || (PC = !0, (0, aC.q)(), oC.c.prototype._loadFileAsync = async function(CC, DC, lC) {
+     Ds || (Ds = !0, (0, ws.o)(), Ts.c.prototype._loadFileAsync = async function(ss, Qs, fs) {
```

#### 107. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1113-L1114` → after: `L1113-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1113-L1114) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1113-L1114)

```diff
-   42568: (CC, DC, lC) => {
-     (0, lC(42484).b)()
+   42428: (ss, Qs, fs) => {
+     (0, fs(42360).b)()
```

#### 108. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1116)

```diff
-   42484: (CC, DC, lC) => {
+   42360: (ss, Qs, fs) => {
```

#### 109. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1120` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1120) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1120)

```diff
-     var oC = lC(42421);
+     var Ts = fs(42294);
```

#### 110. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1137-L1139` → after: `L1137-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1137-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1137-L1139) · [Before (L1137-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1137-L1139)

```diff
-             if (oC._releaseRenderPassId(CC), oC.PU)
-               for (let DC = 0; DC < oC.PU.length; ++DC) {
-                 oC.PU[DC]._removeDrawWrapper(CC)
+             if (Ts._releaseRenderPassId(ss), Ts.Zk)
+               for (let Qs = 0; Qs < Ts.Zk.length; ++Qs) {
+                 Ts.Zk[Qs]._removeDrawWrapper(ss)
```

#### 111. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1147-L1149` → after: `L1147-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1147-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1147-L1149) · [Before (L1147-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1147-L1149)

```diff
-   42625: (CC, DC, lC) => {
-     var oC = lC(42633),
-       aC = lC(42421);
+   42478: (ss, Qs, fs) => {
+     var Ts = fs(42481),
+       ws = fs(42294);
```

#### 112. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1151)

```diff
-     PC || (PC = !0, aC.c.GetCompatibleTextureLoader = oC.e)
+     Ds || (Ds = !0, ws.c.GetCompatibleTextureLoader = Ts.b)
```

#### 113. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1153)

```diff
-   42492: (CC, DC, lC) => {
+   42364: (ss, Qs, fs) => {
```

#### 114. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1155` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1155) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1155)

```diff
-       e: () => PC
+       d: () => Ds
```

#### 115. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1157` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1157) · [Before (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1157)

```diff
-     var oC = lC(42366);
+     var Ts = fs(42244);
```

#### 116. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1176-L1182` → after: `L1176-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1176-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1176-L1182) · [Before (L1176-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1176-L1182)

```diff
-   42504: (CC, DC, lC) => {
-     var oC = lC(42360),
-       aC = lC(40814),
-       PC = lC(42366),
-       AC = lC(42513),
-       KC = lC(42466);
-     class LC extends AC.c {
+   42375: (ss, Qs, fs) => {
+     var Ts = fs(42234),
+       ws = fs(40759),
+       Ds = fs(42244),
+       Ks = fs(42377),
+       ls = fs(42341);
+     class Fs extends Ks.d {
```

#### 117. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1191)

```diff
-           lC._bindUnboundFramebuffer(this._MSAAFramebuffer), oC.framebufferRenderbuffer(oC.FRAMEBUFFER, (0, KC.e)(CC.format) ? oC.DEPTH_STENCIL_ATTACHMENT : oC.DEPTH_ATTACHMENT, oC.RENDERBUFFER, aC.getMSAARenderBuffer()), lC._bindUnboundFramebuffer(DC)
+           fs._bindUnboundFramebuffer(this._MSAAFramebuffer), Ts.framebufferRenderbuffer(Ts.FRAMEBUFFER, (0, ls.c)(ss.format) ? Ts.DEPTH_STENCIL_ATTACHMENT : Ts.DEPTH_ATTACHMENT, Ts.RENDERBUFFER, ws.getMSAARenderBuffer()), fs._bindUnboundFramebuffer(Qs)
```

#### 118. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1239) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1239)

```diff
-         if (AC._bindUnboundFramebuffer(PC), AC.hr > 1) {
+         if (Ks._bindUnboundFramebuffer(Ds), Ks.DA > 1) {
```

#### 119. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1245) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1245)

```diff
-           const PC = void 0 !== lC ? CC.TEXTURE_CUBE_MAP_POSITIVE_X + lC : CC.TEXTURE_2D;
+           const Ds = void 0 !== fs ? ss.TEXTURE_CUBE_MAP_POSITIVE_X + fs : ss.TEXTURE_2D;
```

#### 120. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1300) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1300)

```diff
-         hC = this._currentFramebuffer,
+         as = this._currentFramebuffer,
```

#### 121. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1303` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1303) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1303)

```diff
-       if (this._bindUnboundFramebuffer(QC), lC._depthStencilBuffer = this._setupFramebufferDepthAttachments(AC, PC, bC, cC), !vC || vC.is2DArray || vC.is3D || kC.framebufferTexture2D(kC.FRAMEBUFFER, kC.COLOR_ATTACHMENT0, kC.TEXTURE_2D, vC._hardwareTexture.underlyingResource, 0),  … [truncated]
+       if (this._bindUnboundFramebuffer(Os), fs._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ks, Ds, Us, Hs), !vs || vs.is2DArray || vs.is3D || Bs.framebufferTexture2D(Bs.FRAMEBUFFER, Bs.COLOR_ATTACHMENT0, Bs.TEXTURE_2D, vs._hardwareTexture.underlyingResource, 0),  … [truncated]
```

#### 122. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1317` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1317) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1317)

```diff
-       if (bC.label = DC.label, !this._caps.depthTextureExtension) return aC.c.Error("Depth texture is not supported by your browser or hardware."), bC;
+       if (Us.label = Qs.label, !this._caps.depthTextureExtension) return ws.e.Error("Depth texture is not supported by your browser or hardware."), Us;
```

#### 123. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1325)

```diff
-         if (15 !== cC.depthTextureFormat && 16 !== cC.depthTextureFormat && 17 !== cC.depthTextureFormat && 13 !== cC.depthTextureFormat && 14 !== cC.depthTextureFormat && 18 !== cC.depthTextureFormat) return aC.c.Error(`Depth texture ${cC.depthTextureFormat} format is not suppor … [truncated]
+         if (15 !== Hs.depthTextureFormat && 16 !== Hs.depthTextureFormat && 17 !== Hs.depthTextureFormat && 13 !== Hs.depthTextureFormat && 14 !== Hs.depthTextureFormat && 18 !== Hs.depthTextureFormat) return ws.e.Error(`Depth texture ${Hs.depthTextureFormat} format is not suppor … [truncated]
```

#### 124. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1328` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1328) · [Before (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1328)

```diff
-       const hC = (0, KC.e)(bC.format),
+       const as = (0, ls.c)(Us.format),
```

#### 125. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1330-L1332` → after: `L1330-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1330-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1330-L1332) · [Before (L1330-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1330-L1332)

```diff
-         QC = hC ? PC.DEPTH_STENCIL : PC.DEPTH_COMPONENT,
-         rC = this._getInternalFormatFromDepthTextureFormat(bC.format, !0, hC);
-       return bC.is2DArray ? PC.texImage3D(vC, 0, rC, bC.width, bC.height, AC, 0, QC, kC, null) : bC.is3D ? PC.texImage3D(vC, 0, rC, bC.width, bC.height, LC, 0, QC, kC, null) : PC.texImage2D(vC, 0, rC, bC.width, bC.height, 0, QC, kC, null), this._bindTextureDirectly(vC, null), thi … [truncated]
+         Os = as ? Ds.DEPTH_STENCIL : Ds.DEPTH_COMPONENT,
+         As = this._getInternalFormatFromDepthTextureFormat(Us.format, !0, as);
+       return Us.is2DArray ? Ds.texImage3D(vs, 0, As, Us.width, Us.height, Ks, 0, Os, Bs, null) : Us.is3D ? Ds.texImage3D(vs, 0, As, Us.width, Us.height, Fs, 0, Os, Bs, null) : Ds.texImage2D(vs, 0, As, Us.width, Us.height, 0, Os, Bs, null), this._bindTextureDirectly(vs, null), thi … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1334` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1334) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1334)

```diff
-       if (this.hr < 2 || !CC) return 1;
+       if (this.DA < 2 || !ss) return 1;
```

#### 127. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1360` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1360) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1360)

```diff
-       vC.texParameteri(bC, vC.TEXTURE_MAG_FILTER, cC.mag), vC.texParameteri(bC, vC.TEXTURE_MIN_FILTER, cC.min), vC.texParameteri(bC, vC.TEXTURE_WRAP_S, vC.CLAMP_TO_EDGE), vC.texParameteri(bC, vC.TEXTURE_WRAP_T, vC.CLAMP_TO_EDGE), this.hr > 1 && (0 === oC ? (vC.texParameteri(bC, v … [truncated]
+       vs.texParameteri(Us, vs.TEXTURE_MAG_FILTER, Hs.mag), vs.texParameteri(Us, vs.TEXTURE_MIN_FILTER, Hs.min), vs.texParameteri(Us, vs.TEXTURE_WRAP_S, vs.CLAMP_TO_EDGE), vs.texParameteri(Us, vs.TEXTURE_WRAP_T, vs.CLAMP_TO_EDGE), this.DA > 1 && (0 === Ts ? (vs.texParameteri(Us, v … [truncated]
```

#### 128. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1363) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1363)

```diff
-   42352: (CC, DC, lC) => {
+   42227: (ss, Qs, fs) => {
```

#### 129. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1365` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1365) · [Before (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1365)

```diff
-       b: () => oC.c
+       e: () => Ts.b
```

#### 130. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1367-L1369` → after: `L1367-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1367-L1369) · [Before (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1367-L1369)

```diff
-     var oC = lC(42357);
-     (0, lC(42492).e)();
-     var aC = lC(42366);
+     var Ts = fs(42229);
+     (0, fs(42364).d)();
+     var ws = fs(42244);
```

#### 131. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1390-L1392` → after: `L1390-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1390-L1392) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1390-L1392)

```diff
-     var AC = lC(42360),
-       KC = lC(40814),
-       LC = lC(42459);
+     var Ks = fs(42234),
+       ls = fs(40759),
+       Fs = fs(42326);
```

#### 132. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1411` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1411) · [Before (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1411)

```diff
-           const hC = CC ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+           const as = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
```

#### 133. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1414` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1414) · [Before (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1414)

```diff
-           QC.baseWidth = lC, QC.baseHeight = oC, QC.baseDepth = aC, QC.width = lC, QC.height = oC, QC.depth = aC, QC.format = PC, QC.type = cC, QC.generateMipMaps = KC, QC.samplingMode = vC, CC ? QC.is3D = !0 : QC.is2DArray = !0, this._doNotHandleContextLost || (QC._bufferView =  … [truncated]
+           Os.baseWidth = fs, Os.baseHeight = Ts, Os.baseDepth = ws, Os.width = fs, Os.height = Ts, Os.depth = ws, Os.format = Ds, Os.type = Hs, Os.generateMipMaps = ls, Os.samplingMode = vs, ss ? Os.is3D = !0 : Os.is2DArray = !0, this._doNotHandleContextLost || (Os._bufferView =  … [truncated]
```

#### 134. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1416` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1416) · [Before (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1416)

```diff
-           return this._gl.texParameteri(hC, this._gl.TEXTURE_MAG_FILTER, rC.mag), this._gl.texParameteri(hC, this._gl.TEXTURE_MIN_FILTER, rC.min), KC && this._gl.generateMipmap(hC), this._bindTextureDirectly(hC, null), this._internalTexturesCache.push(QC), QC
+           return this._gl.texParameteri(as, this._gl.TEXTURE_MAG_FILTER, As.mag), this._gl.texParameteri(as, this._gl.TEXTURE_MIN_FILTER, As.min), ls && this._gl.generateMipmap(as), this._bindTextureDirectly(as, null), this._internalTexturesCache.push(Os), Os
```

#### 135. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1446-L1447` → after: `L1446-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1446-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1446-L1447) · [Before (L1446-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1446-L1447)

```diff
-         const hC = this._getSamplingParameters(KC, aC);
-         return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, hC.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, hC.min), aC && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, nu … [truncated]
+         const as = this._getSamplingParameters(ls, ws);
+         return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, as.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, as.min), ws && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, nu … [truncated]
```

#### 136. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1451-L1452` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1451-L1452) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1451-L1452)

```diff
-           hC = new AC.c(this, 8);
-         hC.isCube = !0, hC.format = lC, hC.type = oC, this._doNotHandleContextLost || (hC._bufferViewArray = CC);
+           as = new Ks.c(this, 8);
+         as.isCube = !0, as.format = fs, as.type = Ts, this._doNotHandleContextLost || (as._bufferViewArray = ss);
```

#### 137. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1455` → after: `L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1455) · [Before (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1455)

```diff
-         QC === cC.RGB && (QC = cC.RGBA), kC !== cC.FLOAT || this._caps.textureFloatLinearFiltering ? kC !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? kC !== cC.FLOAT || this._caps.textureFloatRender ? kC !== cC.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
+         Os === Hs.RGB && (Os = Hs.RGBA), Bs !== Hs.FLOAT || this._caps.textureFloatLinearFiltering ? Bs !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? Bs !== Hs.FLOAT || this._caps.textureFloatRender ? Bs !== Hs.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
```

#### 138. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1458-L1459` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1458-L1459) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1458-L1459)

```diff
-         hC.width = rC, hC.height = yC, hC.invertY = PC, hC._compression = bC;
-         if (!this.needPOTTextures || (0, LC.j)(hC.width) && (0, LC.j)(hC.height) || (aC = !1), CC) this.updateRawCubeTexture(hC, CC, lC, oC, PC, bC);
+         as.width = As, as.height = Ms, as.invertY = Ds, as._compression = Us;
+         if (!this.needPOTTextures || (0, Fs.f)(as.width) && (0, Fs.f)(as.height) || (ws = !1), ss) this.updateRawCubeTexture(as, ss, fs, Ts, Ds, Us);
```

#### 139. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1463-L1464` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1463-L1464) · [Before (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1463-L1464)

```diff
-           this._bindTextureDirectly(cC.TEXTURE_CUBE_MAP, hC, !0);
-           for (let lC = 0; lC < 6; lC++) bC ? cC.compressedTexImage2D(cC.TEXTURE_CUBE_MAP_POSITIVE_X + lC, DC, this.getCaps().s3tc[bC], hC.width, hC.height, 0, void 0) : cC.texImage2D(cC.TEXTURE_CUBE_MAP_POSITIVE_X + lC, DC, CC, hC.width, hC.height, 0, QC, kC, null);
+           this._bindTextureDirectly(Hs.TEXTURE_CUBE_MAP, as, !0);
+           for (let fs = 0; fs < 6; fs++) Us ? Hs.compressedTexImage2D(Hs.TEXTURE_CUBE_MAP_POSITIVE_X + fs, Qs, this.getCaps().s3tc[Us], as.width, as.height, 0, void 0) : Hs.texImage2D(Hs.TEXTURE_CUBE_MAP_POSITIVE_X + fs, Qs, ss, as.width, as.height, 0, Os, Bs, null);
```

#### 140. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1467` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1467) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1467)

```diff
-         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, hC, !0), CC && aC && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
+         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, as, !0), ss && ws && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
```

#### 141. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1469` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1469) · [Before (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1469)

```diff
-         return cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_MAG_FILTER, iC.mag), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_MIN_FILTER, iC.min), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_WRAP_S, cC.CLAMP_TO_EDGE), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_ … [truncated]
+         return Hs.texParameteri(Hs.TEXTURE_CUBE_MAP, Hs.TEXTURE_MAG_FILTER, ys.mag), Hs.texParameteri(Hs.TEXTURE_CUBE_MAP, Hs.TEXTURE_MIN_FILTER, ys.min), Hs.texParameteri(Hs.TEXTURE_CUBE_MAP, Hs.TEXTURE_WRAP_S, Hs.CLAMP_TO_EDGE), Hs.texParameteri(Hs.TEXTURE_CUBE_MAP, Hs.TEXTURE_ … [truncated]
```

#### 142. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1477) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1477)

```diff
-         const hC = this._getRGBABufferInternalSizedFormat(aC);
+         const as = this._getRGBABufferInternalSizedFormat(ws);
```

#### 143. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1482-L1483` → after: `L1482-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1482-L1483) · [Before (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1482-L1483)

```diff
-           AC ? vC.compressedTexImage2D(vC.TEXTURE_CUBE_MAP_POSITIVE_X + LC, KC, this.getCaps().s3tc[AC], DC.width, DC.height, 0, oC) : (kC && (oC = CC(oC, DC.width, DC.height, aC)), vC.texImage2D(vC.TEXTURE_CUBE_MAP_POSITIVE_X + LC, KC, hC, DC.width, DC.height, 0, cC, bC, oC))
-         }(!this.needPOTTextures || (0, LC.j)(DC.width) && (0, LC.j)(DC.height)) && DC.generateMipMaps && 0 === KC && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), DC.isReady = !0
+           Ks ? vs.compressedTexImage2D(vs.TEXTURE_CUBE_MAP_POSITIVE_X + Fs, ls, this.getCaps().s3tc[Ks], Qs.width, Qs.height, 0, Ts) : (Bs && (Ts = ss(Ts, Qs.width, Qs.height, ws)), vs.texImage2D(vs.TEXTURE_CUBE_MAP_POSITIVE_X + Fs, ls, as, Qs.width, Qs.height, 0, Hs, Us, Ts))
+         }(!this.needPOTTextures || (0, Fs.f)(Qs.width) && (0, Fs.f)(Qs.height)) && Qs.generateMipMaps && 0 === ls && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Qs.isReady = !0
```

#### 144. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1488` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1488) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1488)

```diff
-           hC = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
+           as = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
```

#### 145. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1490` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1490) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1490)

```diff
-           QC = this.createRawCubeTexture(null, oC, aC, PC, !AC, hC, cC, null);
+           Os = this.createRawCubeTexture(null, Ts, ws, Ds, !Ks, as, Hs, null);
```

#### 146. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1499) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1499)

```diff
-             const AC = oC instanceof Promise ? await oC : oC,
+             const Ks = Ts instanceof Promise ? await Ts : Ts,
```

#### 147. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1516` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1516) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1516)

```diff
-             } else this.updateRawCubeTexture(QC, AC, aC, PC, hC);
+             } else this.updateRawCubeTexture(Os, Ks, ws, Ds, as);
```

#### 148. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1526) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1526)

```diff
-     var bC = lC(42401);
+     var Us = fs(42277);
```

#### 149. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1544-L1545` → after: `L1544-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1544-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1544-L1545) · [Before (L1544-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1544-L1545)

```diff
-       let hC = void 0 !== CC.type ? this._getWebGLTextureType(CC.type) : cC.UNSIGNED_BYTE;
-       return KC ? PC || (PC = (0, bC.p)(CC.type, 4 * DC * lC)) : hC === cC.UNSIGNED_BYTE ? (PC || (PC = new Uint8Array(4 * DC * lC)), hC = cC.UNSIGNED_BYTE) : (PC || (PC = new Float32Array(4 * DC * lC)), hC = cC.FLOAT), AC && this.flushFramebuffer(), cC.readPixels(LC, vC, DC, lC, … [truncated]
+       let as = void 0 !== ss.type ? this._getWebGLTextureType(ss.type) : Hs.UNSIGNED_BYTE;
+       return ls ? Ds || (Ds = (0, Us.l)(ss.type, 4 * Qs * fs)) : as === Hs.UNSIGNED_BYTE ? (Ds || (Ds = new Uint8Array(4 * Qs * fs)), as = Hs.UNSIGNED_BYTE) : (Ds || (Ds = new Float32Array(4 * Qs * fs)), as = Hs.FLOAT), Ks && this.flushFramebuffer(), Hs.readPixels(Fs, vs, Qs, fs, … [truncated]
```

#### 150. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1555-L1557` → after: `L1555-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1555-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1555-L1557) · [Before (L1555-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1555-L1557)

```diff
-     }), (0, lC(42496).d)();
-     let hC = !1;
-     hC || (hC = !0, aC.ThinEngine.prototype._createDepthStencilCubeTexture = function(CC, DC) {
+     }), (0, fs(42373).e)();
+     let as = !1;
+     as || (as = !0, ws.ThinEngine.prototype._createDepthStencilCubeTexture = function(ss, Qs) {
```

#### 151. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1559) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1559)

```diff
-       if (lC.isCube = !0, 1 === this.hr) return KC.c.Error("Depth cube texture is not supported by WebGL 1."), lC;
+       if (fs.isCube = !0, 1 === this.DA) return ls.e.Error("Depth cube texture is not supported by WebGL 1."), fs;
```

#### 152. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1580)

```diff
-         hC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
+         as = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
```

#### 153. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1585-L1586` → after: `L1585-L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1585-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1585-L1586) · [Before (L1585-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1585-L1586)

```diff
-       return this.createCubeTextureBase(CC, DC, lC, !!oC, aC, PC, AC, vC, bC, cC, hC, kC, (CC => this._bindTextureDirectly(yC.TEXTURE_CUBE_MAP, CC, !0)), ((CC, DC) => {
-         const lC = this.needPOTTextures ? (0, LC.i)(DC[0].width, this._caps.maxCubemapTextureSize) : DC[0].width,
+       return this.createCubeTextureBase(ss, Qs, fs, !!Ts, ws, Ds, Ks, vs, Us, Hs, as, Bs, (ss => this._bindTextureDirectly(Ms.TEXTURE_CUBE_MAP, ss, !0)), ((ss, Qs) => {
+         const fs = this.needPOTTextures ? (0, Fs.e)(Qs[0].width, this._caps.maxCubemapTextureSize) : Qs[0].width,
```

#### 154. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1592` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1592) · [Before (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1592)

```diff
-         CC._useSRGBBuffer && 1 === this.hr && (cC = bC);
+         ss._useSRGBBuffer && 1 === this.DA && (Hs = Us);
```

#### 155. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1595` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1595) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1595)

```diff
-             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void KC.c.Warn("Cannot create canvas to resize texture.");
+             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void ls.e.Warn("Cannot create canvas to resize texture.");
```

#### 156. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1607)

```diff
-     lC(42504);
+     fs(42375);
```

#### 157. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1629) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1629)

```diff
-       1 !== oC.type || this._caps.textureFloat || (oC.type = 0, KC.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), aC.texParameteri(aC.TEXTURE_CUBE_MAP, aC.TEXTURE_MAG_FILTER, LC.mag), aC.texParameteri(aC.TEXTURE_CUBE_MAP … [truncated]
+       1 !== Ts.type || this._caps.textureFloat || (Ts.type = 0, ls.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), ws.texParameteri(ws.TEXTURE_CUBE_MAP, ws.TEXTURE_MAG_FILTER, Fs.mag), ws.texParameteri(ws.TEXTURE_CUBE_MAP … [truncated]
```

#### 158. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1634-L1635` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1634-L1635) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1634-L1635)

```diff
-     var rC = lC(42517),
-       yC = lC(42521);
+     var As = fs(42385),
+       Ms = fs(42393);
```

#### 159. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1643)

```diff
-         hC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
+         as = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
```

#### 160. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1647) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1647)

```diff
-         if (cC ? CC.info.sphericalPolynomial && (LC._sphericalPolynomial = CC.info.sphericalPolynomial) : LC._sphericalPolynomial = LC._sphericalPolynomial ?? new rC.i, LC._source = 9, this.getCaps().textureLOD) return void(PC && PC(LC));
+         if (Hs ? ss.info.sphericalPolynomial && (Fs._sphericalPolynomial = ss.info.sphericalPolynomial) : Fs._sphericalPolynomial = Fs._sphericalPolynomial ?? new As.d, Fs._source = 9, this.getCaps().textureLOD) return void(Ds && Ds(Fs));
```

#### 161. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1652-L1653` → after: `L1652-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1652-L1653) · [Before (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1652-L1653)

```diff
-           DDSTools: hC
-         } = await lC.e(630).then((() => lC(54642))), kC = [];
+           DDSTools: as
+         } = await fs.e(630).then((() => fs(54612))), Bs = [];
```

#### 162. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1664-L1665` → after: `L1664-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1664-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1664-L1665) · [Before (L1664-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1664-L1665)

```diff
-             this._unpackFlipY(DC.isCompressed), hC.UploadDDSLevels(this, XC, lC, DC, !0, 6, iC)
-           } else KC.c.Warn("DDS is the only prefiltered cube map supported so far.");
+             this._unpackFlipY(Qs.isCompressed), as.UploadDDSLevels(this, es, fs, Qs, !0, 6, ys)
+           } else ls.e.Warn("DDS is the only prefiltered cube map supported so far.");
```

#### 163. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1667` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1667) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1667)

```diff
-           const RC = new yC.b(DC);
+           const ns = new Ms.d(Qs);
```

#### 164. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1671` → after: `L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1671) · [Before (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1671)

```diff
-       }), LC, vC, bC, cC, oC, aC, null, void 0, !1, hC)
+       }), Fs, vs, Us, Hs, Ts, ws, null, void 0, !1, as)
```

#### 165. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1673` → after: `L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1673) · [Before (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1673)

```diff
-     var XC = lC(42444);
+     var es = fs(42315);
```

#### 166. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1678)

```diff
-       const oC = new XC.e(lC);
+       const Ts = new es.d(fs);
```

#### 167. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1683` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1683) · [Before (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1683)

```diff
-       const oC = new XC.e(lC);
+       const Ts = new es.d(fs);
```

#### 168. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1696-L1697` → after: `L1696-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1696-L1697) · [Before (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1696-L1697)

```diff
-     var EC = lC(42389),
-       xC = lC(42421);
+     var Ns = fs(42271),
+       cs = fs(42294);
```

#### 169. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1700)

```diff
-       if (!(0, EC.l)()) return;
+       if (!(0, Ns.k)()) return;
```

#### 170. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1704` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1704) · [Before (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1704)

```diff
-       if (!(0, EC.l)()) return;
+       if (!(0, Ns.k)()) return;
```

#### 171. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1728` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1728) · [Before (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1728)

```diff
-     })), (0, lC(42475).c)();
+     })), (0, fs(42358).e)();
```

#### 172. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1811) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1811)

```diff
-     lC(42568);
+     fs(42428);
```

#### 173. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1820` → after: `L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1820) · [Before (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1820)

```diff
-     lC(42576), lC(42625);
+     fs(42434), fs(42478);
```

#### 174. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1830` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1830) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1830)

```diff
-   42357: (CC, DC, lC) => {
+   42229: (ss, Qs, fs) => {
```

#### 175. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1832` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1832) · [Before (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1832)

```diff
-       c: () => xC
+       b: () => cs
```

#### 176. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1834-L1837` → after: `L1834-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1834-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1834-L1837) · [Before (L1834-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1834-L1837)

```diff
-     var oC = lC(42360),
-       aC = lC(39165),
-       PC = lC(42366),
-       AC = lC(42430);
+     var Ts = fs(42234),
+       ws = fs(39074),
+       Ds = fs(42244),
+       Ks = fs(42301);
```

#### 177. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1844) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1844)

```diff
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.c.Now;
+         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.d.Now;
```

#### 178. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1913-L1917` → after: `L1913-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1913-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1913-L1917) · [Before (L1913-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1913-L1917)

```diff
-     var vC = lC(42444),
-       bC = lC(40814),
-       cC = lC(42461),
-       hC = lC(42421),
-       kC = lC(42389);
+     var vs = fs(42315),
+       Us = fs(40759),
+       Hs = fs(42334),
+       as = fs(42294),
+       Bs = fs(42271);
```

#### 179. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1939` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1939) · [Before (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1939)

```diff
-         return rC(AC) ? AC : null
+         return As(Ks) ? Ks : null
```

#### 180. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1957` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1957) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1957)

```diff
-           return rC(AC) ? AC : null
+           return As(Ks) ? Ks : null
```

#### 181. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1992-L1995` → after: `L1992-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1992-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1992-L1995) · [Before (L1992-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1992-L1995)

```diff
-     var iC = lC(42472),
-       XC = lC(42417),
-       RC = lC(42475),
-       EC = lC(42484);
+     var ys = fs(42350),
+       es = fs(42290),
+       ns = fs(42358),
+       Ns = fs(42360);
```

#### 182. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L1998` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L1998) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L1998)

```diff
-         return hC.c.NpmPackage
+         return as.c.NpmPackage
```

#### 183. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2001` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2001) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2001)

```diff
-         return hC.c.Version
+         return as.c.Version
```

#### 184. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2004` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2004) · [Before (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2004)

```diff
-         return aC.b.Instances
+         return ws.c.Instances
```

#### 185. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2007` → after: `L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2007) · [Before (L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2007)

```diff
-         return aC.b.LastCreatedEngine
+         return ws.c.LastCreatedEngine
```

#### 186. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2010` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2010) · [Before (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2010)

```diff
-         return aC.b.LastCreatedScene
+         return ws.c.LastCreatedScene
```

#### 187. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2013` → after: `L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2013) · [Before (L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2013)

```diff
-         return hC.c.DefaultLoadingScreenFactory(CC)
+         return as.c.DefaultLoadingScreenFactory(ss)
```

#### 188. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2026` → after: `L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2026) · [Before (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2026)

```diff
-         (0, RC.c)(), (0, EC.b)(), super(CC, DC, lC, oC), this._performanceMonitor = new KC, this._drawCalls = new iC.d, CC && (this._features.supportRenderPasses = !0)
+         (0, ns.e)(), (0, Ns.b)(), super(ss, Qs, fs, Ts), this._performanceMonitor = new ls, this._drawCalls = new ys.b, ss && (this._features.supportRenderPasses = !0)
```

#### 189. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2050` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2050) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2050)

```diff
-             }(DC), !hC.c.audioEngine && lC.audioEngine && hC.c.AudioEngineFactory && (hC.c.audioEngine = hC.c.AudioEngineFactory(CC.getRenderingCanvas(), CC.getAudioContext(), CC.getAudioDestination())), (0, kC.f)() && (CC._onFullscreenChange = () => {
+             }(Qs), !as.c.audioEngine && fs.audioEngine && as.c.AudioEngineFactory && (as.c.audioEngine = as.c.AudioEngineFactory(ss.getRenderingCanvas(), ss.getAudioContext(), ss.getAudioDestination())), (0, Bs.f)() && (ss._onFullscreenChange = () => {
```

#### 190. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2054` → after: `L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2054) · [Before (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2054)

```diff
-             }, document.addEventListener("pointerlockchange", CC._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", CC._onPointerLockChange, !1)), CC.enableOfflineSupport = void 0 !== hC.c.OfflineProviderFactory, CC._deterministicLockstep = !!lC.deter … [truncated]
+             }, document.addEventListener("pointerlockchange", ss._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ss._onPointerLockChange, !1)), ss.enableOfflineSupport = void 0 !== as.c.OfflineProviderFactory, ss._deterministicLockstep = !!fs.deter … [truncated]
```

#### 191. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2075` → after: `L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2075) · [Before (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2075)

```diff
-               aC(`Error loading image ${PC.src}`)
+               ws(`Error loading image ${Ds.src}`)
```

#### 192. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2134` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2134) · [Before (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2134)

```diff
-         this._measureFps(), super.uZ()
+         this._measureFps(), super.WC()
```

#### 193. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2150` → after: `L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2150) · [Before (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2150)

```diff
-         if (oC.attachShader(PC, DC), oC.attachShader(PC, lC), this.hr > 1 && aC) {
+         if (Ts.attachShader(Ds, Qs), Ts.attachShader(Ds, fs), this.DA > 1 && ws) {
```

#### 194. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2154` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2154) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2154)

```diff
-         return oC.linkProgram(PC), this.hr > 1 && aC && this.bindTransformFeedback(null), CC.context = oC, CC.vertexShader = DC, CC.fragmentShader = lC, CC.isParallelCompiled || this._finalizePipelineContext(CC), PC
+         return Ts.linkProgram(Ds), this.DA > 1 && ws && this.bindTransformFeedback(null), ss.context = Ts, ss.vertexShader = Qs, ss.fragmentShader = fs, ss.isParallelCompiled || this._finalizePipelineContext(ss), Ds
```

#### 195. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2199) · [Before (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2199)

```diff
-         const AC = new cC.c(CC, this._gl),
+         const Ks = new Hs.b(ss, this._gl),
```

#### 196. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2209` → after: `L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2209) · [Before (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2209)

```diff
-           } CC._hardwareTexture = new cC.c(DC, this._gl), CC.isReady = !0, CC._cachedCoordinatesMode = null, CC._cachedWrapU = null, CC._cachedWrapV = null, CC._cachedWrapR = null, CC._cachedAnisotropicFilteringLevel = null;
+           } ss._hardwareTexture = new Hs.b(Qs, this._gl), ss.isReady = !0, ss._cachedCoordinatesMode = null, ss._cachedWrapU = null, ss._cachedWrapV = null, ss._cachedWrapR = null, ss._cachedAnisotropicFilteringLevel = null;
```

#### 197. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2237` → after: `L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2237) · [Before (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2237)

```diff
-         if (1 === this.hr) return void bC.c.Error("WebGL 1 does not support texture comparison.");
+         if (1 === this.DA) return void Us.e.Error("WebGL 1 does not support texture comparison.");
```

#### 198. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2244-L2245` → after: `L2244-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2244-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2244-L2245) · [Before (L2244-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2244-L2245)

```diff
-         const lC = new vC.e(DC);
-         return lC.mc = CC, this.bindArrayBuffer(lC), this._gl.bufferData(this._gl.ARRAY_BUFFER, CC, this._gl.DYNAMIC_DRAW), lC.references = 1, lC
+         const fs = new vs.d(Qs);
+         return fs.gH = ss, this.bindArrayBuffer(fs), this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, this._gl.DYNAMIC_DRAW), fs.references = 1, fs
```

#### 199. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2255` → after: `L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2255) · [Before (L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2255)

```diff
-           (0, XC.h)((() => {
+           (0, es.g)((() => {
```

#### 200. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2273` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2273) · [Before (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2273)

```diff
-             1 === aC.b.Instances.length && hC.c.audioEngine && (hC.c.audioEngine.dispose(), hC.c.audioEngine = null);
+             1 === ws.c.Instances.length && as.c.audioEngine && (as.c.audioEngine.dispose(), as.c.audioEngine = null);
```

#### 201. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2281` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2281) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2281)

```diff
-   42513: (CC, DC, lC) => {
+   42377: (ss, Qs, fs) => {
```

#### 202. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2283` → after: `L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2283) · [Before (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2283)

```diff
-       c: () => aC
+       d: () => ws
```

#### 203. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2285` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2285) · [Before (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2285)

```diff
-     var oC = lC(42466);
+     var Ts = fs(42341);
```

#### 204. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2291` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2291) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2291)

```diff
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = CC, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, C … [truncated]
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, s … [truncated]
```

#### 205. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2340` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2340) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2340)

```diff
-         return DC.isCube ? 6 * lC + oC : DC.is3D ? 0 : lC
+         return Qs.isCube ? 6 * fs + Ts : Qs.is3D ? 0 : fs
```

#### 206. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2362` → after: `L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2362) · [Before (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2362)

```diff
-         Array.isArray(CC) ? this._textures = CC : this._textures = CC ? [CC] : null
+         Array.isArray(ss) ? this._textures = ss : this._textures = ss ? [ss] : null
```

#### 207. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2420` → after: `L2420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2420) · [Before (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2420)

```diff
-               hC = [],
+               as = [],
```

#### 208. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2425` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2425) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2425)

```diff
-               void 0 !== kC[lC.uniqueId] ? (vC.push(-1), hC.push(0)) : (kC[lC.uniqueId] = CC, lC.is2DArray ? (vC.push(35866), hC.push(lC.depth)) : lC.isCube ? (vC.push(34067), hC.push(0)) : lC.is3D ? (vC.push(32879), hC.push(lC.depth)) : (vC.push(3553), hC.push(0))), this._faceIn … [truncated]
+               void 0 !== Bs[fs.uniqueId] ? (vs.push(-1), as.push(0)) : (Bs[fs.uniqueId] = ss, fs.is2DArray ? (vs.push(35866), as.push(fs.depth)) : fs.isCube ? (vs.push(34067), as.push(0)) : fs.is3D ? (vs.push(32879), as.push(fs.depth)) : (vs.push(3553), as.push(0))), this._faceIn … [truncated]
```

#### 209. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2436` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2436) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2436)

```diff
-                 dLC: oC,
+                 Tvs: Ts,
```

#### 210. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2440` → after: `L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2440) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2440)

```diff
-                 layerCounts: hC,
+                 layerCounts: as,
```

#### 211. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2497)

```diff
-   42961: (CC, DC, lC) => {
+   42814: (ss, Qs, fs) => {
```

#### 212. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2499` → after: `L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2499) · [Before (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2499)

```diff
-       d: () => oC
+       b: () => Ts
```

#### 213. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2529` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2529) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2529)

```diff
-   42633: (CC, DC, lC) => {
+   42481: (ss, Qs, fs) => {
```

#### 214. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2531` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2531) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2531)

```diff
-       e: () => AC
+       b: () => Ks
```

#### 215. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2533` → after: `L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2533) · [Before (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2533)

```diff
-     var oC = lC(40814);
+     var Ts = fs(40759);
```

#### 216. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2539` → after: `L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2539) · [Before (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2539)

```diff
-       })(CC) && oC.c.Warn(`Extension with the name '${CC}' already exists`), aC.set(CC, DC)
+       })(ss) && Ts.e.Warn(`Extension with the name '${ss}' already exists`), ws.set(ss, Qs)
```

#### 217. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2543` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2543) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2543)

```diff
-       "image/ktx" !== DC && "image/ktx2" !== DC || (CC = ".ktx"), aC.has(CC) || (CC.endsWith(".ies") && PC(".ies", (async () => await lC.e(633).then((() => lC(54654))).then((CC => new CC._IESTextureLoader)))), CC.endsWith(".dds") && PC(".dds", (async () => await lC.e(631).then((( … [truncated]
+       "image/ktx" !== Qs && "image/ktx2" !== Qs || (ss = ".ktx"), ws.has(ss) || (ss.endsWith(".ies") && Ds(".ies", (async () => await fs.e(633).then((() => fs(54629))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && Ds(".dds", (async () => await fs.e(631).then((( … [truncated]
```

#### 218. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2548` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2548) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2548)

```diff
-   42979: (CC, DC, lC) => {
+   42842: (ss, Qs, fs) => {
```

#### 219. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2551` → after: `L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2551) · [Before (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2551)

```diff
-       d: () => vC
+       f: () => vs
```

#### 220. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2553-L2557` → after: `L2553-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2553-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2553-L2557) · [Before (L2553-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2553-L2557)

```diff
-     var oC = lC(42843),
-       aC = lC(42562),
-       PC = lC(39182);
-     class AC extends oC.b {
-       get jDC() {
+     var Ts = fs(42676),
+       ws = fs(42425),
+       Ds = fs(39095);
+     class Ks extends Ts.c {
+       get zQs() {
```

#### 221. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2560` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2560) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2560)

```diff
-       set jDC(CC) {
+       set zQs(ss) {
```

#### 222. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2564` → after: `L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2564) · [Before (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2564)

```diff
-         return this.jDC
+         return this.zQs
```

#### 223. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2567` → after: `L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2567) · [Before (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2567)

```diff
-         super(CC, DC, !0), this._waitingSubMaterialsUniqueIds = [], this.YV().addMultiMaterial(this), this.jDC = [], this._storeEffectOnSubMeshes = !0
+         super(ss, Qs, !0), this._waitingSubMaterialsUniqueIds = [], this.Rm().addMultiMaterial(this), this.zQs = [], this._storeEffectOnSubMeshes = !0
```

#### 224. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2584` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2584) · [Before (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2584)

```diff
-         return CC < 0 || CC >= this.jDC.length ? this.YV().defaultMaterial : this.jDC[CC]
+         return ss < 0 || ss >= this.zQs.length ? this.Rm().defaultMaterial : this.zQs[ss]
```

#### 225. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2587` → after: `L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2587) · [Before (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2587)

```diff
-         return super.getActiveTextures().concat(...this.jDC.map((CC => CC ? CC.getActiveTextures() : [])))
+         return super.getActiveTextures().concat(...this.zQs.map((ss => ss ? ss.getActiveTextures() : [])))
```

#### 226. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2591-L2592` → after: `L2591-L2592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2591-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2591-L2592) · [Before (L2591-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2591-L2592)

```diff
-         for (let DC = 0; DC < this.jDC.length; DC++)
-           if (this.jDC[DC]?.hasTexture(CC)) return !0;
+         for (let Qs = 0; Qs < this.zQs.length; Qs++)
+           if (this.zQs[Qs]?.hasTexture(ss)) return !0;
```

#### 227. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2599-L2600` → after: `L2599-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2599-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2599-L2600) · [Before (L2599-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2599-L2600)

```diff
-         for (let oC = 0; oC < this.jDC.length; oC++) {
-           const aC = this.jDC[oC];
+         for (let Ts = 0; Ts < this.zQs.length; Ts++) {
+           const ws = this.zQs[Ts];
```

#### 228. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2612-L2613` → after: `L2612-L2613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2612-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2612-L2613) · [Before (L2612-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2612-L2613)

```diff
-         const lC = new AC(CC, this.YV());
-         for (let oC = 0; oC < this.jDC.length; oC++) {
+         const fs = new Ks(ss, this.Rm());
+         for (let Ts = 0; Ts < this.zQs.length; Ts++) {
```

#### 229. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2615-L2616` → after: `L2615-L2616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2615-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2615-L2616) · [Before (L2615-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2615-L2616)

```diff
-           const PC = this.jDC[oC];
-           aC = DC && PC ? PC.clone(CC + "-" + PC.name) : this.jDC[oC], lC.jDC.push(aC)
+           const Ds = this.zQs[Ts];
+           ws = Qs && Ds ? Ds.clone(ss + "-" + Ds.name) : this.zQs[Ts], fs.zQs.push(ws)
```

#### 230. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2623-L2624` → after: `L2623-L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2623-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2623-L2624) · [Before (L2623-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2623-L2624)

```diff
-         for (let DC = 0; DC < this.jDC.length; DC++) {
-           const lC = this.jDC[DC];
+         for (let Qs = 0; Qs < this.zQs.length; Qs++) {
+           const fs = this.zQs[Qs];
```

#### 231. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2630` → after: `L2630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2630) · [Before (L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2630)

```diff
-         const oC = this.YV();
+         const Ts = this.Rm();
```

#### 232. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2633-L2634` → after: `L2633-L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2633-L2634) · [Before (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2633-L2634)

```diff
-           for (let PC = 0; PC < this.jDC.length; PC++) {
-             const lC = this.jDC[PC];
+           for (let Ds = 0; Ds < this.zQs.length; Ds++) {
+             const fs = this.zQs[Ds];
```

#### 233. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2647` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2647) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2647)

```diff
-         for (const oC of CC.materials) lC.jDC.push(DC.getLastMaterialById(oC));
+         for (const Ts of ss.materials) fs.zQs.push(Qs.getLastMaterialById(Ts));
```

#### 234. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2652` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2652) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2652)

```diff
-       KC || (KC = !0, AC.ParseMultiMaterial = LC, (0, PC.f)("BABYLON.MultiMaterial", AC))
+       ls || (ls = !0, Ks.ParseMultiMaterial = Fs, (0, Ds.h)("BABYLON.MultiMaterial", Ks))
```

#### 235. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2655` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2655) · [Before (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2655)

```diff
-   42772: (CC, DC, lC) => {
+   42607: (ss, Qs, fs) => {
```

#### 236. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2657` → after: `L2657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/293.js#L2657) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/293.js#L2657)

```diff
-       c: () => AC
+       d: () => Ks
```
