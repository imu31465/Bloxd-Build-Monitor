# Changed — Bundle Modifications Report (Part 018 / 171)

- **Updated at**: `2026-12-01T05:29 JST`
- **Part**: `18 / 171` (**427** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (u1vbvt.471173eb → qj933q.ae719458 · continued)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (4185 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 3113. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26667-L26673` → after: `L26744-L26750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26744-L26750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26744-L26750) · [Before (L26667-L26673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26667-L26673)

```diff
-               EC = 4 * (KC._flying ? CC.vx.flySpeedMultiplier : 1);
-             let xC = hC.o;
-             RC > EC && (xC += Math.min(.033 * (RC - 4), .5) * DC), xC *= PC.fovMultiplier.getTotalMultipliedVal(), PC.zoomKeyPressed && CC.vx.canUseZoomKey && (xC *= .2), xC *= (0, hC.r)(cC.e.get("clientEscMenuOptions")) / 100, xC = Math.min(xC, hC.k), PC.movementBasedFov = PC.mo … [truncated]
-             const nC = (0, kC.d)().getLifeformEyeHeight(PC.UH);
-             if (iC[1] += nC, !1 === cC.e.get("clientEscMenuOptions").disableBobbing) {
-               const DC = (0, kC.d)().getIsStoodOnBlock(PC.UH);
-               0 === RC || !1 === DC || 0 !== CC.camera.b_ ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += oC / (140 - 2 * (0, vC.g)(RC, 1, 100));
+               Ns = 4 * (ls._flying ? ss.aG.flySpeedMultiplier : 1);
+             let cs = as.n;
+             ns > Ns && (cs += Math.min(.033 * (ns - 4), .5) * Qs), cs *= Ds.fovMultiplier.getTotalMultipliedVal(), Ds.zoomKeyPressed && ss.aG.canUseZoomKey && (cs *= .2), cs *= (0, as.p)(Hs.d.get("clientEscMenuOptions")) / 100, cs = Math.min(cs, as.k), Ds.movementBasedFov = Ds.mo … [truncated]
+             const Gs = (0, Bs.e)().getLifeformEyeHeight(Ds.tV);
+             if (ys[1] += Gs, !1 === Hs.d.get("clientEscMenuOptions").disableBobbing) {
+               const Qs = (0, Bs.e)().getIsStoodOnBlock(Ds.tV);
+               0 === ns || !1 === Qs || 0 !== ss.camera.Y_ ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += Ts / (140 - 2 * (0, vs.d)(ns, 1, 100));
```

#### 3114. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26675` → after: `L26752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26752) · [Before (L26675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26675)

```diff
-               this.state.bobbleValue = (0, QC.mb)(this.state.bobbleValue, lC, .1);
+               this.state.bobbleValue = (0, Os.tb)(this.state.bobbleValue, fs, .1);
```

#### 3115. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26679-L26680` → after: `L26756-L26757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26756-L26757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26756-L26757) · [Before (L26679-L26680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26679-L26680)

```diff
-             const wC = (0, kC.d)().J_(PC.UH),
-               uC = rC.d.clamp(wC / 3 * .08, .04, 1);
+             const Cs = (0, Bs.e)().A4(Ds.tV),
+               ks = As.b.clamp(Cs / 3 * .08, .04, 1);
```

#### 3116. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26682` → after: `L26759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26759) · [Before (L26682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26682)

```diff
-               for (let CC = 0; CC < 3; CC++) aC.offset[CC] = (0, QC.mb)(aC.offset[CC], iC[CC], uC);
+               for (let ss = 0; ss < 3; ss++) ws.offset[ss] = (0, Os.tb)(ws.offset[ss], ys[ss], ks);
```

#### 3117. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26691` → after: `L26768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26768) · [Before (L26691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26691)

```diff
-   41045: (CC, DC, lC) => {
+   41009: (ss, Qs, fs) => {
```

#### 3118. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26695-L26696` → after: `L26772-L26773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26772-L26773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26772-L26773) · [Before (L26695-L26696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26695-L26696)

```diff
-     var oC = lC(5990),
-       aC = lC(226);
+     var Ts = fs(5988),
+       ws = fs(192);
```

#### 3119. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26722-L26729` → after: `L26799-L26806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26799-L26806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26799-L26806) · [Before (L26722-L26729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26722-L26729)

```diff
-           const vC = CC.iZ.ZE(CC.GV),
-             bC = CC.camera.Z5(),
-             cC = CC.camera.y5();
-           DC[0] = vC[2], DC[1] = vC[1] + aC.c.Xi * aC.c.playerEyeToHeightRatio, DC[2] = vC[0], DC[3] = bC[2], DC[4] = bC[1], DC[5] = bC[0], DC[6] = cC[2], DC[7] = cC[1], DC[8] = cC[0];
-           const hC = oC.Howler.ctx;
-           hC && hC !== AC && (AC = hC, lC.fill(NaN), hC.addEventListener("statechange", (() => {
-             "running" === hC.state && PC(hC, DC, lC)
-           }))), "running" === (null === hC || void 0 === hC ? void 0 : hC.state) && PC(hC, DC, lC)
+           const vs = ss.YC.oN(ss.qm),
+             Us = ss.camera.W8(),
+             Hs = ss.camera.R7();
+           Qs[0] = vs[2], Qs[1] = vs[1] + ws.i.Dy * ws.i.playerEyeToHeightRatio, Qs[2] = vs[0], Qs[3] = Us[2], Qs[4] = Us[1], Qs[5] = Us[0], Qs[6] = Hs[2], Qs[7] = Hs[1], Qs[8] = Hs[0];
+           const as = Ts.Howler.ctx;
+           as && as !== Ks && (Ks = as, fs.fill(NaN), as.addEventListener("statechange", (() => {
+             "running" === as.state && Ds(as, Qs, fs)
+           }))), "running" === (null === as || void 0 === as ? void 0 : as.state) && Ds(as, Qs, fs)
```

#### 3120. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26731` → after: `L26808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26808) · [Before (L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26731)

```diff
-         xZ: null
+         gC: null
```

#### 3121. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26735` → after: `L26812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26812) · [Before (L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26735)

```diff
-   41054: (CC, DC, lC) => {
+   41016: (ss, Qs, fs) => {
```

#### 3122. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26739` → after: `L26816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26816) · [Before (L26739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26739)

```diff
-     var oC = lC(393),
+     var Ts = fs(363),
```

#### 3123. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26741-L26742` → after: `L26818-L26819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26818-L26819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26818-L26819) · [Before (L26741-L26742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26741-L26742)

```diff
-       PC = lC(29),
-       AC = lC(2238);
+       Ds = fs(28),
+       Ks = fs(2169);
```

#### 3124. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26759-L26760` → after: `L26836-L26837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26836-L26837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26836-L26837) · [Before (L26759-L26760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26759-L26760)

```diff
-         bZ: function(DC, lC) {
-           lC.thisPlayerTeleportSub = PC.h.subscribe(`otherPlayerTeleported|${DC}`, (DC => {
+         zC: function(Qs, fs) {
+           fs.thisPlayerTeleportSub = Ds.k.subscribe(`otherPlayerTeleported|${Qs}`, (Qs => {
```

#### 3125. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26764-L26766` → after: `L26841-L26843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26841-L26843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26841-L26843) · [Before (L26764-L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26764-L26766)

```diff
-             const aC = CC.iZ.ZE(CC.GV);
-             hC(CC, lC, oC, aC), lC.teleportedThisTick = !0
-           })), lC.localPlayerTeleportSub = PC.h.subscribe("localPlayerTeleported", (oC => {
+             const ws = ss.YC.oN(ss.qm);
+             as(ss, fs, Ts, ws), fs.teleportedThisTick = !0
+           })), fs.localPlayerTeleportSub = Ds.k.subscribe("localPlayerTeleported", (Ts => {
```

#### 3126. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26772-L26773` → after: `L26849-L26850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26849-L26850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26849-L26850) · [Before (L26772-L26773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26772-L26773)

```diff
-             const AC = CC.iZ.getState(DC, "smoothToServerPos");
-             AC ? hC(CC, lC, AC.serverPosition, aC) : cC(CC, lC, !0)
+             const Ks = ss.YC.getState(Qs, "smoothToServerPos");
+             Ks ? as(ss, fs, Ks.serverPosition, ws) : Hs(ss, fs, !0)
```

#### 3127. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26776-L26777` → after: `L26853-L26854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26853-L26854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26853-L26854) · [Before (L26776-L26777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26776-L26777)

```diff
-         VJ: function(DC, lC) {
-           PC.h.unsubscribe(lC.thisPlayerTeleportSub), PC.h.unsubscribe(lC.localPlayerTeleportSub);
+         Bx: function(Qs, fs) {
+           Ds.k.unsubscribe(fs.thisPlayerTeleportSub), Ds.k.unsubscribe(fs.localPlayerTeleportSub);
```

#### 3128. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26779-L26780` → after: `L26856-L26857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26856-L26857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26856-L26857) · [Before (L26779-L26780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26779-L26780)

```diff
-             iZ: oC
-           } = CC, aC = oC.woC(DC);
+             YC: Ts
+           } = ss, ws = Ts.gTs(Qs);
```

#### 3129. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26782` → after: `L26859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26859) · [Before (L26782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26782)

```diff
-           const AC = oC.getState(DC, oC.names.Bc);
+           const Ks = Ts.getState(Qs, Ts.names.ZH);
```

#### 3130. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26786` → after: `L26863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26863) · [Before (L26786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26786)

```diff
-           const oC = CC.iZ.ZE(CC.GV);
+           const Ts = ss.YC.oN(ss.qm);
```

#### 3131. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26797` → after: `L26874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26874) · [Before (L26797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26797)

```diff
-             const DC = CC.iZ.getState(aC.UH, "smoothToServerPos");
+             const Qs = ss.YC.getState(ws.tV, "smoothToServerPos");
```

#### 3132. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26808-L26809` → after: `L26885-L26886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26885-L26886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26885-L26886) · [Before (L26808-L26809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26808-L26809)

```diff
-         iZ: oC
-       } = CC, aC = oC.woC(DC.UH);
+         YC: Ts
+       } = ss, ws = Ts.gTs(Qs.tV);
```

#### 3133. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26811` → after: `L26888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26888) · [Before (L26811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26811)

```diff
-       const PC = oC.getState(DC.UH, oC.names.Bc);
+       const Ds = Ts.getState(Qs.tV, Ts.names.ZH);
```

#### 3134. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26815` → after: `L26892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26892) · [Before (L26815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26815)

```diff
-     function hC(CC, DC, lC, oC) {
+     function as(ss, Qs, fs, Ts) {
```

#### 3135. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26827-L26828` → after: `L26904-L26905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26904-L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26904-L26905) · [Before (L26827-L26828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26827-L26828)

```diff
-         const aC = null === (lC = CC.iZ.ooC(CC.GV)) || void 0 === lC ? void 0 : lC.ridingVehicleEId;
-         return !!aC && aC === (null === (oC = CC.iZ.ooC(DC.UH)) || void 0 === oC ? void 0 : oC.ridingVehicleEId)
+         const ws = null === (fs = ss.YC.GTs(ss.qm)) || void 0 === fs ? void 0 : fs.ridingVehicleEId;
+         return !!ws && ws === (null === (Ts = ss.YC.GTs(Qs.tV)) || void 0 === Ts ? void 0 : Ts.ridingVehicleEId)
```

#### 3136. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26830` → after: `L26907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26907) · [Before (L26830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26830)

```diff
-         const DC = AC.d.get("gameCamera");
+         const Qs = Ks.b.get("gameCamera");
```

#### 3137. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26832` → after: `L26909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26909) · [Before (L26832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26832)

```diff
-       }(DC.UH)
+       }(Qs.tV)
```

#### 3138. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26843` → after: `L26920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26920) · [Before (L26843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26843)

```diff
-   41059: (CC, DC, lC) => {
+   41021: (ss, Qs, fs) => {
```

#### 3139. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26846` → after: `L26923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26923) · [Before (L26846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26846)

```diff
-       default: () => hC,
+       default: () => as,
```

#### 3140. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26849` → after: `L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26926) · [Before (L26849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26849)

```diff
-     var oC = lC(393),
+     var Ts = fs(363),
```

#### 3141. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26851-L26856` → after: `L26928-L26933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26928-L26933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26928-L26933) · [Before (L26851-L26856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26851-L26856)

```diff
-       PC = lC(38480),
-       AC = lC(38471),
-       KC = lC(10709),
-       LC = lC(2551),
-       vC = lC(40078),
-       bC = lC(40162);
+       Ds = fs(38435),
+       Ks = fs(38428),
+       ls = fs(10664),
+       Fs = fs(2438),
+       vs = fs(4e4),
+       Us = fs(40086);
```

#### 3142. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26859` → after: `L26936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26936) · [Before (L26859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26859)

```diff
-     function hC(CC) {
+     function as(ss) {
```

#### 3143. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26869` → after: `L26946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26946) · [Before (L26869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26869)

```diff
-         bZ: (CC, DC) => {
+         zC: (ss, Qs) => {
```

#### 3144. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26872` → after: `L26949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26949) · [Before (L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26872)

```diff
-         VJ: null,
+         Bx: null,
```

#### 3145. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26874` → after: `L26951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26951) · [Before (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26874)

```diff
-           const oC = (0, LC.d)();
+           const Ts = (0, Fs.e)();
```

#### 3146. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26876-L26877` → after: `L26953-L26954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26953-L26954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26953-L26954) · [Before (L26876-L26877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26876-L26877)

```diff
-             if (!CC.iZ.woC(LC.UH).isAlive) continue;
-             const DC = CC.iZ.qlC(LC.UH);
+             if (!ss.YC.gTs(Fs.tV).isAlive) continue;
+             const Qs = ss.YC.fTs(Fs.tV);
```

#### 3147. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26880-L26882` → after: `L26957-L26959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26957-L26959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26957-L26959) · [Before (L26880-L26882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26880-L26882)

```diff
-             if (CC.bloxd.getResolvedPhysicsSettings(LC.UH, lC).disableFootstepSounds) continue;
-             const hC = CC.iZ.ZE(LC.UH);
-             let QC = oC.XE(Math.floor(hC[0]), Math.ceil(hC[1]) - 1, Math.floor(hC[2]));
+             if (ss.bloxd.getResolvedPhysicsSettings(Fs.tV, fs).disableFootstepSounds) continue;
+             const as = ss.YC.oN(Fs.tV);
+             let Os = Ts.pN(Math.floor(as[0]), Math.ceil(as[1]) - 1, Math.floor(as[2]));
```

#### 3148. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26887-L26889` → after: `L26964-L26966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26964-L26966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26964-L26966) · [Before (L26887-L26889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26887-L26889)

```diff
-             const rC = aC().rL(LC.lastPos, hC);
-             LC.distSinceLastSound += rC, aC().copy(LC.lastPos, hC);
-             const yC = (0, bC.getRigFootfallPhase)(CC, LC.UH);
+             const As = ws().NF(Fs.lastPos, as);
+             Fs.distSinceLastSound += As, ws().copy(Fs.lastPos, as);
+             const Ms = (0, Us.getRigFootfallPhase)(ss, Fs.tV);
```

#### 3149. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26891-L26894` → after: `L26968-L26971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26968-L26971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26968-L26971) · [Before (L26891-L26894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26891-L26894)

```diff
-             const iC = Number.isNaN(yC) ? LC.distSinceLastSound > cC : LC.stepPending;
-             if (DC.isOnGround() && 0 !== QC && (iC && !KC.j[QC].Bk)) {
-               const CC = (0, PC.f)(`step_${(0,vC.b)(QC,!1)}`);
-               AC.e.play(CC, .15), LC.distSinceLastSound = 0, LC.stepPending = !1
+             const ys = Number.isNaN(Ms) ? Fs.distSinceLastSound > Hs : Fs.stepPending;
+             if (Qs.isOnGround() && 0 !== Os && (ys && !ls.i[Os].CB)) {
+               const ss = (0, Ds.f)(`step_${(0,vs.d)(Os,!1)}`);
+               Ks.d.play(ss, .15), Fs.distSinceLastSound = 0, Fs.stepPending = !1
```

#### 3150. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26907` → after: `L26984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26984) · [Before (L26907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26907)

```diff
-   41062: (CC, DC, lC) => {
+   41024: (ss, Qs, fs) => {
```

#### 3151. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26913-L26914` → after: `L26990-L26991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26990-L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26990-L26991) · [Before (L26913-L26914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26913-L26914)

```diff
-         bZ: function(CC, DC) {},
-         VJ: function(CC, DC) {},
+         zC: function(ss, Qs) {},
+         Bx: function(ss, Qs) {},
```

#### 3152. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26922` → after: `L26999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L26999) · [Before (L26922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26922)

```diff
-   40968: (CC, DC, lC) => {
+   40921: (ss, Qs, fs) => {
```

#### 3153. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26924` → after: `L27001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27001) · [Before (L26924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26924)

```diff
-       default: () => hC,
+       default: () => as,
```

#### 3154. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26927-L26928` → after: `L27004-L27005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27004-L27005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27004-L27005) · [Before (L26927-L26928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26927-L26928)

```diff
-     var oC = lC(2536),
-       aC = lC(393),
+     var Ts = fs(2421),
+       ws = fs(363),
```

#### 3155. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26930-L26934` → after: `L27007-L27011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27007-L27011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27007-L27011) · [Before (L26930-L26934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26930-L26934)

```diff
-       AC = lC(2656),
-       KC = lC(40954),
-       LC = lC(1393),
-       vC = lC(39723),
-       bC = lC(39688);
+       Ks = fs(2536),
+       ls = fs(40903),
+       Fs = fs(1328),
+       vs = fs(39662),
+       Us = fs(39616);
```

#### 3156. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26937` → after: `L27014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27014) · [Before (L26937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26937)

```diff
-     function hC(CC) {
+     function as(ss) {
```

#### 3157. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26943` → after: `L27020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27020) · [Before (L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26943)

```diff
-           if (console.assert(1 === lC.length, "There should only be one entity with updateServerOfMovement."), CC.iZ.woC(CC.GV).isAlive)
+           if (console.assert(1 === fs.length, "There should only be one entity with updateServerOfMovement."), ss.YC.gTs(ss.qm).isAlive)
```

#### 3158. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26946` → after: `L27023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27023) · [Before (L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26946)

```diff
-               const DC = CC.iZ.v_(CC.GV).IlC;
+               const Qs = ss.YC.E_(ss.qm).sTs;
```

#### 3159. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26948-L26949` → after: `L27025-L27026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27025-L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27025-L27026) · [Before (L26948-L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26948-L26949)

```diff
-               const lC = CC.iZ.ooC(KC.UH),
-                 hC = CC.iZ.qlC(KC.UH),
+               const fs = ss.YC.GTs(ls.tV),
+                 as = ss.YC.fTs(ls.tV),
```

#### 3160. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26951-L26968` → after: `L27028-L27045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27028-L27045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27028-L27045) · [Before (L26951-L26968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26951-L26968)

```diff
-                   ub: DC[0],
-                   jb: DC[1],
-                   Sb: DC[2],
-                   sb: (0, vC.s)(CC.bloxd.getResolvedPhysicsSettings(KC.UH, hC.physicsState), hC.steeringHeading, bC.b.getPlayerFacingHeading(CC)),
-                   Bb: lC.heading,
-                   Zb: lC.speed,
-                   Ub: lC.jumping,
-                   Tb: lC.crouching,
-                   Mb: lC.cameraPitch,
-                   Ib: lC.armSwinging,
-                   eb: null !== (aC = CC.ulC) && void 0 !== aC ? aC : PC().copy(cC, CC.camera.Z5()),
-                   qb: lC.cameraDirection,
-                   tb: (0, oC.getLastReceivedPacketId)(),
-                   Fb: CC.fh,
-                   Jb: lC.bunnyHopDisabled,
-                   Ob: lC.toggleFly,
- ... (2 more removed lines; see GitHub link above)
+                   ZU: Qs[0],
+                   LU: Qs[1],
+                   dU: Qs[2],
+                   JU: (0, vs.q)(ss.bloxd.getResolvedPhysicsSettings(ls.tV, as.physicsState), as.steeringHeading, Us.c.getPlayerFacingHeading(ss)),
+                   tU: fs.heading,
+                   rU: fs.speed,
+                   uU: fs.jumping,
+                   IU: fs.crouching,
+                   pU: fs.cameraPitch,
+                   xU: fs.armSwinging,
+                   qU: null !== (ws = ss.Efs) && void 0 !== ws ? ws : Ds().copy(Hs, ss.camera.W8()),
+                   mU: fs.cameraDirection,
+                   iU: (0, Ts.getLastReceivedPacketId)(),
+                   VU: ss.za,
+                   EU: fs.bunnyHopDisabled,
+                   zU: fs.toggleFly,
+ ... (2 more added lines; see GitHub link above)
```

#### 3161. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26970` → after: `L27047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27047) · [Before (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26970)

```diff
-               isNaN(kC.Zb) && (console.error("speed was NaN! Setting to 0"), kC.Zb = 0);
+               isNaN(Bs.rU) && (console.error("speed was NaN! Setting to 0"), Bs.rU = 0);
```

#### 3162. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26984` → after: `L27061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27061) · [Before (L26984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26984)

```diff
-               QC.pitch = CC.camera.pitch, rC.speed = lC.speed, 0 === QC.pitch && (rC.speed *= 1.3), (0, oC.sendColyMessage)(AC.Ai, kC)
+               Os.pitch = ss.camera.pitch, As.speed = fs.speed, 0 === Os.pitch && (As.speed *= 1.3), (0, Ts.sendColyMessage)(Ks._h, Bs)
```

#### 3163. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26994` → after: `L27071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27071) · [Before (L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26994)

```diff
-   41066: (CC, DC, lC) => {
+   41032: (ss, Qs, fs) => {
```

#### 3164. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26998-L27000` → after: `L27075-L27080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27075-L27080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27075-L27080) · [Before (L26998-L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L26998-L27000)

```diff
-     var oC = lC(39877),
-       aC = lC(7668),
-       PC = lC(4101),
+     var Ts = fs(39787),
+       ws = fs(7623),
+       Ds = fs(4071),
+       Ks = fs(38435),
+       ls = fs(28),
+       Fs = fs(38428),
```

#### 3165. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27002-L27007` → after: `L27082-L27084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27082-L27084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27082-L27084) · [Before (L27002-L27007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27002-L27007)

```diff
-       KC = lC(29),
-       LC = lC(38471),
-       vC = lC(38527),
-       bC = lC(2551),
-       cC = lC(41073);
-     const hC = 4;
+       Us = fs(2438),
+       Hs = fs(41038);
+     const as = 4;
```

#### 3166. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27010` → after: `L27087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27087) · [Before (L27010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27010)

```diff
-       return "water" === (0, oC.e)(CC)
+       return "water" === (0, Ts.f)(ss)
```

#### 3167. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27034-L27035` → after: `L27111-L27112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27111-L27112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27111-L27112) · [Before (L27034-L27035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27034-L27035)

```diff
-         bZ: (CC, DC) => {
-           DC.rules = new cC.i({
+         zC: (ss, Qs) => {
+           Qs.rules = new Hs.f({
```

#### 3168. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27038` → after: `L27115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27115) · [Before (L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27038)

```diff
-               (0, PC.s)("audio") && (0, PC.m)("audio", `water: play ${null!==oC&&void 0!==oC?oC:CC} volume ${DC.toFixed(2)}`), oC && LC.e.play(oC, DC).rate(lC)
+               (0, Ds.o)("audio") && (0, Ds.j)("audio", `water: play ${null!==Ts&&void 0!==Ts?Ts:ss} volume ${Qs.toFixed(2)}`), Ts && Fs.d.play(Ts, Qs).rate(fs)
```

#### 3169. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27042` → after: `L27119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27119) · [Before (L27042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27042)

```diff
-               null === (oC = DC.loop) || void 0 === oC || oC.stop(), DC.loop = LC.e.play(lC, 0, CC, void 0, void 0, !0), (0, PC.s)("audio") && (0, PC.m)("audio", `water: play ${lC} loop`), yC(DC, 0), DC.loopTarget = 0
+               null === (Ts = Qs.loop) || void 0 === Ts || Ts.stop(), Qs.loop = Fs.d.play(fs, 0, ss, void 0, void 0, !0), (0, Ds.o)("audio") && (0, Ds.j)("audio", `water: play ${fs} loop`), Ms(Qs, 0), Qs.loopTarget = 0
```

#### 3170. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27059` → after: `L27136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27136) · [Before (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27059)

```diff
-             muffle: vC.i,
+             muffle: vs.e,
```

#### 3171. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27061` → after: `L27138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27138) · [Before (L27061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27061)

```diff
-           }), LC.e.preloadAtIdle(cC.g), DC.volumeWatch = KC.h.subscribe("appManagerUpdated|soundVolume", (() => {
+           }), Fs.d.preloadAtIdle(Hs.e), Qs.volumeWatch = ls.k.subscribe("appManagerUpdated|soundVolume", (() => {
```

#### 3172. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27066` → after: `L27143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27143) · [Before (L27066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27066)

```diff
-         VJ: (CC, DC) => {
+         Bx: (ss, Qs) => {
```

#### 3173. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27068` → after: `L27145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27145) · [Before (L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27068)

```diff
-           null === (lC = DC.rules) || void 0 === lC || lC.reset(), DC.rules = null, DC.volumeWatch && (KC.h.unsubscribe(DC.volumeWatch), DC.volumeWatch = null)
+           null === (fs = Qs.rules) || void 0 === fs || fs.reset(), Qs.rules = null, Qs.volumeWatch && (ls.k.unsubscribe(Qs.volumeWatch), Qs.volumeWatch = null)
```

#### 3174. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27073` → after: `L27150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27150) · [Before (L27073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27073)

```diff
-             PC = null !== (oC = CC.wc.caC) && void 0 !== oC ? oC : 0;
+             Ds = null !== (Ts = ss.jH.Iws) && void 0 !== Ts ? Ts : 0;
```

#### 3175. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27076` → after: `L27153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27153) · [Before (L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27076)

```diff
-               lC = CC.iZ.qlC(AC.UH);
+               fs = ss.YC.fTs(Ks.tV);
```

#### 3176. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27078-L27079` → after: `L27155-L27156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27155-L27156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27155-L27156) · [Before (L27078-L27079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27078-L27079)

```diff
-             const oC = CC.iZ.RY(AC.UH),
-               KC = CC.iZ.ZE(AC.UH);
+             const Ts = ss.YC.yX(Ks.tV),
+               ls = ss.YC.oN(Ks.tV);
```

#### 3177. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27086` → after: `L27163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27163) · [Before (L27086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27086)

```diff
-               vC = Math.sqrt(CC * CC + DC * DC + lC * lC), vC > hC && (bC = !0, vC = 0)
+               vs = Math.sqrt(ss * ss + Qs * Qs + fs * fs), vs > as && (Us = !0, vs = 0)
```

#### 3178. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27090` → after: `L27167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27167) · [Before (L27090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27090)

```diff
-             QC ? AC.fluidIsWater && !bC || (AC.fluidIsWater = iC(oC.Rh.base, CC.fh)) : AC.fluidIsWater = !1;
+             Os ? Ks.fluidIsWater && !Us || (Ks.fluidIsWater = ys(Ts.Ma.base, ss.za)) : Ks.fluidIsWater = !1;
```

#### 3179. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27092-L27094` → after: `L27169-L27171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27169-L27171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27169-L27171) · [Before (L27092-L27094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27092-L27094)

```diff
-             yC && !AC.underRequested && (AC.underRequested = !0, LC.e.preload(cC.e));
-             const XC = (yC || AC.eyeInWater) && rC(CC, AC.UH, lC),
-               RC = oC.Zy,
+             Ms && !Ks.underRequested && (Ks.underRequested = !0, Fs.d.preload(Hs.b));
+             const es = (Ms || Ks.eyeInWater) && As(ss, Ks.tV, fs),
+               ns = Ts.vM,
```

#### 3180. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27096` → after: `L27173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27173) · [Before (L27096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27096)

```diff
-             DC.jc({
+             Qs.kH({
```

#### 3181. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27105` → after: `L27182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27182) · [Before (L27105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27105)

```diff
-               rL: vC,
+               NF: vs,
```

#### 3182. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27114` → after: `L27191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27191) · [Before (L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27114)

```diff
-       return CC.iZ.woC(DC).isAlive && lC.physicsState.type === aC.k.DEFAULT && !lC._flying && !CC.bloxd.getResolvedPhysicsSettings(DC, lC.physicsState).disableFootstepSounds
+       return ss.YC.gTs(Qs).isAlive && fs.physicsState.type === ws.s.DEFAULT && !fs._flying && !ss.bloxd.getResolvedPhysicsSettings(Qs, fs.physicsState).disableFootstepSounds
```

#### 3183. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27122` → after: `L27199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27199) · [Before (L27122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27122)

```diff
-       const lC = (0, bC.d)(),
+       const fs = (0, Us.e)(),
```

#### 3184. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27126` → after: `L27203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27203) · [Before (L27126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27126)

```diff
-       return kC(lC.XE(oC, aC, PC)) || kC(lC.XE(oC, aC + 1, PC))
+       return Bs(fs.pN(Ts, ws, Ds)) || Bs(fs.pN(Ts, ws + 1, Ds))
```

#### 3185. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27129` → after: `L27206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27206) · [Before (L27129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27129)

```diff
-   41214: (CC, DC, lC) => {
+   41186: (ss, Qs, fs) => {
```

#### 3186. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27132` → after: `L27209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27209) · [Before (L27132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27132)

```diff
-       g: () => RC
+       f: () => ns
```

#### 3187. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27134-L27145` → after: `L27211-L27222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27211-L27222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27211-L27222) · [Before (L27134-L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27134-L27145)

```diff
-     var oC = lC(226),
-       aC = lC(2567),
-       PC = lC(1458),
-       AC = lC(2038),
-       KC = lC(35644),
-       LC = lC(5551),
-       vC = lC(2558),
-       bC = lC(5096),
-       cC = lC(37981),
-       hC = lC(38229),
-       kC = lC(38236),
-       QC = lC(29);
+     var Ts = fs(192),
+       ws = fs(2454),
+       Ds = fs(1384),
+       Ks = fs(1956),
+       ls = fs(35538),
+       Fs = fs(5546),
+       vs = fs(2449),
+       Us = fs(5092),
+       Hs = fs(37903),
+       as = fs(38173),
+       Bs = fs(38186),
+       Os = fs(28);
```

#### 3188. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27152` → after: `L27229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27229) · [Before (L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27152)

```diff
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kC.A,
+       let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs.u,
```

#### 3189. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27167` → after: `L27244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27244) · [Before (L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27167)

```diff
-         RC = new kC.d(AC, (() => 0), (CC => {
+         ns = new Bs.b(Ks, (() => 0), (ss => {
```

#### 3190. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27172` → after: `L27249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27249) · [Before (L27172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27172)

```diff
-           const [DC, lC] = CC.Zc.bJ, aC = Math.max(oC.c.defaultChunkHorizAddDistance, DC - rC);
+           const [Qs, fs] = ss.tH.Qp, ws = Math.max(Ts.i.defaultChunkHorizAddDistance, Qs - As);
```

#### 3191. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27178` → after: `L27255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27255) · [Before (L27178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27178)

```diff
-           return (0, LC.m)(aC), (0, LC.d)(CC.Zc, PC), (0, hC.s)(...(0, LC.g)(PC))
+           return (0, Fs.l)(ws), (0, Fs.c)(ss.tH, Ds), (0, as.v)(...(0, Fs.d)(Ds))
```

#### 3192. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27180` → after: `L27257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27257) · [Before (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27180)

```diff
-         return null === lC ? (0, kC.k)(DC) && (KC = DC) : PC = -1 / 0, lC
+         return null === fs ? (0, Bs.f)(Qs) && (ls = Qs) : Ds = -1 / 0, fs
```

#### 3193. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27182-L27183` → after: `L27259-L27260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27259-L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27259-L27260) · [Before (L27182-L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27182-L27183)

```diff
-         1 === lC ? xC("shed", CC, oC, DC.memoryBytes()) : console.warn(`wasm memory: shed again (${CC}): shed ${lC}`, oC.wasmMemoryShed)
-       }), (() => CC.Zc.bJ[0])), (0, aC.Z)((() => {
+         1 === fs ? cs("shed", ss, Ts, Qs.memoryBytes()) : console.warn(`wasm memory: shed again (${ss}): shed ${fs}`, Ts.wasmMemoryShed)
+       }), (() => ss.tH.Qp[0])), (0, ws.$)((() => {
```

#### 3194. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27190-L27192` → after: `L27267-L27269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27267-L27269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27267-L27269) · [Before (L27190-L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27190-L27192)

```diff
-       const EC = QC.h.subscribe("appManagerUpdated|gameState", (CC => {
-         "inGame" === CC && (QC.h.unsubscribe(EC), (0, bC.g)((() => {
-           RC.reserveAtJoin((0, kC.h)(DC.memoryBytes())), cC()
+       const Ns = Os.k.subscribe("appManagerUpdated|gameState", (ss => {
+         "inGame" === ss && (Os.k.unsubscribe(Ns), (0, Us.f)((() => {
+           ns.reserveAtJoin((0, Bs.e)(Qs.memoryBytes())), Hs()
```

#### 3195. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27216-L27218` → after: `L27293-L27295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27293-L27295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27293-L27295) · [Before (L27216-L27218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27216-L27218)

```diff
-         LC = `${(0,kC.B)(DC)} (${DC}): ${aC}`,
-         vC = `wasm_memory_${CC}_${DC}_m${(0,cC.i)(oC)}`;
-       (0, PC.sr)(new Error(LC), {
+         Fs = `${(0,Bs.x)(Qs)} (${Qs}): ${ws}`,
+         vs = `wasm_memory_${ss}_${Qs}_m${(0,Hs.f)(Ts)}`;
+       (0, Ds.NA)(new Error(Fs), {
```

#### 3196. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27226` → after: `L27303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27303) · [Before (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27226)

```diff
-   40826: (CC, DC, lC) => {
+   40771: (ss, Qs, fs) => {
```

#### 3197. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27228-L27229` → after: `L27305-L27306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27305-L27306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27305-L27306) · [Before (L27228-L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27228-L27229)

```diff
-       e: () => PC,
-       g: () => AC
+       c: () => Ds,
+       d: () => Ks
```

#### 3198. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27231-L27232` → after: `L27308-L27309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27308-L27309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27308-L27309) · [Before (L27231-L27232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27231-L27232)

```diff
-     var oC = lC(39335),
-       aC = lC(4060);
+     var Ts = fs(39239),
+       ws = fs(4041);
```

#### 3199. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27237-L27238` → after: `L27314-L27315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27314-L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27314-L27315) · [Before (L27237-L27238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27237-L27238)

```diff
-       } = CC.wc;
-       return "IQ" in DC && DC._gl.isContextLost()
+       } = ss.jH;
+       return "dO" in Qs && Qs._gl.isContextLost()
```

#### 3200. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27245` → after: `L27322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27322) · [Before (L27245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27245)

```diff
-       if (!("DH" in CC)) {
+       if (!("sV" in ss)) {
```

#### 3201. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27248` → after: `L27325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27325) · [Before (L27248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27248)

```diff
-         const CC = (0, aC.g)();
+         const ss = (0, ws.h)();
```

#### 3202. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27256-L27257` → after: `L27333-L27334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27333-L27334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27333-L27334) · [Before (L27256-L27257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27256-L27257)

```diff
-       const AC = CC.eQ(),
-         KC = AC.IQ.add((() => {
+       const Ks = ss.tO(),
+         ls = Ks.dO.add((() => {
```

#### 3203. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27264-L27265` → after: `L27341-L27342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27341-L27342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27341-L27342) · [Before (L27264-L27265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27264-L27265)

```diff
-         LC = CC.DH.addOnce((() => {
-           AC.IQ.remove(KC)
+         Fs = ss.sV.addOnce((() => {
+           Ks.dO.remove(ls)
```

#### 3204. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27268` → after: `L27345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27345) · [Before (L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27268)

```diff
-         AC.IQ.remove(KC), CC.DH.remove(LC)
+         Ks.dO.remove(ls), ss.sV.remove(Fs)
```

#### 3205. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27272` → after: `L27349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27349) · [Before (L27272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27272)

```diff
-   41335: (CC, DC, lC) => {
+   41284: (ss, Qs, fs) => {
```

#### 3206. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27275` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27352) · [Before (L27275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27275)

```diff
-       harnessShaderPackMode: () => hC,
+       harnessShaderPackMode: () => as,
```

#### 3207. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27279-L27283` → after: `L27356-L27360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27356-L27360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27356-L27360) · [Before (L27279-L27283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27279-L27283)

```diff
-     var oC = lC(125),
-       aC = lC(46),
-       PC = (lC(4968), lC(6198), lC(4965)),
-       AC = lC(7893);
-     lC(7869);
+     var Ts = fs(101),
+       ws = fs(34),
+       Ds = (fs(4961), fs(6171), fs(4952)),
+       Ks = fs(7827);
+     fs(7797);
```

#### 3208. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27293-L27294` → after: `L27370-L27371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27370-L27371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27370-L27371) · [Before (L27293-L27294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27293-L27294)

```diff
-           if ((0, PC.k)(oC.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), vC().then((CC => {
-             CC && aC.i.removeItem(PC.e)
+           if ((0, Ds.h)(Ts.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), vs().then((ss => {
+             ss && ws.k.removeItem(Ds.d)
```

#### 3209. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27301` → after: `L27378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27378) · [Before (L27301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27301)

```diff
-         return (0, PC.h)(oC.featureFlags.settings.canUseShaderPacks)
+         return (0, Ds.g)(Ts.featureFlags.settings.canUseShaderPacks)
```

#### 3210. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27322` → after: `L27399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27399) · [Before (L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27322)

```diff
-         return this.compiling ??= Promise.all([lC.e(92), lC.e(153), lC.e(159)]).then((() => lC(54607))).then((CC => (CC.prefetchCompiler(), CC))), this.compiling
+         return this.compiling ??= Promise.all([fs.e(92), fs.e(153), fs.e(159)]).then((() => fs(54591))).then((ss => (ss.prefetchCompiler(), ss))), this.compiling
```

#### 3211. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27336` → after: `L27413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27413) · [Before (L27336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27336)

```diff
-       if (!(0, PC.n)(oC.featureFlags.settings.canUseShaderPacks)) return null;
+       if (!(0, Ds.k)(Ts.featureFlags.settings.canUseShaderPacks)) return null;
```

#### 3212. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27338-L27339` → after: `L27415-L27416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27415-L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27415-L27416) · [Before (L27338-L27339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27338-L27339)

```diff
-         const CC = await (0, AC.h)(!0);
-         return CC || aC.i.setItem(PC.e, !1), CC
+         const ss = await (0, Ks.e)(!0);
+         return ss || ws.k.setItem(Ds.d, !1), ss
```

#### 3213. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27341` → after: `L27418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27418) · [Before (L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27341)

```diff
-         return console.error("Failed to read the stored shader pack", CC), aC.i.removeItem(PC.e), null
+         return console.error("Failed to read the stored shader pack", ss), ws.k.removeItem(Ds.d), null
```

#### 3214. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27348` → after: `L27425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27425) · [Before (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27348)

```diff
-     function hC() {
+     function as() {
```

#### 3215. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27352` → after: `L27429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27429) · [Before (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27352)

```diff
-   41377: (CC, DC, lC) => {
+   41322: (ss, Qs, fs) => {
```

#### 3216. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27354-L27355` → after: `L27431-L27432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27431-L27432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27431-L27432) · [Before (L27354-L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27354-L27355)

```diff
-       b: () => cC,
-       f: () => hC
+       d: () => Hs,
+       g: () => as
```

#### 3217. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27357-L27364` → after: `L27434-L27441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27434-L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27434-L27441) · [Before (L27357-L27364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27357-L27364)

```diff
-     var oC = lC(191),
-       aC = lC(216),
-       PC = lC(1735),
-       AC = lC(2033),
-       KC = lC(1750),
-       LC = lC(38623),
-       vC = lC(748),
-       bC = lC(41335);
+     var Ts = fs(155),
+       ws = fs(179),
+       Ds = fs(1644),
+       Ks = fs(1949),
+       ls = fs(1653),
+       Fs = fs(38565),
+       vs = fs(701),
+       Us = fs(41284);
```

#### 3218. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27367` → after: `L27444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27444) · [Before (L27367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27367)

```diff
-       (0, AC.reportClientError)("matchmake_failed", CC, oC.k[oC.k.SHADER_PACK])
+       (0, Ks.reportClientError)("matchmake_failed", ss, Ts.h[Ts.h.SHADER_PACK])
```

#### 3219. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27369` → after: `L27446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27446) · [Before (L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27369)

```diff
-     async function hC(CC, DC) {
+     async function as(ss, Qs) {
```

#### 3220. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27372-L27373` → after: `L27449-L27450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27449-L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27449-L27450) · [Before (L27372-L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27372-L27373)

```diff
-         AC = (0, LC.b)();
-       oC && null !== AC && await KC.e.reportShaderPackSession(CC, {
+         Ks = (0, Fs.d)();
+       Ts && null !== Ks && await ls.c.reportShaderPackSession(ss, {
```

#### 3221. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27376` → after: `L27453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27453) · [Before (L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27376)

```diff
-         game: (0, PC.g)(DC, aC.E, "other"),
+         game: (0, Ds.c)(Qs, ws.A, "other"),
```

#### 3222. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27382` → after: `L27459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27459) · [Before (L27382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27382)

```diff
-   7869: (CC, DC, lC) => {
+   7797: (ss, Qs, fs) => {
```

#### 3223. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27387` → after: `L27464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27464) · [Before (L27387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27387)

```diff
-     var oC = lC(6206);
+     var Ts = fs(6175);
```

#### 3224. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27392` → after: `L27469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27469) · [Before (L27392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27392)

```diff
-       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
+       return Ds ??= Promise.all([fs.e(86), fs.e(215)]).then((() => fs(42886))).then((ss => {
```

#### 3225. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27407` → after: `L27484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27484) · [Before (L27407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27407)

```diff
-   35741: (CC, DC, lC) => {
+   35637: (ss, Qs, fs) => {
```

#### 3226. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27412` → after: `L27489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27489) · [Before (L27412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27412)

```diff
-       e: () => oC
+       b: () => Ts
```

#### 3227. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27415` → after: `L27492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27492) · [Before (L27415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27415)

```diff
-   41740: (CC, DC, lC) => {
+   41603: (ss, Qs, fs) => {
```

#### 3228. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27419` → after: `L27495-L27496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27495-L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27495-L27496) · [Before (L27419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27419)

```diff
-       f: () => LC
+       i: () => ls,
+       k: () => Fs
```

#### 3229. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27430` → after: `L27507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27507) · [Before (L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27430)

```diff
-       return oC.set(CC, (null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : 0) + 1), PC(), () => {
+       return Ts.set(ss, (null !== (Qs = Ts.get(ss)) && void 0 !== Qs ? Qs : 0) + 1), Ds(), () => {
```

#### 3230. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27444` → after: `L27521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27521) · [Before (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27444)

```diff
-   41920: (CC, DC, lC) => {
+   41777: (ss, Qs, fs) => {
```

#### 3231. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27446` → after: `L27523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27523) · [Before (L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27446)

```diff
-       d: () => oC,
+       e: () => Ts,
```

#### 3232. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27448` → after: `L27525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27525) · [Before (L27448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27448)

```diff
-       i: () => aC
+       j: () => ws
```

#### 3233. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27462-L27463` → after: `L27539-L27540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27539-L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27539-L27540) · [Before (L27462-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27462-L27463)

```diff
-       const hC = oC[0] * CC(3) + oC[1] * CC(7) + oC[2] * CC(11) < 0 ? -1 : 1,
-         kC = Math.hypot(oC[0], oC[1], oC[2]) * hC;
+       const as = Ts[0] * ss(3) + Ts[1] * ss(7) + Ts[2] * ss(11) < 0 ? -1 : 1,
+         Bs = Math.hypot(Ts[0], Ts[1], Ts[2]) * as;
```

#### 3234. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27472` → after: `L27549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27549) · [Before (L27472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27472)

```diff
-       for (let hC = 0; hC < 3; hC++) KC[hC] = Math.sign(lC[hC]), 0 !== KC[hC] && (vC[hC] = Math.abs(1 / lC[hC]), LC[hC] = (AC[hC] + (KC[hC] > 0 ? 1 : 0) - DC[hC]) / lC[hC]);
+       for (let as = 0; as < 3; as++) ls[as] = Math.sign(fs[as]), 0 !== ls[as] && (vs[as] = Math.abs(1 / fs[as]), Fs[as] = (Ks[as] + (ls[as] > 0 ? 1 : 0) - Qs[as]) / fs[as]);
```

#### 3235. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27482` → after: `L27559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27559) · [Before (L27482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27482)

```diff
-   41902: (CC, DC, lC) => {
+   41757: (ss, Qs, fs) => {
```

#### 3236. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27484` → after: `L27561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27561) · [Before (L27484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27484)

```diff
-       b: () => aC
+       d: () => ws
```

#### 3237. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27486` → after: `L27563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27563) · [Before (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27486)

```diff
-     var oC = lC(2178);
+     var Ts = fs(2110);
```

#### 3238. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27489` → after: `L27566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27566) · [Before (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27489)

```diff
-       return (0, oC.r)(CC, DC) < lC
+       return (0, Ts.h)(ss, Qs) < fs
```

#### 3239. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27492` → after: `L27569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27569) · [Before (L27492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27492)

```diff
-   39089: (CC, DC, lC) => {
+   38991: (ss, Qs, fs) => {
```

#### 3240. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27494` → after: `L27571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27571) · [Before (L27494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27494)

```diff
-       d: () => oC.j
+       e: () => Ts.i
```

#### 3241. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27496` → after: `L27573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27573) · [Before (L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27496)

```diff
-     var oC = lC(10709)
+     var Ts = fs(10664)
```

#### 3242. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27498` → after: `L27575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27575) · [Before (L27498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27498)

```diff
-   39091: (CC, DC, lC) => {
+   38999: (ss, Qs, fs) => {
```

#### 3243. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27500` → after: `L27577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27577) · [Before (L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27500)

```diff
-       d: () => oC.s
+       b: () => Ts.n
```

#### 3244. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27502` → after: `L27579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27579) · [Before (L27502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27502)

```diff
-     var oC = lC(39094)
+     var Ts = fs(39001)
```

#### 3245. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27504` → after: `L27581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27581) · [Before (L27504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27504)

```diff
-   39081: (CC, DC, lC) => {
+   38986: (ss, Qs, fs) => {
```

#### 3246. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27508` → after: `L27585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27585) · [Before (L27508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27508)

```diff
-     const oC = [() => lC(39089).d, () => lC(39091).d, () => lC(38669).d, () => lC(39124).f, () => lC(39707).getCaughtUpMeshRotation, () => lC(39745).tickMovementPrePhysics, () => lC(39772).d, () => [lC(39831).tickMovementInputsPrePhysics, lC(39893).u, lC(40102).b, lC(40117).d], ( … [truncated]
+     const Ts = [() => fs(38991).e, () => fs(38999).b, () => fs(38602).c, () => fs(39032).h, () => fs(39640).getCaughtUpMeshRotation, () => fs(39673).tickMovementPrePhysics, () => fs(39700).e, () => [fs(39751).tickMovementInputsPrePhysics, fs(39795).C, fs(40033).b, fs(40048).c], ( … [truncated]
```

#### 3247. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27511` → after: `L27588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27588) · [Before (L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27511)

```diff
-       return await CC(), lC(41894)
+       return await ss(), fs(41752)
```

#### 3248. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27514` → after: `L27591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27591) · [Before (L27514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27514)

```diff
-   41894: (CC, DC, lC) => {
+   41752: (ss, Qs, fs) => {
```

#### 3249. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27516` → after: `L27593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27593) · [Before (L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27516)

```diff
-       InGameUi: () => aC.c,
+       InGameUi: () => ws.d,
```

#### 3250. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27524-L27531` → after: `L27601-L27608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27601-L27608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27601-L27608) · [Before (L27524-L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27524-L27531)

```diff
-     var oC = lC(38498),
-       aC = lC(38643),
-       PC = lC(1237),
-       AC = lC(2656),
-       KC = lC(10548),
-       LC = lC(1331),
-       vC = lC(1450),
-       bC = lC(38277);
+     var Ts = fs(38455),
+       ws = fs(38591),
+       Ds = fs(1192),
+       Ks = fs(2536),
+       ls = fs(10530),
+       Fs = fs(1284),
+       vs = fs(1380),
+       Us = fs(38223);
```

#### 3251. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27547-L27548` → after: `L27624-L27625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27624-L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27624-L27625) · [Before (L27547-L27548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27547-L27548)

```diff
-         const DC = "string" === typeof CC ? CC : JSON.stringify(CC);
-         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof CC}): ${String(DC).slice(0,150)}`))
+         const Qs = "string" === typeof ss ? ss : JSON.stringify(ss);
+         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof ss}): ${String(Qs).slice(0,150)}`))
```

