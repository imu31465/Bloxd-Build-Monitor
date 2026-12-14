# Changed — Bundle Modifications Report (Part 069 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `69 / 119` (**373** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 068](part-068.md) · [Part 070 →](part-070.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1300 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169)

#### 1104. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16412` → after: `L16443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16443) · [Before (L16412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16412)

```diff
-             blendMode: co.f.Add
+             blendMode: mY.g.Add
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16484` → after: `L16515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16515) · [Before (L16484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16484)

```diff
-         blendMode: co.f.OneOne
+         blendMode: mY.g.OneOne
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16496` → after: `L16527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16527) · [Before (L16496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16496)

```diff
-         for (const [rx, vx] of this.flames)(rx === Ex ? Kx : this.lit.has(rx)) || this.setEmitting(vx, !1), rx === Ex || xx.getPositionView(rx) ? !vx.emitting && Hx - vx.offAt >= 1300 && (vx.particles.stop(), this.flames.delete(rx)) : (vx.particles.dispose(), this.flames.delete(r … [truncated]
+         for (const [yT, rT] of this.flames)(yT === wT ? dT : this.lit.has(yT)) || this.setEmitting(rT, !1), yT === wT || TT.getPositionView(yT) ? !rT.emitting && NT - rT.offAt >= 1300 && (rT.particles.stop(), this.flames.delete(yT)) : (rT.particles.dispose(), this.flames.delete(y … [truncated]
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16508` → after: `L16539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16539) · [Before (L16508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16508)

```diff
-           option: null !== (Hx = xx.getClientOption(Ex, "jumpHoldThrust")) && void 0 !== Hx ? Hx : null,
+           option: null !== (NT = TT.getClientOption(wT, "jumpHoldThrust")) && void 0 !== NT ? NT : null,
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16524-L16525` → after: `L16555-L16556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16555-L16556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16555-L16556) · [Before (L16524-L16525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16524-L16525)

```diff
-         const ox = null !== (Kx = this.flames.get(Hx)) && void 0 !== Kx ? Kx : this.create(xx, Hx, vx),
-           fx = null !== (rx = xx.getDrawnHeading(Hx)) && void 0 !== rx ? rx : 0,
+         const YT = null !== (dT = this.flames.get(NT)) && void 0 !== dT ? dT : this.create(TT, NT, rT),
+           GT = null !== (yT = TT.getDrawnHeading(NT)) && void 0 !== yT ? yT : 0,
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16555` → after: `L16586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16586) · [Before (L16555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16555)

```diff
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Sr.l.subscribe("setDirectionArrow", (xx => {
+         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [My.h.subscribe("setDirectionArrow", (TT => {
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16561` → after: `L16592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16592) · [Before (L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16561)

```diff
-         })), Sr.l.subscribe("clearDirectionArrow", (xx => {
+         })), My.h.subscribe("clearDirectionArrow", (TT => {
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16569` → after: `L16600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16600) · [Before (L16569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16569)

```diff
-         for (const xx of this.subs) Sr.l.unsubscribe(xx)
+         for (const TT of this.subs) My.h.unsubscribe(TT)
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16598` → after: `L16629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16629) · [Before (L16598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16598)

```diff
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
+         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16600` → after: `L16631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16631) · [Before (L16600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16600)

```diff
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.pG = () => {
+         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.lD = () => {
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16605-L16606` → after: `L16636-L16637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16636-L16637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16636-L16637) · [Before (L16605-L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16605-L16606)

```diff
-           this.queued = !1, this.hP || this.clear()
-         }, window.addEventListener("resize", this.pG)
+           this.queued = !1, this.kW || this.clear()
+         }, window.addEventListener("resize", this.lD)
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16610` → after: `L16641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16641) · [Before (L16610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16610)

```diff
-         this.api = xx, this.project = null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.projectWorldPosToScreenPos) && void 0 !== Hx ? Hx : null, this.queued || this.hP || (this.queued = !0, queueMicrotask(this.run))
+         this.api = TT, this.project = null !== (NT = null === wT || void 0 === wT ? void 0 : wT.projectWorldPosToScreenPos) && void 0 !== NT ? NT : null, this.queued || this.kW || (this.queued = !0, queueMicrotask(this.run))
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16613` → after: `L16644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16644) · [Before (L16613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16613)

```diff
-         this.hP = !0;
+         this.kW = !0;
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16617` → after: `L16648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16648) · [Before (L16617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16617)

```diff
-         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.pG)
+         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.lD)
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16637` → after: `L16668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16668) · [Before (L16637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16637)

```diff
-             const xx = 0 === ox ? `translateX(${Bx}px)` : `translate(${Bx}px, ${ox}px)`;
+             const TT = 0 === YT ? `translateX(${xT}px)` : `translate(${xT}px, ${YT}px)`;
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16644` → after: `L16675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16675) · [Before (L16644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16644)

```diff
-         const Hx = null !== (xx = this.tracker) && void 0 !== xx && xx.isConnected ? this.tracker : null !== (Ex = this.trackers[0]) && void 0 !== Ex ? Ex : null;
+         const NT = null !== (TT = this.tracker) && void 0 !== TT && TT.isConnected ? this.tracker : null !== (wT = this.trackers[0]) && void 0 !== wT ? wT : null;
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16650-L16651` → after: `L16681-L16682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16681-L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16681-L16682) · [Before (L16650-L16651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16650-L16651)

```diff
-             Bx = xx && Ex ? Math.max(xx.top, Ex.top) : null !== (rx = null === xx || void 0 === xx ? void 0 : xx.top) && void 0 !== rx ? rx : 0,
-             ox = xx && Ex ? Math.min(xx.bottom, Ex.bottom) : null !== (vx = null === xx || void 0 === xx ? void 0 : xx.bottom) && void 0 !== vx ? vx : 0;
+             xT = TT && wT ? Math.max(TT.top, wT.top) : null !== (yT = null === TT || void 0 === TT ? void 0 : TT.top) && void 0 !== yT ? yT : 0,
+             YT = TT && wT ? Math.min(TT.bottom, wT.bottom) : null !== (rT = null === TT || void 0 === TT ? void 0 : TT.bottom) && void 0 !== rT ? rT : 0;
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16677` → after: `L16708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16708) · [Before (L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16677)

```diff
-         const Hx = null !== (Ex = this.toasts[0]) && void 0 !== Ex ? Ex : null;
+         const NT = null !== (wT = this.toasts[0]) && void 0 !== wT ? wT : null;
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16694` → after: `L16725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16725) · [Before (L16694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16694)

```diff
-         const vx = rx.x + Hx + (null !== (Kx = this.labelOffsets.get(xx)) && void 0 !== Kx ? Kx : 0),
+         const rT = yT.x + NT + (null !== (dT = this.labelOffsets.get(TT)) && void 0 !== dT ? dT : 0),
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16704` → after: `L16735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16735) · [Before (L16704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16704)

```diff
-         this.tracker && this.sizes.unobserve(this.tracker), null === (Ex = this.hud) || void 0 === Ex || Ex.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = xx, this.hud = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.closest(". … [truncated]
+         this.tracker && this.sizes.unobserve(this.tracker), null === (wT = this.hud) || void 0 === wT || wT.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = TT, this.hud = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.closest(". … [truncated]
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16717` → after: `L16748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16748) · [Before (L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16717)

```diff
-         } = Kx, vx = Kx.x + (null !== (Hx = this.labelOffsets.get(xx)) && void 0 !== Hx ? Hx : 0), Bx = this.em, {
+         } = dT, rT = dT.x + (null !== (NT = this.labelOffsets.get(TT)) && void 0 !== NT ? NT : 0), xT = this.em, {
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16729-L16730` → after: `L16760-L16761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16760-L16761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16760-L16761) · [Before (L16729-L16730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16729-L16730)

```diff
-         } = this.extentOf(xx), rx = Hx.x + (null !== (Ex = this.labelOffsets.get(xx)) && void 0 !== Ex ? Ex : 0), vx = rx + Kx - (this.innerWidth - 6);
-         return vx > 0 ? -vx : Math.max(0, 6 - (rx - Kx))
+         } = this.extentOf(TT), yT = NT.x + (null !== (wT = this.labelOffsets.get(TT)) && void 0 !== wT ? wT : 0), rT = yT + dT - (this.innerWidth - 6);
+         return rT > 0 ? -rT : Math.max(0, 6 - (yT - dT))
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16742` → after: `L16773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16773) · [Before (L16742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16742)

```diff
-         return vx !== (null !== (Hx = this.sideLabels.get(Kx)) && void 0 !== Hx ? Hx : 0) && (Kx.style.transform = 0 === vx ? "" : `translateX(-50%) translateX(${vx}px)`, 0 === vx ? this.sideLabels.delete(Kx) : this.sideLabels.set(Kx, vx)), vx
+         return rT !== (null !== (NT = this.sideLabels.get(dT)) && void 0 !== NT ? NT : 0) && (dT.style.transform = 0 === rT ? "" : `translateX(-50%) translateX(${rT}px)`, 0 === rT ? this.sideLabels.delete(dT) : this.sideLabels.set(dT, rT)), rT
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16792` → after: `L16823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16823) · [Before (L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16792)

```diff
-         null !== Kx && this.PP(xx, Kx, Hx)
+         null !== dT && this.XW(TT, dT, NT)
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16801` → after: `L16832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16832) · [Before (L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16801)

```diff
-             vx !== Kx && (null !== vx && Ex(Kx) > rx ? this.PP(Hx, vx, Ex) : this.picks.delete(Hx))
+             rT !== dT && (null !== rT && wT(dT) > yT ? this.XW(NT, rT, wT) : this.picks.delete(NT))
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16824` → after: `L16855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16855) · [Before (L16824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16824)

```diff
-       xx.getClientOption(Ex, "canCraft") && "inventory" !== rr.d.get("openInGameMenuName") && (RS.open(Hx, Kx.get(), tS(xx)), Sr.l.ap("toggleMenu", `inventory|${Hx}`))
+       TT.getClientOption(wT, "canCraft") && "inventory" !== Yy.b.get("openInGameMenuName") && (kS.open(NT, dT.get(), XS(TT)), My.h.Xh("toggleMenu", `inventory|${NT}`))
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16831` → after: `L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16862) · [Before (L16831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16831)

```diff
-       xx === bS && Ex === QS || (bS = xx, QS = Ex, (0, dr.o)(function(xx, Ex) {
+       TT === lS && wT === bS || (lS = TT, bS = wT, (0, uy.n)(function(TT, wT) {
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16846-L16847` → after: `L16877-L16878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16877-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16877-L16878) · [Before (L16846-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16846-L16847)

```diff
-       return (0, dr.q)(tv(Object.keys(Ax), dv)), () => {
-         (0, dr.q)([])
+       return (0, uy.s)(lr(Object.keys(XT), ur)), () => {
+         (0, uy.s)([])
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16860-L16862` → after: `L16891-L16893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16891-L16893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16891-L16893) · [Before (L16860-L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16860-L16862)

```diff
-         }(Hx, null === (Kx = xx.Tm(Ex)) || void 0 === Kx ? void 0 : Kx.name, vx.normal)) return !1;
-       const [Bx, ox, fx] = vx.bP, cx = xx.getBlockId(Bx, ox, fx);
-       return 0 === cx || !0 === (null === (rx = nx.h[cx]) || void 0 === rx ? void 0 : rx.canBePlacedOver)
+         }(NT, null === (dT = TT.nH(wT)) || void 0 === dT ? void 0 : dT.name, rT.normal)) return !1;
+       const [xT, YT, GT] = rT.iW, oT = TT.getBlockId(xT, YT, GT);
+       return 0 === oT || !0 === (null === (yT = bT.i[oT]) || void 0 === yT ? void 0 : yT.canBePlacedOver)
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16864-L16865` → after: `L16895-L16896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16895-L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16895-L16896) · [Before (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16864-L16865)

```diff
-     var FS = Hx(12032);
-     const XS = new Set(vH.b);
+     var ES = NT(12045);
+     const iS = new Set(xN.e);
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16874` → after: `L16905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16905) · [Before (L16874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16874)

```diff
-             return sE(Ex) || null !== PK(Ex) || Rx(Ex) || vH.b.includes(Ex)
+             return TN(wT) || null !== Bd(wT) || fT(wT) || xN.e.includes(wT)
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16876` → after: `L16907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16907) · [Before (L16876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16876)

```diff
-         const rx = xx.Tm(Ex);
+         const yT = TT.nH(wT);
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16879` → after: `L16910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16910) · [Before (L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16879)

```diff
-           [Bx, ox, fx] = Kx.bP,
+           [xT, YT, GT] = dT.iW,
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16881-L16883` → after: `L16912-L16914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16912-L16914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16912-L16914) · [Before (L16881-L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16881-L16883)

```diff
-           Tx = nx.h[cx];
-         (0 === cx || null !== Tx && void 0 !== Tx && Tx.Th || null !== Tx && void 0 !== Tx && Tx.canBePlacedOver) && xx.isSolidToPlayerBlockId(vx) && xx.canModifyBlockAt(Bx, ox, fx) && xx.XEx(Bx, ox, fx, vx) && !xx.XEx(Bx, ox, fx, vx, Ex) && (this.lastAt = Date.now(), this.toasts … [truncated]
-           baf2ToastText: [(0, Jx.Hd)({
+           VT = bT.i[oT];
+         (0 === oT || null !== VT && void 0 !== VT && VT.Rm || null !== VT && void 0 !== VT && VT.canBePlacedOver) && TT.isSolidToPlayerBlockId(rT) && TT.canModifyBlockAt(xT, YT, GT) && TT.bNT(xT, YT, GT, rT) && !TT.bNT(xT, YT, GT, rT, wT) && (this.lastAt = Date.now(), this.toasts … [truncated]
+           baf2ToastText: [(0, pT.od)({
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16885` → after: `L16916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16916) · [Before (L16885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16885)

```diff
-           }, Jx.A.whiteUiText)],
+           }, pT.y.whiteUiText)],
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16899` → after: `L16930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16930) · [Before (L16899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16899)

```diff
-         const rx = `${xx.x},${xx.y},${xx.z},${xx.held}`;
+         const yT = `${TT.x},${TT.y},${TT.z},${TT.held}`;
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16906` → after: `L16937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16937) · [Before (L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16906)

```diff
-         Hx - (null !== (Kx = this.hintedAt.get(Bx)) && void 0 !== Kx ? Kx : -1 / 0) < 5e3 || (this.hintedAt.set(Bx, Hx), this.show({
+         NT - (null !== (dT = this.hintedAt.get(xT)) && void 0 !== dT ? dT : -1 / 0) < 5e3 || (this.hintedAt.set(xT, NT), this.show({
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16913` → after: `L16944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16944) · [Before (L16913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16913)

```diff
-     var VS = Hx(42);
+     var jS = NT(46);
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16929` → after: `L16960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16960) · [Before (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16929)

```diff
-           of null !== (Kx = null === (vx = Bx.charge) || void 0 === vx ? void 0 : vx.items) && void 0 !== Kx ? Kx : []) {
+           of null !== (dT = null === (rT = xT.charge) || void 0 === rT ? void 0 : rT.items) && void 0 !== dT ? dT : []) {
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16975` → after: `L17006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17006) · [Before (L16975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16975)

```diff
-         Ax = new GP((() => rr.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
+         XT = new MW((() => Yy.b.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16988` → after: `L17019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17019) · [Before (L16988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16988)

```diff
-           read: () => !1 !== VS.j.getItem(lS),
+           read: () => !1 !== jS.i.getItem(qS),
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16990` → after: `L17021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17021) · [Before (L16990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16990)

```diff
-             VS.j.setItem(lS, xx)
+             jS.i.setItem(qS, TT)
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17009` → after: `L17040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17040) · [Before (L17009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17009)

```diff
-             baf2ToastText: [(0, Jx.Hd)({
+             baf2ToastText: [(0, pT.od)({
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17016` → after: `L17047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17047) · [Before (L17016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17016)

```diff
-             }, Jx.A.whiteUiText)],
+             }, pT.y.whiteUiText)],
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17037` → after: `L17068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17068) · [Before (L17037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17037)

```diff
-               key: `${lY}lookFarmEmpty`
+               key: `${qR}lookFarmEmpty`
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17039` → after: `L17070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17070) · [Before (L17039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17039)

```diff
-               key: xx.blockIdToBlockName(xx.getBlockId(Hx[0], Hx[1], Hx[2])).endsWith("|Running") ? `${lY}lookFarmRunning` : `${lY}lookFarmWaiting`,
+               key: TT.blockIdToBlockName(TT.getBlockId(NT[0], NT[1], NT[2])).endsWith("|Running") ? `${qR}lookFarmRunning` : `${qR}lookFarmWaiting`,
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17070` → after: `L17101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17101) · [Before (L17070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17070)

```diff
-         }), "power" === (null === (Hx = ox.get()) || void 0 === Hx ? void 0 : Hx.kind) && "power" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Sx.send("baf2PowerClose", null), "water" === (null === (Kx = ox.get()) || void 0 === Kx ? void 0 : Kx.kind) && "water" !== (n … [truncated]
+         }), "power" === (null === (NT = YT.get()) || void 0 === NT ? void 0 : NT.kind) && "power" !== (null === TT || void 0 === TT ? void 0 : TT.kind) && ST.send("baf2PowerClose", null), "water" === (null === (dT = YT.get()) || void 0 === dT ? void 0 : dT.kind) && "water" !== (n … [truncated]
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17090` → after: `L17121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17121) · [Before (L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17090)

```diff
-         (0, Kr.n)(), QE(null)
+         (0, xy.m)(), lw(null)
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17105` → after: `L17136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17136) · [Before (L17105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17105)

```diff
-           bE.push((0, Kr.O)((0, Kx.createElement)(Kx.Fragment, null, (0, Kx.createElement)(Lh, {
+           Uw.push((0, xy.W)((0, dT.createElement)(dT.Fragment, null, (0, dT.createElement)(Om, {
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17135` → after: `L17166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17166) · [Before (L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17135)

```diff
-               close: Kr.r,
+               close: xy.n,
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17137` → after: `L17168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17168) · [Before (L17137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17137)

```diff
-                 Qx.dropHeld(), (0, Kr.n)()
+                 lT.dropHeld(), (0, xy.m)()
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17145-L17146` → after: `L17176-L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17176-L17177) · [Before (L17145-L17146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17145-L17146)

```diff
-                 (0, Kr.n)(), rr.d.set({
-                   openEverythingMenuName: EH.l.SOCIAL
+                 (0, xy.m)(), Yy.b.set({
+                   openEverythingMenuName: NN.i.SOCIAL
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17161` → after: `L17192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17192) · [Before (L17161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17161)

```diff
-           })), bE.push((0, Hr.x)({
+           })), Uw.push((0, ry.q)({
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17172` → after: `L17203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17203) · [Before (L17172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17172)

```diff
-               }), (0, Kr.D)()
+               }), (0, xy.F)()
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17186` → after: `L17217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17217) · [Before (L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17186)

```diff
-               }, Kx = (0, Hr.x)({
+               }, dT = (0, ry.q)({
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17203` → after: `L17234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17234) · [Before (L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17203)

```diff
-             const vx = Sr.l.subscribe(ur, rx);
+             const rT = My.h.subscribe(ky, yT);
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17205` → after: `L17236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17236) · [Before (L17205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17205)

```diff
-               Sr.l.unsubscribe(vx), Kx()
+               My.h.unsubscribe(rT), dT()
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17207` → after: `L17238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17238) · [Before (L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17207)

```diff
-           }(bx, tx)), DE = !1, bE.push((0, rv.h)((() => {
+           }(UT, kT)), ew = !1, Uw.push((0, Yr.g)((() => {
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17210` → after: `L17241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17241) · [Before (L17210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17210)

```diff
-             const xx = Sr.l.subscribe(ur, lr),
+             const TT = My.h.subscribe(ky, sy),
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17214` → after: `L17245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17245) · [Before (L17214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17214)

```diff
-                   Ir = null, (0, dr.p)(xx)
+                   zy = null, (0, uy.q)(TT)
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17217` → after: `L17248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17248) · [Before (L17217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17217)

```diff
-               Hx = Sr.l.subscribe("toggleMenu", (xx => {
+               NT = My.h.subscribe("toggleMenu", (TT => {
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17220` → after: `L17251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17251) · [Before (L17220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17220)

```diff
-               Kx = Sr.l.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
+               dT = My.h.subscribe("appManagerUpdated|openInGameMenuName", (TT => {
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17224` → after: `L17255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17255) · [Before (L17224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17224)

```diff
-               Sr.l.unsubscribe(xx), Sr.l.unsubscribe(Hx), Sr.l.unsubscribe(Kx)
+               My.h.unsubscribe(TT), My.h.unsubscribe(NT), My.h.unsubscribe(dT)
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17228` → after: `L17259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17259) · [Before (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17228)

```diff
-               Hx = Sr.l.subscribe(ur, (xx => {
+               NT = My.h.subscribe(ky, (TT => {
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17232` → after: `L17263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17263) · [Before (L17232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17232)

```diff
-               Sr.l.unsubscribe(Hx), RS.clear()
+               My.h.unsubscribe(NT), kS.clear()
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17236` → after: `L17267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17267) · [Before (L17236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17236)

```diff
-               Ex = (0, TP.c)(".InvenBodyRight", [], (() => {
+               wT = (0, hW.b)(".InvenBodyRight", [], (() => {
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17238` → after: `L17269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17269) · [Before (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17238)

```diff
-                 Ex && xx.style.setProperty("--baf2-backpack-width", `${Ex.offsetWidth}px`)
+                 wT && TT.style.setProperty("--baf2-backpack-width", `${wT.offsetWidth}px`)
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17255` → after: `L17286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17286) · [Before (L17255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17255)

```diff
-           (0, dr.p)([]), Ir = null, Vr = new Set, bS = null, (0, dr.o)(new Map), yS.clear();
+           (0, uy.q)([]), zy = null, qy = new Set, lS = null, (0, uy.n)(new Map), zS.clear();
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17275` → after: `L17306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17306) · [Before (L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17275)

```diff
-           fE.onAfterRender(Yx, vx, null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.dL) && void 0 !== Hx ? Hx : 0, null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.position) && void 0 !== Kx ? Kx : null), YE.onAfterRender(Yx, Ex), Dx.onMining(function(xx, Ex) {
+           Gw.onAfterRender(RT, rT, null !== (NT = null === GT || void 0 === GT ? void 0 : GT.H6) && void 0 !== NT ? NT : 0, null !== (dT = null === GT || void 0 === GT ? void 0 : GT.position) && void 0 !== dT ? dT : null), Rw.onAfterRender(RT, wT), eT.onMining(function(TT, wT) {
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17279-L17280` → after: `L17310-L17311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17310-L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17310-L17311) · [Before (L17279-L17280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17279-L17280)

```diff
-             const vx = (0, nx.e)(xx.getBlockId(rx[0], rx[1], rx[2])),
-               Bx = null !== (Hx = null === (Kx = xx.Tm(Ex)) || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Hx ? Hx : null,
+             const rT = (0, bT.f)(TT.getBlockId(yT[0], yT[1], yT[2])),
+               xT = null !== (NT = null === (dT = TT.nH(wT)) || void 0 === dT ? void 0 : dT.name) && void 0 !== NT ? NT : null,
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17296` → after: `L17327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17327) · [Before (L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17296)

```diff
-             if (xx.Sh(Hx, Kx, rx, ox), !xx.getClientOption(Ex, "canPickUpItems")) return;
+             if (TT.fm(NT, dT, yT, YT), !TT.getClientOption(wT, "canPickUpItems")) return;
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17299` → after: `L17330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17330) · [Before (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17299)

```diff
-             void 0 !== fx && (cx = xx.getInventoryItems(), Tx = fx, px = JP.f.maxItemStackSize, xx.getInventoryFreeSlotCount(Ex) > 0 || cx.some((xx => null !== xx && xx.name === Tx && null !== xx.amount && xx.amount < px))) && xx.playSound(Ex, (0, FS.i)("pickUp"), .5, 1)
+             void 0 !== GT && (oT = TT.getInventoryItems(), VT = GT, hT = nW.e.maxItemStackSize, TT.getInventoryFreeSlotCount(wT) > 0 || oT.some((TT => null !== TT && TT.name === VT && null !== TT.amount && TT.amount < hT))) && TT.playSound(wT, (0, ES.g)("pickUp"), .5, 1)
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17305` → after: `L17336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17336) · [Before (L17305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17305)

```diff
-           const fx = null !== (Bx = null === (ox = Yx.Tm(vx)) || void 0 === ox ? void 0 : ox.name) && void 0 !== Bx ? Bx : null,
+           const GT = null !== (xT = null === (YT = RT.nH(rT)) || void 0 === YT ? void 0 : YT.name) && void 0 !== xT ? xT : null,
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17308` → after: `L17339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17339) · [Before (L17308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17308)

```diff
-               return Rx(Hx) && Ex !== LK && "Sky Pack" !== Ex ? Hx : null
+               return fT(NT) && wT !== Zd && "Sky Pack" !== wT ? NT : null
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17316` → after: `L17347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17347) · [Before (L17316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17316)

```diff
-           null !== px && Tx && Yx.Sh(Ex, Hx, Kx, px)
+           null !== hT && VT && RT.fm(wT, NT, dT, hT)
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17331-L17332` → after: `L17362-L17363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17362-L17363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17362-L17363) · [Before (L17331-L17332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17331-L17332)

```diff
-               power: null !== (Hx = xx.baf2MachinePower) && void 0 !== Hx ? Hx : null,
-               opLeftMs: null !== (Kx = xx.baf2MachineOpLeftMs) && void 0 !== Kx ? Kx : null,
+               power: null !== (NT = TT.baf2MachinePower) && void 0 !== NT ? NT : null,
+               opLeftMs: null !== (dT = TT.baf2MachineOpLeftMs) && void 0 !== dT ? dT : null,
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17337-L17338` → after: `L17368-L17369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17368-L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17368-L17369) · [Before (L17337-L17338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17337-L17338)

```diff
-               powerCap: null !== (rx = xx.baf2MachinePowerCap) && void 0 !== rx ? rx : null,
-               powerRates: null !== (cx = xx.baf2MachinePowerRates) && void 0 !== cx ? cx : null,
+               powerCap: null !== (yT = TT.baf2MachinePowerCap) && void 0 !== yT ? yT : null,
+               powerRates: null !== (oT = TT.baf2MachinePowerRates) && void 0 !== oT ? oT : null,
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17340` → after: `L17371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17371) · [Before (L17340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17340)

```diff
-               couplerLevel: null !== (Tx = xx.baf2MachineCoupler) && void 0 !== Tx ? Tx : 1,
+               couplerLevel: null !== (VT = TT.baf2MachineCoupler) && void 0 !== VT ? VT : 1,
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17343-L17347` → after: `L17374-L17378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17374-L17378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17374-L17378) · [Before (L17343-L17347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17343-L17347)

```diff
-               tier: null !== (px = xx.baf2MachineTier) && void 0 !== px ? px : null,
-               input: null !== (hx = xx.baf2MachineInput) && void 0 !== hx ? hx : null,
-               inertCoupler: null !== (Zx = xx.baf2MachineInertCoupler) && void 0 !== Zx ? Zx : null,
-               inputShort: null !== (dx = xx.baf2MachineInputShort) && void 0 !== dx ? dx : null,
-               field: null !== (Gx = xx.baf2MachineField) && void 0 !== Gx ? Gx : null,
+               tier: null !== (hT = TT.baf2MachineTier) && void 0 !== hT ? hT : null,
+               input: null !== (mT = TT.baf2MachineInput) && void 0 !== mT ? mT : null,
+               inertCoupler: null !== (BT = TT.baf2MachineInertCoupler) && void 0 !== BT ? BT : null,
+               inputShort: null !== (AT = TT.baf2MachineInputShort) && void 0 !== AT ? AT : null,
+               field: null !== (DT = TT.baf2MachineField) && void 0 !== DT ? DT : null,
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17356-L17361` → after: `L17387-L17392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17387-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17387-L17392) · [Before (L17356-L17361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17356-L17361)

```diff
-               fuelLeftMs: null !== (ux = xx.baf2MachineFuelLeftMs) && void 0 !== ux ? ux : null,
-               burning: null !== (Rx = xx.baf2MachineBurning) && void 0 !== Rx ? Rx : null,
-               fuelKeep: null !== (bx = xx.baf2MachineFuelKeep) && void 0 !== bx ? bx : null,
-               water: null !== (nx = xx.baf2MachineWater) && void 0 !== nx ? nx : null,
-               farm: null !== (wx = xx.baf2MachineFarm) && void 0 !== wx ? wx : null,
-               cryo: null !== (Dx = xx.baf2MachineCryo) && void 0 !== Dx ? Dx : null
+               fuelLeftMs: null !== (MT = TT.baf2MachineFuelLeftMs) && void 0 !== MT ? MT : null,
+               burning: null !== (fT = TT.baf2MachineBurning) && void 0 !== fT ? fT : null,
+               fuelKeep: null !== (UT = TT.baf2MachineFuelKeep) && void 0 !== UT ? UT : null,
+               water: null !== (bT = TT.baf2MachineWater) && void 0 !== bT ? bT : null,
+               farm: null !== (gT = TT.baf2MachineFarm) && void 0 !== gT ? gT : null,
+               cryo: null !== (eT = TT.baf2MachineCryo) && void 0 !== eT ? eT : null
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17370-L17371` → after: `L17401-L17402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17401-L17402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17401-L17402) · [Before (L17370-L17371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17370-L17371)

```diff
-             }), (0, Kr.D)())
-           } else if (xx === vE.r) {
+             }), (0, xy.F)())
+           } else if (TT === rw.B) {
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17375` → after: `L17406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17406) · [Before (L17375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17375)

```diff
-             }), (0, Kr.D)())
+             }), (0, xy.F)())
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17379` → after: `L17410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17410) · [Before (L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17379)

```diff
-             yx.ph(xx);
+             qT.Sm(TT);
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17382` → after: `L17413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17413) · [Before (L17382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17382)

```diff
-               return `${Ex},${Hx},${Kx}`
+               return `${wT},${NT},${dT}`
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17392` → after: `L17423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17423) · [Before (L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17392)

```diff
-             }), (0, Kr.D)())
+             }), (0, xy.F)())
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17397-L17400` → after: `L17428-L17431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17428-L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17428-L17431) · [Before (L17397-L17400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17397-L17400)

```diff
-             }), (0, Kr.D)())
-           } else if ("baf2RxAlarm" === xx) Wx.ph(Ex);
-           else if ("baf2Bomb" === xx) Cx.ph(Ex, Yx.getPositionView(vx));
-           else if ("baf2Fallout" === xx) xE.ph(Ex);
+             }), (0, xy.F)())
+           } else if ("baf2RxAlarm" === TT) CT.Sm(wT);
+           else if ("baf2Bomb" === TT) QT.Sm(wT, RT.getPositionView(rT));
+           else if ("baf2Fallout" === TT) Tw.Sm(wT);
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17405` → after: `L17436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17436) · [Before (L17405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17405)

```diff
-             if (HE.onStatus(xx), xx.baf2ColOpen) HE.onOpen(null !== (Ux = null === (kx = Yx.Tm(vx)) || void 0 === kx ? void 0 : kx.name) && void 0 !== Ux ? Ux : null), QE({
+             if (Nw.onStatus(TT), TT.baf2ColOpen) Nw.onOpen(null !== (zT = null === (sT = RT.nH(rT)) || void 0 === sT ? void 0 : sT.name) && void 0 !== zT ? zT : null), lw({
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17407` → after: `L17438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17438) · [Before (L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17407)

```diff
-             }), (0, Kr.D)()
+             }), (0, xy.F)()
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17413-L17414` → after: `L17444-L17445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17444-L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17444-L17445) · [Before (L17413-L17414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17413-L17414)

```diff
-             }), (0, Kr.D)());
-             else "terminal" === (null === (Jx = ox.get()) || void 0 === Jx ? void 0 : Jx.kind) && (ox.set(null), (0, Kr.n)())
+             }), (0, xy.F)());
+             else "terminal" === (null === (pT = YT.get()) || void 0 === pT ? void 0 : pT.kind) && (YT.set(null), (0, xy.m)())
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17420` → after: `L17451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17451) · [Before (L17420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17420)

```diff
-               }(ox.get(), xx)) return void(0, Kr.n)();
+               }(YT.get(), TT)) return void(0, xy.m)();
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17425` → after: `L17456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17456) · [Before (L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17425)

```diff
-             }), xx.baf2CoreRefresh || (0, Kr.D)()
+             }), TT.baf2CoreRefresh || (0, xy.F)()
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17431` → after: `L17462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17462) · [Before (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17431)

```diff
-             Yx.Sh(xx[0], xx[1], xx[2], Hx)
+             RT.fm(TT[0], TT[1], TT[2], NT)
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17441` → after: `L17472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17472) · [Before (L17441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17441)

```diff
-               for (const [, , Tx, , , , , , px, hx] of xx.baf2QuestSteps) null !== Tx && ox.push(Tx), ox.push(...null !== px && void 0 !== px ? px : [], ...null !== hx && void 0 !== hx ? hx : []);
+               for (const [, , VT, , , , , , hT, mT] of TT.baf2QuestSteps) null !== VT && YT.push(VT), YT.push(...null !== hT && void 0 !== hT ? hT : [], ...null !== mT && void 0 !== mT ? mT : []);
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17444-L17445` → after: `L17475-L17476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17475-L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17475-L17476) · [Before (L17444-L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17444-L17445)

```diff
-               fx && ox.push(fx), ox.push(...null !== (Kx = null === (rx = xx.baf2QuestSide) || void 0 === rx ? void 0 : rx[2][8]) && void 0 !== Kx ? Kx : [], ...null !== (vx = null === (Bx = xx.baf2QuestSide) || void 0 === Bx ? void 0 : Bx[2][9]) && void 0 !== vx ? vx : []);
-               for (const [Tx] of null !== (cx = xx.baf2QuestAlso) && void 0 !== cx ? cx : []) {
+               GT && YT.push(GT), YT.push(...null !== (dT = null === (yT = TT.baf2QuestSide) || void 0 === yT ? void 0 : yT[2][8]) && void 0 !== dT ? dT : [], ...null !== (rT = null === (xT = TT.baf2QuestSide) || void 0 === xT ? void 0 : xT[2][9]) && void 0 !== rT ? rT : []);
+               for (const [VT] of null !== (oT = TT.baf2QuestAlso) && void 0 !== oT ? oT : []) {
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17473-L17475` → after: `L17504-L17506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17504-L17506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17504-L17506) · [Before (L17473-L17475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17473-L17475)

```diff
-           else if (xx === vH.l) jx.onMoves(Ex);
-           else if (xx === vH.h) jx.onLines(Ex);
-           else if ("baf2Labels" === xx) qx.ph(Ex);
+           else if (TT === xN.p) FT.onMoves(wT);
+           else if (TT === xN.k) FT.onLines(wT);
+           else if ("baf2Labels" === TT) iT.Sm(wT);
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17479` → after: `L17510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17510) · [Before (L17479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17479)

```diff
-           }), (0, Kr.D)();
+           }), (0, xy.F)();
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17486` → after: `L17517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17517) · [Before (L17486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17486)

```diff
-               const Ex = rr.d.get("openEverythingMenuName"),
+               const wT = Yy.b.get("openEverythingMenuName"),
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17491-L17493` → after: `L17522-L17524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17522-L17524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17522-L17524) · [Before (L17491-L17493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17491-L17493)

```diff
-                   panel: null !== (zx = null === (Nx = ox.get()) || void 0 === Nx ? void 0 : Nx.kind) && void 0 !== zx ? zx : null,
-                   inGameMenu: rr.d.get("openInGameMenuName"),
-                   everythingMenu: null === Ex ? null : Ex === EH.l.SHOP ? "shop" : "other",
+                   panel: null !== (IT = null === (tT = YT.get()) || void 0 === tT ? void 0 : tT.kind) && void 0 !== IT ? IT : null,
+                   inGameMenu: Yy.b.get("openInGameMenuName"),
+                   everythingMenu: null === wT ? null : wT === NN.i.SHOP ? "shop" : "other",
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17495` → after: `L17526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17526) · [Before (L17495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17495)

```diff
-                 }).everythingMenu && (!!fE.focusInvite || "islands" === fE.panel && "clientGame" === fE.inGameMenu || !(fE.nowMs - fE.reaskedAtMs < Gr.c) && (fE.nowMs - fE.askedAtMs < Gr.c ? "core" === fE.panel && "clientGame" === fE.inGameMenu && null === fE.everythingMenu : "sh … [truncated]
+                 }).everythingMenu && (!!Gw.focusInvite || "islands" === Gw.panel && "clientGame" === Gw.inGameMenu || !(Gw.nowMs - Gw.reaskedAtMs < fy.e) && (Gw.nowMs - Gw.askedAtMs < fy.e ? "core" === Gw.panel && "clientGame" === Gw.inGameMenu && null === Gw.everythingMenu : "sh … [truncated]
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17498` → after: `L17529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17529) · [Before (L17498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17498)

```diff
-             const Hx = (KE = xx.baf2IslandsOpen, rE = "islands" === (null === (ix = ox.get()) || void 0 === ix ? void 0 : ix.kind), BE = RE, oE = Date.now(), KE && !rE && oE - BE < Gr.c);
+             const NT = (dw = TT.baf2IslandsOpen, yw = "islands" === (null === (ZT = YT.get()) || void 0 === ZT ? void 0 : ZT.kind), xw = fw, Yw = Date.now(), dw && !yw && Yw - xw < fy.e);
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17506` → after: `L17537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17537) · [Before (L17506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17506)

```diff
-             })), xx.baf2IslandsOpen && ("clientGame" !== rr.d.get("openInGameMenuName") && (0, vr.i)(), (0, Kr.D)())
+             })), TT.baf2IslandsOpen && ("clientGame" !== Yy.b.get("openInGameMenuName") && (0, Gy.i)(), (0, xy.F)())
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17514-L17515` → after: `L17545-L17546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17545-L17546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17545-L17546) · [Before (L17514-L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17514-L17515)

```diff
-             }), (0, Kr.D)()) : "transfer" === (null === (sx = ox.get()) || void 0 === sx ? void 0 : sx.kind) && (0, Kr.n)()
-           } else "baf2IslandLeft" === xx ? (Qx.dropHeld(), null !== ox.get() && nE(), "inventory" === rr.d.get("openInGameMenuName") && (0, vr.i)()) : "baf2Arc" === xx ? hE.ph(Yx, Ex) : "baf2Blade" === xx ? PE.onBlade(Yx, Ex) : "baf2JetFlame" === xx ? ZE.ph(Yx, Ex) : "baf2GearPow … [truncated]
+             }), (0, xy.F)()) : "transfer" === (null === (HT = YT.get()) || void 0 === HT ? void 0 : HT.kind) && (0, xy.m)()
+           } else "baf2IslandLeft" === TT ? (lT.dropHeld(), null !== YT.get() && bw(), "inventory" === Yy.b.get("openInGameMenuName") && (0, Gy.i)()) : "baf2Arc" === TT ? mw.Sm(RT, wT) : "baf2Blade" === TT ? Ww.onBlade(RT, wT) : "baf2JetFlame" === TT ? Bw.Sm(RT, wT) : "baf2GearPow … [truncated]
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17522` → after: `L17553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17553) · [Before (L17522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17522)

```diff
-   64270: (xx, Ex, Hx) => {
+   64247: (TT, wT, NT) => {
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17524-L17525` → after: `L17555-L17556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17555-L17556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17555-L17556) · [Before (L17524-L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17524-L17525)

```diff
-       b: () => Bx,
-       e: () => ox
+       c: () => xT,
+       g: () => YT
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17527-L17529` → after: `L17558-L17560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17558-L17560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17558-L17560) · [Before (L17527-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17527-L17529)

```diff
-     var Kx = Hx(468),
-       rx = Hx(37493),
-       vx = Hx(5728);
+     var dT = NT(433),
+       yT = NT(37370),
+       rT = NT(5825);
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17532-L17533` → after: `L17563-L17564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17563-L17564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17563-L17564) · [Before (L17532-L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17532-L17533)

```diff
-       const Ex = (0, vx.b)(xx);
-       return (0, Kx.Yb)(xx, void 0 === Ex ? void 0 : (0, rx.displayNameOf)(Ex))
+       const wT = (0, rT.d)(TT);
+       return (0, dT.bc)(TT, void 0 === wT ? void 0 : (0, yT.displayNameOf)(wT))
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17540` → after: `L17571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17571) · [Before (L17540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17540)

```diff
-   64302: (xx, Ex, Hx) => {
+   64272: (TT, wT, NT) => {
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17576` → after: `L17607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17607) · [Before (L17576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17576)

```diff
-       c: () => Kx
+       b: () => dT
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17579` → after: `L17610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17610) · [Before (L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17579)

```diff
-   64276: (xx, Ex, Hx) => {
+   64250: (TT, wT, NT) => {
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17583` → after: `L17614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17614) · [Before (L17583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17583)

```diff
-       h: () => Bx
+       g: () => xT
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17585` → after: `L17616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17616) · [Before (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17585)

```diff
-     var Kx = Hx(1131);
+     var dT = NT(1143);
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17589` → after: `L17620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17620) · [Before (L17589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17589)

```diff
-       return (0, Kx.e)(rx)
+       return (0, dT.b)(yT)
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17593` → after: `L17624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17624) · [Before (L17593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17593)

```diff
-       return (0, Kx.j)(rx, xx)
+       return (0, dT.f)(yT, TT)
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17597` → after: `L17628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17628) · [Before (L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17597)

```diff
-       return (0, Kx.h)(rx)
+       return (0, dT.d)(yT)
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17600` → after: `L17631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17631) · [Before (L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17600)

```diff
-   43533: (xx, Ex, Hx) => {
+   43252: (TT, wT, NT) => {
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17602` → after: `L17633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17633) · [Before (L17602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17602)

```diff
-       b: () => Zx
+       e: () => BT
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17604-L17605` → after: `L17635-L17636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17635-L17636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17635-L17636) · [Before (L17604-L17605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17604-L17605)

```diff
-     var Kx = Hx(873),
-       rx = Hx(43304);
+     var dT = NT(884),
+       yT = NT(43056);
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17619-L17620` → after: `L17650-L17651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17650-L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17650-L17651) · [Before (L17619-L17620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17619-L17620)

```diff
-         IT: .5,
-         bKx: !1
+         aV: .5,
+         fyT: !1
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17633-L17634` → after: `L17664-L17665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17664-L17665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17664-L17665) · [Before (L17633-L17634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17633-L17634)

```diff
-         IT: .5,
-         bKx: !1
+         aV: .5,
+         fyT: !1
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17638-L17639` → after: `L17669-L17670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17669-L17670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17669-L17670) · [Before (L17638-L17639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17638-L17639)

```diff
-           width: Kx.f.BP,
-           height: Kx.f.oP
+           width: dT.e.WW,
+           height: dT.e.FW
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17642-L17643` → after: `L17673-L17674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17673-L17674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17673-L17674) · [Before (L17642-L17643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17642-L17643)

```diff
-           width: Kx.f.BP + .4,
-           height: Kx.f.oP + .6
+           width: dT.e.WW + .4,
+           height: dT.e.FW + .6
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17645-L17648` → after: `L17676-L17679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17676-L17679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17676-L17679) · [Before (L17645-L17648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17645-L17648)

```diff
-         eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
-         rideHeight: Kx.f.oP - .3,
-         IT: .5,
-         bKx: !1
+         eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
+         rideHeight: dT.e.FW - .3,
+         aV: .5,
+         fyT: !1
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17661-L17662` → after: `L17692-L17693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17692-L17693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17692-L17693) · [Before (L17661-L17662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17661-L17662)

```diff
-         IT: .5,
-         bKx: !1
+         aV: .5,
+         fyT: !1
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17675-L17676` → after: `L17706-L17707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17706-L17707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17706-L17707) · [Before (L17675-L17676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17675-L17676)

```diff
-         IT: .5,
-         bKx: !1
+         aV: .5,
+         fyT: !1
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17689-L17690` → after: `L17720-L17721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17720-L17721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17720-L17721) · [Before (L17689-L17690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17689-L17690)

```diff
-         IT: .5,
-         bKx: !1
+         aV: .5,
+         fyT: !1
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17703-L17704` → after: `L17734-L17735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17734-L17735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17734-L17735) · [Before (L17703-L17704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17703-L17704)

```diff
-         IT: .5,
-         bKx: !1
+         aV: .5,
+         fyT: !1
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17710-L17711` → after: `L17741-L17742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17741-L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17741-L17742) · [Before (L17710-L17711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17710-L17711)

```diff
-             width: Kx.f.BP,
-             height: Kx.f.oP
+             width: dT.e.WW,
+             height: dT.e.FW
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17714-L17715` → after: `L17745-L17746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17745-L17746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17745-L17746) · [Before (L17714-L17715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17714-L17715)

```diff
-             width: Kx.f.BP + .4,
-             height: Kx.f.oP + .6
+             width: dT.e.WW + .4,
+             height: dT.e.FW + .6
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17717-L17720` → after: `L17748-L17751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17748-L17751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17748-L17751) · [Before (L17717-L17720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17717-L17720)

```diff
-           eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
-           rideHeight: Kx.f.oP - .1,
-           IT: rx.d.IT,
-           bKx: !0
+           eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
+           rideHeight: dT.e.FW - .1,
+           aV: yT.e.aV,
+           fyT: !0
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17736-L17737` → after: `L17767-L17768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17767-L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17767-L17768) · [Before (L17736-L17737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17736-L17737)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17750-L17751` → after: `L17781-L17782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17781-L17782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17781-L17782) · [Before (L17750-L17751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17750-L17751)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17764-L17765` → after: `L17795-L17796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17795-L17796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17795-L17796) · [Before (L17764-L17765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17764-L17765)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17778-L17779` → after: `L17809-L17810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17809-L17810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17809-L17810) · [Before (L17778-L17779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17778-L17779)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17793-L17794` → after: `L17824-L17825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17824-L17825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17824-L17825) · [Before (L17793-L17794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17793-L17794)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17807-L17808` → after: `L17838-L17839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17838-L17839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17838-L17839) · [Before (L17807-L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17807-L17808)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17824-L17825` → after: `L17855-L17856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17855-L17856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17855-L17856) · [Before (L17824-L17825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17824-L17825)

```diff
-             width: Kx.f.BP,
-             height: Kx.f.oP
+             width: dT.e.WW,
+             height: dT.e.FW
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17828` → after: `L17859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17859) · [Before (L17828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17828)

```diff
-             width: Kx.f.BP + .4,
+             width: dT.e.WW + .4,
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17833-L17834` → after: `L17864-L17865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17864-L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17864-L17865) · [Before (L17833-L17834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17833-L17834)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17849-L17850` → after: `L17880-L17881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17880-L17881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17880-L17881) · [Before (L17849-L17850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17849-L17850)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17864-L17865` → after: `L17895-L17896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17895-L17896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17895-L17896) · [Before (L17864-L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17864-L17865)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17879-L17880` → after: `L17910-L17911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17910-L17911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17910-L17911) · [Before (L17879-L17880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17879-L17880)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17900-L17901` → after: `L17931-L17932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17931-L17932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17931-L17932) · [Before (L17900-L17901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17900-L17901)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17915-L17916` → after: `L17946-L17947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17946-L17947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17946-L17947) · [Before (L17915-L17916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17915-L17916)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17929-L17930` → after: `L17960-L17961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17960-L17961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17960-L17961) · [Before (L17929-L17930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17929-L17930)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17934-L17935` → after: `L17965-L17966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17965-L17966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17965-L17966) · [Before (L17934-L17935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17934-L17935)

```diff
-             width: Kx.f.BP,
-             height: Kx.f.oP
+             width: dT.e.WW,
+             height: dT.e.FW
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17938-L17939` → after: `L17969-L17970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17969-L17970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17969-L17970) · [Before (L17938-L17939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17938-L17939)

```diff
-             width: Kx.f.BP + .4,
-             height: Kx.f.oP + .6
+             width: dT.e.WW + .4,
+             height: dT.e.FW + .6
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17941-L17944` → after: `L17972-L17975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17972-L17975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17972-L17975) · [Before (L17941-L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17941-L17944)

```diff
-           eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
-           rideHeight: Kx.f.oP - .1,
-           IT: .5,
-           bKx: !1
+           eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
+           rideHeight: dT.e.FW - .1,
+           aV: .5,
+           fyT: !1
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17957-L17958` → after: `L17988-L17989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17988-L17989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17988-L17989) · [Before (L17957-L17958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17957-L17958)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17962-L17963` → after: `L17993-L17994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17993-L17994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17993-L17994) · [Before (L17962-L17963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17962-L17963)

```diff
-             width: Kx.f.BP,
-             height: Kx.f.oP
+             width: dT.e.WW,
+             height: dT.e.FW
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17966-L17967` → after: `L17997-L17998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R17997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L17997-L17998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17997-L17998) · [Before (L17966-L17967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17966-L17967)

```diff
-             width: Kx.f.BP + .4,
-             height: Kx.f.oP + .6
+             width: dT.e.WW + .4,
+             height: dT.e.FW + .6
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17969-L17972` → after: `L18000-L18003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18000-L18003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18000-L18003) · [Before (L17969-L17972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17969-L17972)

```diff
-           eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
-           rideHeight: Kx.f.oP - .1,
-           IT: .5,
-           bKx: !1
+           eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
+           rideHeight: dT.e.FW - .1,
+           aV: .5,
+           fyT: !1
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17985-L17986` → after: `L18016-L18017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18016-L18017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18016-L18017) · [Before (L17985-L17986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17985-L17986)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17999-L18000` → after: `L18030-L18031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18030-L18031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18030-L18031) · [Before (L17999-L18000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17999-L18000)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18013-L18014` → after: `L18044-L18045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18044-L18045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18044-L18045) · [Before (L18013-L18014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18013-L18014)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18027-L18028` → after: `L18058-L18059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18058-L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18058-L18059) · [Before (L18027-L18028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18027-L18028)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18041-L18042` → after: `L18072-L18073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18072-L18073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18072-L18073) · [Before (L18041-L18042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18041-L18042)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18055-L18056` → after: `L18086-L18087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18086-L18087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18086-L18087) · [Before (L18055-L18056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18055-L18056)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18069-L18070` → after: `L18100-L18101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18100-L18101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18100-L18101) · [Before (L18069-L18070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18069-L18070)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18083-L18084` → after: `L18114-L18115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18114-L18115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18114-L18115) · [Before (L18083-L18084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18083-L18084)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18106-L18107` → after: `L18137-L18138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18137-L18138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18137-L18138) · [Before (L18106-L18107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18106-L18107)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18120-L18121` → after: `L18151-L18152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18151-L18152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18151-L18152) · [Before (L18120-L18121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18120-L18121)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18134-L18135` → after: `L18165-L18166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18165-L18166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18165-L18166) · [Before (L18134-L18135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18134-L18135)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18148-L18149` → after: `L18179-L18180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18179-L18180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18179-L18180) · [Before (L18148-L18149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18148-L18149)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18162-L18163` → after: `L18193-L18194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18193-L18194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18193-L18194) · [Before (L18162-L18163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18162-L18163)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18177-L18178` → after: `L18208-L18209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18208-L18209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18208-L18209) · [Before (L18177-L18178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18177-L18178)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18200-L18201` → after: `L18231-L18232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18231-L18232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18231-L18232) · [Before (L18200-L18201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18200-L18201)

```diff
-           IT: .5,
-           bKx: !1
+           aV: .5,
+           fyT: !1
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18209` → after: `L18240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18240) · [Before (L18209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18209)

```diff
-   43500: (xx, Ex, Hx) => {
+   43223: (TT, wT, NT) => {
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18211-L18212` → after: `L18242-L18244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18242-L18244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18242-L18244) · [Before (L18211-L18212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18211-L18212)

```diff
-       A: () => ux,
-       E: () => hx,
+       B: () => fT,
+       C: () => kT,
+       G: () => uT,
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18214-L18218` → after: `L18246-L18250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18246-L18250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18246-L18250) · [Before (L18214-L18218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18214-L18218)

```diff
-       L: () => Sx,
-       P: () => rx,
-       b: () => Tx,
-       c: () => fx,
-       f: () => Gx,
+       K: () => mT,
+       O: () => FT,
+       S: () => ST,
+       U: () => yT,
+       e: () => VT,
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18222-L18224` → after: `L18253-L18255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18253-L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18253-L18255) · [Before (L18222-L18224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18222-L18224)

```diff
-       n: () => vx,
-       q: () => Px,
-       r: () => Rx,
+       l: () => oT,
+       p: () => YT,
+       s: () => xT,
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18226` → after: `L18257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18257) · [Before (L18226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18226)

```diff
-       w: () => ax
+       y: () => WT
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18228` → after: `L18259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18259) · [Before (L18228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18228)

```diff
-     var Kx = Hx(12141);
+     var dT = NT(12150);
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18243` → after: `L18274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18274) · [Before (L18243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18243)

```diff
-       return (0, Kx.j)(Ex) ? Ex === Kx.c ? "cryo" : "water" : null
+       return (0, dT.n)(wT) ? wT === dT.d ? "cryo" : "water" : null
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18339` → after: `L18370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18370) · [Before (L18339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18339)

```diff
-       return 1e3 * (null !== Ex && void 0 !== Ex ? Ex : 0) / xx.opMs
+       return 1e3 * (null !== wT && void 0 !== wT ? wT : 0) / TT.opMs
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18350` → after: `L18381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18381) · [Before (L18350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18350)

```diff
-   41290: (xx, Ex, Hx) => {
+   41081: (TT, wT, NT) => {
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18352` → after: `L18383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18383) · [Before (L18352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18352)

```diff
-       b: () => Kx
+       c: () => dT
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18514` → after: `L18545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18545) · [Before (L18514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18514)

```diff
-   43492: (xx, Ex, Hx) => {
+   43216: (TT, wT, NT) => {
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18518` → after: `L18549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18549) · [Before (L18518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18518)

```diff
-       k: () => Gx
+       h: () => DT
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18520-L18527` → after: `L18551-L18558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18551-L18558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18551-L18558) · [Before (L18520-L18527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18520-L18527)

```diff
-     var Kx = Hx(12047),
-       rx = Hx(12073),
-       vx = Hx(12141),
-       Bx = Hx(43500),
-       ox = Hx(12133);
-     const fx = (0, Bx.H)("pipe"),
-       cx = (0, Bx.H)("tank"),
-       Tx = (0, Bx.H)("port"),
+     var dT = NT(12068),
+       yT = NT(12081),
+       rT = NT(12150),
+       xT = NT(43223),
+       YT = NT(12143);
+     const GT = (0, xT.O)("pipe"),
+       oT = (0, xT.O)("tank"),
+       VT = (0, xT.O)("port"),
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18531` → after: `L18562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18562) · [Before (L18531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18531)

```diff
-       const Kx = new Set([vx.e, vx.c, px, ...Ex, ...Hx, ...xx ? [Bx.i] : []]);
+       const dT = new Set([rT.g, rT.d, hT, ...wT, ...NT, ...TT ? [xT.l] : []]);
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18538-L18539` → after: `L18569-L18570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18569-L18570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18569-L18570) · [Before (L18538-L18539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18538-L18539)

```diff
-         water: hx(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Bx.b]),
-         cryo: hx(!1, [Bx.b], [])
+         water: mT(!0, ["Condenser"], ["Centrifuge", "Synthesizer", xT.e]),
+         cryo: mT(!1, [xT.e], [])
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18553` → after: `L18584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18584) · [Before (L18553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18553)

```diff
-         return Bx.q.findIndex((xx => {
+         return xT.y.findIndex((TT => {
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18561` → after: `L18592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18592) · [Before (L18561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18561)

```diff
-       const Hx = Kx.h[xx],
+       const NT = dT.i[TT],
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18565-L18569` → after: `L18596-L18600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18596-L18600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18596-L18600) · [Before (L18565-L18569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18565-L18569)

```diff
-       if ((0, vx.j)(rx)) return (0, Bx.E)(Hx.name) === Ex ? fx : null;
-       if (rx === Bx.i) return cx;
-       if (rx === px) return Hx.name.endsWith("|Water") ? Tx : null;
-       const [Zx, jx] = ox.f[(Hx.meta.rot || 1) - 1];
-       return (0, Bx.H)(hx.makers.has(rx) ? "maker" : "user", [-Zx, 0, -jx])
+       if ((0, rT.n)(yT)) return (0, xT.K)(NT.name) === wT ? GT : null;
+       if (yT === xT.l) return oT;
+       if (yT === hT) return NT.name.endsWith("|Water") ? VT : null;
+       const [BT, FT] = YT.e[(NT.meta.rot || 1) - 1];
+       return (0, xT.O)(mT.makers.has(yT) ? "maker" : "user", [-BT, 0, -FT])
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18582` → after: `L18613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18613) · [Before (L18582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18582)

```diff
-         return null !== Gx && ox.has(null !== (px = null === (hx = Kx.h[Yx]) || void 0 === hx ? void 0 : hx.meta.rootName) && void 0 !== px ? px : "") && !(0, Bx.L)(fx, Gx, Sx[Tx])
+         return null !== DT && YT.has(null !== (hT = null === (mT = dT.i[RT]) || void 0 === mT ? void 0 : mT.meta.rootName) && void 0 !== hT ? hT : "") && !(0, xT.S)(GT, DT, ST[VT])
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18587-L18588` → after: `L18618-L18619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18618-L18619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18618-L18619) · [Before (L18587-L18588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18587-L18588)

```diff
-       const Ex = Kx.h[xx];
-       return Ex ? (0, Bx.E)(Ex.name) : null
+       const wT = dT.i[TT];
+       return wT ? (0, xT.K)(wT.name) : null
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18597-L18598` → after: `L18628-L18629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18628-L18629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18628-L18629) · [Before (L18597-L18598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18597-L18598)

```diff
-             for (const Hx of [!1, !0]) ax.set((0, vx.m)(xx, Ex, Hx), {
-               Th: xx,
+             for (const NT of [!1, !0]) uT.set((0, rT.r)(TT, wT, NT), {
+               Rm: TT,
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18606-L18607` → after: `L18637-L18638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18637-L18638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18637-L18638) · [Before (L18606-L18607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18606-L18607)

```diff
-       length: vx.i + 1
-     }, ((xx, Ex) => [(0, vx.n)(Ex), Ex])));
+       length: rT.j + 1
+     }, ((TT, wT) => [(0, rT.s)(wT), wT])));
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18614` → after: `L18645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18645) · [Before (L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18614)

```diff
-         const jx = null !== (cx = null === (Tx = Kx.h[xx(Ex + hx, Hx + Px, rx + Zx)]) || void 0 === Tx ? void 0 : Tx.name) && void 0 !== cx ? cx : "",
+         const FT = null !== (oT = null === (VT = dT.i[TT(wT + mT, NT + WT, yT + BT)]) || void 0 === VT ? void 0 : VT.name) && void 0 !== oT ? oT : "",
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18616` → after: `L18647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18647) · [Before (L18616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18616)

```diff
-         return Yx ? Yx.Th === vx && Yx.full : (null !== (px = function(xx) {
+         return RT ? RT.Rm === rT && RT.full : (null !== (hT = function(TT) {
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18618-L18619` → after: `L18649-L18650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18649-L18650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18649-L18650) · [Before (L18618-L18619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18618-L18619)

```diff
-           return null !== (Ex = tx.get(xx)) && void 0 !== Ex ? Ex : null
-         }(jx)) && void 0 !== px ? px : 0) > 0
+           return null !== (wT = kT.get(TT)) && void 0 !== wT ? wT : null
+         }(FT)) && void 0 !== hT ? hT : 0) > 0
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18631` → after: `L18662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18662) · [Before (L18631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18631)

```diff
-         return Zx.has(null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : "")
+         return BT.has(null !== (wT = null === (NT = dT.i[TT]) || void 0 === NT ? void 0 : NT.meta.rootName) && void 0 !== wT ? wT : "")
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18635` → after: `L18666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18666) · [Before (L18635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18635)

```diff
-         return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootName) === vx.c ? vx.e : null
+         return (null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta.rootName) === rT.d ? rT.g : null
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18639-L18640` → after: `L18670-L18671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18670-L18671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18670-L18671) · [Before (L18639-L18640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18639-L18640)

```diff
-         const Px = null !== (Tx = null === (px = Kx.h[ox]) || void 0 === px ? void 0 : px.name) && void 0 !== Tx ? Tx : "",
-           Zx = cx || Px !== vx.e ? null !== (hx = (0, Bx.E)(Px)) && void 0 !== hx ? hx : "water" : function(xx, Ex, Hx, Kx) {
+         const WT = null !== (VT = null === (hT = dT.i[YT]) || void 0 === hT ? void 0 : hT.name) && void 0 !== VT ? VT : "",
+           BT = oT || WT !== rT.g ? null !== (mT = (0, xT.K)(WT)) && void 0 !== mT ? mT : "water" : function(TT, wT, NT, dT) {
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18644` → after: `L18675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18675) · [Before (L18644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18644)

```diff
-               return null !== px && "port" !== px.kind && (0, Bx.L)(fx, px, Sx[vx])
+               return null !== hT && "port" !== hT.kind && (0, xT.S)(GT, hT, ST[rT])
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18653` → after: `L18684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18684) · [Before (L18653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18653)

```diff
-               Px && (0, Bx.L)(fx, Px, Sx[cx]) && (vx |= 1 << cx)
+               WT && (0, xT.S)(GT, WT, ST[oT]) && (rT |= 1 << oT)
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18660` → after: `L18691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R18691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L18691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18691) · [Before (L18660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18660)

```diff
-         return (0, Kx.l)((0, vx.m)(Zx, jx, Gx))
+         return (0, dT.j)((0, rT.r)(BT, FT, DT))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (170 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4)

```diff
-   64297: (xx, Ex, Hx) => {
+   64268: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8)

```diff
-     var Kx = Hx(44388);
+     var dT = NT(44056);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L17)

```diff
-         const Ex = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.count++;
+         const wT = null !== (TT = this.free.pop()) && void 0 !== TT ? TT : this.count++;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L29)

```diff
-         vx[ox] = Ex - Bx[0], vx[ox + 1] = Hx - Bx[1], vx[ox + 2] = rx - Bx[2], vx[ox + Kx.e] = 0, this.pool.markDirty(xx)
+         rT[YT] = wT - xT[0], rT[YT + 1] = NT - xT[1], rT[YT + 2] = yT - xT[2], rT[YT + dT.g] = 0, this.pool.markDirty(TT)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L32)

```diff
-         this.pool.records[xx * Kx.d + Kx.e] = 1, this.pool.markDirty(xx)
+         this.pool.records[TT * dT.d + dT.g] = 1, this.pool.markDirty(TT)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L74)

```diff
-   64307: (xx, Ex, Hx) => {
+   64275: (TT, wT, NT) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L84)

```diff
-         vx = null !== (Hx = rx.stripStart) && void 0 !== Hx ? Hx : 0;
+         rT = null !== (NT = yT.stripStart) && void 0 !== NT ? NT : 0;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L131-L133` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L131-L133) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L131-L133)

```diff
-     var hx = Hx(76),
-       Px = Hx(4058),
-       Zx = Hx(41303);
+     var mT = NT(78),
+       WT = NT(4103),
+       BT = NT(41090);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L259)

```diff
-           const Hx = null !== (Ex = this.api.getDrawnHeading(this.playerId)) && void 0 !== Ex ? Ex : 0,
+           const NT = null !== (wT = this.api.getDrawnHeading(this.playerId)) && void 0 !== wT ? wT : 0,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L294-L295` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L294-L295) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L294-L295)

```diff
-                 const ox = Zx.i[0] - xx * Hx,
-                   fx = Zx.i[2] - Bx * Hx;
+                 const YT = BT.j[0] - TT * NT,
+                   GT = BT.j[2] - xT * NT;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L390)

```diff
-         for (const [Kx, rx, vx] of null !== (Ex = xx.add) && void 0 !== Ex ? Ex : []) {
+         for (const [dT, yT, rT] of null !== (wT = TT.add) && void 0 !== wT ? wT : []) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L394)

```diff
-         for (const Kx of null !== (Hx = xx.del) && void 0 !== Hx ? Hx : []) {
+         for (const dT of null !== (NT = TT.del) && void 0 !== NT ? NT : []) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L408)

```diff
-           for (const Ex of xx) Ex.Up();
+           for (const wT of TT) wT.Jh();
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L549)

```diff
-             const rx = 3 === Math.abs(Ex) ? Kx : Hx;
+             const yT = 3 === Math.abs(wT) ? dT : NT;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L572)

```diff
-           const ox = Bx % 2 === 0 ? Ex : Hx;
+           const YT = xT % 2 === 0 ? wT : NT;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L891)

```diff
-         }), Yx) && (Yx.__carDashShadows = (null !== (Bx = Yx.__carDashShadows) && void 0 !== Bx ? Bx : 0) + 1)
+         }), RT) && (RT.__carDashShadows = (null !== (xT = RT.__carDashShadows) && void 0 !== xT ? xT : 0) + 1)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1100` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1100) · [Before (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1100)

```diff
-           rgb: fx ? RE : aE
+           rgb: GT ? fw : uw
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1254)

```diff
-         rgb: px % 2 === 0 ? Ex ? Ix("#e03131") : fx : Ex ? Ix("#f8f9fa") : vx
+         rgb: hT % 2 === 0 ? wT ? jT("#e03131") : GT : wT ? jT("#f8f9fa") : rT
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1299` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1299) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1299)

```diff
-         rx = xx < 0 ? 1.15 - Kx : Kx - 2.65;
+         yT = TT < 0 ? 1.15 - dT : dT - 2.65;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1314` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1314) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1314)

```diff
-         const Hx = xx < 0 ? .9 - Ex : Ex - 2.9;
+         const NT = TT < 0 ? .9 - wT : wT - 2.9;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1543` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1543) · [Before (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1543)

```diff
-                 const rx = Ex < Hx ? `${Ex},${Hx}` : `${Hx},${Ex}`;
+                 const yT = wT < NT ? `${wT},${NT}` : `${NT},${wT}`;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1675` → after: `L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1675) · [Before (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1675)

```diff
-         const xx = (null !== (vx = null === Kx || void 0 === Kx ? void 0 : Kx[Bx]) && void 0 !== vx ? vx : Hx) / 2,
+         const TT = (null !== (rT = null === dT || void 0 === dT ? void 0 : dT[xT]) && void 0 !== rT ? rT : NT) / 2,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1853` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1853) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1853)

```diff
-               }(Ex, rx.height, rx.ragged, Kx, null !== (Bx = rx.skirt) && void 0 !== Bx ? Bx : 0), Ix(rx.colour), rx.alpha);
+               }(wT, yT.height, yT.ragged, dT, null !== (xT = yT.skirt) && void 0 !== xT ? xT : 0), jT(yT.colour), yT.alpha);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1950` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1950) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1950)