#### 3252. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27553-L27554` → after: `L27630-L27631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27630-L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27630-L27631) · [Before (L27553-L27554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27553-L27554)

```diff
-           if (CC.aborted) return void oC((0, LC.i)(CC));
-           const aC = new hC(oC),
+           if (ss.aborted) return void Ts((0, Fs.d)(ss));
+           const ws = new as(Ts),
```

#### 3253. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27556` → after: `L27633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27633) · [Before (L27556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27556)

```diff
-               aC.giveUp((0, LC.i)(CC))
+               ws.giveUp((0, Fs.d)(ss))
```

#### 3254. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27567` → after: `L27644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27644) · [Before (L27567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27567)

```diff
-         return null !== (CC = null === (DC = this.seatRequest) || void 0 === DC ? void 0 : DC.leg) && void 0 !== CC ? CC : this.lastLeg
+         return null !== (ss = null === (Qs = this.seatRequest) || void 0 === Qs ? void 0 : Qs.leg) && void 0 !== ss ? ss : this.lastLeg
```

#### 3255. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27571` → after: `L27648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27648) · [Before (L27571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27571)

```diff
-         if (null !== lC && void 0 !== lC && lC.givenUp) throw new bC.d(lC.leg);
+         if (null !== fs && void 0 !== fs && fs.givenUp) throw new Us.g(fs.leg);
```

#### 3256. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27576` → after: `L27653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27653) · [Before (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27576)

```diff
-     class hC {
+     class as {
```

#### 3257. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27578-L27579` → after: `L27655-L27656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27655-L27656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27655-L27656) · [Before (L27578-L27579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27578-L27579)

```diff
-         this.reject = CC, this.room = null, this.opened = !1, this.wasGivenUp = !1, this.countdown = void 0, this.countdown = new bC.c((() => {
-           this.giveUp(new bC.d(this.leg))
+         this.reject = ss, this.room = null, this.opened = !1, this.wasGivenUp = !1, this.countdown = void 0, this.countdown = new Us.d((() => {
+           this.giveUp(new Us.g(this.leg))
```

#### 3258. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27593` → after: `L27670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27670) · [Before (L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27593)

```diff
-             this.opened = !0, this.countdown.socketOpened(), (0, vC.F)("wasm_socket_open", performance.now())
+             this.opened = !0, this.countdown.socketOpened(), (0, vs.G)("wasm_socket_open", performance.now())
```

#### 3259. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27610-L27626` → after: `L27687-L27703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27687-L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27687-L27703) · [Before (L27610-L27626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27610-L27626)

```diff
-     var kC = lC(1321),
-       QC = lC(40791),
-       rC = lC(40869),
-       yC = lC(37975),
-       iC = lC(22),
-       XC = lC(38606),
-       RC = lC(41335),
-       EC = lC(35741),
-       xC = lC(39345),
-       nC = lC(5733),
-       wC = lC(1541),
-       uC = lC(2551),
-       jC = lC(39065),
-       SC = lC(2215),
-       BC = lC(1370),
-       sC = lC(2536),
- ... (1 more removed lines; see GitHub link above)
+     var Bs = fs(1272),
+       Os = fs(40739),
+       As = fs(40810),
+       Ms = fs(37896),
+       ys = fs(20),
+       es = fs(38546),
+       ns = fs(41284),
+       Ns = fs(35637),
+       cs = fs(39253),
+       Gs = fs(5750),
+       Cs = fs(1461),
+       ks = fs(2438),
+       hs = fs(38975),
+       Zs = fs(2147),
+       Ls = fs(1319),
+       ds = fs(2421),
+ ... (1 more added lines; see GitHub link above)
```

#### 3260. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27631-L27633` → after: `L27710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27710) · [Before (L27631-L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27631-L27633)

```diff
-           if (!lC || null !== (DC = lC.iZ.ooC(lC.GV)) && void 0 !== DC && DC.crouching) return !1;
-           const oC = (0, uC.d)();
-           return (0, ZC.b)(oC.getLifeformEyePos(lC.GV, !1), CC, oC.getBlockReach(lC.GV))
+           return (0, ts.d)(Ts.getLifeformEyePos(fs.qm, !1), ss, Ts.getBlockReach(fs.qm))
```

#### 3261. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27640-L27642` → after: `L27717-L27719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27717-L27719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27717-L27719) · [Before (L27640-L27642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27640-L27642)

```diff
-               rK: !1,
-               HA: CC,
-               WA: null
+               Nl: !1,
+               XK: ss,
+               RK: null
```

#### 3262. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27644` → after: `L27721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27721) · [Before (L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27644)

```diff
-             (0, sC.sendColyMessage)(AC.Vh, {
+             (0, ds.sendColyMessage)(Ks.Bh, {
```

#### 3263. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27646-L27647` → after: `L27723-L27724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27723-L27724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27723-L27724) · [Before (L27646-L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27646-L27647)

```diff
-               QK: BC.c.DownFirePrimary
-             }, !0), (0, sC.sendColyMessage)(AC.Vh, {
+               nl: Ls.c.DownFirePrimary
+             }, !0), (0, ds.sendColyMessage)(Ks.Bh, {
```

#### 3264. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27649` → after: `L27726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27726) · [Before (L27649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27649)

```diff
-               QK: BC.c.UpFirePrimary
+               nl: Ls.c.UpFirePrimary
```

#### 3265. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27654` → after: `L27731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27731) · [Before (L27654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27654)

```diff
-     var dC = lC(393),
+     var Is = fs(363),
```

#### 3266. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27656` → after: `L27733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27733) · [Before (L27656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27656)

```diff
-       IC = lC(40506);
+       xs = fs(40442);
```

#### 3267. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27660` → after: `L27737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27737) · [Before (L27660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27660)

```diff
-       (0, sC.sendColyMessage)(AC.gi, CC, !0)
+       (0, ds.sendColyMessage)(Ks.Jh, ss, !0)
```

#### 3268. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27664-L27666` → after: `L27741-L27743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27741-L27743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27741-L27743) · [Before (L27664-L27666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27664-L27666)

```diff
-       (0, sC.sendColyMessage)(AC.ji, {
-         IK: CC,
-         eK: "a"
+       (0, ds.sendColyMessage)(Ks.Mh, {
+         il: ss,
+         Vl: "a"
```

#### 3269. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27671` → after: `L27748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27748) · [Before (L27671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27671)

```diff
-         const DC = (0, uC.e)();
+         const Qs = (0, ks.h)();
```

#### 3270. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27694` → after: `L27771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27771) · [Before (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27694)

```diff
-         IC.c.setMultiplierType(IC.b, CC)
+         xs.g.setMultiplierType(xs.d, ss)
```

#### 3271. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27697-L27700` → after: `L27774-L27777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27774-L27777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27774-L27777) · [Before (L27697-L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27697-L27700)

```diff
-         (0, sC.sendColyMessage)(AC.Kj);
-         const CC = (0, uC.e)(),
-           DC = CC.iZ.RY(CC.GV);
-         DC && (MC().set(DC.Zy, 0, 0, 0), MC().set(DC.YG, 0, 0, 0), MC().set(DC.pG, 0, 0, 0))
+         (0, ds.sendColyMessage)(Ks.wj);
+         const ss = (0, ks.h)(),
+           Qs = ss.YC.yX(ss.qm);
+         Qs && (ps().set(Qs.vM, 0, 0, 0), ps().set(Qs.FW, 0, 0, 0), ps().set(Qs.UW, 0, 0, 0))
```

#### 3272. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27704-L27705` → after: `L27781-L27782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27781-L27782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27781-L27782) · [Before (L27704-L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27704-L27705)

```diff
-         DC = CC, (0, sC.sendColyMessage)(AC._j, {
-           WK: DC
+         Qs = ss, (0, ds.sendColyMessage)(Ks.Oj, {
+           Xl: Qs
```

#### 3273. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27709-L27712` → after: `L27786-L27789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27786-L27789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27786-L27789) · [Before (L27709-L27712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27709-L27712)

```diff
-     var JC = lC(40255),
-       OC = lC(29),
-       VC = lC(38862),
-       HC = lC(2250);
+     var Es = fs(40205),
+       zs = fs(28),
+       Ys = fs(38786),
+       gs = fs(2184);
```

#### 3274. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27738` → after: `L27815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27815) · [Before (L27738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27738)

```diff
-         uK: PC
+         dl: Ds
```

#### 3275. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27740` → after: `L27817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27817) · [Before (L27740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27740)

```diff
-       const AC = (0, uC.d)(),
+       const Ks = (0, ks.e)(),
```

#### 3276. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27749` → after: `L27826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27826) · [Before (L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27749)

```diff
-           items: hC
+           items: as
```

#### 3277. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27752` → after: `L27829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27829) · [Before (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27752)

```diff
-         for (const lC of hC) {
+         for (const fs of as) {
```

#### 3278. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27765` → after: `L27842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27842) · [Before (L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27765)

```diff
-         uK: PC,
+         dl: Ds,
```

#### 3279. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27774` → after: `L27851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27851) · [Before (L27774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27774)

```diff
-       crafting: (0, HC.m)((function() {
+       crafting: (0, gs.l)((function() {
```