```diff
-         if (this.nextMs -= Hx, this.nextMs <= 0 && (this.nextMs = xH[0] + this.random() * xH[1], this.launch(this.PP())), this.showerInMs -= Hx, this.showerInMs <= 0 && !this.shower && this.startShower(), this.shower && (this.shower.nextMs -= Hx, this.shower.nextMs <= 0)) {
+         if (this.nextMs -= NT, this.nextMs <= 0 && (this.nextMs = wN[0] + this.random() * wN[1], this.launch(this.XW())), this.showerInMs -= NT, this.showerInMs <= 0 && !this.shower && this.startShower(), this.shower && (this.shower.nextMs -= NT, this.shower.nextMs <= 0)) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1996-L1997` → after: `L1996-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1996-L1997) · [Before (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1996-L1997)

```diff
-           vx = null !== (Hx = null !== (Kx = "fireball" === xx && this.fireball && !this.fireball.live ? this.fireball : void 0) && void 0 !== Kx ? Kx : "green" === xx ? rx(this.greens) : void 0) && void 0 !== Hx ? Hx : rx(this.whites);
-         vx && (vx.live = !0, vx.at = 0, vx.mirror = null !== Ex && void 0 !== Ex ? Ex : this.random() < .5 ? -1 : 1, vx.offset = [(this.random() - .5) * (void 0 === Ex ? 24 : 40), 6 * (this.random() - .5), 0])
+           rT = null !== (NT = null !== (dT = "fireball" === TT && this.fireball && !this.fireball.live ? this.fireball : void 0) && void 0 !== dT ? dT : "green" === TT ? yT(this.greens) : void 0) && void 0 !== NT ? NT : yT(this.whites);
+         rT && (rT.live = !0, rT.at = 0, rT.mirror = null !== wT && void 0 !== wT ? wT : this.random() < .5 ? -1 : 1, rT.offset = [(this.random() - .5) * (void 0 === wT ? 24 : 40), 6 * (this.random() - .5), 0])
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2720` → after: `L2720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2720) · [Before (L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2720)

```diff
-                   return [1.07 * Ex, Hx < 0 ? Hx : Hx + .004]
+                   return [1.07 * wT, NT < 0 ? NT : NT + .004]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2912` → after: `L2912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2912) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2912)

```diff
-         xx.at[0] = Ex[0] + rx * (20 + 130 * this.random()), xx.at[1] = 84 + (null !== (Kx = LH[this.kind].cloudLift) && void 0 !== Kx ? Kx : 0) + 24 * this.random(), xx.at[2] = Hx
+         TT.at[0] = wT[0] + yT * (20 + 130 * this.random()), TT.at[1] = 84 + (null !== (dT = ON[this.kind].cloudLift) && void 0 !== dT ? dT : 0) + 24 * this.random(), TT.at[2] = NT
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2931` → after: `L2931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2931) · [Before (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2931)

```diff
-     var WH = Hx(3722);
+     var ZN = NT(3777);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2956` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2956) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2956)