#### 3280. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27779-L27781` → after: `L27856-L27858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27856-L27858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27856-L27858) · [Before (L27779-L27781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27779-L27781)

```diff
-         const CC = (0, uC.e)(),
-           DC = CC.GV;
-         if (!CC.iZ.KoC(DC)) return mC = {
+         const ss = (0, ks.h)(),
+           Qs = ss.qm;
+         if (!ss.YC.hTs(Qs)) return Ws = {
```

#### 3281. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27786` → after: `L27863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27863) · [Before (L27786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27786)

```diff
-         const lC = CC.iZ.PoC(DC),
+         const fs = ss.YC.CTs(Qs),
```

#### 3282. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27789` → after: `L27866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27866) · [Before (L27789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27789)

```diff
-           } = (0, uC.d)(),
+           } = (0, ks.e)(),
```

#### 3283. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27794` → after: `L27871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27871) · [Before (L27794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27794)

```diff
-             } = oC.getRecipesForItem(DC, CC.name)[CC.uK];
+             } = Ts.getRecipesForItem(Qs, ss.name)[ss.dl];
```

#### 3284. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27797` → after: `L27874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27874) · [Before (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27797)

```diff
-               uK: CC.uK,
+               dl: ss.dl,
```

#### 3285. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27820` → after: `L27897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27897) · [Before (L27820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27820)

```diff
-         } = (0, uC.d)(), PC = (0, uC.e)().GV;
+         } = (0, ks.e)(), Ds = (0, ks.h)().qm;
```

#### 3286. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27831` → after: `L27908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27908) · [Before (L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27831)

```diff
-         for (let LC = 0; LC < VC.e; LC++) {
+         for (let Fs = 0; Fs < Ys.f; Fs++) {
```

#### 3287. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27853` → after: `L27930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27930) · [Before (L27853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27853)

```diff
-         WC = CC, OC.h.zb(fC)
+         bs = ss, zs.k.oU(Xs)
```

#### 3288. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27858` → after: `L27935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27935) · [Before (L27858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27858)

```diff
-           uK: lC,
+           dl: fs,
```

#### 3289. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27861-L27865` → after: `L27938-L27942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27938-L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27938-L27942) · [Before (L27861-L27865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27861-L27865)

```diff
-         const aC = (0, uC.e)(),
-           PC = (0, uC.d)(),
-           KC = PC.craftingManager.craftItem(aC.GV, aC.iZ.PoC(aC.GV), DC, lC, null !== oC && void 0 !== oC ? oC : 1 / 0);
-         if (KC.jK > 0) {
-           const CC = PC.client.inventoryPrediction.record(JC.b.craft(PC.craftingManager, aC.GV, DC, lC, KC.jK));
+         const ws = (0, ks.h)(),
+           Ds = (0, ks.e)(),
+           ls = Ds.craftingManager.craftItem(ws.qm, ws.YC.CTs(ws.qm), Qs, fs, null !== Ts && void 0 !== Ts ? Ts : 1 / 0);
+         if (ls.tl > 0) {
+           const ss = Ds.client.inventoryPrediction.record(Es.d.craft(Ds.craftingManager, ws.qm, Qs, fs, ls.tl));
```

#### 3290. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27867-L27871` → after: `L27944-L27948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27944-L27948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27944-L27948) · [Before (L27867-L27871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27867-L27871)

```diff
-             (0, sC.sendColyMessage)(AC.rh, {
-               wK: CC,
-               uK: DC,
-               jK: lC,
-               hA: oC
+             (0, ds.sendColyMessage)(Ks.Zg, {
+               Ll: ss,
+               dl: Qs,
+               tl: fs,
+               yK: Ts
```

#### 3291. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27873` → after: `L27950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27950) · [Before (L27873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27873)

```diff
-           }(DC, lC, KC.jK, CC)
+           }(Qs, fs, ls.tl, ss)
```

#### 3292. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27883-L27885` → after: `L27960-L27962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27960-L27962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27960-L27962) · [Before (L27883-L27885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27883-L27885)

```diff
-         const aC = (0, uC.d)(),
-           PC = (0, uC.e)(),
-           KC = aC.craftingManager.salvageItem(PC.iZ.PoC(PC.GV), DC, lC, oC);
+         const ws = (0, ks.e)(),
+           Ds = (0, ks.h)(),
+           ls = ws.craftingManager.salvageItem(Ds.YC.CTs(Ds.qm), Qs, fs, Ts);
```

#### 3293. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27887-L27890` → after: `L27964-L27967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27964-L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27964-L27967) · [Before (L27887-L27890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27887-L27890)

```diff
-         return KC && (LC = DC, vC = oC, bC = aC.client.inventoryPrediction.record(JC.b.salvage(aC.craftingManager, DC, oC)), (0, sC.sendColyMessage)(AC.Lj, {
-           IL: LC,
-           eL: vC,
-           hA: bC
+         return ls && (Fs = Qs, vs = Ts, Us = ws.client.inventoryPrediction.record(Es.d.salvage(ws.craftingManager, Qs, Ts)), (0, ds.sendColyMessage)(Ks.zj, {
+           mF: Fs,
+           iF: vs,
+           yK: Us
```

#### 3294. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27900-L27903` → after: `L27977-L27980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27977-L27980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27977-L27980) · [Before (L27900-L27903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27900-L27903)

```diff
-         aC = DC, PC = lC, KC = oC, (0, sC.sendColyMessage)(AC.zh, {
-           tK: aC,
-           JK: PC,
-           FK: KC
+         ws = Qs, Ds = fs, ls = Ts, (0, ds.sendColyMessage)(Ks.gh, {
+           zl: ws,
+           gl: Ds,
+           Yl: ls
```

#### 3295. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27907-L27917` → after: `L27984-L27994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27984-L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27984-L27994) · [Before (L27907-L27917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27907-L27917)

```diff
-     var pC = lC(39094),
-       CD = lC(39683),
-       DD = lC(226),
-       lD = lC(10709),
-       oD = lC(7668),
-       aD = lC(693),
-       PD = lC(5525),
-       AD = lC(39688),
-       KD = lC(40244),
-       LD = lC(41906);
-     const vD = DD.c.entityInteractReach + 1;
+     var QQ = fs(39001),
+       fQ = fs(39604),
+       TQ = fs(192),
+       wQ = fs(10664),
+       DQ = fs(7623),
+       KQ = fs(636),
+       lQ = fs(5520),
+       FQ = fs(39616),
+       vQ = fs(40194),
+       UQ = fs(41759);
+     const HQ = TQ.i.entityInteractReach + 1;
```

#### 3296. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27921` → after: `L27998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L27998) · [Before (L27921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27921)

```diff
-       return null !== (DC = AD.b.aimsFromBody(CC) ? CC.ulC : null) && void 0 !== DC ? DC : CC.camera.Z5()
+       return null !== (Qs = FQ.c.aimsFromBody(ss) ? ss.Efs : null) && void 0 !== Qs ? Qs : ss.camera.W8()
```

#### 3297. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27926-L27927` → after: `L28003-L28004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28003-L28004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28003-L28004) · [Before (L27926-L27927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27926-L27927)

```diff
-       const aC = (0, uC.e)(),
-         PC = null !== (DC = null === (lC = aC.iZ.aoC(aC.GV)) || void 0 === lC ? void 0 : lC.selectedItem) && void 0 !== DC ? DC : null,
+       const ws = (0, ks.h)(),
+         Ds = null !== (Qs = null === (fs = ws.YC.jTs(ws.qm)) || void 0 === fs ? void 0 : fs.selectedItem) && void 0 !== Qs ? Qs : null,
```

#### 3298. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27929` → after: `L28006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28006) · [Before (L27929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27929)

```diff
-       if ((0, PD.e)(null === PC || void 0 === PC ? void 0 : PC.typeObj.type) && aC.iZ.ooC(aC.GV).crouching) return;
+       if ((0, lQ.d)(null === Ds || void 0 === Ds ? void 0 : Ds.typeObj.type) && ws.YC.GTs(ws.qm).crouching) return;
```

#### 3299. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27931-L27932` → after: `L28008-L28009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28008-L28009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28008-L28009) · [Before (L27931-L27932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27931-L27932)

```diff
-         const DC = (0, uC.e)().iZ.v_((0, uC.e)().GV).position;
-         for (const lC of (0, uC.d)().client.iterateEntityIds())
+         const Qs = (0, ks.h)().YC.E_((0, ks.h)().qm).position;
+         for (const fs of (0, ks.e)().client.iterateEntityIds())
```

#### 3300. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27935-L27939` → after: `L28012-L28016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28012-L28016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28012-L28016) · [Before (L27935-L27939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27935-L27939)

```diff
-       }(AC) ? uC.g.localPlayerPickActionHelper.pickCameraRayEntity(CC, DD.c.entityInteractReach) : null;
-       return KC && (0, CD.g)(KC.eId) ? (0, CD.e)(KC.eId) : null !== (oC = function(CC) {
-         const DC = (0, uC.e)(),
-           lC = (0, uC.d)(),
-           oC = null === DC.ulC || CC === DC.ulC ? DC.KlC : DC.pickBlock(null, CC, lC.getBlockReach(DC.GV), DC.AlC);
+       }(Ks) ? ks.j.localPlayerPickActionHelper.pickCameraRayEntity(ss, TQ.i.entityInteractReach) : null;
+       return ls && (0, fQ.d)(ls.eId) ? (0, fQ.c)(ls.eId) : null !== (Ts = function(ss) {
+         const Qs = (0, ks.h)(),
+           fs = (0, ks.e)(),
+           Ts = null === Qs.Efs || ss === Qs.Efs ? Qs.Cfs : Qs.pickBlock(null, ss, fs.getBlockReach(Qs.qm), Qs.jfs);
```

#### 3301. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27942` → after: `L28019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28019) · [Before (L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27942)

```diff
-           ACC: aC,
+           nss: ws,
```

#### 3302. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27945` → after: `L28022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28022) · [Before (L27945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27945)

```diff
-         if ((0, lD.r)((0, lD.h)(aC))) return lD.j[aC].meta.open ? LD.g.close : LD.g.open;
+         if ((0, wQ.r)((0, wQ.g)(ws))) return wQ.i[ws].meta.open ? UQ.c.close : UQ.c.open;
```

#### 3303. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27949` → after: `L28026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28026) · [Before (L27949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27949)

```diff
-         if ((0, KD.p)(AC) || (0, KD.F)(AC, lC.playerCanChangePos(DC.GV, ...PC))) return LD.g.open;
+         if ((0, vQ.o)(Ks) || (0, vQ.B)(Ks, fs.playerCanChangePos(Qs.qm, ...Ds))) return UQ.c.open;
```

#### 3304. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27951` → after: `L28028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28028) · [Before (L27951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27951)

```diff
-       }(CC)) && void 0 !== oC ? oC : KC ? function(CC, DC, lC) {
+       }(ss)) && void 0 !== Ts ? Ts : ls ? function(ss, Qs, fs) {
```

#### 3305. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27958` → after: `L28035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28035) · [Before (L27958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27958)

```diff
-           } = (0, uC.d)(),
+           } = (0, ks.e)(),
```

#### 3306. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27960-L27962` → after: `L28037-L28039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28037-L28039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28037-L28039) · [Before (L27960-L27962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27960-L27962)

```diff
-           vC = (0, KD.D)(AC, PC, DC);
-         if (null !== vC) return "Milk" === vC ? LD.g.milk : "Sheared" === (null === LC || void 0 === LC ? void 0 : LC.metaInfo) ? void 0 : LD.g.shear;
-         const bC = null !== (oC = null === LC || void 0 === LC ? void 0 : LC.ownerDbId) && void 0 !== oC ? oC : null,
+           vs = (0, vQ.w)(Ks, Ds, Qs);
+         if (null !== vs) return "Milk" === vs ? UQ.c.milk : "Sheared" === (null === Fs || void 0 === Fs ? void 0 : Fs.metaInfo) ? void 0 : UQ.c.shear;
+         const Us = null !== (Ts = null === Fs || void 0 === Fs ? void 0 : Fs.ownerDbId) && void 0 !== Ts ? Ts : null,
```

#### 3307. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27964-L27972` → after: `L28041-L28049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28041-L28049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28041-L28049) · [Before (L27964-L27972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27964-L27972)

```diff
-         if ((0, KD.o)(PC, AC)) {
-           if (null === bC && (0, KD.A)(PC, AC)) return LD.g.tame;
-           const CC = null === bC && (0, KD.y)(PC, AC) ? (0, KD.E)(PC) : void 0;
-           return void 0 !== CC ? (0, LD.q)(CC) : cC && (0, KD.v)(PC, AC) ? LD.g.feed : void 0
-         }
-         const hC = (0, uC.e)(),
-           kC = hC.iZ.qlC(hC.GV).physicsState.type === oD.k.DEFAULT,
-           QC = null === lC || (0, PD.e)(lC.typeObj.type);
-         return "Saddled" === (null === LC || void 0 === LC ? void 0 : LC.metaInfo) && kC && QC && (null === bC || cC) ? LD.g.ride : void 0
+         if ((0, vQ.n)(Ds, Ks)) {
+           if (null === Us && (0, vQ.u)(Ds, Ks)) return UQ.c.tame;
+           const ss = null === Us && (0, vQ.t)(Ds, Ks) ? (0, vQ.y)(Ds) : void 0;
+           return void 0 !== ss ? (0, UQ.n)(ss) : Hs && (0, vQ.s)(Ds, Ks) ? UQ.c.feed : void 0
+         }
+         const as = (0, ks.h)(),
+           Bs = as.YC.fTs(as.qm).physicsState.type === DQ.s.DEFAULT,
+           Os = null === fs || (0, lQ.d)(fs.typeObj.type);
+         return "Saddled" === (null === Fs || void 0 === Fs ? void 0 : Fs.metaInfo) && Bs && Os && (null === Us || Hs) ? UQ.c.ride : void 0
```

#### 3308. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27977` → after: `L28054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28054) · [Before (L27977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27977)

```diff
-       const lC = (0, uC.e)().iZ.v_(CC);
+       const fs = (0, ks.h)().YC.E_(ss);
```

#### 3309. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27983-L27984` → after: `L28060-L28061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28060-L28061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28060-L28061) · [Before (L27983-L27984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27983-L27984)

```diff
-       const aC = (0, uC.e)();
-       if (null !== (lC = aC.gy[aC.GV][CC]) && void 0 !== lC && lC.interactable) return !0;
+       const ws = (0, ks.h)();
+       if (null !== (fs = ws.pM[ws.qm][ss]) && void 0 !== fs && fs.interactable) return !0;
```

#### 3310. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27988-L27989` → after: `L28065-L28066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28065-L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28065-L28066) · [Before (L27988-L27989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27988-L27989)

```diff
-         } = (0, uC.d)();
-       return null !== PC && ((0, KD.o)(PC, DC) || null !== (0, KD.D)(DC, PC, 0) || "Saddled" === (null === (oC = AC.getColyseusEntity(CC)) || void 0 === oC ? void 0 : oC.metaInfo))
+         } = (0, ks.e)();
+       return null !== Ds && ((0, vQ.n)(Ds, Qs) || null !== (0, vQ.w)(Qs, Ds, 0) || "Saddled" === (null === (Ts = Ks.getColyseusEntity(ss)) || void 0 === Ts ? void 0 : Ts.metaInfo))
```

#### 3311. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27996` → after: `L28073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28073) · [Before (L27996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27996)

```diff
-         const DC = (0, uC.e)(),
+         const Qs = (0, ks.h)(),
```

#### 3312. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27999-L28001` → after: `L28076-L28078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28076-L28078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28076-L28078) · [Before (L27999-L28001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L27999-L28001)

```diff
-           } = (0, uC.d)(),
-           oC = DC.gy[DC.GV],
-           aC = DC.iZ.v_(DC.GV).position,
+           } = (0, ks.e)(),
+           Ts = Qs.pM[Qs.qm],
+           ws = Qs.YC.E_(Qs.qm).position,
```

#### 3313. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28005` → after: `L28082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28082) · [Before (L28005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28005)

```diff
-         for (const hC of lC.iterateEntityIds()) {
+         for (const as of fs.iterateEntityIds()) {
```

#### 3314. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28007-L28010` → after: `L28084-L28087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28084-L28087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28084-L28087) · [Before (L28007-L28010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28007-L28010)

```diff
-           if (!hD(hC, aC)) continue;
-           AC ||= kD(hC, CC);
-           const [bC, cC, kC] = DC.iZ.v_(hC).position, QC = lC.getColyseusEntity(hC);
-           PC.push(hC, Math.round(10 * bC), Math.round(10 * cC), Math.round(10 * kC), null === (KC = oC[hC]) || void 0 === KC ? void 0 : KC.interactable, null === (LC = oC[hC]) || void 0 === LC ? void 0 : LC.interactionPrompt, null === (vC = oC[hC]) || void 0 === vC ? void 0 : vC. … [truncated]
+           if (!OQ(as, ws)) continue;
+           Ks ||= AQ(as, ss);
+           const [Us, Hs, Bs] = Qs.YC.E_(as).position, Os = fs.getColyseusEntity(as);
+           Ds.push(as, Math.round(10 * Us), Math.round(10 * Hs), Math.round(10 * Bs), null === (ls = Ts[as]) || void 0 === ls ? void 0 : ls.interactable, null === (Fs = Ts[as]) || void 0 === Fs ? void 0 : Fs.interactionPrompt, null === (vs = Ts[as]) || void 0 === vs ? void 0 : vs. … [truncated]
```

#### 3315. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28021-L28022` → after: `L28098-L28099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28098-L28099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28098-L28099) · [Before (L28021-L28022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28021-L28022)

```diff
-       const lC = null === (DC = (0, uC.e)().iZ.XoC(CC)) || void 0 === DC ? void 0 : DC.lifeformType;
-       return aD.m.includes(lC) ? lC : null
+       const fs = null === (Qs = (0, ks.h)().YC.mTs(ss)) || void 0 === Qs ? void 0 : Qs.lifeformType;
+       return KQ.l.includes(fs) ? fs : null
```

#### 3316. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28024` → after: `L28101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28101) · [Before (L28024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28024)

```diff
-     var yD = lC(2238);
+     var eQ = fs(2169);
```

#### 3317. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28055` → after: `L28132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28132) · [Before (L28055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28055)

```diff
-         }, this.pickaxe = new LD.d, this.touchCandidates = new QD
+         }, this.pickaxe = new UQ.b, this.touchCandidates = new MQ
```

#### 3318. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28059-L28060` → after: `L28136-L28137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28136-L28137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28136-L28137) · [Before (L28059-L28060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28059-L28060)

```diff
-         const oC = (0, uC.e)(),
-           aC = (0, uC.d)();
+         const Ts = (0, ks.h)(),
+           ws = (0, ks.e)();
```

#### 3319. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28062` → after: `L28139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28139) · [Before (L28062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28062)

```diff
-         if ("off" !== RD && null !== (CC = yD.d.get("canAltAction")) && void 0 !== CC && CC) {
+         if ("off" !== cQ && null !== (ss = eQ.b.get("canAltAction")) && void 0 !== ss && ss) {
```

#### 3320. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28069-L28074` → after: `L28146-L28151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28146-L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28146-L28151) · [Before (L28069-L28074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28069-L28074)

```diff
-             const aC = DC ? bD(oC) : null !== (AC = oC.ulC) && void 0 !== AC ? AC : oC.camera.Z5(),
-               cC = oC.iZ.ZE(oC.GV),
-               hC = DC && null !== (KC = null === (LC = oC.KlC) || void 0 === LC ? void 0 : LC.ACC) && void 0 !== KC ? KC : 0,
-               kC = DC ? null === (vC = oC.iZ.aoC(oC.GV)) || void 0 === vC || null === (bC = vC.selectedItem) || void 0 === bC ? void 0 : bC.name : void 0,
-               QC = DC && oC.iZ.ooC(oC.GV).crouching,
-               rC = DC ? oC.camera.h_ : 0,
+             const ws = Qs ? aQ(Ts) : null !== (Ks = Ts.Efs) && void 0 !== Ks ? Ks : Ts.camera.W8(),
+               Hs = Ts.YC.oN(Ts.qm),
+               as = Qs && null !== (ls = null === (Fs = Ts.Cfs) || void 0 === Fs ? void 0 : Fs.nss) && void 0 !== ls ? ls : 0,
+               Bs = Qs ? null === (vs = Ts.YC.jTs(Ts.qm)) || void 0 === vs || null === (Us = vs.selectedItem) || void 0 === Us ? void 0 : Us.name : void 0,
+               Os = Qs && Ts.YC.GTs(Ts.qm).crouching,
+               As = Qs ? Ts.camera.b_ : 0,
```

#### 3321. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28078-L28079` → after: `L28155-L28156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28155-L28156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28155-L28156) · [Before (L28078-L28079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28078-L28079)

```diff
-             if (RD !== CC.lastMode || iC || !ED(aC, CC.lastAim) || !ED(cC, CC.lastPos) || hC !== CC.lastBlockId || kC !== CC.lastHeld || QC !== CC.lastCrouching || Math.abs(rC - CC.lastZoom) >= iD || !DC && lC - CC.lastPickAt >= 250) {
-               CC.lastMode = RD, CC.lastPickAt = lC, MC().copy(CC.lastAim, aC), MC().copy(CC.lastPos, cC), CC.lastBlockId = hC, CC.lastHeld = kC, CC.lastCrouching = QC, CC.lastZoom = rC;
+             if (cQ !== ss.lastMode || ys || !GQ(ws, ss.lastAim) || !GQ(Hs, ss.lastPos) || as !== ss.lastBlockId || Bs !== ss.lastHeld || Os !== ss.lastCrouching || Math.abs(As - ss.lastZoom) >= nQ || !Qs && fs - ss.lastPickAt >= 250) {
+               ss.lastMode = cQ, ss.lastPickAt = fs, ps().copy(ss.lastAim, ws), ps().copy(ss.lastPos, Hs), ss.lastBlockId = as, ss.lastHeld = Bs, ss.lastCrouching = Os, ss.lastZoom = As;
```

#### 3322. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28081-L28082` → after: `L28158-L28159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28158-L28159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28158-L28159) · [Before (L28081-L28082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28081-L28082)

```diff
-                   const DC = (0, CD.m)(null, CC);
-                   if (null !== DC) return (0, CD.e)(DC)
+                   const Qs = (0, fQ.i)(null, ss);
+                   if (null !== Qs) return (0, fQ.c)(Qs)
```

#### 3323. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28085` → after: `L28162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28162) · [Before (L28085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28085)

```diff
-               CC.shown === AC && CC.label === (null !== oC && void 0 !== oC ? oC : null) || (CC.shown = AC, CC.label = null !== oC && void 0 !== oC ? oC : null, PC = !0)
+               ss.shown === Ks && ss.label === (null !== Ts && void 0 !== Ts ? Ts : null) || (ss.shown = Ks, ss.label = null !== Ts && void 0 !== Ts ? Ts : null, Ds = !0)
```

#### 3324. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28089` → after: `L28166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28166) · [Before (L28089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28089)

```diff
-         const cC = null === (DC = oC.KlC) || void 0 === DC ? void 0 : DC.ACC;
+         const Hs = null === (Qs = Ts.Cfs) || void 0 === Qs ? void 0 : Qs.nss;
```

#### 3325. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28091` → after: `L28168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28168) · [Before (L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28091)

```diff
-           var hC;
+           var as;
```

#### 3326. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28094-L28095` → after: `L28171-L28172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28171-L28172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28171-L28172) · [Before (L28094-L28095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28094-L28095)

```diff
-           this.block.prevBlockId !== DC && (this.block.prevClientOptStr = `${CC.rootName}CrosshairText`, this.block.prevBlockId = DC);
-           const lC = null !== (hC = aC.getClientPredictedOption(oC.GV, this.block.prevClientOptStr)) && void 0 !== hC ? hC : aC.getDefaultItemStat(DC, "CrosshairText");
+           this.block.prevBlockId !== Qs && (this.block.prevClientOptStr = `${ss.rootName}CrosshairText`, this.block.prevBlockId = Qs);
+           const fs = null !== (as = ws.getClientPredictedOption(Ts.qm, this.block.prevClientOptStr)) && void 0 !== as ? as : ws.getDefaultItemStat(Qs, "CrosshairText");
```

#### 3327. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28100-L28101` → after: `L28177-L28178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28177-L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28177-L28178) · [Before (L28100-L28101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28100-L28101)

```diff
-             const DC = (0, uC.e)(),
-               lC = DC.iZ.uoC(DC.GV).fistItem;
+             const Qs = (0, ks.h)(),
+               fs = Qs.YC.bTs(Qs.qm).fistItem;
```

#### 3328. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28103` → after: `L28180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28180) · [Before (L28103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28103)

```diff
-             const oC = null !== lC.targetedPosition ? DC.XE(lC.targetedPosition) : 0;
+             const Ts = null !== fs.targetedPosition ? Qs.pN(fs.targetedPosition) : 0;
```

#### 3329. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28105-L28108` → after: `L28182-L28185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28182-L28185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28182-L28185) · [Before (L28105-L28108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28105-L28108)

```diff
-             const aC = (0, uC.d)();
-             if (aC.getBlockTypeIsHarvestable(DC.GV, oC)) return null;
-             const PC = null !== (CC = aC.getItemStat(DC.GV, oC, "harvestLevel")) && void 0 !== CC ? CC : 0;
-             return pC.w[PC] ? pC.w[PC] : null
+             const ws = (0, ks.e)();
+             if (ws.getBlockTypeIsHarvestable(Qs.qm, Ts)) return null;
+             const Ds = null !== (ss = ws.getItemStat(Qs.qm, Ts, "harvestLevel")) && void 0 !== ss ? ss : 0;
+             return QQ.p[Ds] ? QQ.p[Ds] : null
```

#### 3330. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28111` → after: `L28188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28188) · [Before (L28111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28111)

```diff
-         return this.target = (0, HC.o)(kC, {
+         return this.target = (0, gs.m)(Bs, {
```

#### 3331. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28115` → after: `L28192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28192) · [Before (L28115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28115)

```diff
-           blockText: null !== (lC = this.block.text) && void 0 !== lC ? lC : null,
+           blockText: null !== (fs = this.block.text) && void 0 !== fs ? fs : null,
```

#### 3332. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28124` → after: `L28201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28201) · [Before (L28124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28124)

```diff
-           return null !== (CC = null === (DC = nD) || void 0 === DC ? void 0 : DC.target) && void 0 !== CC ? CC : XD
+           return null !== (ss = null === (Qs = CQ) || void 0 === Qs ? void 0 : Qs.target) && void 0 !== ss ? ss : NQ
```

#### 3333. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28129` → after: `L28206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28206) · [Before (L28129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28129)

```diff
-           const lC = (0, vC.P)((() => {
+           const fs = (0, vs.Q)((() => {
```

#### 3334. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28142` → after: `L28219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28219) · [Before (L28142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28142)

```diff
-     var jD = lC(39244);
+     var ZQ = fs(39151);
```

#### 3335. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28145` → after: `L28222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28222) · [Before (L28145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28145)

```diff
-       return (0, OC.j)(`otherEntitySettingsClientifiedEId|${(0,uC.e)().GV}|_isAlive`, CC)
+       return (0, zs.m)(`otherEntitySettingsClientifiedEId|${(0,ks.h)().qm}|_isAlive`, ss)
```

#### 3336. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28152-L28154` → after: `L28229-L28231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28229-L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28229-L28231) · [Before (L28152-L28154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28152-L28154)

```diff
-             const lC = (0, uC.e)(),
-               oC = null === (CC = lC.gy[lC.GV]) || void 0 === CC ? void 0 : CC[lC.GV];
-             return void 0 !== oC && "_isAlive" in oC && (null !== (DC = oC._isAlive) && void 0 !== DC ? DC : jD.e._isAlive)
+             const fs = (0, ks.h)(),
+               Ts = null === (ss = fs.pM[fs.qm]) || void 0 === ss ? void 0 : ss[fs.qm];
+             return void 0 !== Ts && "_isAlive" in Ts && (null !== (Qs = Ts._isAlive) && void 0 !== Qs ? Qs : ZQ.d._isAlive)
```

#### 3337. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28165` → after: `L28242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28242) · [Before (L28165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28165)

```diff
-           const aC = (0, uC.d)(),
+           const ws = (0, ks.e)(),
```

#### 3338. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28174` → after: `L28251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28251) · [Before (L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28174)

```diff
-           watch: CC => (0, OC.j)("EffectUpdate", (DC => {
+           watch: ss => (0, zs.m)("EffectUpdate", (Qs => {
```

#### 3339. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28176` → after: `L28253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28253) · [Before (L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28176)

```diff
-               CC: lC,
+               ss: fs,
```

#### 3340. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28179` → after: `L28256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28256) · [Before (L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28179)

```diff
-             (0, oC.j)(lC) && CC(aC)
+             (0, Ts.g)(fs) && ss(ws)
```

#### 3341. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28190` → after: `L28267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28267) · [Before (L28190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28190)

```diff
-             dC: lC,
+             qs: fs,
```

#### 3342. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28192` → after: `L28269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28269) · [Before (L28192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28192)

```diff
-             MC: aC
+             Vs: ws
```

#### 3343. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28194` → after: `L28271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28271) · [Before (L28194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28194)

```diff
-           (0, uC.d)().client.gameRecorder.recordFlyingMiddleText(DC, lC, oC, aC)
+           (0, ks.e)().client.gameRecorder.recordFlyingMiddleText(Qs, fs, Ts, ws)
```

#### 3344. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28199-L28200` → after: `L28276-L28277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28276-L28277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28276-L28277) · [Before (L28199-L28200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28199-L28200)

```diff
-         this.inventoryOpen = !1, OC.h.subscribe("DropItemKeyPressed", (CC => {
-           this.inventoryOpen ? OC.h.zb("DropInvenItem", CC) : OC.h.zb("DropHotbarItem", CC)
+         this.inventoryOpen = !1, zs.k.subscribe("DropItemKeyPressed", (ss => {
+           this.inventoryOpen ? zs.k.oU("DropInvenItem", ss) : zs.k.oU("DropHotbarItem", ss)
```

#### 3345. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28207-L28211` → after: `L28284-L28288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28284-L28288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28284-L28288) · [Before (L28207-L28211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28207-L28211)

```diff
-     var TD = lC(40261),
-       dD = lC(40084),
-       MD = lC(40274),
-       ID = lC(41354),
-       eD = lC(1355);
+     var uQ = fs(40211),
+       IQ = fs(40008),
+       pQ = fs(40222),
+       xQ = fs(41301),
+       qQ = fs(1303);
```

#### 3346. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28215-L28216` → after: `L28292-L28293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28292-L28293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28292-L28293) · [Before (L28215-L28216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28215-L28216)

```diff
-       const lC = (0, uC.d)(),
-         oC = lC.Kc.metadatas[CC];
+       const fs = (0, ks.e)(),
+         Ts = fs.FH.metadatas[ss];
```

#### 3347. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28218` → after: `L28295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28295) · [Before (L28218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28218)

```diff
-       const aC = (0, uC.e)().GV,
+       const ws = (0, ks.h)().qm,
```

#### 3348. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28224` → after: `L28301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28301) · [Before (L28224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28224)

```diff
-       const KC = null === (DC = uC.g.itemsClient[CC]) || void 0 === DC ? void 0 : DC.armourReduction;
+       const ls = null === (Qs = ks.j.itemsClient[ss]) || void 0 === Qs ? void 0 : Qs.armourReduction;
```

#### 3349. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28235` → after: `L28312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28312) · [Before (L28235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28235)

```diff
-             for (const DC of Object.keys((0, uC.d)().Kc.metadatas)) {
+             for (const Qs of Object.keys((0, ks.e)().FH.metadatas)) {
```

#### 3350. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28240` → after: `L28317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28317) · [Before (L28240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28240)

```diff
-           }(), (0, HC.r)((CC => {
+           }(), (0, gs.p)((ss => {
```

#### 3351. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28257` → after: `L28334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28334) · [Before (L28257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28257)

```diff
-               aC = null === CC ? null : (0, HC.o)(DC[oC], CC);
+               ws = null === ss ? null : (0, gs.m)(Qs[Ts], ss);
```

#### 3352. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28274-L28275` → after: `L28351-L28352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28351-L28352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28351-L28352) · [Before (L28274-L28275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28274-L28275)

```diff
-       const CC = (0, uC.e)();
-       return CC.iZ.KoC(CC.GV) ? CC.iZ.AoC(CC.GV) : null
+       const ss = (0, ks.h)();
+       return ss.YC.hTs(ss.qm) ? ss.YC.kTs(ss.qm) : null
```

#### 3353. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28282` → after: `L28359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28359) · [Before (L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28282)

```diff
-         attributes: (0, dD.e)(CC.attributes)
+         attributes: (0, IQ.f)(ss.attributes)
```

#### 3354. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28288-L28289` → after: `L28365-L28366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28365-L28366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28365-L28366) · [Before (L28288-L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28288-L28289)

```diff
-       if (!CC.bC || null === CC.hC) return null;
-       const DC = [...CC.hC];
+       if (!ss.vs || null === ss.Hs) return null;
+       const Qs = [...ss.Hs];
```

#### 3355. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28291` → after: `L28368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28368) · [Before (L28291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28291)

```diff
-       if ("Iron" === CC.cC) {
+       if ("Iron" === ss.Us) {
```

#### 3356. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28293` → after: `L28370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28370) · [Before (L28293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28293)

```diff
-         const CC = (0, uC.d)(),
+         const ss = (0, ks.e)(),
```

#### 3357. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28296` → after: `L28373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28373) · [Before (L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28296)

```diff
-           qA: [...null !== (oC = CC.client.ironChestPasskeyCache.getCachedPasskeyForChest(DC)) && void 0 !== oC ? oC : [0, 0, 0, 0]]
+           EK: [...null !== (Ts = ss.client.ironChestPasskeyCache.getCachedPasskeyForChest(Qs)) && void 0 !== Ts ? Ts : [0, 0, 0, 0]]
```

#### 3358. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28302` → after: `L28379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28379) · [Before (L28302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28302)

```diff
-         type: CC.cC,
+         type: ss.Us,
```

#### 3359. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28304` → after: `L28381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28381) · [Before (L28304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28304)

```diff
-         numSlots: CC.bC.numSlots,
+         numSlots: ss.vs.numSlots,
```

#### 3360. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28320` → after: `L28397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28397) · [Before (L28320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28320)

```diff
-       const KC = (0, uC.d)(),
+       const ls = (0, ks.e)(),
```

#### 3361. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28328` → after: `L28405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28405) · [Before (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28328)

```diff
-         displayName: null !== (DC = AC.attributes.customDisplayName) && void 0 !== DC ? DC : KC.getItemStat((0, uC.e)().GV, LC, "displayName"),
+         displayName: null !== (Qs = Ks.attributes.customDisplayName) && void 0 !== Qs ? Qs : ls.getItemStat((0, ks.h)().qm, Fs, "displayName"),
```

#### 3362. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28330` → after: `L28407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28407) · [Before (L28330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28330)

```diff
-         clipSize: null !== (lC = null !== (oC = null === (aC = AC.attributes.customAttributes.gunStats) || void 0 === aC ? void 0 : aC.clipSize) && void 0 !== oC ? oC : null === (PC = yD.d.get(`${LC}GunStats`)) || void 0 === PC ? void 0 : PC.clipSize) && void 0 !== lC ? lC : CC.t … [truncated]
+         clipSize: null !== (fs = null !== (Ts = null === (ws = Ks.attributes.customAttributes.gunStats) || void 0 === ws ? void 0 : ws.clipSize) && void 0 !== Ts ? Ts : null === (Ds = eQ.b.get(`${Fs}GunStats`)) || void 0 === Ds ? void 0 : Ds.clipSize) && void 0 !== fs ? fs : ss.t … [truncated]
```

#### 3363. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28336` → after: `L28413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28413) · [Before (L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28336)

```diff
-         inventory: (0, HC.m)((function() {
+         inventory: (0, gs.l)((function() {
```

#### 3364. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28347` → after: `L28424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28424) · [Before (L28347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28347)

```diff
-           CC.bC ? DC = CC.bC.items.map(VD) : CC.inCreative && (HD ??= MD.c.map((CC => ({
+           ss.vs ? Qs = ss.vs.items.map(YQ) : ss.inCreative && (gQ ??= pQ.e.map((ss => ({
```

#### 3365. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28349-L28350` → after: `L28426-L28427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28426-L28427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28426-L28427) · [Before (L28349-L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28349-L28350)

```diff
-             amount: (0, uC.d)().getItemTypeObj(CC).stackable ? 1 : null,
-             attributes: (0, dD.g)(CC)
+             amount: (0, ks.e)().getItemTypeObj(ss).stackable ? 1 : null,
+             attributes: (0, IQ.i)(ss)
```

#### 3366. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28361-L28362` → after: `L28438-L28439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28438-L28439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28438-L28439) · [Before (L28361-L28362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28361-L28362)

```diff
-         }), [...HC.e, "chestToggleFromServer", "syncedInvenFromServer", YD], (0, HC.i)("creative")),
-         hotbar: (0, HC.m)((function() {
+         }), [...gs.e, "chestToggleFromServer", "syncedInvenFromServer", SQ], (0, gs.k)("creative")),
+         hotbar: (0, gs.l)((function() {
```

#### 3367. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28381-L28382` → after: `L28458-L28459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28458-L28459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28458-L28459) · [Before (L28381-L28382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28381-L28382)

```diff
-               } = (0, uC.d)(), DC = (0, uC.e)().GV, lC = {};
-               for (const aC of Object.keys(pC.s)) CC.getPossibleEnchantments(DC, aC).length > 0 && (lC[aC] = !0);
+               } = (0, ks.e)(), Qs = (0, ks.h)().qm, fs = {};
+               for (const ws of Object.keys(QQ.n)) ss.getPossibleEnchantments(Qs, ws).length > 0 && (fs[ws] = !0);
```

#### 3368. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28384` → after: `L28461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28461) · [Before (L28384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28384)

```diff
-               for (const aC of Object.keys(ID.f)) oC[aC] = !0;
+               for (const ws of Object.keys(xQ.i)) Ts[ws] = !0;
```

#### 3369. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28395-L28397` → after: `L28472-L28474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28472-L28474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28472-L28474) · [Before (L28395-L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28395-L28397)

```diff
-         creativeVisibility: (0, HC.m)((function() {
-           const CC = (0, uC.d)(),
-             DC = (0, uC.e)().GV,
+         creativeVisibility: (0, gs.l)((function() {
+           const ss = (0, ks.e)(),
+             Qs = (0, ks.h)().qm,
```

#### 3370. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28399` → after: `L28476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28476) · [Before (L28399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28399)

```diff
-           for (const oC of MD.c) {
+           for (const Ts of pQ.e) {
```