```diff
-         blendMode: WH.f.Add
+         blendMode: ZN.g.Add
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2982` → after: `L2982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2982) · [Before (L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2982)

```diff
-     var sH = Hx(64297);
+     var Td = NT(64268);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3045` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3045) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3045)

```diff
-         rx = Kx < 1 ? .45 + .3 * Kx : HK + .25 * Hx,
+         yT = dT < 1 ? .45 + .3 * dT : dd + .25 * NT,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3289-L3291` → after: `L3289-L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3289-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3289-L3291) · [Before (L3289-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3289-L3291)

```diff
-         this.carZ = xx, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(Ex), this.eye && (vK(this.boxes, Hx, Kx - .1, xx, ...bK), vK(this.boxes, Hx, Kx - .1, xx, ...QK)), this.heads.Up(), this.tails.Up(), this.headHalos.Up(), this.tailHalos.Up();
-         for (const rx of this.beams) rx.Up();
-         for (const rx of this.all()) rx.Up()
+         this.carZ = TT, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(wT), this.eye && (xd(this.boxes, NT, dT - .1, TT, ...ld), xd(this.boxes, NT, dT - .1, TT, ...bd)), this.heads.Jh(), this.tails.Jh(), this.headHalos.Jh(), this.tailHalos.Jh();
+         for (const yT of this.beams) yT.Jh();
+         for (const yT of this.all()) yT.Jh()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3294` → after: `L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3294) · [Before (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3294)

```diff
-         for (const Ex of this.ownPools) Ex.Up();
+         for (const wT of this.ownPools) wT.Jh();
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3351` → after: `L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3351) · [Before (L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3351)

```diff
-         const [vx, Bx, ox] = xx.endsWith("Kart") ? AK : nK;
+         const [rT, xT, YT] = TT.endsWith("Kart") ? Ud : gd;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3394` → after: `L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3394) · [Before (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3394)

```diff
-         for (const ox of vx) ox.Up();
+         for (const YT of rT) YT.Jh();
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3455` → after: `L3455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3455) · [Before (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3455)

```diff
-               return xx.endsWith("Kart") ? kK : "INTERNAL_MESH_Car" === xx ? MK : "INTERNAL_MESH_Truck" === xx ? JK : null
+               return TT.endsWith("Kart") ? nd : "INTERNAL_MESH_Car" === TT ? vd : "INTERNAL_MESH_Truck" === TT ? Jd : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3458-L3459` → after: `L3458-L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3458-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3458-L3459) · [Before (L3458-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3458-L3459)

```diff
-             Bx = (0, Zx.m)(xx % 5),
-             ox = null !== (Tx = null === vx || void 0 === vx ? void 0 : vx.kindOf(Bx)) && void 0 !== Tx ? Tx : null;
+             xT = (0, BT.o)(TT % 5),
+             YT = null !== (VT = null === rT || void 0 === rT ? void 0 : rT.kindOf(xT)) && void 0 !== VT ? VT : null;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3490` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3490) · [Before (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3490)

```diff
-         const Hx = `${xx?"o":"s"}${Ex}`;
+         const NT = `${TT?"o":"s"}${wT}`;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3610` → after: `L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3610) · [Before (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3610)

```diff
-         !xx || this.state && this.state.kind === xx.kind || (this.x = "cop" === xx.kind ? Ex : xx.x, this.release());
+         !TT || this.state && this.state.kind === TT.kind || (this.x = "cop" === TT.kind ? wT : TT.x, this.release());
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3613` → after: `L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3613) · [Before (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3613)

```diff
-         (this.ramAt = rx ? null !== (Kx = this.ramAt) && void 0 !== Kx ? Kx : this.nowMs : null, xx && this.state && this.state.kind === xx.kind && null !== this.drawnZ && Math.abs(this.drawnZ - xx.z) < 25) ? this.offset = this.drawnZ - xx.z: (this.offset = 0, this.speed = null ! … [truncated]
+         (this.ramAt = yT ? null !== (dT = this.ramAt) && void 0 !== dT ? dT : this.nowMs : null, TT && this.state && this.state.kind === TT.kind && null !== this.drawnZ && Math.abs(this.drawnZ - TT.z) < 25) ? this.offset = this.drawnZ - TT.z: (this.offset = 0, this.speed = null ! … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3630` → after: `L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3630) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3630)

```diff
-           const xx = Math.min(1, (this.nowMs - (null !== (cx = this.ramAt) && void 0 !== cx ? cx : this.nowMs)) / (null !== (Tx = fx.inMs) && void 0 !== Tx ? Tx : 2e3));
+           const TT = Math.min(1, (this.nowMs - (null !== (oT = this.ramAt) && void 0 !== oT ? oT : this.nowMs)) / (null !== (VT = GT.inMs) && void 0 !== VT ? VT : 2e3));
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3676-L3677` → after: `L3676-L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3676-L3677) · [Before (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3676-L3677)

```diff
-                 anchor: [this.x + 1.3 * (null !== (Zx = Kx.blink) && void 0 !== Zx ? Zx : 0), xx + 1.6, rx - 2.6],
-                 visible: Ex && 0 !== (null !== (jx = Kx.blink) && void 0 !== jx ? jx : 0)
+                 anchor: [this.x + 1.3 * (null !== (BT = dT.blink) && void 0 !== BT ? BT : 0), TT + 1.6, yT - 2.6],
+                 visible: wT && 0 !== (null !== (FT = dT.blink) && void 0 !== FT ? FT : 0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3749` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3749) · [Before (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3749)

```diff
-             const xx = this.kindsFor(Bx.ratio < 0, null !== (Ex = Bx.scale) && void 0 !== Ex ? Ex : 1).kindOf(Bx.item);
+             const TT = this.kindsFor(xT.ratio < 0, null !== (wT = xT.scale) && void 0 !== wT ? wT : 1).kindOf(xT.item);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3773` → after: `L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3773) · [Before (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3773)

```diff
-           this.carLights.lit = xx.on, this.carLights.shaded = xx.on && (null !== (Hx = xx.shade) && void 0 !== Hx ? Hx : 1) >= 1, this.carLights.darkness = xx.on ? null !== (Kx = xx.shade) && void 0 !== Kx ? Kx : 1 : 0
+           this.carLights.lit = TT.on, this.carLights.shaded = TT.on && (null !== (NT = TT.shade) && void 0 !== NT ? NT : 1) >= 1, this.carLights.darkness = TT.on ? null !== (dT = TT.shade) && void 0 !== dT ? dT : 1 : 0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3776` → after: `L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3776) · [Before (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3776)

```diff
-           const Ex = null !== (rx = xx.slot) && void 0 !== rx ? rx : "cop" === (null === (vx = xx.rival) || void 0 === vx ? void 0 : vx.kind) ? "behind" : "ahead";
+           const wT = null !== (yT = TT.slot) && void 0 !== yT ? yT : "cop" === (null === (rT = TT.rival) || void 0 === rT ? void 0 : rT.kind) ? "behind" : "ahead";
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3779` → after: `L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3779) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3779)