#### 3371. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28404` → after: `L28481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28481) · [Before (L28404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28404)

```diff
-             publicLobby: (0, eD.E)((0, wC.e)().lobbyName),
+             publicLobby: (0, qQ.P)((0, Cs.e)().lobbyName),
```

#### 3372. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28425` → after: `L28502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28502) · [Before (L28425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28425)

```diff
-           xK: lC
+           hl: fs
```

#### 3373. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28429` → after: `L28506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28506) · [Before (L28429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28429)

```diff
-           blockName: (0, uC.d)().getMetaInfo(lC).rootName
+           blockName: (0, ks.e)().getMetaInfo(fs).rootName
```

#### 3374. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28435-L28436` → after: `L28512-L28513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28512-L28513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28512-L28513) · [Before (L28435-L28436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28435-L28436)

```diff
-       const CC = (0, uC.e)();
-       return CC.iZ.AoC(CC.GV)
+       const ss = (0, ks.h)();
+       return ss.YC.kTs(ss.qm)
```

#### 3375. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28440` → after: `L28517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28517) · [Before (L28440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28440)

```diff
-         const DC = (0, uC.e)();
+         const Qs = (0, ks.h)();
```

#### 3376. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28442` → after: `L28519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28519) · [Before (L28442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28442)

```diff
-         DC.iZ.PoC(DC.GV).setSelectedSlotIndex(CC), lC = CC, (0, sC.sendColyMessage)(AC.Di, lC)
+         Qs.YC.CTs(Qs.qm).setSelectedSlotIndex(ss), fs = ss, (0, ds.sendColyMessage)(Ks.fi, fs)
```

#### 3377. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28450` → after: `L28527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28527) · [Before (L28450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28450)

```diff
-         return TD.c.removeItemClient(Dl(), DC, lC, oC)
+         return uQ.d.removeItemClient(Tf(), Qs, fs, Ts)
```

#### 3378. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28457` → after: `L28534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28534) · [Before (L28457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28457)

```diff
-         return TD.c.swapPosClient(Dl(), DC, lC)
+         return uQ.d.swapPosClient(Tf(), Qs, fs)
```

#### 3379. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28465` → after: `L28542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28542) · [Before (L28465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28465)

```diff
-         return TD.c.movePosWithAmtClient(Dl(), DC, lC, oC)
+         return uQ.d.movePosWithAmtClient(Tf(), Qs, fs, Ts)
```

#### 3380. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28474` → after: `L28551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28551) · [Before (L28474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28474)

```diff
-         return TD.c.moveItemIntoIdxsClient(Dl(), lC, oC, DC, aC).primarySlotIdx
+         return uQ.d.moveItemIntoIdxsClient(Tf(), fs, Ts, Qs, ws).primarySlotIdx
```

#### 3381. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28478-L28480` → after: `L28555-L28557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28555-L28557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28555-L28557) · [Before (L28478-L28480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28478-L28480)

```diff
-         CC = (0, uC.d)().client.inventoryPrediction.predict(JC.b.closeChest()), (0, sC.sendColyMessage)(AC.dh, {
-           hA: CC
-         }), OC.h.zb(YD)
+         ss = (0, ks.e)().client.inventoryPrediction.predict(Es.d.closeChest()), (0, ds.sendColyMessage)(Ks.Jg, {
+           yK: ss
+         }), zs.k.oU(SQ)
```

#### 3382. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28488` → after: `L28565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28565) · [Before (L28488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28488)

```diff
-           qA: lC
+           EK: fs
```

#### 3383. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28491-L28493` → after: `L28568-L28570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28568-L28570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28568-L28570) · [Before (L28491-L28493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28491-L28493)

```diff
-           (0, sC.sendColyMessage)(AC.Mg, {
-             RC: CC,
-             qA: DC
+           (0, ds.sendColyMessage)(Ks.lg, {
+             cs: ss,
+             EK: Qs
```

#### 3384. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28500` → after: `L28577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28577) · [Before (L28500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28500)

```diff
-           qA: lC
+           EK: fs
```

#### 3385. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28503-L28505` → after: `L28580-L28582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28580-L28582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28580-L28582) · [Before (L28503-L28505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28503-L28505)

```diff
-           (0, sC.sendColyMessage)(AC.Fi, {
-             RC: CC,
-             qA: DC
+           (0, ds.sendColyMessage)(Ks.ji, {
+             cs: ss,
+             EK: Qs
```

#### 3386. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28513` → after: `L28590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28590) · [Before (L28513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28513)

```diff
-           (0, sC.sendColyMessage)(AC.oi, CC)
+           (0, ds.sendColyMessage)(Ks.Rh, ss)
```

#### 3387. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28517-L28519` → after: `L28594-L28596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28594-L28596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28594-L28596) · [Before (L28517-L28519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28517-L28519)

```diff
-     var al = lC(7666),
-       Pl = lC(41187),
-       Al = lC(41915);
+     var Kf = fs(7614),
+       lf = fs(41159),
+       Ff = fs(41764);
```

#### 3388. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28526` → after: `L28603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28603) · [Before (L28526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28526)

```diff
-           const oC = (0, uC.e)();
+           const Ts = (0, ks.h)();
```

#### 3389. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28541` → after: `L28618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28618) · [Before (L28541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28541)

```diff
-           const LC = DC.events.map((CC => (0, OC.j)(CC, KC)));
+           const Fs = Qs.events.map((ss => (0, zs.m)(ss, ls)));
```

#### 3390. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28550-L28552` → after: `L28627-L28629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28627-L28629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28627-L28629) · [Before (L28550-L28552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28550-L28552)

```diff
-         health: LD.n,
-         aura: LD.h,
-         heldItemAim: (0, HC.m)((function() {
+         health: UQ.l,
+         aura: UQ.d,
+         heldItemAim: (0, gs.l)((function() {
```

#### 3391. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28554-L28555` → after: `L28631-L28632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28631-L28632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28631-L28632) · [Before (L28554-L28555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28554-L28555)

```diff
-           const lC = (0, uC.e)(),
-             oC = null === (CC = lC.iZ.uoC(lC.GV)) || void 0 === CC ? void 0 : CC.qB,
+           const fs = (0, ks.h)(),
+             Ts = null === (ss = fs.YC.bTs(fs.qm)) || void 0 === ss ? void 0 : ss.uC,
```

#### 3392. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28566-L28567` → after: `L28643-L28644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28643-L28644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28643-L28644) · [Before (L28566-L28567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28566-L28567)

```diff
-           const DC = (0, uC.e)();
-           return !0 === (null === DC || void 0 === DC || null === (CC = DC.iZ.ooC(DC.GV)) || void 0 === CC ? void 0 : CC.crouching)
+           const Qs = (0, ks.h)();
+           return !0 === (null === Qs || void 0 === Qs || null === (ss = Qs.YC.GTs(Qs.qm)) || void 0 === ss ? void 0 : ss.crouching)
```

#### 3393. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28570` → after: `L28647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28647) · [Before (L28570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28570)

```diff
-           const CC = (0, uC.e)();
+           const ss = (0, ks.h)();
```

#### 3394. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28575-L28576` → after: `L28652-L28653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28652-L28653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28652-L28653) · [Before (L28575-L28576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28575-L28576)

```diff
-             const lC = (0, uC.e)();
-             return (0, KD.t)(null === (CC = lC.iZ.aoC(lC.GV)) || void 0 === CC || null === (DC = CC.selectedItem) || void 0 === DC ? void 0 : DC.name)
+             const fs = (0, ks.h)();
+             return (0, vQ.r)(null === (ss = fs.YC.jTs(fs.qm)) || void 0 === ss || null === (Qs = ss.selectedItem) || void 0 === Qs ? void 0 : Qs.name)
```

#### 3395. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28581-L28585` → after: `L28658-L28662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28658-L28662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28658-L28662) · [Before (L28581-L28585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28581-L28585)

```diff
-           const CC = (0, uC.e)(),
-             DC = null === CC || void 0 === CC ? void 0 : CC.iZ.qlC(CC.GV);
-           if (!DC) return (0, LD.m)(!1, !1);
-           const lC = (0, al.g)(!0 === yD.d.get("creative"), DC.physicsState.type) && CC.iZ.woC(CC.GV).isAlive;
-           return (0, LD.m)(lC, DC._flying)
+           const ss = (0, ks.h)(),
+             Qs = null === ss || void 0 === ss ? void 0 : ss.YC.fTs(ss.qm);
+           if (!Qs) return (0, UQ.j)(!1, !1);
+           const fs = (0, Kf.g)(!0 === eQ.b.get("creative"), Qs.physicsState.type) && ss.YC.gTs(ss.qm).isAlive;
+           return (0, UQ.j)(fs, Qs._flying)
```

#### 3396. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28590` → after: `L28667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28667) · [Before (L28590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28590)

```diff
-           const DC = (0, uC.e)().HV;
+           const Qs = (0, ks.h)().Jm;
```

#### 3397. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28593-L28595` → after: `L28670-L28672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28670-L28672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28670-L28672) · [Before (L28593-L28595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28593-L28595)

```diff
-               SD: lC,
-               BD: oC,
-               sD: aC
+               uQ: fs,
+               IQ: Ts,
+               pQ: ws
```

#### 3398. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28599-L28600` → after: `L28676-L28677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28676-L28677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28676-L28677) · [Before (L28599-L28600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28599-L28600)

```diff
-               BD: oC,
-               sD: aC
+               IQ: Ts,
+               pQ: ws
```

#### 3399. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28604` → after: `L28681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28681) · [Before (L28604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28604)

```diff
-         shotDamageToShow: (0, LD.p)((CC => {
+         shotDamageToShow: (0, UQ.m)((ss => {
```

#### 3400. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28606-L28607` → after: `L28683-L28684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28683-L28684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28683-L28684) · [Before (L28606-L28607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28606-L28607)

```diff
-           const lC = (0, uC.e)();
-           return !0 === (null === (DC = lC.gy[lC.GV][CC]) || void 0 === DC ? void 0 : DC.showDamageAmounts)
+           const fs = (0, ks.h)();
+           return !0 === (null === (Qs = fs.pM[fs.qm][ss]) || void 0 === Qs ? void 0 : Qs.showDamageAmounts)
```

#### 3401. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28617` → after: `L28694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28694) · [Before (L28617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28617)

```diff
-             } = (0, uC.d)();
+             } = (0, ks.e)();
```

#### 3402. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28627` → after: `L28704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28704) · [Before (L28627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28627)

```diff
-           (0, uC.d)().client.cameraController.applyTemporaryThirdPerson(DC)
+           (0, ks.e)().client.cameraController.applyTemporaryThirdPerson(Qs)
```

#### 3403. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28630` → after: `L28707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28707) · [Before (L28630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28630)

```diff
-           (0, Pl.e)(CC)
+           (0, lf.h)(ss)
```

#### 3404. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28641` → after: `L28718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28718) · [Before (L28641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28641)

```diff
-           (0, sC.sendColyMessage)(AC.ki, {
+           (0, ds.sendColyMessage)(Ks.Nh, {
```

#### 3405. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28650` → after: `L28727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28727) · [Before (L28650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28650)

```diff
-           (0, sC.sendColyMessage)(AC.ih, CC, !0)
+           (0, ds.sendColyMessage)(Ks.Ng, ss, !0)
```

#### 3406. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28659-L28661` → after: `L28736-L28738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28736-L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28736-L28738) · [Before (L28659-L28661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28659-L28661)

```diff
-         oC = DC, aC = lC, (0, sC.sendColyMessage)(AC.Fh, {
-           OA: oC,
-           VA: aC
+         Ts = Qs, ws = fs, (0, ds.sendColyMessage)(Ks.lh, {
+           bK: Ts,
+           WK: ws
```

#### 3407. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28667` → after: `L28744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28744) · [Before (L28667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28667)

```diff
-           PL: lC
+           vF: fs
```

#### 3408. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28670-L28673` → after: `L28747-L28750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28747-L28750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28747-L28750) · [Before (L28670-L28673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28670-L28673)

```diff
-         oC = DC, aC = lC, (0, sC.sendColyMessage)(AC.ik, {
-           iL: oC,
-           XL: aC,
-           RL: 5
+         Ts = Qs, ws = fs, (0, ds.sendColyMessage)(Ks.ak, {
+           GF: Ts,
+           jF: ws,
+           CF: 5
```

#### 3409. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28679` → after: `L28756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28756) · [Before (L28679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28679)

```diff
-           PL: lC
+           vF: fs
```

#### 3410. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28682` → after: `L28759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28759) · [Before (L28682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28682)

```diff
-           (0, sC.sendColyMessage)(AC.gk, {
+           (0, ds.sendColyMessage)(Ks._j, {
```

#### 3411. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28684` → after: `L28761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28761) · [Before (L28684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28684)

```diff
-             PL: DC
+             vF: Qs
```

#### 3412. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28689-L28691` → after: `L28766-L28768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28766-L28768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28766-L28768) · [Before (L28689-L28691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28689-L28691)

```diff
-     var hl = lC(40196),
-       kl = lC(41110),
-       Ql = lC(125);
+     var Of = fs(40130),
+       Af = fs(41075),
+       Mf = fs(101);
```

#### 3413. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28707` → after: `L28784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28784) · [Before (L28707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28707)

```diff
-           lifeformType: null === CC && null !== KC && void 0 !== KC ? KC : null,
+           lifeformType: null === ss && null !== ls && void 0 !== ls ? ls : null,
```

#### 3414. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28713-L28714` → after: `L28790-L28791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28790-L28791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28790-L28791) · [Before (L28713-L28714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28713-L28714)

```diff
-       const LC = (0, uC.d)(),
-         vC = (0, oC.j)(aC),
+       const Fs = (0, ks.e)(),
+         vs = (0, Ts.g)(ws),
```

#### 3415. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28720-L28721` → after: `L28797-L28798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28797-L28798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28797-L28798) · [Before (L28720-L28721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28720-L28721)

```diff
-         lifeformType: null === bC && null !== (DC = null !== cC && void 0 !== cC ? cC : KC) && void 0 !== DC ? DC : null,
-         colour: AC || (0, kl.j)(aC, "killfeedColour") || (vC ? "#2727f1" : "#912c2c"),
+         lifeformType: null === Us && null !== (Qs = null !== Hs && void 0 !== Hs ? Hs : ls) && void 0 !== Qs ? Qs : null,
+         colour: Ks || (0, Af.k)(ws, "killfeedColour") || (vs ? "#2727f1" : "#912c2c"),
```

#### 3416. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28723` → after: `L28800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28800) · [Before (L28723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28723)

```diff
-         realName: "Player" === cC && null !== (lC = LC.getRawEntityName(aC)) && void 0 !== lC ? lC : null
+         realName: "Player" === Hs && null !== (fs = Fs.getRawEntityName(ws)) && void 0 !== fs ? fs : null
```

#### 3417. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28727` → after: `L28804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28804) · [Before (L28727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28727)

```diff
-         players: (0, HC.m)((function() {
+         players: (0, gs.l)((function() {
```

#### 3418. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28729` → after: `L28806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28806) · [Before (L28729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28729)

```diff
-           const DC = (0, uC.d)();
+           const Qs = (0, ks.e)();
```

#### 3419. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28740` → after: `L28817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28817) · [Before (L28740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28740)

```diff
-               name: null !== (aC = DC.getRawEntityName(AC)) && void 0 !== aC ? aC : null,
+               name: null !== (ws = Qs.getRawEntityName(Ks)) && void 0 !== ws ? ws : null,
```

#### 3420. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28742` → after: `L28819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28819) · [Before (L28742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28742)

```diff
-               cosmetics: null !== (PC = hl.e[AC]) && void 0 !== PC ? PC : null
+               cosmetics: null !== (Ds = Of.c[Ks]) && void 0 !== Ds ? Ds : null
```

#### 3421. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28748` → after: `L28825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28825) · [Before (L28748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28748)

```diff
-             localId: null !== (CC = (0, uC.e)().HV) && void 0 !== CC ? CC : null
+             localId: null !== (ss = (0, ks.h)().Jm) && void 0 !== ss ? ss : null
```

#### 3422. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28751` → after: `L28828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28828) · [Before (L28751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28751)

```diff
-         lobbyLeaderboardRows: (0, HC.m)((function() {
+         lobbyLeaderboardRows: (0, gs.l)((function() {
```

#### 3423. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28753` → after: `L28830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28830) · [Before (L28753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28753)

```diff
-           for (const AC of null !== (DC = null === (lC = (0, uC.d)()) || void 0 === lC ? void 0 : lC.getPlayerIds()) && void 0 !== DC ? DC : []) {
+           for (const Ks of null !== (Qs = null === (fs = (0, ks.e)()) || void 0 === fs ? void 0 : fs.getPlayerIds()) && void 0 !== Qs ? Qs : []) {
```

#### 3424. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28756-L28758` → after: `L28833-L28835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28833-L28835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28833-L28835) · [Before (L28756-L28758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28756-L28758)

```diff
-               colour: null !== (oC = (0, kl.j)(AC, "colorInLobbyLeaderboard")) && void 0 !== oC ? oC : null,
-               values: null !== (aC = (0, kl.j)(AC, "lobbyLeaderboardValues")) && void 0 !== aC ? aC : null,
-               tags: null !== (PC = (0, kl.j)(AC, "lobbyLeaderboardTags")) && void 0 !== PC ? PC : null
+               colour: null !== (Ts = (0, Af.k)(Ks, "colorInLobbyLeaderboard")) && void 0 !== Ts ? Ts : null,
+               values: null !== (ws = (0, Af.k)(Ks, "lobbyLeaderboardValues")) && void 0 !== ws ? ws : null,
+               tags: null !== (Ds = (0, Af.k)(Ks, "lobbyLeaderboardTags")) && void 0 !== Ds ? Ds : null
```

#### 3425. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28767` → after: `L28844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28844) · [Before (L28767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28767)

```diff
-             const DC = (0, OC.j)("playerKilled", (DC => {
+             const Qs = (0, zs.m)("playerKilled", (Qs => {
```

#### 3426. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28787` → after: `L28864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28864) · [Before (L28787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28787)

```diff
-               lC = (0, OC.j)("customKillfeed", (DC => {
+               fs = (0, zs.m)("customKillfeed", (Qs => {
```

#### 3427. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28805` → after: `L28882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28882) · [Before (L28805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28805)

```diff
-         chatReceived: (0, LD.i)((function(CC) {
+         chatReceived: (0, UQ.f)((function(ss) {
```

#### 3428. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28807` → after: `L28884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28884) · [Before (L28807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28807)

```diff
-           const oC = (0, uC.d)(),
+           const Ts = (0, ks.e)(),
```

#### 3429. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28811-L28813` → after: `L28888-L28890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28888-L28890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28888-L28890) · [Before (L28811-L28813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28811-L28813)

```diff
-             name: null !== aC && void 0 !== aC ? aC : null,
-             local: aC === oC.getRawEntityName((0, uC.e)().GV),
-             profileEffect: null !== (DC = null === (lC = hl.e[CC]) || void 0 === lC ? void 0 : lC.profileEffect) && void 0 !== DC ? DC : null
+             name: null !== ws && void 0 !== ws ? ws : null,
+             local: ws === Ts.getRawEntityName((0, ks.h)().qm),
+             profileEffect: null !== (Qs = null === (fs = Of.c[ss]) || void 0 === fs ? void 0 : fs.profileEffect) && void 0 !== Qs ? Qs : null
```

#### 3430. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28816` → after: `L28893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28893) · [Before (L28816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28816)