```diff
-         else if ("cones" === xx.op) this.coneLamps.ph(xx);
+         else if ("cones" === TT.op) this.coneLamps.Sm(TT);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3804` → after: `L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3804) · [Before (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3804)

```diff
-         this.blinkers.Up(), this.carLights.Up(Ex, Kx, this.me[0], this.me[1]), this.drivers.Up(Kx);
+         this.blinkers.Jh(), this.carLights.Jh(wT, dT, this.me[0], this.me[1]), this.drivers.Jh(dT);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3817` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3817) · [Before (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3817)

```diff
-           if (null !== this.coastFromMs && null === Gx.knockedAt && xx.ratio < 0) Gx.holdFrom ??= tx, tx = Math.min(null !== (Bx = Gx.heldAt) && void 0 !== Bx ? Bx : tx, vr(tx, rr(Gx.holdFrom, Ex))), Gx.heldAt = tx;
+           if (null !== this.coastFromMs && null === DT.knockedAt && TT.ratio < 0) DT.holdFrom ??= kT, kT = Math.min(null !== (xT = DT.heldAt) && void 0 !== xT ? xT : kT, Gy(kT, Yy(DT.holdFrom, wT))), DT.heldAt = kT;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3839` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3839) · [Before (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3839)

```diff
-           nx < 1 && (Rx += .7 * Math.sin(nx * Math.PI)), this.drivers.place(dx, xx.item, null !== (vx = xx.scale) && void 0 !== vx ? vx : 1, xx.ratio < 0, ax, Rx, tx, Ax, !bx && null === Gx.knockedAt && !Qx);
+           bT < 1 && (fT += .7 * Math.sin(bT * Math.PI)), this.drivers.place(AT, TT.item, null !== (rT = TT.scale) && void 0 !== rT ? rT : 1, TT.ratio < 0, uT, fT, kT, XT, !UT && null === DT.knockedAt && !lT);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3842` → after: `L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3842) · [Before (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3842)

```diff
-           if ((bx || Qx) && Kx.hide(ux), !wx || !bx && Qx || wx.kind.hide(wx.slot), Qx && !bx) null === wx || void 0 === wx || wx.kind.write(wx.slot, ax, Rx + .35 + .09 * Math.sin(this.nowMs / 260 + dx), tx), null === (fx = this.water) || void 0 === fx || fx.hoverCar(ax, Rx, tx,  … [truncated]
+           if ((UT || lT) && dT.hide(MT), !gT || !UT && lT || gT.kind.hide(gT.slot), lT && !UT) null === gT || void 0 === gT || gT.kind.write(gT.slot, uT, fT + .35 + .09 * Math.sin(this.nowMs / 260 + AT), kT), null === (GT = this.water) || void 0 === GT || GT.hoverCar(uT, fT, kT,  … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3845-L3846` → after: `L3845-L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3845-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3845-L3846) · [Before (L3845-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3845-L3846)

```diff
-             if (Kx.write(ux, ax, Rx, tx), null === Gx.knockedAt) this.carLights.car(xx.item, ax, Rx, tx, null !== (Px = xx.scale) && void 0 !== Px ? Px : 1, xx.ratio < 0);
-             else this.carLights.silhouette(xx.item, ax, Rx, tx, null !== (Zx = xx.scale) && void 0 !== Zx ? Zx : 1);
+             if (dT.write(MT, uT, fT, kT), null === DT.knockedAt) this.carLights.car(TT.item, uT, fT, kT, null !== (WT = TT.scale) && void 0 !== WT ? WT : 1, TT.ratio < 0);
+             else this.carLights.silhouette(TT.item, uT, fT, kT, null !== (BT = TT.scale) && void 0 !== BT ? BT : 1);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3848` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3848) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3848)

```diff
-               rx = null === Gx.knockedAt ? px(xx, Hx, this.nowMs) || Ex : 0;
+               yT = null === DT.knockedAt ? hT(TT, NT, this.nowMs) || wT : 0;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3850` → after: `L3850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3850) · [Before (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3850)

```diff
-             if (0 !== rx) this.blinkers.pair(xx.item, ax, Rx, tx, null !== (jx = xx.scale) && void 0 !== jx ? jx : 1, rx);
+             if (0 !== yT) this.blinkers.pair(TT.item, uT, fT, kT, null !== (FT = TT.scale) && void 0 !== FT ? FT : 1, yT);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3853` → after: `L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3853) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3853)

```diff
-             if (null === Gx.knockedAt && vx && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(xx.item, ax, Rx, tx, null !== (Yx = xx.scale) && void 0 !== Yx ? Yx : 1, -1), this.blinkers.pair(xx.item, ax, Rx, tx, null !== (Sx = xx.scale) && void 0 !== Sx ? Sx : 1, 1)
+             if (null === DT.knockedAt && rT && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(TT.item, uT, fT, kT, null !== (RT = TT.scale) && void 0 !== RT ? RT : 1, -1), this.blinkers.pair(TT.item, uT, fT, kT, null !== (ST = TT.scale) && void 0 !== ST ? ST : 1, 1)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3900` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3900) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3900)

```diff
-       return xx >= Ex + 8 ? xx : Ex + 8 * Math.exp((xx - Ex - 8) / 8)
+       return TT >= wT + 8 ? TT : wT + 8 * Math.exp((TT - wT - 8) / 8)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3925` → after: `L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3925) · [Before (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3925)

```diff
-         blendMode: WH.f.Standard,
+         blendMode: ZN.g.Standard,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4459` → after: `L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4459) · [Before (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4459)

```diff
-         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.hP = !1, this.hold = new nr, this.link = void 0, this.link = {
+         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.kW = !1, this.hold = new Ly, this.link = void 0, this.link = {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4555` → after: `L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4555) · [Before (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4555)

```diff
-         this.hP || (this.hold.stop(), this.client.press(xx))
+         this.kW || (this.hold.stop(), this.client.press(TT))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4559` → after: `L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4559) · [Before (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4559)

```diff
-         if (this.hP) return;
+         if (this.kW) return;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4576` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4576) · [Before (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4576)

```diff
-         if (this.hP || "level" !== Hx.screen || Hx.level.warn) return !1;
+         if (this.kW || "level" !== NT.screen || NT.level.warn) return !1;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4581-L4582` → after: `L4581-L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4581-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4581-L4582) · [Before (L4581-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4581-L4582)

```diff
-             ox = null !== (Kx = Bx[0]) && void 0 !== Kx ? Kx : 0,
-             fx = null !== (rx = Bx[Bx.length - 1]) && void 0 !== rx ? rx : xx.length - 1,
+             YT = null !== (dT = xT[0]) && void 0 !== dT ? dT : 0,
+             GT = null !== (yT = xT[xT.length - 1]) && void 0 !== yT ? yT : TT.length - 1,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4591` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591) · [Before (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591)

```diff
-         if (this.hP) return;
+         if (this.kW) return;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4614` → after: `L4614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4614) · [Before (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4614)

```diff
-         if (!this.hP) {
+         if (!this.kW) {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4634` → after: `L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4634) · [Before (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4634)

```diff
-           level: "level" === xx.screen && this.levels.length > 0 ? rx(this.levels, this.levelIndex, null !== (Ex = xx.level.warn) && void 0 !== Ex ? Ex : null) : null
+           level: "level" === TT.screen && this.levels.length > 0 ? yT(this.levels, this.levelIndex, null !== (wT = TT.level.warn) && void 0 !== wT ? wT : null) : null
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4638` → after: `L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4638) · [Before (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4638)

```diff
-         this.hP = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
+         this.kW = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4670-L4675` → after: `L4670-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4670-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4670-L4675) · [Before (L4670-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4670-L4675)

```diff
-     var Xr = Hx(1987),
-       qr = Hx(4921),
-       gr = Hx(2185),
-       Vr = Hx(2557),
-       Ir = Hx(1803),
-       lr = Hx(1482);
+     var Ky = NT(2026),
+       jy = NT(5002),
+       Py = NT(2230),
+       qy = NT(2628),
+       zy = NT(1852),
+       sy = NT(1513);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4685` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4685) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4685)

```diff
-         className: `CdBig ${Kx}`,
+         className: `CdBig ${dT}`,
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4715` → after: `L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4715) · [Before (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4715)

```diff
-           const Kx = `+${Hx.toLocaleString()}`;
+           const dT = `+${NT.toLocaleString()}`;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4742-L4743` → after: `L4742-L4743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4742-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4742-L4743) · [Before (L4742-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4742-L4743)

```diff
-         className: `CdCoin ${Ex}`,
-         children: (0, lr.jsx)(Vr.e, {
+         className: `CdCoin ${wT}`,
+         children: (0, sy.jsx)(qy.b, {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4759` → after: `L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4759) · [Before (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4759)

```diff
-         className: `CdBar ${rx}`,
+         className: `CdBar ${yT}`,
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4777` → after: `L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4777) · [Before (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4777)

```diff
-         className: `CdPips CdPips-${Kx}`,
+         className: `CdPips CdPips-${dT}`,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4792) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4792)

```diff
-         className: `CdFStar ${Ex}`,
+         className: `CdFStar ${wT}`,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4805` → after: `L4805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4805) · [Before (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4805)

```diff
-         className: `CdStarMini ${Kx}`,
+         className: `CdStarMini ${dT}`,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4838` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4838) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4838)

```diff
-       ox && null === Tx.current && (Tx.current = null !== (px = null === Bx || void 0 === Bx ? void 0 : Bx.ui) && void 0 !== px ? px : null);
+       YT && null === VT.current && (VT.current = null !== (hT = null === xT || void 0 === xT ? void 0 : xT.ui) && void 0 !== hT ? hT : null);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4849` → after: `L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4849) · [Before (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4849)

```diff
-       const Zx = (0, Ir.f)((() => {
+       const BT = (0, zy.h)((() => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4851` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4851) · [Before (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4851)

```diff
-         vx || (Hx(), Tx.current = null, fx(null !== (xx = null === Bx || void 0 === Bx ? void 0 : Bx.link.takeTicket()) && void 0 !== xx ? xx : null))
+         rT || (NT(), VT.current = null, GT(null !== (TT = null === xT || void 0 === xT ? void 0 : xT.link.takeTicket()) && void 0 !== TT ? TT : null))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4854` → after: `L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4854) · [Before (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4854)

```diff
-         className: Px ? `${Kx} CdWait` : Kx,
+         className: WT ? `${dT} CdWait` : dT,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4881` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4881) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4881)

```diff
-         className: `CdPill CdPill-${Kx} ${rx}`,
+         className: `CdPill CdPill-${dT} ${yT}`,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4985` → after: `L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4985) · [Before (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4985)

```diff
-                 Kx.press(`tab:${Ex}`)
+                 dT.press(`tab:${wT}`)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4995` → after: `L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4995) · [Before (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4995)

```diff
-               className: `CdBoardRow CdRank${xx.rank}${xx.me?" CdBoardMe":""}`,
+               className: `CdBoardRow CdRank${TT.rank}${TT.me?" CdBoardMe":""}`,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5017` → after: `L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5017) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5017)

```diff
-               children: Bx.mine ? `${Bx.mine.metres.toLocaleString()} m` : "no run yet"
+               children: xT.mine ? `${xT.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5098` → after: `L5098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5098) · [Before (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5098)

```diff
-           "--acc": fx ? Ev : Hx
+           "--acc": GT ? yr : NT
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5105` → after: `L5105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5105) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5105)

```diff
-             colour: fx ? Ev : Hx
+             colour: GT ? yr : NT
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148)

```diff
-               children: ["NEXT: LEVEL ", null !== (Ex = vx.campaignNext) && void 0 !== Ex ? Ex : 1]
+               children: ["NEXT: LEVEL ", null !== (wT = rT.campaignNext) && void 0 !== wT ? wT : 1]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5155` → after: `L5155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5155) · [Before (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5155)

```diff
-           }) : `PLAY LEVEL ${null!==(Hx=vx.campaignNext)&&void 0!==Hx?Hx:1}`,
+           }) : `PLAY LEVEL ${null!==(NT=rT.campaignNext)&&void 0!==NT?NT:1}`,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5166` → after: `L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5166) · [Before (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5166)

```diff
-           status: vx.pitOpen ? vx.pitReady ? `${vx.pitReady} READY` : "POWER-UPS" : null !== (rx = vx.pitNote) && void 0 !== rx ? rx : "LOCKED",
+           status: rT.pitOpen ? rT.pitReady ? `${rT.pitReady} READY` : "POWER-UPS" : null !== (yT = rT.pitNote) && void 0 !== yT ? yT : "LOCKED",
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5177` → after: `L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5177) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5177)

```diff
-           status: vx.todayRank ? `YOU #${vx.todayRank} ${Kx[0]}` : "ALL-TIME BEST",
+           status: rT.todayRank ? `YOU #${rT.todayRank} ${dT[0]}` : "ALL-TIME BEST",
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5193` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5193) · [Before (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5193)

```diff
-         ox = null !== (Ex = null === Bx || void 0 === Bx || null === (Hx = Bx.mine) || void 0 === Hx ? void 0 : Hx.rank) && void 0 !== Ex ? Ex : null;
+         YT = null !== (wT = null === xT || void 0 === xT || null === (NT = xT.mine) || void 0 === NT ? void 0 : NT.rank) && void 0 !== wT ? wT : null;
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5221` → after: `L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5221) · [Before (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5221)

```diff
-                 text: rx.best > 0 ? `${rx.best.toLocaleString()} M` : "SET A BEST!",
+                 text: yT.best > 0 ? `${yT.best.toLocaleString()} M` : "SET A BEST!",
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5268` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5268) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5268)

```diff
-       const Bx = null !== (Ex = rx.play) && void 0 !== Ex ? Ex : null,
+       const xT = null !== (wT = yT.play) && void 0 !== wT ? wT : null,
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5348)

```diff
-         children: [ox ? px : cx(!0), (0, lr.jsxs)("div", {
+         children: [YT ? hT : oT(!0), (0, sy.jsxs)("div", {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5361) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5361)

```diff
-       const rx = null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.rows.slice(0, 3)) && void 0 !== Ex ? Ex : [],
+       const yT = null !== (wT = null === NT || void 0 === NT ? void 0 : NT.rows.slice(0, 3)) && void 0 !== wT ? wT : [],
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5386` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5386) · [Before (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5386)

```diff
-             className: `CdTodayRow${1===xx.rank?" CdTodayFirst":""}${xx.rank<=3?` CdTodayRank${xx.rank}`:""}${xx.me?" CdTodayMe":""}`,
+             className: `CdTodayRow${1===TT.rank?" CdTodayFirst":""}${TT.rank<=3?` CdTodayRank${TT.rank}`:""}${TT.me?" CdTodayMe":""}`,
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5398` → after: `L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5398) · [Before (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5398)

```diff
-             className: "CdTodayRow CdTodayMe" + (Hx.mine && Hx.mine.rank <= 3 ? ` CdTodayRank${Hx.mine.rank}` : ""),
+             className: "CdTodayRow CdTodayMe" + (NT.mine && NT.mine.rank <= 3 ? ` CdTodayRank${NT.mine.rank}` : ""),
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5407` → after: `L5407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5407) · [Before (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5407)

```diff
-               children: Hx.mine ? `${Hx.mine.metres.toLocaleString()} m` : "no run yet"
+               children: NT.mine ? `${NT.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5427)

```diff
-         className: `CdQuest${Hx?" CdQuestDaily":""}${rx?" CdQuestDone":""}${Kx?" CdQuestExtra":""}`,
+         className: `CdQuest${NT?" CdQuestDaily":""}${yT?" CdQuestDone":""}${dT?" CdQuestExtra":""}`,
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460)

```diff
-           backgroundImage: `url(${Kx})`
+           backgroundImage: `url(${dT})`
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5507) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5507)

```diff
-                 animationDelay: `${hv[Ex]}ms`
+                 animationDelay: `${Fr[wT]}ms`
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5512` → after: `L5512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5512) · [Before (L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5512)

```diff
-                 "--at": `${rx}ms`
+                 "--at": `${yT}ms`
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5523)

```diff
-                   animationDelay: `${rx}ms`
+                   animationDelay: `${yT}ms`
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5531-L5533` → after: `L5531-L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5531-L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5531-L5533) · [Before (L5531-L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5531-L5533)

```diff
-                       "--a": `${Hx}deg`,
-                       "--d": `${Kx}em`,
-                       "--r": `${vx}deg`,
+                       "--a": `${NT}deg`,
+                       "--d": `${dT}em`,
+                       "--r": `${rT}deg`,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5535` → after: `L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5535) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5535)