```diff
-         chatRemoved: LD.l
+         chatRemoved: UQ.h
```

#### 3431. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28821` → after: `L28898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28898) · [Before (L28821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28821)

```diff
-           (0, sC.sendColyMessage)(AC.Pj, CC)
+           (0, ds.sendColyMessage)(Ks.Gj, ss)
```

#### 3432. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28831` → after: `L28908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28908) · [Before (L28831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28831)

```diff
-           (0, sC.sendColyMessage)(AC.Zh, {
+           (0, ds.sendColyMessage)(Ks.Eh, {
```

#### 3433. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28834` → after: `L28911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28911) · [Before (L28834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28834)

```diff
-             shopVersion: yD.d.get("_shopVersion"),
+             shopVersion: eQ.b.get("_shopVersion"),
```

#### 3434. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28842-L28845` → after: `L28919-L28922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28919-L28922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28919-L28922) · [Before (L28842-L28845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28842-L28845)

```diff
-       (0, sC.sendColyMessage)(AC.Bk, {
-         nL: CC,
-         wL: DC,
-         uL: lC,
+       (0, ds.sendColyMessage)(Ks.rk, {
+         ZF: ss,
+         LF: Qs,
+         dF: fs,
```

#### 3435. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28847` → after: `L28924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28924) · [Before (L28847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28847)

```diff
-         kA: aC
+         eK: ws
```

#### 3436. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28853` → after: `L28930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28930) · [Before (L28853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28853)

```diff
-           IA: DC,
+           iK: Qs,
```

#### 3437. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28862` → after: `L28939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28939) · [Before (L28862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28862)

```diff
-           return OC.h.zb("chat", CC), !1
+           return zs.k.oU("chat", ss), !1
```

#### 3438. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28865-L28867` → after: `L28942-L28944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28942-L28944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28942-L28944) · [Before (L28865-L28867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28865-L28867)

```diff
-           (0, sC.sendColyMessage)(AC.Ng, {
-             IA: CC,
-             eA: DC
+           (0, ds.sendColyMessage)(Ks.pg, {
+             iK: ss,
+             VK: Qs
```

#### 3439. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28873-L28874` → after: `L28950-L28951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28950-L28951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28950-L28951) · [Before (L28873-L28874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28873-L28874)

```diff
-         DC = CC, (0, sC.sendColyMessage)(AC.Sh, {
-           nK: DC
+         Qs = ss, (0, ds.sendColyMessage)(Ks.zh, {
+           Zl: Qs
```

#### 3440. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28897` → after: `L28974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28974) · [Before (L28897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28897)

```diff
-           (0, sC.sendColyMessage)(AC.Cj, CC)
+           (0, ds.sendColyMessage)(Ks.sj, ss)
```

#### 3441. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28907` → after: `L28984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28984) · [Before (L28907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28907)

```diff
-           (0, sC.sendColyMessage)("customGame" === CC ? AC.th : AC.ri, {
+           (0, ds.sendColyMessage)("customGame" === ss ? Ks.$g : Ks.Th, {
```

#### 3442. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28909` → after: `L28986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28986) · [Before (L28909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28909)

```diff
-             kA: lC
+             eK: fs
```

#### 3443. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28915-L28916` → after: `L28992-L28993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28992-L28993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28992-L28993) · [Before (L28915-L28916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28915-L28916)

```diff
-           (0, sC.sendColyMessage)(AC.Pi, {
-             cA: CC
+           (0, ds.sendColyMessage)(Ks.xi, {
+             MK: ss
```

#### 3444. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28922` → after: `L28999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L28999) · [Before (L28922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28922)

```diff
-           (0, sC.sendColyMessage)(AC.sk, CC)
+           (0, ds.sendColyMessage)(Ks.jk, ss)
```

#### 3445. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28926-L28927` → after: `L29003-L29004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29003-L29004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29003-L29004) · [Before (L28926-L28927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28926-L28927)

```diff
-     var nl = lC(41918),
-       wl = lC(3557);
+     var kf = fs(41771),
+       hf = fs(3508);
```

#### 3446. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28933` → after: `L29010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29010) · [Before (L28933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28933)

```diff
-           hK: oC,
+           yl: Ts,
```

#### 3447. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28937-L28941` → after: `L29014-L29018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29014-L29018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29014-L29018) · [Before (L28937-L28941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28937-L28941)

```diff
-           (0, sC.sendColyMessage)(AC.mk, {
-             bK: CC,
-             cK: DC,
-             hK: lC,
-             kK: oC
+           (0, ds.sendColyMessage)(Ks.ck, {
+             Al: ss,
+             Ml: Qs,
+             yl: fs,
+             el: Ts
```

#### 3448. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28952-L28955` → after: `L29029-L29032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29029-L29032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29029-L29032) · [Before (L28952-L28955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28952-L28955)

```diff
-         aC = DC, PC = lC, KC = oC, (0, sC.sendColyMessage)(AC.qk, {
-           XA: aC,
-           RA: PC,
-           EA: KC
+         ws = Qs, Ds = fs, ls = Ts, (0, ds.sendColyMessage)(Ks.fk, {
+           jK: ws,
+           CK: Ds,
+           kK: ls
```

#### 3449. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28960` → after: `L29037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29037) · [Before (L28960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28960)

```diff
-           (0, sC.sendColyMessage)(AC.tk, CC)
+           (0, ds.sendColyMessage)(Ks.lk, ss)
```

#### 3450. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28969-L28971` → after: `L29046-L29048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29046-L29048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29046-L29048) · [Before (L28969-L28971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28969-L28971)

```diff
-         oC = DC, aC = (0, nl.d)(lC), (0, sC.sendColyMessage)(AC.Oj, {
-           xK: aC,
-           EK: oC
+         Ts = Qs, ws = (0, kf.e)(fs), (0, ds.sendColyMessage)(Ks.Cj, {
+           hl: ws,
+           kl: Ts
```

#### 3451. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28976` → after: `L29053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29053) · [Before (L28976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28976)

```diff
-           (0, sC.sendColyMessage)(AC.gh, CC, (0, wl.g)(CC))
+           (0, ds.sendColyMessage)(Ks.Mg, ss, (0, hf.h)(ss))
```

#### 3452. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28980-L28983` → after: `L29057-L29060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29057-L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29057-L29060) · [Before (L28980-L28983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28980-L28983)

```diff
-     var jl = lC(39749),
-       Sl = lC(39870),
-       Bl = lC(41202),
-       sl = lC(40115);
+     var Lf = fs(39680),
+       df = fs(39779),
+       tf = fs(41169),
+       Jf = fs(40045);
```

#### 3453. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28988` → after: `L29065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29065) · [Before (L28988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28988)

```diff
-         mr: PC,
+         qA: Ds,
```

#### 3454. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28990-L28991` → after: `L29067-L29068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29067-L29068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29067-L29068) · [Before (L28990-L28991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28990-L28991)

```diff
-       } = CC.wc, KC = CC.wc.kaC(), LC = DC * (null !== (oC = null === KC || void 0 === KC ? void 0 : KC.renderWidth) && void 0 !== oC ? oC : AC.getRenderWidth()), vC = lC * (null !== (aC = null === KC || void 0 === KC ? void 0 : KC.renderHeight) && void 0 !== aC ? aC : AC.getRend … [truncated]
-       return KC ? (0, sl.d)(KC, LC, vC) : PC.createPickingRay(LC, vC, null, null)
+       } = ss.jH, ls = ss.jH.xws(), Fs = Qs * (null !== (Ts = null === ls || void 0 === ls ? void 0 : ls.renderWidth) && void 0 !== Ts ? Ts : Ks.getRenderWidth()), vs = fs * (null !== (ws = null === ls || void 0 === ls ? void 0 : ls.renderHeight) && void 0 !== ws ? ws : Ks.getRend … [truncated]
+       return ls ? (0, Jf.h)(ls, Fs, vs) : Ds.createPickingRay(Fs, vs, null, null)
```

#### 3455. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28993-L28994` → after: `L29070-L29071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29070-L29071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29070-L29071) · [Before (L28993-L28994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28993-L28994)

```diff
-     var Ul = lC(40179),
-       Tl = lC(41920);
+     var uf = fs(40102),
+       If = fs(41777);
```

#### 3456. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28996-L29000` → after: `L29073-L29077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29073-L29077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29073-L29077) · [Before (L28996-L29000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L28996-L29000)

```diff
-         fullInventory: (0, HC.m)((function() {
-           return (0, Bl.e)((0, uC.e)())
-         }), ["playerInventoryComponentChanged"], (0, HC.i)("useInventory", "useFullInventory")),
-         freeCamera: (0, HC.m)((function() {
-           const CC = (0, uC.d)().client.freeCameraController;
+         fullInventory: (0, gs.l)((function() {
+           return (0, tf.b)((0, ks.h)())
+         }), ["playerInventoryComponentChanged"], (0, gs.k)("useInventory", "useFullInventory")),
+         freeCamera: (0, gs.l)((function() {
+           const ss = (0, ks.e)().client.freeCameraController;
```

#### 3457. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29009-L29010` → after: `L29086-L29087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29086-L29087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29086-L29087) · [Before (L29009-L29010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29009-L29010)

```diff
-           const CC = (0, uC.e)();
-           return CC.iZ.ZE(CC.GV)
+           const ss = (0, ks.h)();
+           return ss.YC.oN(ss.qm)
```

#### 3458. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29014` → after: `L29091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29091) · [Before (L29014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29014)

```diff
-           return null !== (CC = null === (DC = (0, uC.e)().KlC) || void 0 === DC ? void 0 : DC.position) && void 0 !== CC ? CC : null
+           return null !== (ss = null === (Qs = (0, ks.h)().Cfs) || void 0 === Qs ? void 0 : Qs.position) && void 0 !== ss ? ss : null
```

#### 3459. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29021` → after: `L29098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29098) · [Before (L29021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29021)

```diff
-           const oC = (0, uC.e)(),
+           const Ts = (0, ks.h)(),
```

#### 3460. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29027` → after: `L29104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29104) · [Before (L29027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29027)

```diff
-           (0, uC.d)().Y_(AC, AC);
+           (0, ks.e)().N7(Ks, Ks);
```

#### 3461. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29031` → after: `L29108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29108) · [Before (L29031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29031)

```diff
-           return (0, Tl.h)(((CC, DC, lC) => (KC = oC.Zc.zN(CC, DC, lC), 0 !== KC)), AC, [PC.x, PC.y, PC.z], Tl.d, LC, vC) ? {
+           return (0, If.h)(((ss, Qs, fs) => (ls = Ts.tH.l_(ss, Qs, fs), 0 !== ls)), Ks, [Ds.x, Ds.y, Ds.z], If.e, Fs, vs) ? {
```

#### 3462. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29034` → after: `L29111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29111) · [Before (L29034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29034)

```diff
-             name: (0, lD.h)(KC)
+             name: (0, wQ.g)(ls)
```

#### 3463. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29040-L29043` → after: `L29117-L29120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29117-L29120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29117-L29120) · [Before (L29040-L29043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29040-L29043)

```diff
-             iZ: PC,
-             GV: AC
-           } = (0, uC.e)(), KC = null === (CC = PC.aoC(AC)) || void 0 === CC ? void 0 : CC.selectedItem;
-           return null !== KC && void 0 !== KC && null !== (DC = KC.attributes) && void 0 !== DC && null !== (lC = DC.customAttributes) && void 0 !== lC && null !== (oC = lC.enchantments) && void 0 !== oC && oC.Momentum && null !== (aC = PC.uoC(AC).fistItem.momentumFrac) && void 0 … [truncated]
+             YC: Ds,
+             qm: Ks
+           } = (0, ks.h)(), ls = null === (ss = Ds.jTs(Ks)) || void 0 === ss ? void 0 : ss.selectedItem;
+           return null !== ls && void 0 !== ls && null !== (Qs = ls.attributes) && void 0 !== Qs && null !== (fs = Qs.customAttributes) && void 0 !== fs && null !== (Ts = fs.enchantments) && void 0 !== Ts && Ts.Momentum && null !== (ws = Ds.bTs(Ks).fistItem.momentumFrac) && void 0 … [truncated]
```

#### 3464. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29045-L29046` → after: `L29122-L29123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29122-L29123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29122-L29123) · [Before (L29045-L29046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29045-L29046)

```diff
-         screenPos: CC => (0, Ul.j)((0, uC.e)(), CC),
-         cameraZoom: () => (0, uC.d)().client.cameraController.getZoomDistance(),
+         screenPos: ss => (0, uf.i)((0, ks.h)(), ss),
+         cameraZoom: () => (0, ks.e)().client.cameraController.getZoomDistance(),
```

#### 3465. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29048-L29049` → after: `L29125-L29126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29125-L29126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29125-L29126) · [Before (L29048-L29049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29048-L29049)

```diff
-           const CC = (0, uC.e)();
-           return (0, uC.d)().client.freeCameraController.isEnabled() ? CC.iZ.ZE(CC.camera.A_) : null
+           const ss = (0, ks.h)();
+           return (0, ks.e)().client.freeCameraController.isEnabled() ? ss.YC.oN(ss.camera.q_) : null
```

#### 3466. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29052-L29054` → after: `L29129-L29131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29129-L29131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29129-L29131) · [Before (L29052-L29054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29052-L29054)

```diff
-           const CC = (0, uC.e)(),
-             DC = CC.iZ.RY(CC.GV);
-           if (!DC || CC.iZ.qlC(CC.GV)._flying) return !1;
+           const ss = (0, ks.h)(),
+             Qs = ss.YC.yX(ss.qm);
+           if (!Qs || ss.YC.fTs(ss.qm)._flying) return !1;
```

#### 3467. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29058` → after: `L29135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29135) · [Before (L29058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29058)

```diff
-           } = CC.iZ.v_(CC.GV), aC = {
+           } = ss.YC.E_(ss.qm), ws = {
```

#### 3468. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29060` → after: `L29137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29137) · [Before (L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29060)

```diff
-             Zy: DC.Zy,
+             vM: Qs.vM,
```

#### 3469. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29063` → after: `L29140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29140) · [Before (L29063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29063)

```diff
-           return (0, Sl.g)(aC, (0, Sl.d)(CC))
+           return (0, df.f)(ws, (0, df.e)(ss))
```

#### 3470. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29066-L29067` → after: `L29143-L29144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29143-L29144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29143-L29144) · [Before (L29066-L29067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29066-L29067)

```diff
-           const CC = (0, uC.e)();
-           return (0, jl.d)(CC, CC.GV, !1).map((CC => (0, lD.h)(CC)))
+           const ss = (0, ks.h)();
+           return (0, Lf.e)(ss, ss.qm, !1).map((ss => (0, wQ.g)(ss)))
```

#### 3471. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29072` → after: `L29149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29149) · [Before (L29072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29072)

```diff
-           (0, uC.d)().client.cameraController.setCameraZoom(CC)
+           (0, ks.e)().client.cameraController.setCameraZoom(ss)
```

#### 3472. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29075` → after: `L29152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29152) · [Before (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29075)

```diff
-           (0, uC.d)().client.freeCameraController.setMovesFly(CC)
+           (0, ks.e)().client.freeCameraController.setMovesFly(ss)
```

#### 3473. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29078` → after: `L29155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29155) · [Before (L29078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29078)

```diff
-           (0, uC.e)().QlC(CC && {
+           (0, ks.h)().tfs(ss && {
```

#### 3474. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29084` → after: `L29161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29161) · [Before (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29084)

```diff
-     var el = lC(41929);
+     var mf = fs(41781);
```

#### 3475. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29087-L29088` → after: `L29164-L29165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29164-L29165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29164-L29165) · [Before (L29087-L29088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29087-L29088)

```diff
-       const CC = (0, uC.e)(),
-         DC = (0, uC.d)();
+       const ss = (0, ks.h)(),
+         Qs = (0, ks.e)();
```

#### 3476. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29092` → after: `L29169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29169) · [Before (L29092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29092)

```diff
-           const lC = null === (DC = CC.iZ.v_(CC.GV)) || void 0 === DC ? void 0 : DC.position;
+           const fs = null === (Qs = ss.YC.E_(ss.qm)) || void 0 === Qs ? void 0 : Qs.position;
```

#### 3477. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29096` → after: `L29173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29173) · [Before (L29096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29096)

```diff
-           const lC = CC.Zc.QaC(DC[0], DC[1], DC[2]);
+           const fs = ss.tH.qws(Qs[0], Qs[1], Qs[2]);
```

#### 3478. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29099` → after: `L29176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29176) · [Before (L29099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29099)

```diff
-         blockName: CC => (0, lD.h)(CC),
+         blockName: ss => (0, wQ.g)(ss),
```

#### 3479. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29102` → after: `L29179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29179) · [Before (L29102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29102)

```diff
-           const oC = CC.iZ.PoC(CC.GV);
+           const Ts = ss.YC.CTs(ss.qm);
```

#### 3480. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29104` → after: `L29181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29181) · [Before (L29104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29104)

```diff
-             slots: (null !== (DC = null === oC || void 0 === oC ? void 0 : oC.items) && void 0 !== DC ? DC : []).map((CC => CC ? {
+             slots: (null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.items) && void 0 !== Qs ? Qs : []).map((ss => ss ? {
```

#### 3481. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29108` → after: `L29185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29185) · [Before (L29108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29108)

```diff
-             heldSlot: null !== (lC = null === oC || void 0 === oC ? void 0 : oC.getSelectedSlotIndex()) && void 0 !== lC ? lC : 0
+             heldSlot: null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts.getSelectedSlotIndex()) && void 0 !== fs ? fs : 0
```

#### 3482. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29116` → after: `L29193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29193) · [Before (L29116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29116)

```diff
-             if (String(AC) === String(CC.GV) || AC === CC.HV) continue;
+             if (String(Ks) === String(ss.qm) || Ks === ss.Jm) continue;
```

#### 3483. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29118` → after: `L29195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29195) · [Before (L29118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29118)

```diff
-               LC = null === (aC = CC.iZ.v_(AC)) || void 0 === aC ? void 0 : aC.position;
+               Fs = null === (ws = ss.YC.E_(Ks)) || void 0 === ws ? void 0 : ws.position;
```

#### 3484. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29122-L29123` → after: `L29199-L29200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29199-L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29199-L29200) · [Before (L29122-L29123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29122-L29123)

```diff
-               kind: "Player" === vC ? "player" : "Player" === KC ? null !== vC && void 0 !== vC ? vC : "NPC" : KC,
-               name: null !== (PC = DC.getRawEntityName(AC)) && void 0 !== PC ? PC : null,
+               kind: "Player" === vs ? "player" : "Player" === ls ? null !== vs && void 0 !== vs ? vs : "NPC" : ls,
+               name: null !== (Ds = Qs.getRawEntityName(Ks)) && void 0 !== Ds ? Ds : null,
```

#### 3485. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29131` → after: `L29208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29208) · [Before (L29131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29131)

```diff
-           for (const oC of DC.client.iterateItemIds()) CC.iZ.xlC(oC, "itemState") && lC++;
+           for (const Ts of Qs.client.iterateItemIds()) ss.YC.qfs(Ts, "itemState") && fs++;
```

#### 3486. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29137-L29138` → after: `L29214-L29215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29214-L29215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29214-L29215) · [Before (L29137-L29138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29137-L29138)

```diff
-       worldCodeAiChunk: CC => Promise.resolve((0, el.e)(ql(), CC)),
-       worldCodeAiGameState: () => Promise.resolve((0, el.i)(ql()))
+       worldCodeAiChunk: ss => Promise.resolve((0, mf.c)(Vf(), ss)),
+       worldCodeAiGameState: () => Promise.resolve((0, mf.e)(Vf()))
```