```diff
-                       animationDelay: `${rx+Ex%3*40}ms`
+                       animationDelay: `${yT+wT%3*40}ms`
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5560` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5560) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5560)

```diff
-           "--land": `${hv[Hx]+Pv}ms`
+           "--land": `${Fr[NT]+Rr}ms`
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5591)

```diff
-       const ox = rx.stars >= 3 && null !== (Ex = rx.maxed) && void 0 !== Ex ? Ex : null,
+       const YT = yT.stars >= 3 && null !== (wT = yT.maxed) && void 0 !== wT ? wT : null,
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5620` → after: `L5620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5620) · [Before (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5620)

```diff
-         className: `CdResult CdFin${ox?" CdStarsMaxed":""}${"new"===ox?" CdResultMaxed":""}`,
+         className: `CdResult CdFin${YT?" CdStarsMaxed":""}${"new"===YT?" CdResultMaxed":""}`,
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5623` → after: `L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5623) · [Before (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5623)

```diff
-           "--badge": `${Zv}ms`
+           "--badge": `${Sr}ms`
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5649` → after: `L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5649) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5649)

```diff
-             animationDelay: `${jx}ms`
+             animationDelay: `${FT}ms`
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5662` → after: `L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5662) · [Before (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5662)

```diff
-                   animationDelay: `${Zv}ms`
+                   animationDelay: `${Sr}ms`
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5830` → after: `L5830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5830) · [Before (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5830)

```diff
-             text: null !== (Ex = null !== (Hx = null === (Kx = vx.gate) || void 0 === Kx ? void 0 : Kx.head) && void 0 !== Hx ? Hx : vx.head) && void 0 !== Ex ? Ex : ox.text,
+             text: null !== (wT = null !== (NT = null === (dT = rT.gate) || void 0 === dT ? void 0 : dT.head) && void 0 !== NT ? NT : rT.head) && void 0 !== wT ? wT : YT.text,
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5839) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5839)

```diff
-               text: `${vx.metres.toLocaleString()}`,
+               text: `${rT.metres.toLocaleString()}`,
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5902` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5902) · [Before (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5902)

```diff
-                 Bx.press(`gate:${null!==(xx=null===(Ex=vx.gate)||void 0===Ex?void 0:Ex.fix.id)&&void 0!==xx?xx:""}`)
+                 xT.press(`gate:${null!==(TT=null===(wT=rT.gate)||void 0===wT?void 0:wT.fix.id)&&void 0!==TT?TT:""}`)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5977` → after: `L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5977) · [Before (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5977)

```diff
-             else if (bv.has(Kx.code)) Kx.repeat || Hx.press(`warn:${Ex.choices[vx.current].id}`);
+             else if (gr.has(dT.code)) dT.repeat || NT.press(`warn:${wT.choices[rT.current].id}`);
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6018` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6018) · [Before (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6018)

```diff
-                   Hx.press(`warn:${xx.id}`)
+                   NT.press(`warn:${TT.id}`)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6047` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6047) · [Before (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6047)

```diff
-       return `rgb(${Math.round((Hx>>16&255)*Ex)}, ${Math.round((Hx>>8&255)*Ex)}, ${Math.round((255&Hx)*Ex)})`
+       return `rgb(${Math.round((NT>>16&255)*wT)}, ${Math.round((NT>>8&255)*wT)}, ${Math.round((255&NT)*wT)})`
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6057` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6057) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6057)