#### 3487. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29140-L29143` → after: `L29217-L29220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29217-L29220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29217-L29220) · [Before (L29140-L29143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29140-L29143)

```diff
-     var Fl = lC(35934),
-       Jl = lC(10340),
-       Ol = lC(39016),
-       Vl = lC(39033);
+     var zf = fs(35831),
+       Yf = fs(10361),
+       gf = fs(38936),
+       bf = fs(38949);
```

#### 3488. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29147` → after: `L29224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29224) · [Before (L29147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29147)

```diff
-         if (!lC) throw new Error(Jl.d.viewerLoadFailed.text);
+         if (!fs) throw new Error(Yf.b.viewerLoadFailed.text);
```

#### 3489. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29152` → after: `L29229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29229) · [Before (L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29152)

```diff
-           throw aC instanceof Vl.l && aC.older ? new Error(Jl.d.replayTooOld.text, {
+           throw ws instanceof bf.j && ws.older ? new Error(Yf.b.replayTooOld.text, {
```

#### 3490. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29167` → after: `L29244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29244) · [Before (L29167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29167)

```diff
-         return null !== (CC = null === (DC = this.replayer()) || void 0 === DC ? void 0 : DC.getFileHandle()) && void 0 !== CC ? CC : null
+         return null !== (ss = null === (Qs = this.replayer()) || void 0 === Qs ? void 0 : Qs.getFileHandle()) && void 0 !== ss ? ss : null
```

#### 3491. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29176` → after: `L29253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29253) · [Before (L29176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29176)

```diff
-         return null !== (CC = null === (DC = this.replayer()) || void 0 === DC ? void 0 : DC.getRecording()) && void 0 !== CC ? CC : null
+         return null !== (ss = null === (Qs = this.replayer()) || void 0 === Qs ? void 0 : Qs.getRecording()) && void 0 !== ss ? ss : null
```

#### 3492. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29180` → after: `L29257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29257) · [Before (L29180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29180)

```diff
-         return null === (CC = (0, uC.d)().client) || void 0 === CC ? void 0 : CC.gameReplayer
+         return null === (ss = (0, ks.e)().client) || void 0 === ss ? void 0 : ss.gameReplayer
```

#### 3493. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29183-L29186` → after: `L29260-L29263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29260-L29263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29260-L29263) · [Before (L29183-L29186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29183-L29186)

```diff
-     var Wl = lC(2226);
-     var ml = lC(41185),
-       fl = lC(38638);
-     const Gl = ["replayViewer|uiRefresh", "replayViewer|replayLoaded"];
+     var Xf = fs(2160);
+     var Rf = fs(41151),
+       Pf = fs(38584);
+     const of = ["replayViewer|uiRefresh", "replayViewer|replayLoaded"];
```

#### 3494. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29190` → after: `L29267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29267) · [Before (L29190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29190)

```diff
-       return null === (CC = (0, uC.d)()) || void 0 === CC || null === (DC = CC.client) || void 0 === DC ? void 0 : DC.gameReplayer
+       return null === (ss = (0, ks.e)()) || void 0 === ss || null === (Qs = ss.client) || void 0 === Qs ? void 0 : Qs.gameReplayer
```

#### 3495. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29195` → after: `L29272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29272) · [Before (L29195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29195)

```diff
-       return null === (CC = (0, uC.d)()) || void 0 === CC || null === (DC = CC.client) || void 0 === DC ? void 0 : DC.gameRecorder
+       return null === (ss = (0, ks.e)()) || void 0 === ss || null === (Qs = ss.client) || void 0 === Qs ? void 0 : Qs.gameRecorder
```

#### 3496. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29207` → after: `L29284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29284) · [Before (L29207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29207)

```diff
-         const lC = Gl.map((lC => (0, OC.j)(lC, (() => {
+         const fs = of.map((fs => (0, zs.m)(fs, (() => {
```

#### 3497. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29229-L29230` → after: `L29306-L29307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29306-L29307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29306-L29307) · [Before (L29229-L29230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29229-L29230)

```diff
-                 oC = null !== (DC = null === lC || void 0 === lC ? void 0 : lC.getRecording()) && void 0 !== DC ? DC : null;
-               return lC && null !== oC ? (CC = (0, HC.o)(CC, {
+                 Ts = null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.getRecording()) && void 0 !== Qs ? Qs : null;
+               return fs && null !== Ts ? (ss = (0, gs.m)(ss, {
```

#### 3498. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29232` → after: `L29309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29309) · [Before (L29232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29232)

```diff
-                 jc: lC.getLastAppliedTickIndex(),
+                 kH: fs.getLastAppliedTickIndex(),
```

#### 3499. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29234` → after: `L29311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29311) · [Before (L29234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29234)

```diff
-                 Yy: oC.meta.Yy,
+                 qM: Ts.meta.qM,
```

#### 3500. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29238` → after: `L29315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29315) · [Before (L29238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29238)

```diff
-                 freecam: (0, uC.d)().client.freeCameraController.isEnabled()
+                 freecam: (0, ks.e)().client.freeCameraController.isEnabled()
```

#### 3501. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29255` → after: `L29332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29332) · [Before (L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29255)

```diff
-                 LC = null !== (PC = null === KC || void 0 === KC || null === (AC = KC.getRecording()) || void 0 === AC ? void 0 : AC.editState) && void 0 !== PC ? PC : null;
+                 Fs = null !== (Ds = null === ls || void 0 === ls || null === (Ks = ls.getRecording()) || void 0 === Ks ? void 0 : Ks.editState) && void 0 !== Ds ? Ds : null;
```

#### 3502. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29260` → after: `L29337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29337) · [Before (L29260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29260)

```diff
-               return null !== CC && LC === DC && vC === lC && bC === oC && cC === aC || (DC = LC, lC = vC, oC = bC, aC = cC, CC = (0, HC.o)(CC, {
+               return null !== ss && Fs === Qs && vs === fs && Us === Ts && Hs === ws || (Qs = Fs, fs = vs, Ts = Us, ws = Hs, ss = (0, gs.m)(ss, {
```

#### 3503. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29274` → after: `L29351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29351) · [Before (L29274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29274)

```diff
-             let CC = VC.c;
+             let ss = Ys.d;
```

#### 3504. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29282` → after: `L29359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29359) · [Before (L29282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29282)

```diff
-               return CC = (0, HC.o)(CC, {
+               return ss = (0, gs.m)(ss, {
```

#### 3505. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29296` → after: `L29373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29373) · [Before (L29296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29296)

```diff
-                     PC && null === lC ? lC = (0, vC.P)(oC) : PC || null === lC || (lC(), lC = null), CC(aC)
+                     Ds && null === fs ? fs = (0, vs.Q)(Ts) : Ds || null === fs || (fs(), fs = null), ss(ws)
```

#### 3506. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29298` → after: `L29375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29375) · [Before (L29298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29298)

```diff
-                   aC = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((CC => (0, OC.j)(CC, oC)));
+                   ws = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((ss => (0, zs.m)(ss, Ts)));
```

#### 3507. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29307` → after: `L29384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29384) · [Before (L29307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29307)

```diff
-           replayVideoExporting: (0, HC.m)(ml.b, ["replayViewer|videoExportChanged"])
+           replayVideoExporting: (0, gs.l)(Rf.b, ["replayViewer|videoExportChanged"])
```

#### 3508. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29345` → after: `L29422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29422) · [Before (L29345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29345)

```diff
-               jc: lC,
+               kH: fs,
```

#### 3509. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29417` → after: `L29494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29494) · [Before (L29417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29417)

```diff
-             if ((0, fl.g)(CC)) {
+             if ((0, Pf.f)(ss)) {
```

#### 3510. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29422` → after: `L29499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29499) · [Before (L29422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29422)

```diff
-                 throw (0, fl.g)(!CC), lC
+                 throw (0, Pf.f)(!ss), fs
```

#### 3511. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29424` → after: `L29501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29501) · [Before (L29424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29424)

```diff
-               OC.h.zb("replayViewer|openChanged", CC)
+               zs.k.oU("replayViewer|openChanged", ss)
```

#### 3512. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29432` → after: `L29509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29509) · [Before (L29432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29432)

```diff
-             const oC = (0, uC.e)();
+             const Ts = (0, ks.h)();
```

#### 3513. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29434` → after: `L29511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29511) · [Before (L29434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29434)

```diff
-               0 === DC && 0 === lC || (CC.camera.mN.dx = DC, CC.camera.mN.dy = lC, CC.camera.W8 = 1, CC.camera.U_(!0), CC.camera.W8 = 0)
+               0 === Qs && 0 === fs || (ss.camera.T_.dx = Qs, ss.camera.T_.dy = fs, ss.camera.h_ = 1, ss.camera.Y5(!0), ss.camera.h_ = 0)
```

#### 3514. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29438` → after: `L29515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29515) · [Before (L29438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29438)

```diff
-             (0, uC.d)().client.freeCameraController.setAnalogueMove(CC)
+             (0, ks.e)().client.freeCameraController.setAnalogueMove(ss)
```

#### 3515. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29443` → after: `L29520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29520) · [Before (L29443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29443)

```diff
-               eK: lC
+               Vl: fs
```

#### 3516. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29445` → after: `L29522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29522) · [Before (L29445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29445)

```diff
-             (0, uC.d)().client.freeCameraController.handlefreeCamKeyPress(DC, null, lC)
+             (0, ks.e)().client.freeCameraController.handlefreeCamKeyPress(Qs, null, fs)
```

#### 3517. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29463` → after: `L29540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29540) · [Before (L29463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29463)

```diff
-             } = (0, uC.e)(), lC = DC.ZE(), oC = DC.I5();
+             } = (0, ks.h)(), fs = Qs.oN(), Ts = Qs.w6();
```

#### 3518. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29469` → after: `L29546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29546) · [Before (L29469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29469)

```diff
-           leaveGameReloadsPage: () => (0, uC.d)().client.leaveGameReloadsPage()
+           leaveGameReloadsPage: () => (0, ks.e)().client.leaveGameReloadsPage()
```

#### 3519. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29474-L29485` → after: `L29551-L29562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29551-L29562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29551-L29562) · [Before (L29474-L29485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29474-L29485)

```diff
-     var oo = lC(38608),
-       ao = lC(382),
-       Po = lC(839),
-       Ao = lC(3533),
-       Ko = lC(3541),
-       Lo = lC(39831),
-       vo = lC(2178),
-       bo = lC(5907),
-       co = lC(38749),
-       ho = lC(41175),
-       ko = lC(40449),
-       Qo = lC(41194);
+     var KT = fs(38555),
+       lT = fs(351),
+       FT = fs(795),
+       vT = fs(3480),
+       UT = fs(3487),
+       HT = fs(39751),
+       aT = fs(2110),
+       BT = fs(5905),
+       OT = fs(38678),
+       AT = fs(41138),
+       MT = fs(40391),
+       yT = fs(41167);
```

#### 3520. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29489-L29490` → after: `L29566-L29567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29566-L29567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29566-L29567) · [Before (L29489-L29490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29489-L29490)

```diff
-       const DC = (0, uC.e)();
-       return null === (CC = DC.iZ.uoC(DC.GV)) || void 0 === CC ? void 0 : CC.qB
+       const Qs = (0, ks.h)();
+       return null === (ss = Qs.YC.bTs(Qs.qm)) || void 0 === ss ? void 0 : ss.uC
```

#### 3521. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29496` → after: `L29573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29573) · [Before (L29496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29496)

```diff
-       } = (0, uC.e)();
+       } = (0, ks.h)();
```

#### 3522. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29499` → after: `L29576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29576) · [Before (L29499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29499)

```diff
-       PC ? null === oC || void 0 === oC || oC.raC() : null === oC || void 0 === oC || oC.yaC(), (0, ho.k)(PC ? BC.c.UpFireSecondary : BC.c.UpFirePrimary), (0, ho.g)(!1)
+       Ds ? null === Ts || void 0 === Ts || Ts.mws() : null === Ts || void 0 === Ts || Ts.Vws(), (0, AT.l)(Ds ? Ls.c.UpFireSecondary : Ls.c.UpFirePrimary), (0, AT.e)(!1)
```

#### 3523. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29503-L29505` → after: `L29580-L29582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29580-L29582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29580-L29582) · [Before (L29503-L29505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29503-L29505)

```diff
-       CC === co.b.Attack ? yo("primary-fire", DC, oC, lC) : CC === co.b.Use ? yo("alt-fire", DC, oC, lC) : CC === co.b.Action1 ? (! function(CC) {
-         (0, sC.sendColyMessage)(AC.ek, CC)
-       }(DC), DC && null !== lC && void 0 !== lC && lC.isGun() && lC.reload(Date.now())) : CC === co.b.Action2 ? DC ? null === lC || void 0 === lC || lC.touchDownSecondary() : null === lC || void 0 === lC || lC.touchUpSecondary() : DC ? null === lC || void 0 === lC || lC.touchDown … [truncated]
+       ss === OT.c.Attack ? nT("primary-fire", Qs, Ts, fs) : ss === OT.c.Use ? nT("alt-fire", Qs, Ts, fs) : ss === OT.c.Action1 ? (! function(ss) {
+         (0, ds.sendColyMessage)(Ks.Xj, ss)
+       }(Qs), Qs && null !== fs && void 0 !== fs && fs.isGun() && fs.reload(Date.now())) : ss === OT.c.Action2 ? Qs ? null === fs || void 0 === fs || fs.touchDownSecondary() : null === fs || void 0 === fs || fs.touchUpSecondary() : Qs ? null === fs || void 0 === fs || fs.touchDown … [truncated]
```

#### 3524. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29509` → after: `L29586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29586) · [Before (L29509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29509)

```diff
-       (0, ho.k)(BC.c.DownFireSecondary), (0, ho.k)(BC.c.UpFireSecondary)
+       (0, AT.l)(Ls.c.DownFireSecondary), (0, AT.l)(Ls.c.UpFireSecondary)
```

#### 3525. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29522` → after: `L29599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29599) · [Before (L29522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29522)

```diff
-         if (DC === co.b.Interact) return this.interactTouches.set(CC, {
+         if (Qs === OT.c.Interact) return this.interactTouches.set(ss, {
```

#### 3526. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29526-L29528` → after: `L29603-L29605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29603-L29605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29603-L29605) · [Before (L29526-L29528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29526-L29528)

```diff
-           qte: bo.e.getCurrentState().isActive
-         }), void(0, ho.g)(!0);
-         if (DC === co.b.Boost) return this.boostTouches.add(CC), void this.boost();
+           qte: BT.b.getCurrentState().isActive
+         }), void(0, AT.e)(!0);
+         if (Qs === OT.c.Boost) return this.boostTouches.add(ss), void this.boost();
```

#### 3527. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29531` → after: `L29608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29608) · [Before (L29531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29531)

```diff
-           this.pressedItems.set(DC, CC), io(DC, !0, CC, lC), DC === co.b.Attack && this.attackRepeat.start()
+           this.pressedItems.set(Qs, ss), NT(Qs, !0, ss, fs), Qs === OT.c.Attack && this.attackRepeat.start()
```

#### 3528. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29540` → after: `L29617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29617) · [Before (L29540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29540)

```diff
-         return aC ? (this.move(CC, DC, lC), this.interactTouches.delete(CC), (0, ho.g)(!1), aC.qte || aC.dragged || this.interact(), !0) : this.release(CC, oC)
+         return ws ? (this.move(ss, Qs, fs), this.interactTouches.delete(ss), (0, AT.e)(!1), ws.qte || ws.dragged || this.interact(), !0) : this.release(ss, Ts)
```

#### 3529. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29543` → after: `L29620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29620) · [Before (L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29543)

```diff
-         if (this.interactTouches.delete(CC) || this.boostTouches.delete(CC)) return (0, ho.g)(!1), !0;
+         if (this.interactTouches.delete(ss) || this.boostTouches.delete(ss)) return (0, AT.e)(!1), !0;
```

#### 3530. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29549` → after: `L29626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29626) · [Before (L29549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29549)

```diff
-         return lC === co.b.Attack && this.attackRepeat.stop(), io(lC, !1, this.pressedItems.get(lC), DC), this.pressedItems.delete(lC), !0
+         return fs === OT.c.Attack && this.attackRepeat.stop(), NT(fs, !1, this.pressedItems.get(fs), Qs), this.pressedItems.delete(fs), !0
```

#### 3531. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29559-L29561` → after: `L29636-L29638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29636-L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29636-L29638) · [Before (L29559-L29561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29559-L29561)

```diff
-         const DC = bo.e.getCurrentState().isActive;
-         (0, ho.g)(!0);
-         const lC = (0, uC.e)();
+         const Qs = BT.b.getCurrentState().isActive;
+         (0, AT.e)(!0);
+         const fs = (0, ks.h)();
```

#### 3532. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29563` → after: `L29640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29640) · [Before (L29563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29563)

```diff
-         const oC = lC.iZ.qlC(lC.GV),
+         const Ts = fs.YC.fTs(fs.qm),
```

#### 3533. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29565` → after: `L29642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29642) · [Before (L29565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29565)

```diff
-         (0, KD.g)(oC) > 0 && (aC === this.boostCooldownEnd || aC === (null === (CC = this.queuedBoost) || void 0 === CC ? void 0 : CC.cooldownEnd)) || (this.dropQueuedBoost(), this.boostOnceCooled(oC))
+         (0, vQ.f)(Ts) > 0 && (ws === this.boostCooldownEnd || ws === (null === (ss = this.queuedBoost) || void 0 === ss ? void 0 : ss.cooldownEnd)) || (this.dropQueuedBoost(), this.boostOnceCooled(Ts))
```

#### 3534. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29568` → after: `L29645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29645) · [Before (L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29568)

```diff
-         if ((0, KD.g)(CC) <= 0) return function() {
+         if ((0, vQ.f)(ss) <= 0) return function() {
```

#### 3535. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29575-L29576` → after: `L29652-L29653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29652-L29653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29652-L29653) · [Before (L29575-L29576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29575-L29576)

```diff
-             const CC = (0, uC.e)(),
-               lC = CC.iZ.qlC(CC.GV);
+             const ss = (0, ks.h)(),
+               fs = ss.YC.fTs(ss.qm);
```

#### 3536. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29578` → after: `L29655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29655) · [Before (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29578)

```diff
-           }), (0, KD.g)(CC));
+           }), (0, vQ.f)(ss));
```

#### 3537. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29586` → after: `L29663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29663) · [Before (L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29586)

```diff
-         void 0 !== cD(bD((0, uC.e)())) && (this.aimAtCentre(), null === (CC = ro()) || void 0 === CC || CC._performAltAction(), Xo())
+         void 0 !== BQ(aQ((0, ks.h)())) && (this.aimAtCentre(), null === (ss = eT()) || void 0 === ss || ss._performAltAction(), cT())
```

#### 3538. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29589-L29590` → after: `L29666-L29667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29666-L29667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29666-L29667) · [Before (L29589-L29590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29589-L29590)

```diff
-     var Eo = lC(38735);
-     var xo = lC(10262);
+     var jT = fs(38671);
+     var CT = fs(10266);
```

#### 3539. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L29600` → after: `L29677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L29677) · [Before (L29600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L29600)

```diff
-       (0, Ko.h)(Uo), no ??= OC.h.yR("leaveGame", (() => {
+       (0, UT.p)(uT), kT ??= zs.k.Py("leaveGame", (() => {
```