```diff
-         gp: ox
+         zh: YT
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6062` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6062) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6062)

```diff
-           animationDuration: `${Kx}s`
+           animationDuration: `${dT}s`
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6072` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6072) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6072)

```diff
-           "--carDashTilt": `${rx}deg`
+           "--carDashTilt": `${yT}deg`
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6076` → after: `L6076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6076) · [Before (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6076)

```diff
-           children: void 0 === ox ? fx : (0, lr.jsx)("div", {
+           children: void 0 === YT ? GT : (0, sy.jsx)("div", {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6079` → after: `L6079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6079) · [Before (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6079)

```diff
-               transform: `rotateY(${ox}deg)`
+               transform: `rotateY(${YT}deg)`
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6093` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6093) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6093)

```diff
-         transform: `translate3d(${Kx*Hx}px, ${-rx*Hx}px, ${vx*Hx}px)`
+         transform: `translate3d(${dT*NT}px, ${-yT*NT}px, ${rT*NT}px)`
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6095-L6096` → after: `L6095-L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6095-L6096) · [Before (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6095-L6096)

```diff
-         width: `${xx}px`,
-         height: `${Hx}px`,
+         width: `${TT}px`,
+         height: `${NT}px`,
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6106` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6106) · [Before (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6106)

```diff
-           style: Tx(Bx, ox, `translateZ(${fx/2}px)`, wv)
+           style: VT(xT, YT, `translateZ(${GT/2}px)`, Er)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6108` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6108) · [Before (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6108)

```diff
-           style: Tx(Bx, ox, `rotateY(180deg) translateZ(${fx/2}px)`, Dv)
+           style: VT(xT, YT, `rotateY(180deg) translateZ(${GT/2}px)`, ir)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6110)

```diff
-           style: Tx(fx, ox, `rotateY(90deg) translateZ(${Bx/2}px)`, Fv)
+           style: VT(GT, YT, `rotateY(90deg) translateZ(${xT/2}px)`, cr)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6112` → after: `L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6112) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6112)

```diff
-           style: Tx(fx, ox, `rotateY(-90deg) translateZ(${Bx/2}px)`, Xv)
+           style: VT(GT, YT, `rotateY(-90deg) translateZ(${xT/2}px)`, Kr)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6114` → after: `L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6114) · [Before (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6114)

```diff
-           style: Tx(Bx, fx, `rotateX(90deg) translateZ(${ox/2}px)`, nv)
+           style: VT(xT, GT, `rotateX(90deg) translateZ(${YT/2}px)`, Lr)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6116)

```diff
-           style: Tx(Bx, fx, `rotateX(-90deg) translateZ(${ox/2}px)`, qv)
+           style: VT(xT, GT, `rotateX(-90deg) translateZ(${YT/2}px)`, jr)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6139` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6139) · [Before (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6139)

```diff
-         rx = [Uv([0, -3.2, 0], [7, 1, 9], "#33363b"), Uv([0, -1.4, 0], [8, 2.6, 10], "#868c94"), Uv([-2.6, .9, 0], [3.2, 2, 9.4], Ex), Uv([2.6, .9, 0], [3.2, 2, 9.4], Ex), Uv([0, 1.2, 0], [2, 2.4, 8], Hx), Uv([0, 3, .6], [3.6, 1.4, xx >= 3 ? 5.4 : 4], xx >= 3 ? Ex : "#2b2e33"), U … [truncated]
+         yT = [pr([0, -3.2, 0], [7, 1, 9], "#33363b"), pr([0, -1.4, 0], [8, 2.6, 10], "#868c94"), pr([-2.6, .9, 0], [3.2, 2, 9.4], wT), pr([2.6, .9, 0], [3.2, 2, 9.4], wT), pr([0, 1.2, 0], [2, 2.4, 8], NT), pr([0, 3, .6], [3.6, 1.4, TT >= 3 ? 5.4 : 4], TT >= 3 ? wT : "#2b2e33"), p … [truncated]
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6172` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6172) · [Before (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6172)

```diff
-                 text: `${Ex.index+1}/${Ex.total}`,
+                 text: `${wT.index+1}/${wT.total}`,
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6347` → after: `L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6347) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6347)

```diff
-         className: `CdUpgrade CdUpgrade-${Ex}`,
+         className: `CdUpgrade CdUpgrade-${wT}`,
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6355` → after: `L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6355) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6355)

```diff
-             gp: "speed" === Ex ? void 0 : -58,
+             zh: "speed" === wT ? void 0 : -58,
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6473` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6473) · [Before (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6473)

```diff
-                 children: [(0, lr.jsx)(iv, {}), " ", Hx.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(Ex=Hx.needs)&&void 0!==Ex?Ex:Hx.index} FIRST`]
+                 children: [(0, sy.jsx)(Qr, {}), " ", NT.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(wT=NT.needs)&&void 0!==wT?wT:NT.index} FIRST`]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6487` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6487) · [Before (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6487)

```diff
-             const vx = (null !== (rx = Hx.stripStart) && void 0 !== rx ? rx : 0) + Ex;
+             const rT = (null !== (yT = NT.stripStart) && void 0 !== yT ? yT : 0) + wT;
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6489` → after: `L6489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6489) · [Before (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6489)

```diff
-               className: `CdLevelTile${vx===Hx.index?" Current":""}${xx.open?"":" Locked"}${xx.open&&xx.stars>=3?" Maxed":""}`,
+               className: `CdLevelTile${rT===NT.index?" Current":""}${TT.open?"":" Locked"}${TT.open&&TT.stars>=3?" Maxed":""}`,
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6604-L6606` → after: `L6604-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6604-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6604-L6606) · [Before (L6604-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6604-L6606)

```diff
-               rx.current.style.left = fx(Tx), vx.current.style.left = fx(px + Ex.fix), "catch" === Ex.phase ? (Hx = "Coming", cx = "TRAIN COMING!") : Tx > Ex.zc + 2 ? (Hx = "Won", cx = "YOU BEAT IT!") : xx >= 0 ? (Hx = "Lead", cx = `YOU LEAD ${xx} m`) : (Hx = "Behind", cx = `TRAI … [truncated]
-               const hx = `${Hx}:${cx}`;
-               hx !== ox && (ox = hx, Kx.current.className = `CdFreight CdFreight${Hx}`, Bx.current.textContent = cx)
+               yT.current.style.left = GT(VT), rT.current.style.left = GT(hT + wT.fix), "catch" === wT.phase ? (NT = "Coming", oT = "TRAIN COMING!") : VT > wT.zc + 2 ? (NT = "Won", oT = "YOU BEAT IT!") : TT >= 0 ? (NT = "Lead", oT = `YOU LEAD ${TT} m`) : (NT = "Behind", oT = `TRAI … [truncated]
+               const mT = `${NT}:${oT}`;
+               mT !== YT && (YT = mT, dT.current.className = `CdFreight CdFreight${NT}`, xT.current.textContent = oT)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6711` → after: `L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6711) · [Before (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6711)

```diff
-         className: `CdLanes${px?` CdLanes-${px}`:""}${Kx?" CdLanesOut":""}`,
+         className: `CdLanes${hT?` CdLanes-${hT}`:""}${dT?" CdLanesOut":""}`,
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6716` → after: `L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6716) · [Before (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6716)

```diff
-               className: `CdLanePip${Hx}${xx===vx?" CdLaneMe":""}`
+               className: `CdLanePip${NT}${TT===rT?" CdLaneMe":""}`
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6823` → after: `L6823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6823) · [Before (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6823)

```diff
-                 keyLabel: `${Kx+1}`,
+                 keyLabel: `${dT+1}`,
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6859` → after: `L6859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6859) · [Before (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6859)

```diff
-         className: `CdUpgrade CdPerk-${Ex.id}`,
+         className: `CdUpgrade CdPerk-${wT.id}`,
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6871` → after: `L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6871) · [Before (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6871)

```diff
-                 rotate: `${Tx.tilt}deg`
+                 rotate: `${VT.tilt}deg`
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6886` → after: `L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6886) · [Before (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6886)

```diff
-             children: Ex.next ? `Next: ${Ex.next}` : Ex.now
+             children: wT.next ? `Next: ${wT.next}` : wT.now
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6911-L6912` → after: `L6911-L6912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6911-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6911-L6912) · [Before (L6911-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6911-L6912)

```diff
-     var vB = Hx(89),
-       BB = Hx(25);
+     var Gx = NT(93),
+       ox = NT(26);
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6923` → after: `L6923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6923) · [Before (L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6923)

```diff
-           className: `CdCopPulse CdCopPulse-s${null!==(Ex=Hx.step)&&void 0!==Ex?Ex:0}${Kx?" CdCopPulse-quiet":""}`,
+           className: `CdCopPulse CdCopPulse-s${null!==(wT=NT.step)&&void 0!==wT?wT:0}${dT?" CdCopPulse-quiet":""}`,
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6928` → after: `L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6928) · [Before (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6928)

```diff
-           className: `CdCopSide CdCopSide-${Kx.kind} ${Kx.side<0?"CdCopSide-L":"CdCopSide-R"}`
+           className: `CdCopSide CdCopSide-${dT.kind} ${dT.side<0?"CdCopSide-L":"CdCopSide-R"}`
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6941` → after: `L6941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6941) · [Before (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6941)

```diff
-         className: `CdRival CdRival-${Hx.kind}${Kx?" CdRivalHold":""}`,
+         className: `CdRival CdRival-${NT.kind}${dT?" CdRivalHold":""}`,
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6943` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6943) · [Before (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6943)

```diff
-           "--hold": `${null!==(Ex=Hx.hold)&&void 0!==Ex?Ex:0}`
+           "--hold": `${null!==(wT=NT.hold)&&void 0!==wT?wT:0}`
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6945` → after: `L6945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6945) · [Before (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6945)

```diff
-         children: ["cop" === Hx.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", Hx.who, " ", Kx ? "PULL OVER!" : rx ? "ram" === rx.kind ? "RAM!" : "BOX-IN!" : "cop" === Hx.kind ? `${Hx.gap} m behind` : Hx.gap >= 0 ? `${Hx.gap} m ahead` : `you lead by ${-Hx.gap} m`]
+         children: ["cop" === NT.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", NT.who, " ", dT ? "PULL OVER!" : yT ? "ram" === yT.kind ? "RAM!" : "BOX-IN!" : "cop" === NT.kind ? `${NT.gap} m behind` : NT.gap >= 0 ? `${NT.gap} m ahead` : `you lead by ${-NT.gap} m`]
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6972` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6972) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6972)

```diff
-                 className: `CdKeyPip${Hx}`
+                 className: `CdKeyPip${NT}`
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6978` → after: `L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6978) · [Before (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6978)

```diff
-                 children: null !== (Ex = Kx.label) && void 0 !== Ex ? Ex : "KEY"
+                 children: null !== (wT = dT.label) && void 0 !== wT ? wT : "KEY"
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6982` → after: `L6982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6982) · [Before (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6982)

```diff
-             className: `CdFuel${Bx?" CdFuelCrit":rx<=.25?" CdFuelLow":rx<=.5&&rx>.4?" CdFuelHalf":""}${Hx.fuelFast?" CdFuelFast":""}`,
+             className: `CdFuel${xT?" CdFuelCrit":yT<=.25?" CdFuelLow":yT<=.5&&yT>.4?" CdFuelHalf":""}${NT.fuelFast?" CdFuelFast":""}`,
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6989` → after: `L6989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6989) · [Before (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6989)

```diff
-                 "--p": `${Math.round(100*rx)}%`
+                 "--p": `${Math.round(100*yT)}%`
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7152` → after: `L7152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7152) · [Before (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7152)

```diff
-       } = (0, BB.j)(["isTouchScreen"]);
+       } = (0, ox.i)(["isTouchScreen"]);
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7197` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7197) · [Before (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7197)

```diff
-         Bx = null !== (Ex = Hx.finish) && void 0 !== Ex ? Ex : Hx.best;
+         xT = null !== (wT = NT.finish) && void 0 !== wT ? wT : NT.best;
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7205` → after: `L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205) · [Before (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205)

```diff
-           cx !== Ex && rx.current && (Ex = cx, rx.current.textContent = cx.toLocaleString(), rx.current.dataset.t = rx.current.textContent, null === (Tx = vx.current) || void 0 === Tx || Tx.style.setProperty("--p", `${Math.min(100,Bx>0?cx/Bx*100:0)}%`));
+           oT !== wT && yT.current && (wT = oT, yT.current.textContent = oT.toLocaleString(), yT.current.dataset.t = yT.current.textContent, null === (VT = rT.current) || void 0 === VT || VT.style.setProperty("--p", `${Math.min(100,xT>0?oT/xT*100:0)}%`));
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7261` → after: `L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7261) · [Before (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7261)

```diff
-       const [Bx, ox] = (0, hx.useState)([]), fx = (0, hx.useRef)(null), [cx, Tx] = (0, hx.useState)(0), px = (0, hx.useRef)(null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.id) && void 0 !== Ex ? Ex : 0);
+       const [xT, YT] = (0, mT.useState)([]), GT = (0, mT.useRef)(null), [oT, VT] = (0, mT.useState)(0), hT = (0, mT.useRef)(null !== (wT = null === dT || void 0 === dT ? void 0 : dT.id) && void 0 !== wT ? wT : 0);
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7328` → after: `L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7328) · [Before (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7328)

```diff
-             transform: `translate(${ox}px, ${fx}px) scale(0.5)`,
+             transform: `translate(${YT}px, ${GT}px) scale(0.5)`,
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7331) · [Before (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7331)

```diff
-             transform: `translate(${ox}px, ${fx-70}px) scale(1.4)`,
+             transform: `translate(${YT}px, ${GT-70}px) scale(1.4)`,
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7336` → after: `L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7336) · [Before (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7336)

```diff
-             transform: `translate(${cx}px, ${Tx}px) scale(0.6)`,
+             transform: `translate(${oT}px, ${VT}px) scale(0.6)`,
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7407` → after: `L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7407) · [Before (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7407)

```diff
-         vx = (0, qr.b)(),
+         rT = (0, jy.c)(),
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7451` → after: `L7451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7451) · [Before (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7451)

```diff
-             }, `${Hx.result.kind}${Hx.result.metres}${Hx.result.coins}`), Kx && (0, lr.jsx)(ev, {
+             }, `${NT.result.kind}${NT.result.metres}${NT.result.coins}`), dT && (0, sy.jsx)(Or, {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7571` → after: `L7571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7571) · [Before (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7571)

```diff
-             Ex && !(0, gr.isTypingInInput)() && (xx.stopPropagation(), xx.repeat || Kx || (0, Xr.r)() || ("dir" in Ex ? Hx.browse(Ex.dir, !0) : (Hx.press(Ex.button), Hx.takeTicket())))
+             wT && !(0, Py.isTypingInInput)() && (TT.stopPropagation(), TT.repeat || dT || (0, Ky.u)() || ("dir" in wT ? NT.browse(wT.dir, !0) : (NT.press(wT.button), NT.takeTicket())))
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7667` → after: `L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7667) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7667)

```diff
-           return null !== (xx = Rx) && void 0 !== xx && xx.readDrawnPosition(rx, bx) ? bx[0] - (null !== (Ex = null === (Hx = vx) || void 0 === Hx ? void 0 : Hx.shiftAt(bx[2])) && void 0 !== Ex ? Ex : 0) : null
+           return null !== (TT = fT) && void 0 !== TT && TT.readDrawnPosition(yT, UT) ? UT[0] - (null !== (wT = null === (NT = rT) || void 0 === NT ? void 0 : NT.shiftAt(UT[2])) && void 0 !== wT ? wT : 0) : null
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7695` → after: `L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7695) · [Before (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7695)

```diff
-           Rx = xx, vx = new Kr(xx, rx), Bx = new Vx(xx, rx), ox = new CH(xx, rx), fx = new VE(xx, rx), cx = new OH(xx), Tx = new tx(xx, rx), px = new Tr(xx, rx), Zx = new Ar(xx), jx = new fE(xx), Gx = new FE(xx, rx), ux = new dE(xx), ax = new qx(xx, rx), vx.water = px, xx.setCros … [truncated]
+           fT = TT, rT = new xy(TT, yT), xT = new KT(TT, yT), YT = new HN(TT, yT), GT = new jw(TT, yT), oT = new CN(TT), VT = new kT(TT, yT), hT = new Wy(TT, yT), BT = new by(TT), FT = new Gw(TT), DT = new Lw(TT, yT), MT = new Aw(TT), uT = new iT(TT, yT), rT.water = hT, TT.setCros … [truncated]
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7762` → after: `L7762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7762) · [Before (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7762)

```diff
-                   return null !== (xx = null === (Ex = jx) || void 0 === Ex ? void 0 : Ex.freightFront()) && void 0 !== xx ? xx : null
+                   return null !== (TT = null === (wT = FT) || void 0 === wT ? void 0 : wT.freightFront()) && void 0 !== TT ? TT : null
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7772` → after: `L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7772) · [Before (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7772)

```diff
-               if (null === (nx = jx) || void 0 === nx || nx.Cp(Jx.x, Jx.y, Jx.z, Jx.size, Jx.growMs), Jx.ball) null === (Ox = Gx) || void 0 === Ox || Ox.ball(Jx.x, Jx.y, Jx.z, Jx.size, Jx.growMs, !0 === Jx.lava, !0 === Jx.meteor);
+               if (null === (bT = FT) || void 0 === bT || bT.dm(pT.x, pT.y, pT.z, pT.size, pT.growMs), pT.ball) null === (OT = DT) || void 0 === OT || OT.ball(pT.x, pT.y, pT.z, pT.size, pT.growMs, !0 === pT.lava, !0 === pT.meteor);
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7784` → after: `L7784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7784) · [Before (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7784)

```diff
-               null === (qx = ax) || void 0 === qx || qx.ph(Jx);
+               null === (iT = uT) || void 0 === iT || iT.Sm(pT);
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7787` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7787) · [Before (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7787)

```diff
-               null === (gx = ax) || void 0 === gx || gx.setLights(Jx.on, null !== (Vx = Jx.shade) && void 0 !== Vx ? Vx : 1), null === (Ix = vx) || void 0 === Ix || Ix.ph(Jx);
+               null === (cT = uT) || void 0 === cT || cT.setLights(pT.on, null !== (KT = pT.shade) && void 0 !== KT ? KT : 1), null === (jT = rT) || void 0 === jT || jT.Sm(pT);
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7790` → after: `L7790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7790) · [Before (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7790)

```diff
-               Xx.freight(null), null === (lx = jx) || void 0 === lx || lx.clear(), null === (yx = Gx) || void 0 === yx || yx.clear(), null === (Ux = ux) || void 0 === Ux || Ux.clear(), null === (kx = vx) || void 0 === kx || kx.ph(Jx);
+               ET.freight(null), null === (PT = FT) || void 0 === PT || PT.clear(), null === (qT = DT) || void 0 === qT || qT.clear(), null === (zT = MT) || void 0 === zT || zT.clear(), null === (sT = rT) || void 0 === sT || sT.Sm(pT);
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7799` → after: `L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7799) · [Before (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7799)

```diff
-               null === (Mx = vx) || void 0 === Mx || Mx.ph(Jx)
+               null === (aT = rT) || void 0 === aT || aT.Sm(pT)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7808` → after: `L7808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7808) · [Before (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7808)

```diff
-               nx = Math.abs(Hx) > 120 ? nx : nx + (Math.max(0, Hx) - nx) * Math.min(1, xx / 120)
+               bT = Math.abs(NT) > 120 ? bT : bT + (Math.max(0, NT) - bT) * Math.min(1, TT / 120)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4)

```diff
-   64297: (xx, Ex, Hx) => {
+   64268: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8)

```diff
-     var Kx = Hx(44388);
+     var dT = NT(44056);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17)

```diff
-         const Ex = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.count++;
+         const wT = null !== (TT = this.free.pop()) && void 0 !== TT ? TT : this.count++;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L29)

```diff
-         vx[ox] = Ex - Bx[0], vx[ox + 1] = Hx - Bx[1], vx[ox + 2] = rx - Bx[2], vx[ox + Kx.e] = 0, this.pool.markDirty(xx)
+         rT[YT] = wT - xT[0], rT[YT + 1] = NT - xT[1], rT[YT + 2] = yT - xT[2], rT[YT + dT.g] = 0, this.pool.markDirty(TT)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32)

```diff
-         this.pool.records[xx * Kx.d + Kx.e] = 1, this.pool.markDirty(xx)
+         this.pool.records[TT * dT.d + dT.g] = 1, this.pool.markDirty(TT)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74)

```diff
-   64309: (xx, Ex, Hx) => {
+   64280: (TT, wT, NT) => {
```
