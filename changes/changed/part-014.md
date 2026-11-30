# Changed — Bundle Modifications Report (Part 014 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `14 / 76` (**302** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 21. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16713` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L158-L159) · [Before (L16713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16713)

```diff
-       selfThrusting(WW, iW) {
+       createAnimationFrameWithoutPrecomputes(CC, DC, lC) {
+         let oC, aC, PC = null;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16715-L16731` → after: `L161-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L161-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L161-L170) · [Before (L16715-L16731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16715-L16731)

```diff
-         const mW = WW.getLocalPlayerMovement();
-         return !!mW && (null !== (EW = {
-           option: null !== (OW = WW.getClientOption(iW, "jumpHoldThrust")) && void 0 !== OW ? OW : null,
-           jumping: mW.jumpHeld,
-           onGround: mW.onGround,
-           alive: WW.isAlive(iW)
-         }).option && EW.option.maxUpSpeed >= 0 && EW.jumping && !EW.onGround && EW.alive);
-         var EW
-       }
-       draw(WW, iW, OW) {
-         var mW, EW;
-         const NW = this.pos;
-         if (!WW.readDrawnPosition(OW, NW)) return;
-         const PW = WW.readDrawnPosition(iW, this.camera) ? this.camera : NW;
-         if (!((NW[0] - PW[0]) ** 2 + (NW[1] - PW[1]) ** 2 + (NW[2] - PW[2]) ** 2 < 1600) || !WW.particlesEnabled()) {
-           const WW = this.flames.get(OW);
- ... (1 more removed lines; see GitHub link above)
+         if ("object" === typeof DC && "point" in DC) PC = null !== (AC = DC.uP) && void 0 !== AC ? AC : null, oC = DC.point, aC = DC.point;
+         else if ("object" === typeof DC && "pre" in DC) {
+           var KC;
+           PC = null !== (KC = DC.uP) && void 0 !== KC ? KC : null, oC = DC.pre, aC = DC.post
+         } else oC = DC, aC = DC;
+         return {
+           timeFraction: CC,
+           uP: this.createLerpMode(PC),
+           pre: lC(oC),
+           post: lC(aC)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16777-L16802` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L173-L174) · [Before (L16777-L16802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16777-L16802)

```diff
-       dispose() {
-         for (const WW of this.subs) eE.l.unsubscribe(WW)
-       }
-       sideOf(WW, iW, OW, mW) {
-         const EW = this.goal;
-         if (!EW) return 0;
-         OW - this.checkedAt > 1e3 && (this.checkedAt = OW, this.open = function(WW, iW) {
-           const [OW, mW, EW] = WW.map(Math.floor);
-           if (!CU(iW(OW, mW, EW))) return null;
-           for (const [NW, PW] of [
-               [1, 0],
-               [0, 1]
-             ]) {
-             const WW = iW(OW + NW, mW, EW + PW),
-               LW = iW(OW - NW, mW, EW - PW);
-             if (fU(LW) && CU(WW)) return [NW, 0, PW];
- ... (10 more removed lines; see GitHub link above)
+       createLerpMode(CC) {
+         return null === CC ? oC.f.Linear : vC.LERP_MODE_SCHEMA_MAPPING[CC]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16806-L16849` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L182-L183) · [Before (L16806-L16849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16806-L16849)

```diff
-       constructor() {
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
-           this.boxStale = !0
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Lk = () => {
-           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
-         }, this.sizes = new ResizeObserver((WW => {
-           for (const iW of WW) iW.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(iW.target, iW.borderBoxSize[0].inlineSize / 2)
-         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
-           this.queued = !1, this.JA || this.clear()
-         }, window.addEventListener("resize", this.Lk)
-       }
-       onAfterRender(WW, iW) {
-         var OW;
-         this.api = WW, this.project = null !== (OW = null === iW || void 0 === iW ? void 0 : iW.projectWorldPosToScreenPos) && void 0 !== OW ? OW : null, this.queued || this.JA || (this.queued = !0, queueMicrotask(this.run))
-       }
-       dispose() {
- ... (28 more removed lines; see GitHub link above)
+       constructor(CC) {
+         this.animationSchema = CC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16851-L16866` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L185-L194) · [Before (L16851-L16866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16851-L16866)

```diff
-       trackerBox() {
-         var WW, iW;
-         const OW = null !== (WW = this.tracker) && void 0 !== WW && WW.isConnected ? this.tracker : null !== (iW = this.trackers[0]) && void 0 !== iW ? iW : null;
-         if (OW !== this.tracker && this.watch(OW), this.boxStale && OW) {
-           var mW, EW, NW;
-           this.boxStale = !1;
-           const WW = OW.closest(".NoRoom") ? null : OW.getBoundingClientRect(),
-             iW = WW && WW.width > 0 ? null === (mW = this.hud) || void 0 === mW ? void 0 : mW.getBoundingClientRect() : void 0,
-             PW = WW && iW ? Math.max(WW.top, iW.top) : null !== (EW = null === WW || void 0 === WW ? void 0 : WW.top) && void 0 !== EW ? EW : 0,
-             LW = WW && iW ? Math.min(WW.bottom, iW.bottom) : null !== (NW = null === WW || void 0 === WW ? void 0 : WW.bottom) && void 0 !== NW ? NW : 0;
-           this.box = WW && WW.width > 0 && LW > PW ? {
-             left: WW.left,
-             top: PW,
-             right: WW.right,
-             bottom: LW
-           } : null
+       createAnimationScript() {
+         const {
+           animation_length: CC,
+           loop: DC,
+           bones: lC
+         } = this.animationSchema;
+         return {
+           RP: Math.round(1e3 * CC),
+           EP: this.createLoopMode(null !== DC && void 0 !== DC && DC),
+           xP: this.createNodeSkeletonAnimationScript(null !== lC && void 0 !== lC ? lC : null)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16870-L16880` → after: `L197-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L197-L204) · [Before (L16870-L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16870-L16880)

```diff
-       barsBox() {
-         if (this.barsStale) {
-           var WW;
-           this.barsStale = !1;
-           const iW = null === (WW = this.statBars[0]) || void 0 === WW ? void 0 : WW.getBoundingClientRect();
-           this.bars = iW && iW.width > 0 && iW.height > 0 ? {
-             left: iW.left,
-             top: iW.top,
-             right: iW.right,
-             bottom: iW.bottom
-           } : null
+       createLoopMode(CC) {
+         switch (CC) {
+           case !1:
+             return oC.h.NoLoop;
+           case !0:
+             return oC.h.LoopOnLastFrame;
+           case "hold_on_last_frame":
+             return oC.h.HoldOnLastFrame
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16882` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L206) · [Before (L16882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16882)

```diff
-         return this.bars
+         throw new Error(`Invalid Blockbench loop mode schema: ${CC}`)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16884-L16895` → after: `L208-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L208-L213) · [Before (L16884-L16895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16884-L16895)

```diff
-       toastBox(WW) {
-         var iW;
-         const OW = null !== (iW = this.toasts[0]) && void 0 !== iW ? iW : null;
-         if (OW !== this.toastEl || WW && OW) {
-           this.toastEl = OW;
-           const WW = null === OW || void 0 === OW ? void 0 : OW.getBoundingClientRect();
-           this.toast = WW && WW.width > 0 && WW.height > 0 ? {
-             left: WW.left,
-             top: WW.top,
-             right: WW.right,
-             bottom: WW.bottom
-           } : null
+       createNodeSkeletonAnimationScript(CC) {
+         if (null === CC) return null;
+         const DC = {};
+         for (const lC in CC) {
+           const oC = CC[lC];
+           DC[lC] = this.createNodeAnimationScript(oC)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16897-L16930` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L215) · [Before (L16897-L16930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16897-L16930)

```diff
-         return this.toast
-       }
-       liftAbove(WW, iW, OW) {
-         var mW;
-         const EW = this.anchorOf(WW);
-         if (!EW) return 0;
-         const NW = EW.x + OW + (null !== (mW = this.labelOffsets.get(WW)) && void 0 !== mW ? mW : 0),
-           {
-             halfWidth: PW,
-             labelled: LW
-           } = this.extentOf(WW),
-           cW = EW.y + this.em * (LW ? 6.2 : 3);
-         return cW < iW.top - 6 || NW + PW < iW.left - 6 || NW - PW > iW.right + 6 ? 0 : iW.top - 6 - cW
-       }
-       watch(WW) {
-         var iW, OW;
- ... (18 more removed lines; see GitHub link above)
+         return DC
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16932-L16935` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L217) · [Before (L16932-L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16932-L16935)

```diff
-       shiftOnScreen(WW) {
-         var iW;
-         const OW = this.anchorOf(WW);
-         if (!OW) return 0;
+       createNodeAnimationScript(CC) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16937-L16939` → after: `L219-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L219-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L219-L227) · [Before (L16937-L16939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16937-L16939)

```diff
-           halfWidth: mW
-         } = this.extentOf(WW), EW = OW.x + (null !== (iW = this.labelOffsets.get(WW)) && void 0 !== iW ? iW : 0), NW = EW + mW - (this.innerWidth - 6);
-         return NW > 0 ? -NW : Math.max(0, 6 - (EW - mW))
+           rotation: DC,
+           position: lC,
+           scale: oC
+         } = CC;
+         return {
+           rotation: this.createAnimationTimeline(null !== DC && void 0 !== DC ? DC : null, RC, kC, !0),
+           position: this.createAnimationTimeline(null !== lC && void 0 !== lC ? lC : null, xC, rC, !1),
+           scale: this.createAnimationTimeline(null !== oC && void 0 !== oC ? oC : null, yC, rC, !1)
+         }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16941-L16951` → after: `L229-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L229-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L229-L265) · [Before (L16941-L16951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16941-L16951)

```diff
-       runLabelAside(WW, iW) {
-         var OW;
-         let mW = null;
-         for (let PW = 0; PW < WW.children.length; PW++) WW.children[PW].classList.contains("DirectionArrowLabel") && (mW = WW.children[PW]);
-         if (!mW) return 0;
-         const EW = WW.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(WW) : null,
-           NW = (EW && this.api ? this.side.sideOf(this.api, {
-             x: EW.x / this.innerWidth * 100,
-             y: EW.y / this.innerHeight * 100
-           }, iW, this.project) : 0) * this.halfWidthOf(mW);
-         return NW !== (null !== (OW = this.sideLabels.get(mW)) && void 0 !== OW ? OW : 0) && (mW.style.transform = 0 === NW ? "" : `translateX(-50%) translateX(${NW}px)`, 0 === NW ? this.sideLabels.delete(mW) : this.sideLabels.set(mW, NW)), NW
+       createAnimationTimeline(CC, DC, lC, oC) {
+         if (null === CC) return [];
+         (Array.isArray(CC) || "number" === typeof CC) && (CC = {
+           "0.0": CC
+         });
+         const aC = Object.entries(CC).map((CC => {
+           let [lC, oC] = CC;
+           const aC = Number(lC) / this.animationSchema.animation_length;
+           return this.createAnimationFrameWithoutPrecomputes(aC, oC, DC)
+         })).filter(cC);
+         aC.sort(((CC, DC) => CC.timeFraction - DC.timeFraction)), oC && function(CC) {
+           for (let DC = 1; DC < CC.length; DC++) {
+             const lC = CC[DC - 1].post,
+               oC = CC[DC],
+               aC = nC(oC.pre),
+               PC = nC(oC.post),
+ ... (21 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16953-L16959` → after: `L267-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L267-L274) · [Before (L16953-L16959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16953-L16959)

```diff
-       extentOf(WW) {
-         let iW = this.em,
-           OW = !1;
-         for (let mW = 0; mW < WW.children.length; mW++) {
-           const EW = WW.children[mW],
-             NW = EW.classList.contains("DirectionArrowLabel");
-           OW ||= NW, (NW || EW.classList.contains("DirectionArrowDistance")) && (iW = Math.max(iW, this.halfWidthOf(EW)))
+       createAnimationFrameWithoutPrecomputes(CC, DC, lC) {
+         let oC, aC, PC = null;
+         if ("object" === typeof DC && "post" in DC) {
+           var AC;
+           PC = null !== (AC = DC.lerp_mode) && void 0 !== AC ? AC : null, aC = lC(DC.post), oC = void 0 !== DC.pre ? lC(DC.pre) : aC
+         } else {
+           const CC = lC(DC);
+           aC = CC, oC = CC
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16962-L16963` → after: `L277-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L277-L280) · [Before (L16962-L16963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16962-L16963)

```diff
-           halfWidth: iW,
-           labelled: OW
+           timeFraction: CC,
+           uP: this.createLerpMode(PC),
+           pre: oC,
+           post: aC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16966-L16971` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L283-L284) · [Before (L16966-L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16966-L16971)

```diff
-       halfWidthOf(WW) {
-         let iW = this.halfWidths.get(WW);
-         return void 0 === iW && (iW = WW.offsetWidth / 2, this.halfWidths.set(WW, iW), this.sizes.observe(WW), this.labels.add(WW)), iW
-       }
-       forgetGoneLabels() {
-         for (const WW of this.labels) WW.isConnected || (this.sizes.unobserve(WW), this.halfWidths.delete(WW), this.labels.delete(WW))
+       createLerpMode(CC) {
+         return null === CC ? oC.f.Linear : bC.LERP_MODE_SCHEMA_MAPPING[CC]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17025-L17033` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L289) · [Before (L17025-L17033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17025-L17033)

```diff
-       return iW => {
-         let OW = 0;
-         for (const mW of WW.getInventoryItems())(null === mW || void 0 === mW ? void 0 : mW.name) === iW && (OW += null === mW.amount ? 1 : Math.max(mW.amount, 0));
-         return OW
-       }
-     }
- 
-     function rU(WW, iW, OW, mW) {
-       WW.getClientOption(iW, "canCraft") && "inventory" !== ME.d.get("openInGameMenuName") && (IU.open(OW, mW.get(), aU(WW)), eE.l.iZ("toggleMenu", `inventory|${OW}`))
+       return Number.isFinite(CC.timeFraction) && hC(CC.pre) && hC(CC.post)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17039-L17051` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L293) · [Before (L17039-L17051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17039-L17051)

```diff
-       const iW = (0, sN.b)();
-       WW === zU && iW === FU || (zU = WW, FU = iW, (0, vE.w)(function(WW, iW) {
-         const OW = new Map;
-         for (let mW = WW + 1; mW <= EW.length; mW++) {
-           const EW = fN(mW, WW, iW);
-           if (EW)
-             for (const iW of UW(mW).unlocks) OW.set(iW, {
-               ...EW,
-               stepsAway: mW - WW
-             })
-         }
-         return OW
-       }(WW, iW)))
+       return Number.isFinite(CC[0]) && Number.isFinite(CC[1]) && Number.isFinite(CC[2])
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17054-L17056` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L296-L304) · [Before (L17054-L17056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17054-L17056)

```diff
-     function Wk() {
-       return (0, vE.E)(pN(Object.keys(hW), eN)), () => {
-         (0, vE.E)([])
+     function kC(CC, DC, lC, oC, aC, PC, AC, KC) {
+       const LC = PC - DC,
+         vC = PC - oC,
+         bC = KC - oC,
+         cC = [null, null, null];
+       for (let hC = 0; hC < cC.length; hC++) cC[hC] = QC(CC[hC], lC[hC], aC[hC], AC[hC], LC, bC);
+       return {
+         jP: vC,
+         SP: cC
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17060-L17119` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L308-L312) · [Before (L17060-L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17060-L17119)

```diff
-     function ik(WW, iW, OW) {
-       var mW, EW;
-       const NW = WW.getTargetedBlock();
-       if (!NW || ! function(WW, iW, OW) {
-           if ("Chest" !== iW) return !1;
-           const mW = WW.split("|")[0];
-           if (!ZO(mW) || 0 === vi[mW].outputSlots.length) return !1;
-           const EW = kj(WW);
-           return OW[0] === EW[0] && OW[1] === EW[1] && OW[2] === EW[2]
-         }(OW, null === (mW = WW.kOW(iW)) || void 0 === mW ? void 0 : mW.name, NW.normal)) return !1;
-       const [PW, LW, cW] = NW.Uj, wW = WW.getBlockId(PW, LW, cW);
-       return 0 === wW || !0 === (null === (EW = uW.j[wW]) || void 0 === EW ? void 0 : EW.canBePlacedOver)
-     }
-     var Ok = OW(37559);
-     const mk = new Set(UO.c);
-     class Ek {
- ... (44 more removed lines; see GitHub link above)
+     function QC(CC, DC, lC, oC, PC, AC) {
+       return {
+         sP: aC.d.computeShortestRotation(CC, lC) / PC,
+         ZP: aC.d.computeShortestRotation(DC, oC) / AC,
+         delta: aC.d.computeShortestRotation(DC, lC)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17124-L17142` → after: `L316-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L316-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L316-L325) · [Before (L17124-L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17124-L17142)

```diff
-     function Lk(WW, iW) {
-       const OW = [...WW.baf2CoreBankPaused];
-       for (const [EW] of WW.baf2CoreBanked) OW.push(EW);
-       for (const PW of EW) {
-         for (const {
-             item: WW
-           }
-           of PW.cost) OW.push(WW);
-         for (const WW of PW.newDeposits) OW.push(WW.block);
-         for (const WW of PW.unlocks) OW.push(WW, nW(WW));
-         PW.reward && OW.push(PW.reward);
-         for (const {
-             item: WW
-           }
-           of null !== (mW = null === (NW = PW.charge) || void 0 === NW ? void 0 : NW.items) && void 0 !== mW ? mW : []) {
-           var mW, NW;
- ... (3 more removed lines; see GitHub link above)
+     function rC(CC, DC, lC, oC, aC, PC, AC, KC) {
+       const LC = PC - DC,
+         vC = PC - oC,
+         bC = KC - oC,
+         cC = [null, null, null];
+       for (let hC = 0; hC < cC.length; hC++) cC[hC] = {
+         sP: (aC[hC] - CC[hC]) / LC,
+         ZP: (AC[hC] - lC[hC]) / bC,
+         delta: aC[hC] - lC[hC]
+       };
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17144-L17145` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L327-L328) · [Before (L17144-L17145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17144-L17145)

```diff
-         message: WW,
-         itemNames: iW([...new Set(OW)])
+         jP: vC,
+         SP: cC
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17285-L17711` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L332-L333) · [Before (L17285-L17711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17285-L17711)

```diff
-       function Ki() {
-         (0, sE.m)(), Mi(null)
-       }
-       let Si = new Set,
-         Yi = !1;
-       const yi = {
-         onCreate: WW => {
-           jW = WW, jW.setGroundArrowStyle({
-             width: .6,
-             alpha: .5,
-             endAtSolidFace: !0
-           });
-           for (const iW of Hi) {
-             const WW = vi[iW].inputSlots ? JL(PW) : YL(iW, PW, nW, UW);
-             si.push((0, UE.c)(iW, WW))
-           }
- ... (411 more removed lines; see GitHub link above)
+     function yC(CC) {
+       return iC("number" === typeof CC ? [CC, CC, CC] : CC)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17724-L17725` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L337) · [Before (L17724-L17725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17724-L17725)

```diff
-       const iW = (0, NW.b)(WW);
-       return (0, mW.Wb)(WW, void 0 === iW ? void 0 : (0, EW.displayNameOf)(iW))
+       return [XC(CC[0]), XC(CC[1]), XC(CC[2])]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17728-L17729` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L340-L341) · [Before (L17728-L17729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17728-L17729)

```diff
-     function LW(WW, iW) {
-       return WW(PW(iW))
+     function XC(CC) {
+       return Number.isFinite(CC) ? Math.min(AC.k, Math.max(-AC.k, CC)) : CC
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17731-L17765` → after: `L343-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L343-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L343-L346) · [Before (L17731-L17765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17731-L17765)

```diff
-   },
-   39701: (WW, iW, OW) => {
-     function mW(WW, iW, OW) {
-       const mW = new Set,
-         EW = new ResizeObserver(OW),
-         NW = () => {
-           const iW = new Set(document.querySelectorAll(WW));
-           let NW = !1;
-           for (const WW of mW) iW.has(WW) || (EW.unobserve(WW), mW.delete(WW), NW = !0);
-           for (const WW of iW) mW.has(WW) || (EW.observe(WW), PW.observe(WW, {
-             attributes: !0,
-             attributeFilter: ["class", "style"]
-           }), mW.add(WW));
-           NW && OW()
-         },
-         PW = new MutationObserver((iW => {
- ... (19 more removed lines; see GitHub link above)
+ 
+     function RC(CC) {
+       const [DC, lC, oC] = CC, AC = -(0, PC.o)(DC), KC = -(0, PC.o)(lC), LC = (0, PC.o)(oC), vC = aC.d.quaternionFromEulerZYX(AC, KC, LC);
+       return aC.d.eulerYXZFromQuaternion(vC)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17767-L17782` → after: `L348-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L348-L352) · [Before (L17767-L17782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17767-L17782)

```diff
-     OW.d(iW, {
-       d: () => mW
-     })
-   },
-   39687: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => LW
-     });
-     var mW = OW(39679);
-     const EW = 5,
-       NW = [0, 0, 0],
-       PW = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
+     bC.LERP_MODE_SCHEMA_MAPPING = {
+       linear: oC.f.Linear,
+       catmullrom: oC.f.CatmullRomSpline
+     };
+     const EC = 1 / 16;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17784-L17790` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L354-L355) · [Before (L17784-L17790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17784-L17790)

```diff
-     function LW(WW, iW, OW, LW, cW, wW) {
-       let [tW, ZW, xW] = LW;
-       const lW = (tW + .5 - OW[0]) ** 2 + (ZW - OW[1]) ** 2 + (xW + .5 - OW[2]) ** 2;
-       let AW = null;
-       lW <= wW ** 2 && (NW[0] = tW + .5, NW[1] = ZW + cW, NW[2] = xW + .5, AW = iW.projectWorldPosToViewport(NW));
-       const bW = null !== AW && AW.x > -EW && AW.x < 100 + EW && AW.y > -EW && AW.y < 100 + EW;
-       return (0, mW.h)(WW, !bW), bW ? (PW.x = AW.x, PW.y = AW.y, PW.distSq = lW, PW) : null
+     function xC(CC) {
+       return [-CC[0] * EC, CC[1] * EC, CC[2] * EC]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17802-L17803` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L358-L360) · [Before (L17802-L17803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17802-L17803)

```diff
-     function NW() {
-       return (0, mW.b)(EW)
+     function nC(CC) {
+       const [DC, lC, oC] = CC;
+       return [DC >= 0 ? Math.PI - DC : -Math.PI - DC, wC(lC + Math.PI), wC(oC + Math.PI)]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17807` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L364) · [Before (L17807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17807)

```diff
-       return (0, mW.e)(EW, WW)
+       return aC.d.mod(CC + Math.PI, 2 * Math.PI) - Math.PI
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17810-L17811` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L367-L368) · [Before (L17810-L17811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17810-L17811)

```diff
-     function LW() {
-       return (0, mW.c)(EW)
+     function uC(CC, DC) {
+       return Math.abs(aC.d.computeShortestRotation(CC[0], DC[0])) + Math.abs(aC.d.computeShortestRotation(CC[1], DC[1])) + Math.abs(aC.d.computeShortestRotation(CC[2], DC[2]))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17814` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L372) · [Before (L17814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17814)

```diff
-   39679: (WW, iW, OW) => {
+   39194: (CC, DC, lC) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17816` → after: `L374-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L374-L376) · [Before (L17816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17816)

```diff
-       e: () => PW,
+       c: () => AC,
+       d: () => PC,
+       f: () => oC,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L17819-L17838` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L379-L390) · [Before (L17819-L17838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L17819-L17838)

```diff
-     const mW = new WeakMap;
- 
-     function EW(WW) {
-       let iW = mW.get(WW);
-       return iW || (iW = {
-         hidden: WW.hidden,
-         x: NaN,
-         y: NaN
-       }, mW.set(WW, iW)), iW
-     }
- 
-     function NW(WW, iW) {
-       const OW = EW(WW);
-       OW.hidden !== iW && (OW.hidden = iW, WW.hidden = iW)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+     let oC = function(CC) {
+         return CC[CC.Linear = 0] = "Linear", CC[CC.CatmullRomSpline = 1] = "CatmullRomSpline", CC
+       }({}),
+       aC = function(CC) {
+         return CC[CC.NoLoop = 0] = "NoLoop", CC[CC.LoopOnLastFrame = 1] = "LoopOnLastFrame", CC[CC.HoldOnLastFrame = 2] = "HoldOnLastFrame", CC
+       }({}),
+       PC = function(CC) {
+         return CC[CC.Movement = 0] = "Movement", CC[CC.Action = 1] = "Action", CC[CC.Emote = 2] = "Emote", CC[CC.Custom = 3] = "Custom", CC
+       }({}),
+       AC = function(CC) {
+         return CC[CC.Start = 0] = "Start", CC[CC.Stop = 1] = "Stop", CC
+       }({})
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L6)

```diff
-   53479: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       PostMatchPodium: () => kW
+   39266: (CC, DC, lC) => {
+     lC.d(DC, {
+       Color3: () => oC.e,
+       e: () => oC.f
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L8-L205` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/275.js#L9-L10) · [Before (L8-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/275.js#L8-L205)

```diff
-     var mW = OW(62),
-       EW = OW(1089),
-       NW = OW.n(EW),
-       PW = OW(35264),
-       LW = OW(53483),
-       cW = OW(53489),
-       wW = OW(2075),
-       tW = OW(2021),
-       ZW = OW(1172),
-       xW = OW(37872),
-       lW = OW(1283);
-     const AW = [1, 0, 2],
-       bW = [.26, .17, .1],
-       jW = [.78, .7, .7];
- 
-     function UW(WW) {
- ... (182 more removed lines; see GitHub link above)
+     var oC = lC(39268);
+     (0, oC.g)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4-L6` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L30) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L6)

```diff
-   40925: (WW, iW, OW) => {
-     WW.exports = EW;
-     var mW = OW(352);
+   65058: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       DEVTOOLS_SHADERS: () => PC,
+       registerDevtoolsShader: () => AC
+     });
+     var oC = lC(42376),
+       aC = lC(39279);
+     const PC = {
+       devtoolsNormal: function(CC) {
+         return {
+           vertex: `\n\t\t\t${(0,aC.h)(CC,"position","vec3")}\n\t\t\t${(0,aC.h)(CC,"normal","vec3")}\n\t\t\t${(0,aC.zb)(CC,"worldViewProjection","mat4")}\n\t\t\t${(0,aC.zb)(CC,"world","mat4")}\n\t\t\t${(0,aC.Eb)(CC,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aC.Ib)(CC,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,aC.Eb)(CC,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aC.R)(CC,`\n\t\t\t\t\n\t\t\t\t${(0,aC.C)(CC,"vec3","normalColor",`abs(${(0,aC.T)(CC,"vNormal")})`)}\n\t\t\t\t${(0,aC.M)(CC)} = ${(0,aC.o)(CC,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(CC) {
+         return {
+ ... (11 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L9-L50` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L33-L37) · [Before (L9-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L9-L50)

```diff
-       if (!(this instanceof EW)) return new EW(WW, iW);
-       var OW = mW.create();
-       mW.add(OW, WW, iW), this.base = mW.min(mW.create(), WW, OW), this.vec = mW.clone(iW), this.max = mW.max(mW.create(), WW, OW), this.mag = mW.length(this.vec)
-     }
-     var NW = EW.prototype;
-     NW.width = function() {
-       return this.vec[0]
-     }, NW.height = function() {
-       return this.vec[1]
-     }, NW.depth = function() {
-       return this.vec[2]
-     }, NW.x0 = function() {
-       return this.base[0]
-     }, NW.y0 = function() {
-       return this.base[1]
-     }, NW.z0 = function() {
- ... (26 more removed lines; see GitHub link above)
+       const {
+         vertex: lC,
+         fragment: aC
+       } = PC[CC](DC), AC = oC.d.GetShadersStore(DC);
+       AC[`${CC}VertexShader`] = lC, AC[`${CC}FragmentShader`] = aC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L53-L73` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L40) · [Before (L53-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L53-L73)

```diff
-   40922: WW => {
-     WW.exports = function(WW, iW, OW, mW, EW, NW) {
-       var PW = +iW[0],
-         LW = +iW[1],
-         cW = +iW[2],
-         wW = +OW[0],
-         tW = +OW[1],
-         ZW = +OW[2],
-         xW = Math.sqrt(wW * wW + tW * tW + ZW * ZW);
-       if (0 === xW) throw new Error("Can't raycast along a zero vector");
-       return function(WW, iW, OW, mW, EW, NW, PW, LW, cW, wW) {
-         for (var tW = 0, ZW = Math.floor, xW = 0 | ZW(iW), lW = 0 | ZW(OW), AW = 0 | ZW(mW), bW = EW > 0 ? 1 : -1, jW = NW > 0 ? 1 : -1, UW = PW > 0 ? 1 : -1, kW = Math.abs(1 / EW), sW = Math.abs(1 / NW), MW = Math.abs(1 / PW), KW = kW < 1 / 0 ? kW * (bW > 0 ? xW + 1 - iW : iW -  … [truncated]
-           var TW = WW(xW, lW, AW);
-           if (TW) return cW && (cW[0] = iW + tW * EW, cW[1] = OW + tW * NW, cW[2] = mW + tW * PW), wW && (wW[0] = wW[1] = wW[2] = 0, 0 === yW && (wW[0] = -bW), 1 === yW && (wW[1] = -jW), 2 === yW && (wW[2] = -UW)), TW;
-           KW < SW ? KW < YW ? (xW += bW, tW = KW, KW += kW, yW = 0) : (AW += UW, tW = YW, YW += MW, yW = 2) : SW < YW ? (lW += jW, tW = SW, SW += sW, yW = 1) : (AW += UW, tW = YW, YW += MW, yW = 2)
-         }
- ... (5 more removed lines; see GitHub link above)
+   39279: (CC, DC, lC) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L76` → after: `L61-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L61-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L61-L78) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L76)

```diff
-       f: () => NW
+       db: () => dC,
+       gb: () => JC,
+       h: () => rC,
+       jb: () => VC,
+       l: () => jC,
+       lb: () => wC,
+       m: () => XC,
+       mb: () => nC,
+       o: () => LC,
+       qb: () => OC,
+       r: () => eC,
+       sb: () => HC,
+       tb: () => FC,
+       u: () => qC,
+       vb: () => xC,
+       w: () => hC,
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L78-L79` → after: `L80-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L80-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L80-L83) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L78-L79)

```diff
-     var mW = OW(2780);
-     let EW = null;
+     const oC = {
+       GLSL: 0,
+       WGSL: 1
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L82` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L86) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L82)

```diff
-       return null !== EW && WW === EW
+       return CC === oC.WGSL
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L85-L86` → after: `L89-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L89-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L89-L107) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L85-L86)

```diff
-     function PW() {
-       this.Qq = !1, this.stopPropagation = !1, this.xR = !1, this.disabled = !1
+     function PC(CC, DC, lC) {
+       return aC(CC) ? lC : DC
+     }
+     const AC = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+       ["vec3", "vec3f"],
+       ["vec4", "vec4f"],
+       ["mat2", "mat2x2f"],
+       ["mat3", "mat3x3f"],
+       ["mat4", "mat4x4f"]
+     ]);
+ 
+     function KC(CC, DC) {
+       if (!aC(CC)) return DC;
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L88-L133` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L109-L112) · [Before (L88-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L88-L133)

```diff
-     class LW {
-       constructor(WW, iW) {
-         this.version = "0.7.0";
-         var OW = Object.assign({}, new PW, iW || {});
-         this.element = WW || document, this.Qq = !!OW.Qq, this.stopPropagation = !!OW.stopPropagation, this.xR = !!OW.xR, this.disabled = !!OW.disabled, this.filterEvents = (WW, iW) => !0, this.ignoreEvent = WW => !1, this.down = new mW.EventEmitter, this.up = new mW.EventEmitter … [truncated]
-           dx: 0,
-           dy: 0,
-           diW: 0,
-           eiW: 0,
-           viW: 0
-         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
-           lastX: 0,
-           lastY: 0,
-           currID: null
-         }, "loading" !== document.readyState ? wW(this) : document.addEventListener("DOMContentLoaded", (WW => {
-           wW(this)
- ... (30 more removed lines; see GitHub link above)
+ 
+     function LC(CC, DC) {
+       for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
+       return `${KC(CC,DC)}(${oC.join(", ")})`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L136-L137` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L115-L116) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L136-L137)

```diff
-     function cW(WW) {
-       for (var iW in WW) WW[iW] = 0
+     function vC(CC, DC) {
+       return LC(CC, "int", DC)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L140-L151` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L119-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L119-L136) · [Before (L140-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L140-L151)

```diff
-     function wW(WW) {
-       window.addEventListener("keydown", jW.bind(null, WW, !0), !1), window.addEventListener("keyup", jW.bind(null, WW, !1), !1);
-       var iW = {
-         passive: !0
-       };
-       WW.element.addEventListener("touchstart", lW.bind(void 0, WW), {
-         passive: !1
-       }), WW.element.addEventListener("touchend", bW.bind(void 0, WW), iW), WW.element.addEventListener("mousedown", UW.bind(null, WW, !0), iW), window.document.addEventListener("mouseup", UW.bind(null, WW, !1), iW), WW.element.addEventListener("touchmove", kW.bind(null, WW), iW) … [truncated]
-     }
-     var tW = 0,
-       ZW = 0,
-       xW = null;
+     function bC(CC, DC, lC, oC, PC) {
+       return aC(CC) ? `var ${lC}: ${KC(CC,DC)} = ${oC};` : `${QC(CC,PC)}${DC} ${lC} = ${oC};`
+     }
+ 
+     function cC(CC, DC, lC) {
+       return aC(CC) ? `var ${lC}: ${KC(CC,DC)};` : `${DC} ${lC};`
+     }
+ 
+     function hC(CC, DC, lC, oC) {
+       return aC(CC) ? `const ${lC}: ${KC(CC,DC)} = ${oC};` : `const ${DC} ${lC} = ${oC};`
+     }
+ 
+     function kC(CC, DC, lC, oC, PC) {
+       if (aC(CC)) {
+         return `fn ${lC}(${oC.map((DC=>`${DC.name}: ${KC(CC,DC.type)}`)).join(", ")}) -> ${KC(CC,DC)} {${PC}}`
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L154` → after: `L139-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L139-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L139-L151) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L154)

```diff
-       iW.preventDefault(), AW(iW)
+       return !DC || aC(CC) ? "" : `${DC} `
+     }
+ 
+     function rC(CC, DC, lC, oC) {
+       return aC(CC) ? `attribute ${DC}: ${KC(CC,lC)};` : `attribute ${QC(CC,oC)}${lC} ${DC};`
+     }
+ 
+     function yC(CC, DC, lC, oC) {
+       return aC(CC) ? `varying ${DC}: ${KC(CC,lC)};` : `varying ${QC(CC,oC)}${lC} ${DC};`
+     }
+ 
+     function iC(CC, DC, lC) {
+       return aC(CC) ? `uniform ${DC}: ${KC(CC,lC)};` : `uniform ${lC} ${DC};`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L158-L166` → after: `L155-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L155-L159) · [Before (L158-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L158-L166)

```diff
-       let iW = !1;
-       for (let OW = 0; OW < WW.touches.length; ++OW)
-         if (WW.touches[OW].identifier === xW) {
-           iW = !0;
-           break
-         } if (!iW) {
-         const iW = WW.changedTouches[0];
-         tW = iW.clientX, ZW = iW.clientY, xW = iW.identifier
-       }
+       return aC(CC) ? "vertexOutputs.position" : "gl_Position"
+     }
+ 
+     function RC(CC, DC) {
+       return aC(CC) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${DC}}` : `void main() {${DC}}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L170` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L163) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L170)

```diff
-       for (var OW = iW.changedTouches, mW = 0; mW < OW.length; ++mW) OW[mW].identifier === xW && (xW = null)
+       return aC(CC) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${DC}}` : `void main() {${DC}}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L174-L177` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L167-L168) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L174-L177)

```diff
-       if (!WW.ignoreEvent(OW)) try {
-         yW(WW, OW), iW && OW.isTrusted && !OW.repeat && WW._keyStates[OW.code] && TW(WW, OW.code)
-       } finally {
-         JW(OW.code, iW, WW, OW)
+       if (aC(CC)) {
+         return [`var ${DC}Sampler: sampler;`, `var ${DC}: ${"2dArray"===lC?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L182-L196` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L174) · [Before (L182-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L182-L196)

```diff
-       if (!WW.ignoreEvent(OW)) try {
-         yW(WW, OW)
-       } finally {
-         ! function(WW, iW, OW) {
-           if ("pointerId" in OW)
-             if (iW) {
-               if (null !== WW._touches.currID) return;
-               WW._touches.currID = OW.pointerId
-             } else {
-               if (WW._touches.currID !== OW.pointerId) return;
-               WW._touches.currID = null
-             } var mW = "button" in OW ? OW.button + 1 : 1;
-           JW("Mouse" + mW, iW, WW, OW)
-         }(WW, iW, OW)
-       }
+       return aC(CC) ? `textureSample(${DC}, ${DC}Sampler, ${lC})` : `texture2D(${DC}, ${lC})`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L199-L212` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L177-L179) · [Before (L199-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L199-L212)

```diff
-     function kW(WW, iW) {
-       var OW = iW.movementX || iW.mozMovementX || 0,
-         mW = iW.movementY || iW.mozMovementY || 0;
-       if (iW.touches && 0 === (OW | mW)) {
-         var EW = function(WW) {
-           AW(WW);
-           for (let iW = 0; iW < WW.changedTouches.length; ++iW)
-             if (WW.changedTouches[iW].identifier == xW) {
-               const OW = WW.changedTouches[iW],
-                 mW = [OW.clientX - tW, OW.clientY - ZW];
-               return tW = OW.clientX, ZW = OW.clientY, mW
-             } return console.error(`Did not find touch id ${xW}`), [0, 0]
-         }(iW);
-         OW = EW[0], mW = EW[1]
+     function wC(CC, DC, lC, oC, PC) {
+       if (aC(CC)) {
+         return `${PC?"textureSampleLevel":"textureSample"}(${DC}, ${DC}Sampler, ${lC}, ${vC(CC,`round(${oC})`)}${PC?`, ${PC}`:""})`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L214` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L181-L182) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L214)

```diff
-       WW.bR.dx += OW, WW.bR.dy += mW
+       const AC = LC(CC, "vec3", lC, oC);
+       return PC ? `textureLod(${DC}, ${AC}, ${PC})` : `texture(${DC}, ${AC})`
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L217-L230` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L185-L186) · [Before (L217-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L217-L230)

```diff
-     function sW(WW, iW) {
-       yW(WW, iW);
-       var OW = 1;
-       switch (iW.deltaMode) {
-         case 0:
-           OW = 1;
-           break;
-         case 1:
-           OW = 12;
-           break;
-         case 2:
-           OW = WW.element.clientHeight || window.innerHeight
-       }
-       WW.bR.diW += (iW.deltaX || 0) * OW, WW.bR.eiW += (iW.deltaY || 0) * OW, WW.bR.viW += (iW.deltaZ || 0) * OW
+     function uC(CC) {
+       return aC(CC) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L233-L245` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L189-L195) · [Before (L233-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L233-L245)

```diff
-     function MW(WW, iW) {
-       if (!WW.xR) return iW.preventDefault(), !1
-     }
-     var KW = {
-       AltLeft: "altKey",
-       AltRight: "altKey",
-       ControlLeft: "ctrlKey",
-       ControlRight: "ctrlKey",
-       ShiftLeft: "shiftKey",
-       ShiftRight: "shiftKey",
-       MetaLeft: "metaKey",
-       MetaRight: "metaKey"
-     };
+     function jC(CC) {
+       return aC(CC) ? {
+         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
+       } : {
+         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       }
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L248` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L198) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L248)

```diff
-       return !!WW[KW[iW]] || ("AltRight" === iW || "ControlLeft" === iW) && "function" === typeof WW.getModifierState && !0 === WW.getModifierState("AltGraph")
+       return aC(CC) ? `vertexInputs.${DC}` : DC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L252-L262` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L202) · [Before (L252-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L252-L262)

```diff
-       for (var OW in WW._modifiersHeldThroughBlur = {}, KW) WW._keyStates[OW] && (WW._modifiersHeldThroughBlur[OW] = !0);
-       iW && iW.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (WW) {
-           return !0
-         }
-       }() && (clearTimeout(WW._blurRelease), WW._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var iW in WW._modifiersHeldThroughBlur = {}, WW._keyStates) WW._keyStates[iW] && !/^Mouse\d/.test(iW) && TW(WW, iW)
-       }), 0))
+       return aC(CC) ? `vertexOutputs.${DC}` : DC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L266-L268` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L206) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L266-L268)

```diff
-       var OW = WW._modifiersHeldThroughBlur;
-       if (OW && iW.isTrusted && document.hasFocus())
-         for (var mW in OW) delete OW[mW], WW._keyStates[mW] && mW !== iW.code && (SW(iW, mW) || TW(WW, mW))
+       return aC(CC) ? `fragmentInputs.${DC}` : DC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L272-L283` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L210) · [Before (L272-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L272-L283)

```diff
-       const OW = {
-           code: iW,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         mW = EW;
-       EW = OW;
-       try {
-         JW(iW, !1, WW, OW)
-       } finally {
-         EW = mW
-       }
+       return aC(CC) ? `uniforms.${DC}` : DC
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L286-L302` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L213-L214) · [Before (L286-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L286-L302)

```diff
-     function JW(WW, iW, OW, mW) {
-       var EW = OW._keyBindmap[WW];
-       EW && (hW(OW._keyStates[WW], iW) && (OW._keyStates[WW] = iW, EW.forEach((WW => {
-         (!OW.filterEvents || OW.filterEvents(mW, WW)) && function(WW, iW, OW, mW) {
-           var EW = iW ? OW.pressCount : OW.releaseCount;
-           EW[WW] = (EW[WW] || 0) + 1;
-           var NW = OW._bindPressCount[WW] || 0;
-           (NW += iW ? 1 : -1) < 0 && (NW = 0);
-           OW._bindPressCount[WW] = NW;
-           var PW = OW.state[WW];
-           if (hW(PW, NW)) {
-             OW.state[WW] = NW > 0;
-             var LW = iW ? OW.down : OW.up;
-             OW.disabled || LW.emit(WW, mW)
-           }
-         }(WW, iW, OW, mW)
- ... (1 more removed lines; see GitHub link above)
+     function UC(CC, DC, lC) {
+       return aC(CC) ? `frame.${DC}` : lC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L305-L306` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L217-L218) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L305-L306)

```diff
-     function hW(WW, iW) {
-       return WW ? !iW : iW
+     function TC(CC) {
+       return aC(CC) ? "scene.vEyePosition" : "vEyePosition"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L308-L383` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L220-L222) · [Before (L308-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L308-L383)

```diff
-   },
-   40907: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => mW
-     });
-     class mW {
-       constructor() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.rV = !1, this.zV = !1, this.Fv = 30, this.XV = 0, this.mp = 100, this.PU = !1, this.fullscreen = !1, this.Hk = function(WW) {}, this.kp = function(WW, iW, OW) {}, this.uZ = function() {}, this.Lk = function() {}, this.Xp = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(WW) {
-             if ("loading" === document.readyState) {
-               var iW = () => {
-                 document.removeEventListener("readystatechange", iW), WW()
-               };
-               document.addEventListener("readystatechange", iW)
- ... (60 more removed lines; see GitHub link above)
+ 
+     function dC(CC) {
+       return aC(CC) ? "mesh.visibility" : "visibility"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L386-L388` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L225-L226) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L386-L388)

```diff
-     function EW() {
-       let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
-       this.nowObject = performance || Date, this.pollTime = WW, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
+     function MC(CC) {
+       return aC(CC) ? "fragmentInputs.position" : "gl_FragCoord"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L394-L398` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L230) · [Before (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L394-L398)

```diff
-       for (var iW = WW._data, OW = 1e3 / WW.Fv, mW = iW.nowObject.now() + PW, EW = 0; iW.nowObject.now() >= iW.lastTickStarted + OW && iW.nowObject.now() < mW && ++EW <= NW;) WW.Hk(OW), iW.lastTickStarted += OW;
-       var LW = 5 * (OW + 5),
-         cW = iW.nowObject.now();
-       if (cW - iW.lastTickStarted > LW)
-         for (; cW >= iW.lastTickStarted + OW;) iW.lastTickStarted += OW
+       return aC(CC) ? "fragmentOutputs.color" : "gl_FragColor"
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L400-L408` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L232-L234) · [Before (L400-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L400-L408)

```diff
-   },
-   40189: (WW, iW, OW) => {
-     function mW(WW, iW, OW, mW, EW) {
-       var NW = {};
-       return Object.keys(mW).forEach((function(WW) {
-         NW[WW] = mW[WW]
-       })), NW.enumerable = !!NW.enumerable, NW.configurable = !!NW.configurable, ("value" in NW || NW.initializer) && (NW.writable = !0), NW = OW.slice().reverse().reduce((function(OW, mW) {
-         return mW(WW, iW, OW) || OW
-       }), NW), EW && void 0 !== NW.initializer && (NW.value = NW.initializer ? NW.initializer.call(EW) : void 0, NW.initializer = void 0), void 0 === NW.initializer && (Object.defineProperty(WW, iW, NW), NW = null), NW
+ 
+     function eC(CC, DC) {
+       return aC(CC) ? `dpdx(${DC})` : `dFdx(${DC})`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L410-L421` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L236-L238) · [Before (L410-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L410-L421)

```diff
-     OW.d(iW, {
-       c: () => mW
-     })
-   },
-   40181: (WW, iW, OW) => {
-     function mW(WW, iW, OW, mW) {
-       OW && Object.defineProperty(WW, iW, {
-         enumerable: OW.enumerable,
-         configurable: OW.configurable,
-         writable: OW.writable,
-         value: OW.initializer ? OW.initializer.call(mW) : void 0
-       })
+ 
+     function qC(CC, DC) {
+       return aC(CC) ? `dpdy(${DC})` : `dFdy(${DC})`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L423-L467` → after: `L240-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L240-L242) · [Before (L423-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L423-L467)

```diff
-     OW.d(iW, {
-       e: () => mW
-     })
-   },
-   39908: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => NW
-     });
-     var mW = OW(39911);
-     const EW = (WW, iW, OW) => WW ? WW.getClassName && "Mesh" === WW.getClassName() ? null : !WW.getClassName || "SubMesh" !== WW.getClassName() && "PhysicsBody" !== WW.getClassName() ? WW.clone ? WW.clone() : Array.isArray(WW) ? WW.slice() : OW && "object" === typeof WW ? {
-       ...WW
-     } : null : WW.clone(iW) : null;
-     class NW {
-       static DeepCopy(WW, iW, OW, NW) {
-         let PW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const LW = function(WW) {
- ... (29 more removed lines; see GitHub link above)
+ 
+     function tC(CC, DC) {
+       return aC(CC) ? `inverseSqrt(${DC})` : `inversesqrt(${DC})`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L469-L484` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L244-L246) · [Before (L469-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L469-L484)

```diff
-   },
-   39938: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => EW,
-       g: () => NW,
-       i: () => PW,
-       m: () => LW
-     });
-     var mW = OW(38372);
-     class EW {
-       constructor(WW, iW, OW) {
-         this.gradient = WW, this.color1 = iW, this.color2 = OW
-       }
-       getColorToRef(WW) {
-         this.color2 ? mW.d.LerpToRef(this.color1, this.color2, Math.random(), WW) : WW.HJ(this.color1)
-       }
+ 
+     function FC(CC, DC, lC, oC) {
+       return aC(CC) ? `select(${oC}, ${lC}, ${DC})` : `((${DC}) ? (${lC}) : (${oC}))`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L486-L489` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L248-L250) · [Before (L486-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L486-L489)

```diff
-     class NW {
-       constructor(WW, iW) {
-         this.gradient = WW, this.color = iW
-       }
+ 
+     function JC(CC, DC, lC) {
+       return aC(CC) ? `((${DC}) - (${lC}) * floor((${DC}) / (${lC})))` : `mod(${DC}, ${lC})`
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L491-L497` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L252-L254) · [Before (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L491-L497)

```diff
-     class PW {
-       constructor(WW, iW, OW) {
-         this.gradient = WW, this.factor1 = iW, this.factor2 = OW
-       }
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
-       }
+ 
+     function OC(CC, DC, lC) {
+       return aC(CC) ? `${DC} = vec4f(${lC}, ${DC}.a);` : `${DC}.rgb = ${lC};`
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L499-L511` → after: `L256-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L256-L258) · [Before (L499-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L499-L511)

```diff
-     class LW {
-       static GetCurrentGradient(WW, iW, OW) {
-         if (iW[0].gradient > WW) return void OW(iW[0], iW[0], 1);
-         for (let EW = 0; EW < iW.length - 1; EW++) {
-           const mW = iW[EW],
-             NW = iW[EW + 1];
-           if (WW >= mW.gradient && WW <= NW.gradient) {
-             return void OW(mW, NW, (WW - mW.gradient) / (NW.gradient - mW.gradient))
-           }
-         }
-         const mW = iW.length - 1;
-         OW(iW[mW], iW[mW], 1)
-       }
+ 
+     function VC(CC, DC, lC) {
+       return aC(CC) ? `${DC} = vec4f(${DC}.rgb * (${lC}), ${DC}.a);` : `${DC}.rgb *= ${lC};`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L513-L569` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L260-L262) · [Before (L513-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L513-L569)

```diff
-   },
-   39911: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW
-     });
-     class mW {
-       static _CheckLimit(WW, iW) {
-         let OW = mW._LogLimitOutputs[WW];
-         return OW ? OW.current++ : (OW = {
-           limit: iW,
-           current: 1
-         }, mW._LogLimitOutputs[WW] = OW), OW.current <= OW.limit
-       }
-       static _GenerateLimitMessage(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const OW = mW._LogLimitOutputs[WW];
- ... (41 more removed lines; see GitHub link above)
+ 
+     function HC(CC, DC, lC) {
+       return aC(CC) ? `${DC} = vec4f(${lC}, ${DC}.w);` : `${DC}.xyz = ${lC};`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L585` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L265) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L585)

```diff
-   39940: (WW, iW, OW) => {
+   42376: (CC, DC, lC) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L644-L713` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L270-L271) · [Before (L644-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L644-L713)

```diff
-       constructor() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           EW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = WW, this.height = iW, this.radiusRange = OW, this.directionRandomizer = EW, this._tempVector = mW.q.Zero()
-       }
-       startDirectionFunction(WW, iW, OW, NW, PW) {
-         OW.position.subtractToRef(WW.getTranslation(), this._tempVector), this._tempVector.normalize(), mW.q.TransformNormalToRef(this._tempVector, PW, this._tempVector);
-         const LW = (0, EW.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let cW = Math.atan2(this._tempVector.x, this._tempVector.z);
-         cW += (0, EW.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = LW, this._tempVector.x = Math.sin(cW), this._tempVector.z = Math.cos(cW), this._tempVector.normalize(), NW ? iW.HJ(this._tempVector) : mW.q.TransformNormalFromFloatsToRef … [truncated]
-       }
-       startPositionFunction(WW, iW, OW, NW) {
-         const PW = (0, EW.RandomRange)(-this.height / 2, this.height / 2),
-           LW = (0, EW.RandomRange)(0, 2 * Math.PI),
- ... (54 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersRepository : oC.ShadersRepositoryWGSL
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L715-L716` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L273-L274) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L715-L716)

```diff
-       getEffectDefines() {
-         return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersStore : oC.ShadersStoreWGSL
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L718-L951` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/276.js#L276-L277) · [Before (L718-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/276.js#L718-L951)

```diff
-       getClassName() {
-         return "CylinderDirectedParticleEmitter"
-       }
-       serialize() {
-         const WW = super.serialize();
-         return WW.direction1 = this.direction1.wEW(), WW.direction2 = this.direction2.wEW(), WW
-       }
-       parse(WW) {
-         super.parse(WW), mW.q.FromArrayToRef(WW.direction1, 0, this.direction1), mW.q.FromArrayToRef(WW.direction2, 0, this.direction2)
-       }
-     }
-   },
-   40009: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => ZW
-     });
- ... (218 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.IncludesShadersStore : oC.IncludesShadersStoreWGSL
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   53781: (WW, iW, OW) => {
+   43395: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L6)

```diff
-       d: () => NW
+       noaDevTools: () => cC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L85` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L36) · [Before (L8-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L85)

```diff
-     var mW = OW(41628),
-       EW = OW(53788);
-     class NW {
-       constructor(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = OW, this.sEW = [], this._maxBlockCapacity = iW || 64, this._selectionContent = new mW.d(1024), this._creationFunc = WW
-       }
-       update(WW, iW, OW) {
-         EW.e._CreateBlocks(WW, iW, OW, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       xEW(WW) {
-         for (let iW = 0; iW < this.blocks.length; iW++) {
-           this.blocks[iW].addEntry(WW)
-         }
-       }
-       pD(WW) {
- ... (62 more removed lines; see GitHub link above)
+     var oC = lC(39540),
+       aC = lC(39524),
+       PC = lC(2551),
+       AC = lC(2004),
+       KC = lC(43324);
+ 
+     function LC(CC) {
+       const {
+         wc: DC
+       } = CC, lC = DC.engine, oC = {
+         width: lC.getRenderWidth(),
+         height: lC.getRenderHeight()
+       };
+       return {
+         canvas: lC.getRenderingCanvas(),
+         maxTextureSize: lC.getCaps().maxTextureSize,
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L98-L102` → after: `L40-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L40-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L40-L79) · [Before (L98-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L98-L102)

```diff
-       select(WW, iW, OW) {
-         if (EW.b.IsInFrustum(this.MEW, WW)) {
-           if (this.blocks) {
-             for (let mW = 0; mW < this.blocks.length; mW++) {
-               this.blocks[mW].select(WW, iW, OW)
+     }
+     var vC = lC(35694);
+ 
+     function bC(CC, DC) {
+       let {
+         width: vC,
+         height: bC,
+         colouring: cC
+       } = DC;
+       const hC = "normals" === cC,
+         kC = "depth" === cC;
+       return new Promise((DC => {
+         try {
+           const QC = (0, PC.e)();
+           if (QC.wc.ar) return "screenshot" !== CC || null !== cC ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void DC()) : void(0, KC.f)(LC(QC), vC, bC).finally(DC);
+           const rC = QC.wc.engine,
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L104-L113` → after: `L81-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L81-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L81-L128) · [Before (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L104-L113)

```diff
-             return
-           }
-           OW ? iW.concat(this.entries) : iW.concatWithNoDuplicate(this.entries)
-         }
-       }
-       intersects(WW, iW, OW, mW) {
-         if (EW.b.IntersectsSphere(this._minPoint, this._maxPoint, WW, iW)) {
-           if (this.blocks) {
-             for (let EW = 0; EW < this.blocks.length; EW++) {
-               this.blocks[EW].intersects(WW, iW, OW, mW)
+             if (hC) {
+               const CC = [],
+                 DC = [];
+               EC.forEach((lC => {
+                 const oC = lC.name.toLowerCase(),
+                   aC = lC.cW().boundingBox.center,
+                   PC = yC.activeCamera.position.subtract(aC).length();
+                 oC.includes("sky") || oC.includes("background") || oC.includes("environment") || PC > 1e3 ? DC.push(lC) : CC.push(lC)
+               })), cC("devtoolsNormal", QC);
+               const lC = new LC("normalMaterial", yC, "devtoolsNormal", {
+                 attributes: ["position", "normal"],
+                 uniforms: ["worldViewProjection", "world"],
+                 shaderLanguage: QC
+               });
+               cC("devtoolsWhite", QC);
+               const oC = new LC("whiteMaterial", yC, "devtoolsWhite", {
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L115-L124` → after: `L130-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L130-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L130-L221) · [Before (L115-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L115-L124)

```diff
-             return
-           }
-           mW ? OW.concat(this.entries) : OW.concatWithNoDuplicate(this.entries)
-         }
-       }
-       intersectsRay(WW, iW) {
-         if (WW.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
-           if (this.blocks) {
-             for (let OW = 0; OW < this.blocks.length; OW++) {
-               this.blocks[OW].intersectsRay(WW, iW)
+             if ((0, oC.e)(yC.meshes, !0), xC = !0, "glb" === CC && (nC = (0, aC.b)(yC.meshes)), "screenshot" === CC) {
+               let CC = `bloxd-screenshot-${iC}x${XC}-${Date.now()}.png`;
+               hC ? CC = `bloxd-screenshot-normals-${iC}x${XC}-${Date.now()}.png` : kC && (CC = `bloxd-screenshot-depth-${iC}x${XC}-${Date.now()}.png`), KC(rC, yC.activeCamera, {
+                 width: iC,
+                 height: XC
+               }, (function(lC) {
+                 wC(), fetch(lC).then((function(CC) {
+                   return CC.blob()
+                 })).then((function(lC) {
+                   (0, AC.downloadBlob)(lC, CC), DC()
+                 })).catch((function(CC) {
+                   console.error("Error processing screenshot:", CC), DC()
+                 }))
+               }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
+                 console.error("Screenshot timed out"), wC(), DC()
+               }))
+ ... (76 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L126-L128` → after: `L223-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L223-L227) · [Before (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L126-L128)

```diff
-             return
-           }
-           iW.concatWithNoDuplicate(this.entries)
+           })).catch((CC => {
+             console.error("Error downloading the scene:", CC), DC()
+           }))
+         } catch (QC) {
+           console.error("Error taking screenshot:", QC), DC()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L130-L145` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L229) · [Before (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L130-L145)

```diff
-       }
-       createInnerBlocks() {
-         NW._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
-       }
-       static _CreateBlocks(WW, iW, OW, EW, PW, LW, cW, wW) {
-         cW.blocks = new Array;
-         const tW = new mW.q((iW.x - WW.x) / 2, (iW.y - WW.y) / 2, (iW.z - WW.z) / 2);
-         for (let mW = 0; mW < 2; mW++)
-           for (let iW = 0; iW < 2; iW++)
-             for (let ZW = 0; ZW < 2; ZW++) {
-               const xW = WW.add(tW.multiplyByFloats(mW, iW, ZW)),
-                 lW = WW.add(tW.multiplyByFloats(mW + 1, iW + 1, ZW + 1)),
-                 AW = new NW(xW, lW, EW, PW + 1, LW, wW);
-               AW.addEntries(OW), cW.blocks.push(AW)
-             }
-       }
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L147-L172` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L231-L233) · [Before (L147-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L147-L172)

```diff
-   },
-   53797: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => tW
-     });
-     var mW = OW(41612),
-       EW = OW(38241),
-       NW = OW(41942),
-       PW = OW(53729),
-       LW = OW(41689),
-       cW = OW(38270),
-       wW = OW(53781);
-     class tW {
-       constructor(WW) {
-         this.name = LW.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new PW.t(EW.q.Zero(), new EW.q(1, 1, 1)), (WW = WW || cW.d.LastCreatedScene) && (this.rb = WW, this.rb.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.rb.getActiveSubMeshCandidat … [truncated]
-       }
- ... (10 more removed lines; see GitHub link above)
+     const cC = new class {
+       constructor() {
+         this.tools = vC.ALL_DEV_TOOLS
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L174-L175` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L235-L236) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L174-L175)

```diff
-       getActiveMeshCandidates() {
-         return this.rb.JEW?.select(this.rb.frustumPlanes) || this.rb._getDefaultMeshCandidates()
+       downloadScene(CC, DC) {
+         return bC(CC, DC)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L177-L181` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L238-L242) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L177-L181)

```diff
-       getActiveSubMeshCandidates(WW) {
-         if (WW._submeshesOctree && WW.useOctreeForRenderingSelection) {
-           return WW._submeshesOctree.select(this.rb.frustumPlanes)
-         }
-         return this.rb._getDefaultSubMeshCandidates(WW)
+       async setAmbientLightIntensity(CC) {
+         const {
+           Color3: DC
+         } = await Promise.all([lC.e(272), lC.e(275)]).then((() => lC(39266)));
+         (0, PC.e)().wc.YV().ambientColor = DC.FromArray([CC, CC, CC])
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L183-L188` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L244-L247) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L183-L188)

```diff
-       getIntersectingSubMeshCandidates(WW, iW) {
-         if (WW._submeshesOctree && WW.useOctreeForPicking) {
-           PW.t.TransformToRef(iW, WW.getWorldMatrix(), this._tempRay);
-           return WW._submeshesOctree.intersectsRay(this._tempRay)
-         }
-         return this.rb._getDefaultSubMeshCandidates(WW)
+       capturePhoto(CC, DC, lC) {
+         return function(CC, DC, lC, oC) {
+           return (0, KC.c)(LC(CC), DC, lC, oC)
+         }((0, PC.e)(), CC, DC, lC)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L190-L195` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L249-L250) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L190-L195)

```diff
-       getCollidingSubMeshCandidates(WW, iW) {
-         if (WW._submeshesOctree && WW.useOctreeForCollisions) {
-           const OW = iW._velocityWorldLength + Math.max(iW._radius.x, iW._radius.y, iW._radius.z);
-           return WW._submeshesOctree.intersects(iW._basePointWorld, OW)
-         }
-         return this.rb._getDefaultSubMeshCandidates(WW)
+       snapshotNextFrame() {
+         return (0, KC.g)(LC((0, PC.e)()))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L224` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L254) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L224)

```diff
-   53729: (WW, iW, OW) => {
+   43324: (CC, DC, lC) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L226` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L256) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L226)

```diff
-       b: () => nW,
+       c: () => KC,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L228-L235` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L258) · [Before (L228-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L228-L235)

```diff
-       h: () => AW,
-       i: () => lW,
-       m: () => hW,
-       n: () => JW,
-       o: () => YW,
-       q: () => TW,
-       s: () => yW,
-       t: () => ZW
+       g: () => LC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L237-L327` → after: `L260-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L260-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L260-L281) · [Before (L237-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L237-L327)

```diff
-     var mW = OW(38249),
-       EW = OW(38241),
-       NW = OW(38253),
-       PW = OW(41812),
-       LW = OW(41653),
-       cW = OW(38270),
-       wW = OW(41706);
-     const tW = {
-       internalPickerForMesh: void 0
-     };
-     class ZW {
-       constructor(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           EW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mW.e;
-         this.origin = WW, this.direction = iW, this.length = OW, this.epsilon = EW
-       }
- ... (75 more removed lines; see GitHub link above)
+     var oC = lC(2022);
+     const aC = 33177600,
+       PC = 3e4;
+     let AC = !1;
+ 
+     function KC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: KC = 1,
+         type: LC = "image/png",
+         quality: vC
+       } = oC;
+       return CC.Rc() ? AC ? Promise.reject(new Error("A screenshot is already being taken")) : (AC = !0, new Promise(((oC, bC) => {
+         let cC, hC = 2,
+           kC = null;
+         const QC = () => {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L329-L331` → after: `L283-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L283-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L283-L327) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L329-L331)

```diff
-           case "z": {
-             const WW = (this.origin.z - iW) / this.direction.z;
-             return WW > 0 ? null : new EW.q(this.origin.x + this.direction.x * -WW, this.origin.y + this.direction.y * -WW, iW)
+         };
+         cC = setTimeout((() => {
+           QC(), bC(new Error("No frame was drawn to capture"))
+         }), PC);
+         try {
+           const oC = function(CC, DC, lC) {
+             const oC = Math.max(1, CC),
+               PC = Math.max(1, DC),
+               AC = Math.min(1, lC / Math.max(oC, PC), Math.sqrt(aC / (oC * PC)));
+             return {
+               width: Math.max(1, Math.floor(oC * AC)),
+               height: Math.max(1, Math.floor(PC * AC))
+             }
+           }(DC, lC, CC.maxTextureSize);
+           CC.resize(oC.width, oC.height, KC * oC.width / Math.max(1, DC))
+         } catch (rC) {
+ ... (29 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L333-L459` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L329-L330) · [Before (L333-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L333-L459)

```diff
-           default:
-             return null
-         }
-       }
-       qEW(WW, iW, OW) {
-         let mW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           NW = arguments.length > 4 ? arguments[4] : void 0,
-           PW = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const LW = EW.l.Matrix[0];
-         return WW.getWorldMatrix().invertToRef(LW), this._tmpRay ? ZW.TransformToRef(this, LW, this._tmpRay) : this._tmpRay = ZW.Transform(this, LW), WW.intersects(this._tmpRay, iW, OW, mW, NW, PW)
-       }
-       intersectsMeshes(WW, iW, OW) {
-         OW ? OW.length = 0 : OW = [];
-         for (let mW = 0; mW < WW.length; mW++) {
-           const EW = this.qEW(WW[mW], iW);
-           EW.hit && OW.push(EW)
- ... (111 more removed lines; see GitHub link above)
+         }))
+       }))) : Promise.reject(new Error("Screenshots need a game to be running"))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L462-L476` → after: `L333-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L333-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L333-L342) · [Before (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L462-L476)

```diff
-     function bW(WW, iW, OW, mW, NW) {
-       if (!LW.b) return WW;
-       const PW = WW.VA();
-       if (!NW && !(NW = WW.activeCamera) && !(NW = WW.cameraToUseForPointers)) throw new Error("Active camera not set");
-       const cW = NW.viewport,
-         wW = PW.getRenderHeight(),
-         {
-           x: tW,
-           y: ZW,
-           width: xW,
-           height: lW
-         } = cW.toGlobal(PW.getRenderWidth(), wW),
-         AW = EW.d.Identity(),
-         bW = 1 / PW.getHardwareScalingLevel();
-       return iW = iW * bW - tW, OW = OW * bW - (wW - ZW - lW), mW.update(iW, OW, xW, lW, AW, AW, NW.getProjectionMatrix()), WW
+     function LC(CC) {
+       return CC.Rc() ? new Promise(((DC, lC) => {
+         let oC;
+         const aC = CC.onFrameDrawn((() => {
+           aC(), clearTimeout(oC), createImageBitmap(CC.canvas).then(DC, lC)
+         }));
+         oC = setTimeout((() => {
+           aC(), lC(new Error("No frame was drawn to take"))
+         }), PC)
+       })) : Promise.reject(new Error("No game is drawing"))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L478-L480` → after: `L344-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L344-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L344-L350) · [Before (L478-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L478-L480)

```diff
- 
-     function jW(WW, iW, OW, mW, EW, NW, PW, LW) {
-       return UW(WW, OW, mW, iW(mW, OW.enableDistantPicking), EW, NW, PW, LW)
+     async function vC(CC, DC, lC) {
+       try {
+         const aC = await KC(CC, DC, lC);
+         (0, oC.d)(aC.blob, `bloxd-screenshot-${aC.width}x${aC.height}-${Date.now()}.png`)
+       } catch (aC) {
+         console.error("Error taking screenshot:", aC)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L483-L485` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L363-L367) · [Before (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L483-L485)

```diff
-     function UW(WW, iW, OW, mW, EW, NW, PW, LW) {
-       const cW = iW.intersects(mW, EW, PW, NW, OW, LW);
-       return cW && cW.hit ? !EW && null != WW && cW.distance >= WW.distance ? null : cW : null
+     function AC(CC, DC) {
+       const lC = CC;
+       lC._noaFaceGroups = null !== DC && void 0 !== DC ? DC : null, lC._noaFaceEpoch = -1, lC._noaFaceMask = -1, lC._noaFaceCount = -1, lC._noaFaceMaterial = null;
+       const oC = CC.PU;
+       oC && 1 === oC.length && (oC[0].indexStart = 0, oC[0].indexCount = CC.getTotalIndices())
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L489` → after: `L371-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L371-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L371-L377) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L489)

```diff
-       return "InstancedLinesMesh" === WW || "LinesMesh" === WW ? iW.intersectionThreshold : 0
+       if (DC) {
+         PC++;
+         for (const DC of CC) {
+           const CC = DC._noaFaceGroups;
+           CC && AC(DC, CC)
+         }
+       } else PC = Math.max(0, PC - 1)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L492-L501` → after: `L380-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L380-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L380-L386) · [Before (L492-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L492-L501)

```diff
-     function sW(WW) {
-       const iW = WW.getClassName();
-       if ("GreasedLineMesh" === iW) return {
-         rawBoundingInfo: null,
-         intersectionThreshold: 0
-       };
-       const OW = WW.rawBoundingInfo;
-       return {
-         rawBoundingInfo: OW,
-         intersectionThreshold: OW ? kW(iW, WW) : 0
+     function LC(CC, DC, lC) {
+       let aC = -1,
+         PC = 0;
+       for (let AC = 0; AC < oC.e; AC++) {
+         const lC = CC[AC],
+           KC = CC[AC + 1];
+         KC > lC && DC & 1 << oC.d[AC] && (aC < 0 && (aC = lC), PC = KC)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L504-L548` → after: `L390-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L390-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L390-L392) · [Before (L504-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L504-L548)

```diff
- 
-     function MW(WW, iW, OW, mW, EW) {
-       const NW = WW(OW, iW.enableDistantPicking);
-       return NW.intersectsSphere(mW.HEW, EW) && NW.intersectsBox(mW.boundingBox, EW) ? NW : null
-     }
- 
-     function KW(WW, iW, OW, mW, NW, PW) {
-       let cW = null;
-       const wW = !!(WW.activeCameras && WW.activeCameras.length > 1 && WW.cameraToUseForPointers !== WW.activeCamera),
-         ZW = WW.cameraToUseForPointers || WW.activeCamera,
-         xW = tW.internalPickerForMesh || jW,
-         lW = xW === jW;
-       for (let LW = 0; LW < WW.meshes.length; LW++) {
-         const tW = WW.meshes[LW];
-         if (OW) {
-           if (!OW(tW, -1)) continue
- ... (29 more removed lines; see GitHub link above)
+     class vC {
+       constructor(CC, DC) {
+         this.kc = CC, this.engine = DC, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L550-L584` → after: `L394-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L394-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L394-L431) · [Before (L550-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L550-L584)

```diff
-       return cW || new LW.b
-     }
- 
-     function SW(WW, iW, OW, mW) {
-       if (!LW.b) return null;
-       const NW = [],
-         PW = !!(WW.activeCameras && WW.activeCameras.length > 1 && WW.cameraToUseForPointers !== WW.activeCamera),
-         cW = WW.cameraToUseForPointers || WW.activeCamera,
-         wW = tW.internalPickerForMesh || jW,
-         ZW = wW === jW;
-       for (let LW = 0; LW < WW.meshes.length; LW++) {
-         const tW = WW.meshes[LW];
-         if (OW) {
-           if (!OW(tW, -1)) continue
-         } else if (!tW.isEnabled() || !tW.isVisible || !tW.Fb) continue;
-         const xW = PW && tW.isWorldMatrixCameraDependent(),
- ... (19 more removed lines; see GitHub link above)
+       apply(CC, DC) {
+         if (!DC) return;
+         const lC = DC.getProjectionMatrix().m,
+           AC = 0 === PC && 0 === lC[15],
+           KC = DC.globalPosition,
+           {
+             engine: vC
+           } = this,
+           bC = AC ? (0, aC.d)(lC, vC.getRenderWidth(), vC.getRenderHeight()) : 0;
+         KC.x === this.eyeX && KC.y === this.eyeY && KC.z === this.eyeZ && bC === this.focalPx && AC === this.culling || (this.epoch++, this.eyeX = KC.x, this.eyeY = KC.y, this.eyeZ = KC.z, this.focalPx = bC, this.culling = AC);
+         const {
+           epoch: cC,
+           range: hC
+         } = this, kC = this.kc / 2, QC = kC * Math.sqrt(3), rC = CC.data, yC = CC.length;
+         let iC = 0;
+         for (let PC = 0; PC < yC; PC++) {
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L587-L589` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L434) · [Before (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L587-L589)

```diff
-         } else {
-           const WW = wW(null, iW, tW, lW, !1, !1, mW);
-           WW && NW.push(WW)
+           DC && 0 === CC._noaFaceCount || (rC[iC++] = CC)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L611-L612` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L449-L450) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L611-L612)

```diff
-     function JW(WW, iW, OW, mW, EW, NW) {
-       return SW(WW, (mW => xW(WW, iW, OW, mW, EW || null)), mW, NW)
+     function AC(CC, DC) {
+       CC._data = DC
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L615-L616` → after: `L453-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L453-L455) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L615-L616)

```diff
-     function hW(WW, iW, OW, mW) {
-       return SW(WW, (OW => (WW._pickWithRayInverseMatrix || (WW._pickWithRayInverseMatrix = EW.d.Identity()), OW.invertToRef(WW._pickWithRayInverseMatrix), WW._cachedRayForTransform || (WW._cachedRayForTransform = ZW.Zero()), ZW.TransformToRef(iW, WW._pickWithRayInverseMatrix, WW … [truncated]
+     function KC(CC) {
+       var DC, lC;
+       (null !== (DC = null === (lC = CC.getBuffer()) || void 0 === lC ? void 0 : lC.mc) && void 0 !== DC ? DC : 0) > 0 && (oC.add(CC), 0 === aC ? AC(CC, null) : PC.add(CC))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L619-L627` → after: `L458-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L458-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L458-L478) · [Before (L619-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L619-L627)

```diff
-     function HW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
-         mW = arguments.length > 3 ? arguments[3] : void 0,
-         NW = arguments.length > 4 ? arguments[4] : void 0;
-       mW || (mW = WW.getWorldMatrix()), iW.length = OW, NW ? iW.origin.HJ(NW) : iW.origin.HJ(WW.position);
-       const PW = EW.l.fA[2];
-       PW.set(0, 0, WW._scene.useRightHandedSystem ? -1 : 1);
-       const LW = EW.l.fA[3];
-       return EW.q.TransformNormalToRef(PW, mW, LW), EW.q.NormalizeToRef(LW, iW.direction), iW
+     function LC(CC) {
+       aC++;
+       for (const lC of function(CC) {
+           const DC = new Set;
+           for (const aC of CC) {
+             const CC = aC.geometry;
+             for (const aC of Object.values(null !== (lC = null === CC || void 0 === CC ? void 0 : CC.getVertexBuffers()) && void 0 !== lC ? lC : {})) {
+               var lC;
+               const CC = aC.getWrapperBuffer();
+               oC.has(CC) && DC.add(CC)
+             }
+           }
+           return DC
+         }(CC)) lC.getData() || vC(lC), PC.add(lC);
+       let DC = !0;
+       return () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L630-L640` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L481-L486) · [Before (L630-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L630-L640)

```diff
-     function nW(WW, iW) {
-       iW && (iW.prototype.getForwardRay = function() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
-           iW = arguments.length > 1 ? arguments[1] : void 0,
-           OW = arguments.length > 2 ? arguments[2] : void 0;
-         return HW(this, new ZW(EW.q.Zero(), EW.q.Zero(), WW), WW, iW, OW)
-       }, iW.prototype.getForwardRayToRef = function(WW) {
-         return HW(this, WW, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
-       }), WW && (wW.b._IsPickingAvailable = !0, WW.prototype.createPickingRay = function(WW, iW, OW, mW) {
-         return xW(this, WW, iW, OW, mW, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
-       })
+     function vC(CC) {
+       const DC = CC.getBuffer();
+       if (!DC || !(DC.mc > 0)) return;
+       const lC = CC._engine,
+         oC = new Uint8Array(DC.mc);
+       lC.bindArrayBuffer(DC), lC._gl.getBufferSubData(lC._gl.ARRAY_BUFFER, 0, oC), lC._resetVertexBufferBinding(), AC(CC, oC)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L673` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L489) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L673)

```diff
-   53738: (WW, iW, OW) => {
+   39537: (CC, DC, lC) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L675` → after: `L491-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L491-L497) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L675)

```diff
-       d: () => tW
+       d: () => AC,
+       e: () => PC,
+       g: () => LC,
+       i: () => oC,
+       k: () => KC,
+       l: () => aC,
+       o: () => vC
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L677-L904` → after: `L499-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L499-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L499-L514) · [Before (L677-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L677-L904)

```diff
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(38241),
-       PW = OW(41773),
-       LW = OW(53745),
-       cW = OW(41732),
-       wW = OW(38299);
-     let tW = (() => {
-         var WW;
-         let iW, OW, cW, wW, tW, ZW, xW, lW, AW = LW.e,
-           bW = [],
-           jW = [],
-           UW = [],
-           kW = [],
-           sW = [],
-           MW = [],
- ... (212 more removed lines; see GitHub link above)
+     const oC = 6,
+       aC = [0, 2, 4, 1, 3, 5, 0, 2],
+       PC = 6,
+       AC = [1, 0, 3, 2, 5, 4];
+     for (let bC = PC; bC < aC.length; bC++)
+       if (aC[bC] !== aC[bC - PC]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
+     const KC = aC.length + 1,
+       LC = (() => {
+         const CC = [];
+         for (let DC = 0; DC < PC; DC++) CC[aC[DC]] = DC;
+         return CC
+       })();
+ 
+     function vC(CC) {
+       return !!CC && CC.backFaceCulling && (0 === CC.transparencyMode || 1 === CC.transparencyMode)
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L906` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L516) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L906)

```diff
-   39938: (WW, iW, OW) => {
+   39547: (CC, DC, lC) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L909` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L519) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L909)

```diff
-       g: () => NW,
+       f: () => LC,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L913-L920` → after: `L524-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L524-L531) · [Before (L913-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L913-L920)

```diff
-     var mW = OW(38372);
-     class EW {
-       constructor(WW, iW, OW) {
-         this.gradient = WW, this.color1 = iW, this.color2 = OW
-       }
-       getColorToRef(WW) {
-         this.color2 ? mW.d.LerpToRef(this.color1, this.color2, Math.random(), WW) : WW.HJ(this.color1)
-       }
+     var oC = lC(39537);
+     const aC = 1 / 16,
+       PC = 1 / 64,
+       AC = 2048;
+     oC.i;
+ 
+     function KC(CC, DC, lC) {
+       return Math.min(Math.abs(CC[0] * DC), Math.abs(CC[5] * lC)) / 2
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L922-L925` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L533-L535) · [Before (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L922-L925)

```diff
-     class NW {
-       constructor(WW, iW) {
-         this.gradient = WW, this.color = iW
-       }
+ 
+     function LC(CC, DC) {
+       return aC + PC * CC * CC / DC
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L927-L933` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L537-L540) · [Before (L927-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L927-L933)

```diff
-     class PW {
-       constructor(WW, iW, OW) {
-         this.gradient = WW, this.factor1 = iW, this.factor2 = OW
-       }
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
-       }
+ 
+     function vC(CC, DC, lC, aC, PC) {
+       const AC = oC.k;
+       return bC(CC[AC], CC[AC + 1], CC[AC + 2], CC[AC + 3], CC[AC + 4], CC[AC + 5], DC, lC, aC, PC)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L935-L942` → after: `L542-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L542-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L542-L557) · [Before (L935-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L935-L942)

```diff
-     class LW {
-       static GetCurrentGradient(WW, iW, OW) {
-         if (iW[0].gradient > WW) return void OW(iW[0], iW[0], 1);
-         for (let EW = 0; EW < iW.length - 1; EW++) {
-           const mW = iW[EW],
-             NW = iW[EW + 1];
-           if (WW >= mW.gradient && WW <= NW.gradient) {
-             return void OW(mW, NW, (WW - mW.gradient) / (NW.gradient - mW.gradient))
+ 
+     function bC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
+       return (AC <= CC - vC ? 0 : 1) | (AC >= DC + vC ? 0 : 2) | (KC <= lC - vC ? 0 : 4) | (KC >= oC + vC ? 0 : 8) | (LC <= aC - vC ? 0 : 16) | (LC >= PC + vC ? 0 : 32)
+     }
+     const cC = (() => {
+         const CC = [];
+         for (let DC = 0; DC < oC.l.length; DC++) {
+           let lC = 0;
+           for (let aC = DC + 1; aC <= oC.l.length; aC++) {
+             const PC = 1 << oC.l[aC - 1];
+             if (lC & PC) break;
+             lC |= PC, CC.push({
+               start: DC,
+               end: aC,
+               yD: lC
+             })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L945-L4256` → after: `L560-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L560-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L560-L566) · [Before (L945-L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L945-L4256)

```diff
-         const mW = iW.length - 1;
-         OW(iW[mW], iW[mW], 1)
-       }
-     }
-   },
-   39940: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(38241),
-       EW = OW(38285),
-       NW = OW(39908);
-     class PW {
-       constructor() {
-         this.direction1 = new mW.q(0, 1, 0), this.direction2 = new mW.q(0, 1, 0), this.minEmitBox = new mW.q(-.5, -.5, -.5), this.maxEmitBox = new mW.q(.5, .5, .5)
-       }
- ... (3296 more removed lines; see GitHub link above)
+         return CC
+       })(),
+       hC = [];
+ 
+     function kC(CC, DC) {
+       const lC = oC.g[DC];
+       return CC[lC + 1] - CC[lC]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4259-L4267` → after: `L569-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L569-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/277.js#L569-L603) · [Before (L4259-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/277.js#L4259-L4267)

```diff
-     function kW(WW) {
-       switch (WW) {
-         case wW.e.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case wW.e.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
-       }
+     function QC(CC, DC, lC) {
+       let aC = 0;
+       for (let AC = 0; AC < oC.i; AC++) kC(CC, AC) > 0 && (aC |= 1 << AC);
+       if (0 === (DC &= aC)) return 0;
+       if (DC === aC) return lC[0] = 0, lC[1] = CC[oC.e], 1;
+       let PC = null,
+         KC = 1 / 0;
+       for (const vC of function(CC) {
+           let DC = hC[CC];
+           if (DC) return DC;
+           const lC = new Map,
+             oC = (CC, DC) => {
+               const oC = 4 * CC + DC.length / 2;
+               lC.has(oC) || lC.set(oC, {
+                 yD: CC,
+                 windows: DC
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278];
+ export const ids = [278, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   42573: (WW, iW, OW) => {
+   42796: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L6-L7)

```diff
-       e: () => PW,
-       g: () => tW,
+       d: () => bC,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L10-L27` → after: `L9-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L9-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L9-L95) · [Before (L10-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L10-L27)

```diff
-     var mW, EW = OW(38285),
-       NW = OW(38241);
-     ! function(WW) {
-       WW[WW.CW = 0] = "CW", WW[WW.CCW = 1] = "CCW"
-     }(mW || (mW = {}));
-     class PW {
-       static Interpolate(WW, iW, OW, mW, EW) {
-         if (0 === WW) return 0;
-         const NW = 1 - 3 * mW + 3 * iW,
-           PW = 3 * mW - 6 * iW,
-           LW = 3 * iW;
-         let cW = WW;
-         for (let wW = 0; wW < 5; wW++) {
-           const iW = cW * cW;
-           cW -= (NW * (iW * cW) + PW * iW + LW * cW - WW) * (1 / (3 * NW * iW + 2 * PW * cW + LW)), cW = Math.min(1, Math.max(0, cW))
-         }
- ... (2 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39144),
+       AC = lC(39268),
+       KC = lC(42801),
+       LC = lC(42763),
+       vC = lC(39182);
+     let bC = (() => {
+         var CC;
+         let DC, lC, LC = KC.e,
+           vC = [],
+           bC = [],
+           cC = [],
+           hC = [];
+         return CC = class extends LC {
+           constructor(CC, DC, lC, aC) {
+ ... (71 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L30-L31` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L104-L107) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L30-L31)

```diff
-       constructor(WW) {
-         this._radians = WW, this._radians < 0 && (this._radians += 2 * Math.PI)
+       static GetPlanes(CC) {
+         const DC = [];
+         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
+         return aC.GetPlanesToRef(CC, DC), DC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L33-L34` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L109-L111) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L33-L34)

```diff
-       degrees() {
-         return 180 * this._radians / Math.PI
+       static GetNearPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L36-L37` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L113-L115) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L36-L37)

```diff
-       radians() {
-         return this._radians
+       static GetFarPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L39-L42` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L117-L119) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L39-L42)

```diff
-       static BetweenTwoPoints(WW, iW) {
-         const OW = iW.subtract(WW),
-           mW = Math.atan2(OW.y, OW.x);
-         return new LW(mW)
+       static GetLeftPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L44-L51` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L121-L123) · [Before (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L44-L51)

```diff
-       static BetweenTwoVectors(WW, iW) {
-         let OW = WW.lengthSquared() * iW.lengthSquared();
-         if (0 === OW) return new LW(Math.PI / 2);
-         OW = Math.sqrt(OW);
-         let mW = WW.dot(iW) / OW;
-         mW = (0, EW.Clamp)(mW, -1, 1);
-         const NW = Math.acos(mW);
-         return new LW(NW)
+       static GetRightPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L53-L54` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L125-L127) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L53-L54)

```diff
-       static FromRadians(WW) {
-         return new LW(WW)
+       static GetTopPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L56-L57` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L129-L131) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L56-L57)

```diff
-       static FromDegrees(WW) {
-         return new LW(WW * Math.PI / 180)
+       static GetBottomPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L59-L71` → after: `L133-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L133-L139) · [Before (L59-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L59-L71)

```diff
-     }
-     class cW {
-       constructor(WW, iW, OW) {
-         this.startPoint = WW, this.midPoint = iW, this.endPoint = OW;
-         const mW = Math.pow(iW.x, 2) + Math.pow(iW.y, 2),
-           EW = (Math.pow(WW.x, 2) + Math.pow(WW.y, 2) - mW) / 2,
-           PW = (mW - Math.pow(OW.x, 2) - Math.pow(OW.y, 2)) / 2,
-           cW = (WW.x - iW.x) * (iW.y - OW.y) - (iW.x - OW.x) * (WW.y - iW.y);
-         this.centerPoint = new NW.m((EW * (iW.y - OW.y) - PW * (WW.y - iW.y)) / cW, ((WW.x - iW.x) * PW - (iW.x - OW.x) * EW) / cW), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = LW.BetweenTwoPoints(this.centerPoint, this.startPoint);
-         const wW = this.startAngle.degrees();
-         let tW = LW.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
-           ZW = LW.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
-         tW - wW > 180 && (tW -= 360), tW - wW < -180 && (tW += 360), ZW - tW > 180 && (ZW -= 360), ZW - tW < -180 && (ZW += 360), this.orientation = tW - wW < 0 ? 0 : 1, this.angle = LW.FromDegrees(0 === this.orientation ? wW - ZW : ZW - wW)
+       static GetPlanesToRef(CC, DC) {
+         aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
+       }
+       static IsPointInFrustum(CC, DC) {
+         for (let lC = 0; lC < 6; lC++)
+           if (DC[lC].dotCoordinate(CC) < 0) return !1;
+         return !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L75-L149` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L149-L150) · [Before (L75-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L75-L149)

```diff
-       constructor(WW, iW) {
-         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new NW.m(WW, iW))
-       }
-       addLineTo(WW, iW) {
-         if (this.closed) return this;
-         const OW = new NW.m(WW, iW),
-           mW = this._points[this._points.length - 1];
-         return this._points.push(OW), this._length += OW.subtract(mW).length(), this
-       }
-       addArcTo(WW, iW, OW, mW) {
-         let EW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
-         if (this.closed) return this;
-         const PW = this._points[this._points.length - 1],
-           LW = new NW.m(WW, iW),
-           wW = new NW.m(OW, mW),
-           tW = new cW(PW, LW, wW);
- ... (59 more removed lines; see GitHub link above)
+       constructor(CC, DC, lC, aC) {
+         this.normal = new oC.k(CC, DC, lC), this.d = aC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L151-L152` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L152-L153) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L151-L152)

```diff
-       close() {
-         return this.closed = !0, this
+       OaC() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L154-L160` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L155-L156) · [Before (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L154-L160)

```diff
-       length() {
-         let WW = this._length;
-         if (this.closed) {
-           const iW = this._points[this._points.length - 1];
-           WW += this._points[0].subtract(iW).length()
-         }
-         return WW
+       clone() {
+         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L162-L166` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L158-L159) · [Before (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L162-L166)

```diff
-       area() {
-         const WW = this._points.length;
-         let iW = 0;
-         for (let OW = WW - 1, mW = 0; mW < WW; OW = mW++) iW += this._points[OW].x * this._points[mW].y - this._points[mW].x * this._points[OW].y;
-         return .5 * iW
+       getClassName() {
+         return "Plane"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L168-L169` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L161-L163) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L168-L169)

```diff
-       getPoints() {
-         return this._points
+       getHashCode() {
+         let CC = this.normal.getHashCode();
+         return CC = 397 * CC ^ this.d, CC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L171-L173` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L165-L166) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L171-L173)

```diff
-       getPointAtLengthPosition(WW) {
-         if (WW < 0 || WW > 1) return NW.m.Zero();
-         const iW = WW * this.length();
+       normalize() {
+         const CC = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L175-L187` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L168) · [Before (L175-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L175-L187)

```diff
-         for (let mW = 0; mW < this._points.length; mW++) {
-           const WW = (mW + 1) % this._points.length,
-             EW = this._points[mW],
-             PW = this._points[WW].subtract(EW),
-             LW = PW.length() + OW;
-           if (iW >= OW && iW <= LW) {
-             const WW = PW.normalize(),
-               mW = iW - OW;
-             return new NW.m(EW.x + WW.x * mW, EW.y + WW.y * mW)
-           }
-           OW = LW
-         }
-         return NW.m.Zero()
+         return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L189-L190` → after: `L170-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L170-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L170-L182) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L189-L190)

```diff
-       static StartingAt(WW, iW) {
-         return new wW(WW, iW)
+       transform(CC) {
+         const DC = aC._TmpMatrix;
+         CC.invertToRef(DC);
+         const lC = DC.m,
+           oC = this.normal.x,
+           PC = this.normal.y,
+           AC = this.normal.z,
+           KC = this.d,
+           LC = oC * lC[0] + PC * lC[1] + AC * lC[2] + KC * lC[3],
+           vC = oC * lC[4] + PC * lC[5] + AC * lC[6] + KC * lC[7],
+           bC = oC * lC[8] + PC * lC[9] + AC * lC[10] + KC * lC[11],
+           cC = oC * lC[12] + PC * lC[13] + AC * lC[14] + KC * lC[15];
+         return new aC(LC, vC, bC, cC)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L192-L271` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L184-L185) · [Before (L192-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L192-L271)

```diff
-     }
-     class tW {
-       static CreateQuadraticBezier(WW, iW, OW, mW) {
-         mW = mW > 2 ? mW : 3;
-         const EW = [],
-           PW = (WW, iW, OW, mW) => (1 - WW) * (1 - WW) * iW + 2 * WW * (1 - WW) * OW + WW * WW * mW;
-         for (let LW = 0; LW <= mW; LW++) EW.push(new NW.q(PW(LW / mW, WW.x, iW.x, OW.x), PW(LW / mW, WW.y, iW.y, OW.y), PW(LW / mW, WW.z, iW.z, OW.z)));
-         return new tW(EW)
-       }
-       static CreateCubicBezier(WW, iW, OW, mW, EW) {
-         EW = EW > 3 ? EW : 4;
-         const PW = [],
-           LW = (WW, iW, OW, mW, EW) => (1 - WW) * (1 - WW) * (1 - WW) * iW + 3 * WW * (1 - WW) * (1 - WW) * OW + 3 * WW * WW * (1 - WW) * mW + WW * WW * WW * EW;
-         for (let cW = 0; cW <= EW; cW++) PW.push(new NW.q(LW(cW / EW, WW.x, iW.x, OW.x, mW.x), LW(cW / EW, WW.y, iW.y, OW.y, mW.y), LW(cW / EW, WW.z, iW.z, OW.z, mW.z)));
-         return new tW(PW)
-       }
- ... (64 more removed lines; see GitHub link above)
+       dotCoordinate(CC) {
+         return this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z + this.d
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L273-L274` → after: `L187-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L187-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L187-L199) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L273-L274)

```diff
-       constructor(WW) {
-         this._length = 0, this._points = WW, this._length = this._computeLength(WW)
+       copyFromPoints(CC, DC, lC) {
+         const oC = DC.x - CC.x,
+           aC = DC.y - CC.y,
+           PC = DC.z - CC.z,
+           AC = lC.x - CC.x,
+           KC = lC.y - CC.y,
+           LC = lC.z - CC.z,
+           vC = aC * LC - PC * KC,
+           bC = PC * AC - oC * LC,
+           cC = oC * KC - aC * AC,
+           hC = Math.sqrt(vC * vC + bC * bC + cC * cC);
+         let kC;
+         return kC = 0 !== hC ? 1 / hC : 0, this.normal.x = vC * kC, this.normal.y = bC * kC, this.normal.z = cC * kC, this.d = -(this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z), this
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L276-L277` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L201-L202) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L276-L277)

```diff
-       getPoints() {
-         return this._points
+       isFrontFacingTo(CC, DC) {
+         return oC.k.Dot(this.normal, CC) <= DC
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L279-L280` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L204-L205) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L279-L280)

```diff
-       length() {
-         return this._length
+       signedDistanceTo(CC) {
+         return oC.k.Dot(CC, this.normal) + this.d
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L282-L287` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L207-L208) · [Before (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L282-L287)

```diff
-       continue (WW) {
-         const iW = this._points[this._points.length - 1],
-           OW = this._points.slice(),
-           mW = WW.getPoints();
-         for (let EW = 1; EW < mW.length; EW++) OW.push(mW[EW].subtract(mW[0]).add(iW));
-         return new tW(OW)
+       static FromArray(CC) {
+         return new aC(CC[0], CC[1], CC[2], CC[3])
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L289-L292` → after: `L210-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L210-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L210-L223) · [Before (L289-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L289-L292)

```diff
-       _computeLength(WW) {
-         let iW = 0;
-         for (let OW = 1; OW < WW.length; OW++) iW += WW[OW].subtract(WW[OW - 1]).length();
-         return iW
+       static FromPoints(CC, DC, lC) {
+         const oC = new aC(0, 0, 0, 0);
+         return oC.copyFromPoints(CC, DC, lC), oC
+       }
+       static FromPositionAndNormal(CC, DC) {
+         const lC = new aC(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(CC, DC, lC)
+       }
+       static FromPositionAndNormalToRef(CC, DC, lC) {
+         return lC.normal.mF(DC), lC.normal.normalize(), lC.d = -CC.dot(lC.normal), lC
+       }
+       static SignedDistanceToPlaneFromPositionAndNormal(CC, DC, lC) {
+         const aC = -(DC.x * CC.x + DC.y * CC.y + DC.z * CC.z);
+         return oC.k.Dot(lC, DC) + aC
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L296` → after: `L228-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L228-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L228-L247) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L296)

```diff
-   39908: (WW, iW, OW) => {
+   40182: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+     });
+     class oC {
+       constructor(CC, DC, lC, oC) {
+         this.x = CC, this.y = DC, this.width = lC, this.height = oC
+       }
+       toGlobal(CC, DC) {
+         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
+       }
+       toGlobalToRef(CC, DC, lC) {
+         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
+       }
+       clone() {
+         return new oC(this.x, this.y, this.width, this.height)
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L300` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L251) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L300)

```diff
-     var mW = OW(39911);
+     var oC = lC(40814);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L333` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L284) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L333)

```diff
-             mW.b.Warn(cW.message)
+             oC.c.Warn(LC.message)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L339` → after: `L290-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L290-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L290-L301) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L339)

```diff
-   39911: (WW, iW, OW) => {
+   40003: (CC, DC, lC) => {
+     function oC() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
+         const DC = 16 * Math.random() | 0;
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
+       }))
+     }
+     lC.d(DC, {
+       e: () => oC
+     })
+   },
+   40814: (CC, DC, lC) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L341` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L303) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L341)

```diff
-       b: () => mW
+       c: () => oC
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L362` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L324) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L362)

```diff
-         const iW = WW => WW < 10 ? "0" + WW : "" + WW,
+         const DC = CC => CC < 10 ? "0" + CC : "" + CC,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L377` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/278.js#L339) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/278.js#L377)

```diff
-         const cW = `<div style='color:${PW.color}'>${NW}</div><br>`;
+         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L90)

```diff
-   40014: (WW, iW, OW) => {
-     var mW = {
-       "./cape_cow_cream.png": 29007,
-       "./cape_cow_normal.png": 29012,
-       "./cape_creator_level1.png": 29015,
-       "./cape_creator_level2.png": 29018,
-       "./cape_creator_level3.png": 29022,
-       "./cape_none.png": 29027,
-       "./cape_pig.png": 29034,
-       "./cape_sheep.png": 29041,
-       "./cape_super.png": 29044,
-       "./cape_super_inverted.png": 29053,
-       "./cape_youtuber.png": 29057
-     };
- 
-     function EW(WW) {
- ... (71 more removed lines; see GitHub link above)
+   39847: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L92-L94` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L6) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L92-L94)

```diff
-       e: () => mW,
-       f: () => EW,
-       j: () => NW
+       c: () => aC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L97-L137` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L10-L13) · [Before (L97-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L97-L137)

```diff
-       constructor() {
-         this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           clip: void 0
-         }, this.Sj = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
-       }
-       step(WW) {
-         var iW;
-         const {
-           feet: OW,
-           heading: mW,
-           tuning: PW
-         } = WW, LW = Math.min(Math.max(WW.dt, 0), .1), {
- ... (25 more removed lines; see GitHub link above)
+       static GetPlanes(CC) {
+         const DC = [];
+         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
+         return aC.GetPlanesToRef(CC, DC), DC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L139-L140` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L15-L17) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L139-L140)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
+       static GetNearPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L142-L143` → after: `L19-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L19-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L19-L45) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L142-L143)

```diff
-       bO(WW) {
-         return "perched" === WW ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       static GetFarPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
+       }
+       static GetLeftPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
+       }
+       static GetRightPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
+       }
+       static GetTopPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L156` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L49) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L156)

```diff
-   40345: (WW, iW, OW) => {
+   39854: (CC, DC, lC) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L160-L168` → after: `L53-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L53-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L53-L130) · [Before (L160-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L160-L168)

```diff
-     var mW = OW(38235),
-       EW = OW(39045);
- 
-     function NW(WW, iW) {
-       var OW;
-       WW.blendMode = iW.blendMode, WW.minLifeTime = iW.minLifeTime, WW.maxLifeTime = iW.maxLifeTime, WW.minSize = iW.minSize, WW.maxSize = iW.maxSize, WW.minEmitPower = iW.minEmitPower, WW.maxEmitPower = iW.maxEmitPower;
-       const NW = null !== (OW = iW.gravity) && void 0 !== OW ? OW : [0, 0, 0];
-       WW.gravity = new mW.fA(NW[0], NW[1], NW[2]);
-       for (const mW of iW.colorGradients) WW.addColorGradient(mW.timeFraction, (0, EW.k)(mW.minColor), mW.maxColor ? (0, EW.k)(mW.maxColor) : void 0)
+     var oC = lC(39144);
+     class aC {
+       constructor(CC, DC, lC, aC) {
+         this.normal = new oC.k(CC, DC, lC), this.d = aC
+       }
+       OaC() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let CC = this.normal.getHashCode();
+ ... (62 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L171` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L134) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L171)

```diff
-   39965: (WW, iW, OW) => {
+   40806: (CC, DC, lC) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L173-L178` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L136) · [Before (L173-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L173-L178)

```diff
-       d: () => MW,
-       h: () => YW,
-       j: () => SW,
-       n: () => TW,
-       q: () => JW,
-       s: () => sW
+       c: () => PC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L180-L236` → after: `L138-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L138-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L138-L169) · [Before (L180-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L180-L236)

```diff
-     var mW = OW(327),
-       EW = OW(39976),
-       NW = OW(3827),
-       PW = OW(3831),
-       LW = OW(39967),
-       cW = OW(39972),
-       wW = OW(25),
-       tW = OW(109),
-       ZW = OW(3941),
-       xW = OW(100),
-       lW = OW(131),
-       AW = OW(39),
-       bW = OW(299),
-       jW = OW(4816),
-       UW = OW(119);
-     const kW = {
- ... (41 more removed lines; see GitHub link above)
+     var oC = lC(40814);
+     const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
+       ...CC
+     } : null : CC.clone(DC) : null;
+     class PC {
+       static DeepCopy(CC, DC, lC, PC) {
+         let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const KC = function(CC) {
+           const DC = [];
+           do {
+             const lC = Object.getOwnPropertyNames(CC);
+             for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
+           } while (CC = Object.getPrototypeOf(CC));
+           return DC
+         }(CC);
+         for (const vC of KC) {
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L238-L241` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L171) · [Before (L238-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L238-L241)

```diff
-             const WW = (0, EW.d)(jW);
-             (0, xW.setWebGpuFallbackReason)(WW ? kW[WW] : tW);
-             const iW = null === jW || void 0 === jW ? void 0 : jW.fallbackReason;
-             return "string" === typeof iW ? (console.warn(`Lite could not start, falling back to WebGL: ${String(jW)}`), iW) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", jW), "it failed to start (see the console)")
+             oC.c.Warn(LC.message)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L243-L254` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L173) · [Before (L243-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L243-L254)

```diff
-         }(WW, iW, "setting" === OW.source, OW.choice);
-         if ("lite" === OW.choice && AW.i.setItem(UW.p, "string" === typeof LW), "string" !== typeof LW) return wW.d.followGameGpu((0, lW.f)()), (0, xW.setWebGpuFallbackReason)("none"), (0, PW.o)(OW), (0, NW.E)(LW), {
-           lite: LW
-         };
-         tW = (0, PW.b)(OW.choice, [LW]), WW.replaceWith(WW.cloneNode(!1))
-       } else "lite" === OW.requested ? (0, xW.setWebGpuFallbackReason)("load_failed") : "default" === OW.source && iW.webGpuDefaultOffReason ? (0, xW.setWebGpuFallbackReason)(iW.webGpuDefaultOffReason) : (0, xW.setWebGpuFallbackReason)("not_requested");
-       return (0, PW.o)({
-         ...OW,
-         choice: "webgl2",
-         fallbackReason: tW
-       }), wW.d.followGameGpu(null), {
-         lite: null
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L257` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L176-L177) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L257)

```diff
- 
+   },
+   40003: (CC, DC, lC) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L259-L286` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L179-L181) · [Before (L259-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L259-L286)

```diff
-       return Promise.all([OW.e(289), OW.e(290), OW.e(287), OW.e(297), OW.e(291), OW.e(296), OW.e(294), OW.e(286), OW.e(299), OW.e(311), OW.e(298), OW.e(292), OW.e(293), OW.e(277), OW.e(0)]).then((() => OW(53714)))
-     }
-     async function SW() {
-       return (await KW()).createSceneParticleSystem
-     }
-     async function YW() {
-       Promise.all([OW.e(289), OW.e(621)]).then((() => OW(53803))).then((WW => {
-         WW.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [WW, iW] = await Promise.all([KW(), Promise.all([OW.e(289), OW.e(290), OW.e(287), OW.e(297), OW.e(291), OW.e(296), OW.e(294), OW.e(286), OW.e(299), OW.e(311), OW.e(298), OW.e(292), OW.e(293), OW.e(277), OW.e(0)]).then((() => OW(53815))), Promise.all([OW.e(289), OW.e(2 … [truncated]
-       return (0, LW.h)(iW.SkyMaterial), WW.default
-     }
- 
-     function yW(WW) {
-       return "lite" === (0, PW.k)((0, PW.j)(WW, !1)).choice && (0, xW.getWebGpuSupported)() && !AW.i.getItem(UW.p)
-     }
- ... (12 more removed lines; see GitHub link above)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
+         const DC = 16 * Math.random() | 0;
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L313-L437` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L185-L186) · [Before (L313-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L313-L437)

```diff
-       b: () => mW,
-       d: () => EW
-     });
-     const mW = 2.2;
- 
-     function EW(WW) {
-       let iW = 0;
-       return WW > 5 && (iW = .12 * Math.min(WW - 5, 15), WW > 20 && (iW += .01 * (WW - 20))), 1.4 + iW
-     }
-   },
-   40073: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW,
-       g: () => LW,
-       k: () => NW,
-       n: () => lW,
- ... (109 more removed lines; see GitHub link above)
+       e: () => oC
+     })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L439` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L188) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L439)

```diff
-   40070: (WW, iW, OW) => {
+   40814: (CC, DC, lC) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L441-L452` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L190) · [Before (L441-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L441-L452)

```diff
-       b: () => fW,
-       c: () => DW,
-       d: () => zW,
-       e: () => XW,
-       g: () => ti,
-       k: () => Ni,
-       o: () => Ei,
-       p: () => CW,
-       q: () => aW,
-       s: () => BW,
-       u: () => Oi,
-       w: () => Zi
+       c: () => oC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L454-L572` → after: `L192-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L192-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L192-L198) · [Before (L454-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L454-L572)

```diff
-     var mW = OW(1172),
-       EW = OW(1244),
-       NW = OW(327),
-       PW = OW(1404),
-       LW = OW(5185),
-       cW = OW(5199),
-       wW = OW(2365),
-       tW = OW(38437),
-       ZW = OW(38431),
-       xW = OW(39083),
-       lW = OW(38694),
-       AW = OW(38576),
-       bW = OW(38364),
-       jW = OW(40073),
-       UW = OW(39120),
-       kW = OW(39913),
- ... (103 more removed lines; see GitHub link above)
+     class oC {
+       static _CheckLimit(CC, DC) {
+         let lC = oC._LogLimitOutputs[CC];
+         return lC ? lC.current++ : (lC = {
+           limit: DC,
+           current: 1
+         }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L574-L641` → after: `L200-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L200-L205) · [Before (L574-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L574-L641)

```diff
-     }
- 
-     function BW(WW) {
-       return WW && void 0 !== WW.str
-     }
- 
-     function qW(WW) {
-       return WW && "object" === typeof WW && "icon" in WW && !("mainRGB" in WW)
-     }
- 
-     function RW(WW) {
-       return WW && "object" === typeof WW && "mainRGB" in WW
-     }
- 
-     function GW(WW) {
-       var iW, OW;
- ... (52 more removed lines; see GitHub link above)
+       static _GenerateLimitMessage(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const lC = oC._LogLimitOutputs[CC];
+         if (!lC || !oC.MessageLimitReached) return;
+         const aC = this._Levels[DC];
+         lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L643-L681` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L207-L208) · [Before (L643-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L643-L681)

```diff
-     }
- 
-     function FW(WW, iW) {
-       if (qW(WW)) return wi(WW);
-       if (RW(WW)) return function(WW) {
-         const iW = IW(WW);
-         if (!iW) return pW;
-         const [OW, mW] = iW.icon;
-         return pW * (OW / mW)
-       }(WW.icon) + DW.HORIZONTAL_PADDING;
-       const OW = GW(WW);
-       return function(WW, iW, OW) {
-         return OW.font = iW, OW.measureText(WW).width
-       }(rW(WW), OW, iW)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       static _AddLogEntry(CC) {
+         oC._LogCache = CC + oC._LogCache, oC.OnNewCacheEntry && oC.OnNewCacheEntry(CC)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L683-L870` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L210-L213) · [Before (L683-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L683-L870)

```diff
-     }
- 
-     function Ni(WW, iW, OW, mW, EW, PW) {
-       var ZW;
-       let xW = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mi;
-       if (qW(WW)) {
-         const mW = wi(WW);
-         return function(WW, iW, OW, mW, EW) {
-           var NW;
-           let PW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mi;
-           const ZW = (0, tW.k)(EW);
-           OW += DW.VERTICAL_PADDING / 2;
-           const xW = PW(),
-             lW = (0, nW.l)(WW.icon),
-             AW = WW => {
-               if (xW === PW())
- ... (172 more removed lines; see GitHub link above)
+       static _FormatMessage(CC) {
+         const DC = CC => CC < 10 ? "0" + CC : "" + CC,
+           lC = new Date;
+         return "[" + DC(lC.getHours()) + ":" + DC(lC.getMinutes()) + ":" + DC(lC.getSeconds()) + "]: " + CC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L872-L917` → after: `L215-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L215-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L215-L242) · [Before (L872-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L872-L917)

```diff
-     }
- 
-     function Zi(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         mW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const EW = (0, jW.r)(iW, OW, mW);
-       return WW.renderingGroupId = EW ? jW.c : jW.k, EW
-     }
-   },
-   39913: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => wW,
-       g: () => PW,
-       k: () => cW,
-       l: () => LW
-     });
- ... (30 more removed lines; see GitHub link above)
+       static _LogDisabled(CC, DC) {}
+       static _LogEnabled() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 ? arguments[1] : void 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         const aC = Array.isArray(DC) ? DC[0] : DC;
+         if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
+         const PC = oC._FormatMessage(aC),
+           AC = this._Levels[CC],
+           KC = Array.isArray(DC) ? DC.slice(1) : [];
+         AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
+         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
+         oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
+       }
+       static get LogCache() {
+         return oC._LogCache
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L920-L940` → after: `L245-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L245-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/279.js#L245-L257) · [Before (L920-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/279.js#L920-L940)

```diff
- 
-     function wW(WW, iW) {
-       WW.diffuseTexture.sampler.noMipmap || (0, EW.q)(WW, NW.d, {
-         lodBias: NW.b[iW]
-       })
-     }
-   },
-   39976: (WW, iW, OW) => {
-     function mW(WW, iW) {
-       return "object" === typeof WW && null !== WW ? Object.assign(WW, {
-         startStep: iW
-       }) : WW
-     }
- 
-     function EW(WW) {
-       return "object" === typeof WW && null !== WW && "startStep" in WW ? WW.startStep : null
- ... (5 more removed lines; see GitHub link above)
+     oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [280];
+ export const ids = [279, 280];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L623` → after: `L4-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L183) · [Before (L4-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L623)

```diff
-   42533: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => NW,
-       h: () => PW
-     });
-     var mW = OW(2047);
-     let EW = !1;
- 
-     function NW() {
-       EW = !0
-     }
- 
-     function PW() {
-       EW && (EW = !1, (0, mW.b)())
-     }
-   },
- ... (604 more removed lines; see GitHub link above)
+   65035: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       RegisterShaderMaterial: () => oC.b,
+       ShaderMaterial: () => oC.o,
+       ShaderMaterialCreateFromSnippetAsync: () => oC.d,
+       ShaderMaterialParse: () => oC.m,
+       ShaderMaterialParseFromFileAsync: () => oC.h,
+       ShaderMaterialParseFromSnippetAsync: () => oC.l
+     });
+     var oC = lC(43001);
+     (0, oC.b)()
+   },
+   39847: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+ ... (164 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L626-L669` → after: `L186-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L186-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/280.js#L186-L253) · [Before (L626-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/280.js#L626-L669)

```diff
-       },
-       dW = {
-         localPos() {
-           const WW = (0, wW.f)();
-           if (null === WW) return HW;
-           const iW = WW.api.apiView;
-           for (let OW = 0; OW < 3; OW++) nW[OW] = LW.z.localPos(iW, 0, OW);
-           return nW
-         },
-         targetedBlockPos() {
-           const WW = (0, wW.f)();
-           if (null === WW || LW.z.targetBlockId(WW.api.apiView, 0) === LW.nd) return null;
-           for (let iW = 0; iW < 3; iW++) uW[iW] = LW.z.targetBlock(WW.api.apiView, 0, iW);
-           return uW
-         }
-       }
- ... (28 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   40003: (CC, DC, lC) => {
+     function oC() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
+         const DC = 16 * Math.random() | 0;
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
+       }))
+     }
+     lC.d(DC, {
+       e: () => oC
+     })
+   },
+   40814: (CC, DC, lC) => {
+     lC.d(DC, {
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L671-L703` → after: `L255-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L255-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/280.js#L255-L269) · [Before (L671-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/280.js#L671-L703)

```diff
-         }
-         for (const mW of WW.hE) {
-           const WW = this.members.get(mW);
-           var OW;
-           if (WW) this.members.delete(mW), iW.removed.push({
-             playerId: mW,
-             name: null !== (OW = WW.name) && void 0 !== OW ? OW : void 0
-           })
-         }
-         return iW
-       }
-       has(WW) {
-         return this.members.has(WW)
-       }
-       ids() {
-         return [...this.members.keys()]
- ... (17 more removed lines; see GitHub link above)
+       }
+     }
+     oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   40712: (WW, iW, OW) => {
+   40582: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L6)

```diff
-       e: () => EW
+       c: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8` → after: `L8-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L8-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L82) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L8)

```diff
-     const mW = 1e3;
+     var oC = lC(40585);
+     const aC = [0, 0, 0];
+     class PC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC;
+         this.pool = CC, this.origin = DC, this.count = 0, this.free = []
+       }
+       take() {
+         var CC;
+         const DC = null !== (CC = this.free.pop()) && void 0 !== CC ? CC : this.count++;
+         return DC >= this.pool.mc && this.pool.grow(Math.max(2 * this.pool.mc, DC + 1)), this.hide(DC), DC
+       }
+       release(CC) {
+         this.hide(CC), this.free.push(CC)
+       }
+       write(CC, DC, lC, aC) {
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10-L12` → after: `L84-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L84-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L84-L115) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L10-L12)

```diff
-     function EW(WW, iW) {
-       const OW = performance.now() + WW;
-       return 0 !== iW && Math.abs(OW - iW) < mW ? iW : OW
+     function AC(CC, DC, lC, oC, aC) {
+       for (let AC = 0; AC < 6; AC++) PC.includes(AC) === aC && vC(CC, DC, lC, oC, AC)
+     }
+ 
+     function KC(CC, DC, lC, oC) {
+       for (let aC = 0; aC < 6; aC++) vC(CC, DC, lC, oC, aC)
+     }
+ 
+     function LC(CC, DC, lC, PC, AC) {
+       for (let KC = 0; KC < 6; KC++)
+         for (const LC of [0, 1]) {
+           const [vC, bC, cC] = [LC + 2, LC + 1, (LC + 3) % 4], hC = CC.length / 3;
+           for (const [DC, aC] of [
+               [LC, bC],
+               [vC, bC],
+               [vC, cC],
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L15` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L118) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L15)

```diff
-   40890: (WW, iW, OW) => {
+   40554: (CC, DC, lC) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L19-L24` → after: `L122-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L122-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L122-L581) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L19-L24)

```diff
-     var mW = OW(62);
-     const EW = "shootingLobby",
-       NW = {
-         Red: "#fc6464",
-         Blue: "#4f94f1"
-       };
+     var oC = lC(81);
+     const aC = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (444 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L26-L47` → after: `L583-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L583-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L583-L605) · [Before (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L26-L47)

```diff
-     function PW(WW, iW) {
-       const OW = WW.reduce(((WW, iW) => WW + iW[5]), 0);
-       return 0 === OW ? 0 === WW.length ? 0 : Math.round(100 / WW.length) : Math.round(WW[iW][5] / OW * 100)
-     }
-     var LW = OW(27),
-       cW = OW(3361),
-       wW = OW(40710),
-       tW = OW(40706),
-       ZW = OW(1089),
-       xW = OW.n(ZW),
-       lW = OW(2075),
-       AW = OW(1391),
-       bW = OW(1532),
-       jW = OW(5238),
-       UW = OW(5673),
-       kW = OW(37888),
- ... (6 more removed lines; see GitHub link above)
+     function KC() {
+       return AC
+     }
+ 
+     function LC(CC) {
+       AC = CC
+     }
+     const vC = {
+       11: "uraniumLine",
+       12: "centrifuge",
+       13: "reactorOnline",
+       14: "cryoCoolant",
+       15: "moreLasers"
+     };
+ 
+     function bC() {
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L50-L51` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L608-L609) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L50-L51)

```diff
-       var OW;
-       return "tdm" === iW && nW(WW) ? NW[WW] : null !== (OW = (0, MW.lb)(WW)) && void 0 !== OW ? OW : "#ffffff"
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cC(CC) > 0;
+       return lC && !AC ? "hidden" : CC <= DC ? "open" : lC ? DC < 5 ? "hidden" : DC < PC ? "teaser" : "locked" : "locked"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L56` → after: `L619-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L619-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L619-L622) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L56)

```diff
-         "--team": TW(WW, iW)
+         key: DC[oC],
+         params: {
+           [oC]: lC ? String(aC) : aC
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L60-L66` → after: `L626-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L626-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L626-L640) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L60-L66)

```diff
-         Red: `${yW}teamRed`,
-         Blue: `${yW}teamBlue`
-       },
-       HW = {
-         diamonds: `${yW}mutation_diamonds`,
-         explosives: `${yW}mutation_explosives`,
-         gungame: `${yW}mutation_gungame`
+       tier: "coreTierName",
+       stage: "coreStageName",
+       atomic: "coreAtomicName"
+     };
+ 
+     function rC(CC, DC) {
+       return cC(CC) > 0 && DC < PC
+     }
+ 
+     function yC(CC) {
+       const DC = cC(CC);
+       if (DC > 0) return {
+         kind: "atomic",
+         n: DC,
+         short: `A${DC}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L70` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L657) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L70)

```diff
-       return Object.hasOwn(NW, WW)
+       return aC[Math.max(1, Math.min(CC, aC.length)) - 1]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L72-L77` → after: `L659-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L659-L669) · [Before (L72-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L72-L77)

```diff
-     const uW = {
-       normal: "streak",
-       explosives: "streak",
-       diamonds: "diamonds",
-       gungame: "kills"
-     };
+ 
+     function XC(CC, DC) {
+       return CC < DC ? function(CC) {
+         var DC;
+         return null !== (DC = aC[CC]) && void 0 !== DC ? DC : null
+       }(CC) : null
+     }
+     const RC = "baf2coresubmit",
+       EC = "baf2corebankpause",
+       xC = "baf2coredeposit",
+       nC = "baf2corechargepause";
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L80` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L672-L673) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L80)

```diff
-       return uW[WW]
+       var DC;
+       return null !== (DC = CC.baf2CoreOpen) && void 0 !== DC ? DC : PC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L83-L85` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L677-L678) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L83-L85)

```diff
-     function dW() {
-       const WW = (0, lW.g)("hiddenPlayerNames");
-       return (0, mW.useCallback)((iW => "" === iW ? "" : (0, SW.g)(iW, WW)), [WW])
+     function jC(CC) {
+       return uC.includes(CC)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L90-L96` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L686) · [Before (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L90-L96)

```diff
-       let {
-         playerId: OW
-       } = WW;
-       const mW = null === (iW = (0, lW.g)("players").byId[OW]) || void 0 === iW ? void 0 : iW.cosmetics;
-       return (0, YW.jsx)(KW.e, {
-         cosmetics: null !== mW && void 0 !== mW ? mW : {}
-       })
+       return null !== (DC = BC[CC]) && void 0 !== DC ? DC : ["Workbench"]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L100-L119` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L690) · [Before (L100-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L100-L119)

```diff
-       let {
-         icon: iW,
-         value: OW,
-         label: mW,
-         gold: EW = !1
-       } = WW;
-       return (0, YW.jsxs)("div", {
-         className: "ShootingStat",
-         children: [(0, YW.jsxs)("b", {
-           className: xW()("FullyFancyText", {
-             Gold: EW
-           }),
-           children: [iW && (0, YW.jsx)(AW.c, {
-             name: iW
-           }), OW]
-         }), (0, YW.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       return sC(CC)[0]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L121-L122` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L692-L694) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L121-L122)

```diff
-     var gW = OW(1463),
-       DW = OW(40712);
+     aC.slice(1).map(((CC, DC) => `Core Tier ${DC+2}`));
+     var UC = lC(10709);
+     const TC = ["on", "hud", "off"];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L125` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L697) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L125)

```diff
-       return `shooting:${WW}`
+       return "on" === CC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L127-L220` → after: `L699-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L699-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L699-L730) · [Before (L127-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L127-L220)

```diff
-     class pW {
-       constructor() {
-         this.slices = {
-           hud: {
-             wire: null,
-             endsAt: 0,
-             spawnProtectionEndsAt: 0
-           },
-           lobby: {
-             wire: ["none"],
-             startsAt: 0
-           },
-           roundEnd: {
-             wire: ["none"],
-             lobbyAt: 0
-           },
- ... (78 more removed lines; see GitHub link above)
+     var MC = lC(382);
+     const IC = "Mob Farm",
+       eC = {
+         Pig: 1,
+         Cow: 1,
+         Sheep: 1,
+         Deer: 1,
+         Stag: 1,
+         "Draugr Zombie": 2,
+         "Draugr Skeleton": 2,
+         "Cave Golem": 3,
+         "Magma Golem": 3
+       },
+       qC = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
+       tC = {
+         1: 20,
+ ... (16 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L222-L223` → after: `L732-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L732-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L732-L734) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L222-L223)

```diff
-       set(WW, iW) {
-         this.slices[WW] = iW, LW.l.iZ(VW(WW), iW, !0)
+       if (CC.endsWith(OC)) {
+         const DC = CC.slice(0, -14);
+         return void 0 !== eC[DC] ? DC : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L228` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L744) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L228)

```diff
-       return (0, gW.e)(VW(iW), (() => WW.get(iW)))
+       return tC[eC[DC]] * CC.opMs / 1e3
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L230-L235` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L746-L748) · [Before (L230-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L230-L235)

```diff
-     const CW = ["Red", "Blue"],
-       XW = {
-         streak: `${yW}scoreIs_streak`,
-         diamonds: `${yW}scoreIs_diamonds`,
-         kills: `${yW}scoreIs_kills`
-       };
+     const fC = new Map;
+     const GC = "baf2islands",
+       gC = "baf2islandnew";
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L238-L304` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L751-L752) · [Before (L238-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L238-L304)

```diff
-       var iW;
-       let {
-         store: OW,
-         variation: mW
-       } = WW;
-       const {
-         t: EW
-       } = (0, sW.B)(), NW = fW(OW, "leaderboard"), PW = fW(OW, "hud"), [, LW = "lobby", , wW = "normal", , , tW = "", , , ZW = null] = null !== (iW = PW.wire) && void 0 !== iW ? iW : [], UW = (0, kW.f)("match" === LW ? PW.endsAt : 0), MW = (0, lW.g)("players").localId, KW = "tdm" … [truncated]
-       return (0, YW.jsx)(jW.b, {
-         close: cW.q,
-         togglePointerLock: !1,
-         className: "ShootingBoardOverlay",
-         children: (0, YW.jsxs)("section", {
-           className: xW()("ShootingBoard", {
-             ShootingBoardFfa: !KW
-           }),
- ... (51 more removed lines; see GitHub link above)
+       const DC = aC.findIndex((DC => DC.unlocks.includes(CC)));
+       return DC < 0 ? 1 : DC + 1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L308-L334` → after: `L756-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L756-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L756-L849) · [Before (L308-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L308-L334)

```diff
-       let {
-         title: iW,
-         team: OW,
-         rows: mW,
-         localId: EW
-       } = WW;
-       const {
-         t: NW
-       } = (0, sW.B)(), PW = dW(), LW = [{
-         key: "name",
-         header: (0, YW.jsxs)("span", {
-           className: "ShootingBoardTeam",
-           children: [(0, YW.jsxs)("span", {
-             children: [iW, (null === OW || void 0 === OW ? void 0 : OW.mine) && (0, YW.jsxs)("span", {
-               className: "ShootingBoardYou",
-               children: [" \xb7 ", NW(`${yW}you`)]
- ... (11 more removed lines; see GitHub link above)
+       return Math.floor(CC).toLocaleString("en-US")
+     }
+     var NC = lC(40497);
+     const pC = "baf2terminaltake",
+       CD = "baf2terminalput",
+       DD = ["one", "stack", "fill"];
+ 
+     function lD(CC, DC, lC) {
+       return `${pC} ${CC} ${DC} ${lC}`
+     }
+ 
+     function oD(CC, DC, lC) {
+       return `${CD} ${CC} ${DC} ${lC}`
+     }
+ 
+     function aD(CC) {
+ ... (78 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L336-L340` → after: `L851-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L851-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L851-L859) · [Before (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L336-L340)

```diff
-         key: "deaths",
-         header: (0, YW.jsx)("abbr", {
-           title: NW(`${yW}deaths`),
-           children: NW(`${yW}deathsShort`)
-         })
+         item: "Raw Gold",
+         chance: .43
+       }, {
+         item: "Diamond",
+         chance: .02
+       }],
+       nD = [{
+         item: "Raw Voltite",
+         chance: .545
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L342-L343` → after: `L861-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L861-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L861-L871) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L342-L343)

```diff
-         key: "score",
-         header: NW(`${yW}score`)
+         item: "Raw Gold",
+         chance: .43
+       }, {
+         item: "Diamond",
+         chance: .02
+       }, {
+         item: "Comet Shard",
+         chance: .0025
+       }, {
+         item: "Dusk Moss",
+         chance: .0025
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L345-L424` → after: `L873-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L873-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L873-L881) · [Before (L345-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L345-L424)

```diff
-       return (0, YW.jsx)("div", {
-         className: "ShootingBoardColumn",
-         style: OW ? JW(OW.id, "tdm") : void 0,
-         children: (0, YW.jsx)(UW.b, {
-           className: xW()("ShootingBoardTable", {
-             Team: OW
-           }),
-           columns: LW,
-           rows: mW,
-           getRowKey: WW => WW[0],
-           renderRow: (WW, iW) => {
-             const [mW, NW, LW, cW, wW, tW, ZW] = WW, lW = iW + 1;
-             return (0, YW.jsxs)("tr", {
-               className: xW()({
-                 Mine: mW === EW,
-                 Dead: !ZW
- ... (64 more removed lines; see GitHub link above)
+     const wD = "Biomass",
+       uD = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", … [truncated]
+ 
+     function jD(CC) {
+       return {
+         input: wD,
+         inputAmount: 1,
+         output: CC,
+         outputAmount: 1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L426-L427` → after: `L883-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L883-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L883-L1143) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L426-L427)

```diff
-       getView() {
-         return this.view
+     }
+     const SD = "baf2synth",
+       BD = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthe … [truncated]
+       sD = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
+       ZD = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
+       UD = function(CC, DC) {
+         return {
+           input: CC,
+           inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           output: DC,
+           outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           bonus: arguments.length > 4 ? arguments[4] : void 0
+         }
+       },
+       TD = function(CC, DC) {
+         return {
+ ... (245 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L429-L441` → after: `L1145-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1145-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1145-L1172) · [Before (L429-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L429-L441)

```diff
-       onLobby(WW) {
-         const iW = "lobby" === WW[0] ? WW[9] : [],
-           OW = iW.map((WW => WW[0])).join("\n");
-         if (OW !== this.cardsKey) return this.cardsKey = OW, this.unsent = !1, void this.set({
-           hidden: !1,
-           pending: null
-         });
-         const mW = this.view.pending;
-         if (null === mW) return;
-         const EW = iW.find((WW => WW[0] === mW));
-         (!EW || EW[6] && !this.unsent) && (this.unsent = !1, this.set({
-           ...this.view,
-           pending: null
+       return oC
+     }
+     const HD = new Map;
+     const WD = new Map;
+ 
+     function mD(CC, DC) {
+       if (null === DC || (lC = DC, !uD.includes(lC))) return CC;
+       var lC;
+       let oC = WD.get(DC);
+       return oC || (oC = {
+         ...CC,
+         recipes: [jD(DC)]
+       }, WD.set(DC, oC)), oC
+     }
+ 
+     function fD(CC) {
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L443-L452` → after: `L1174-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1174-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1174-L1305) · [Before (L443-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L443-L452)

```diff
-       }
-       dispose() {
-         this.unsubscribePacer(), this.pacer.dispose(), this.clearPendingTimer()
-       }
-       clearPendingTimer() {
-         null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
-       }
-       set(WW) {
-         this.view = WW, this.iZ(WW)
-       }
+       }),
+       gD = Object.fromEntries([GD("Conveyor Belt", 4, 1, [
+         ["Iron Bar", 2]
+       ]), GD("Motor", 1, 2, [
+         ["Iron Plate", 2],
+         ["Copper Wire", 6],
+         ["Iron Bar", 1]
+       ]), GD("Splitter", 2, 2, [
+         ["Conveyor Belt", 2],
+         ["Iron Plate", 1]
+       ]), GD("Logic Board", 1, 3, [
+         ["Gold Plate", 1],
+         ["Copper Wire", 6],
+         ["Glass", 1]
+       ]), GD("Machine Hull", 1, 3, [
+         ["Steel Bar", 4],
+ ... (116 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L454` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1307) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L454)

```diff
-     const Ei = "ShootingVoteStripOpen";
+     const ND = ["Diamond", "Moonstone"];
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L457-L531` → after: `L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1310) · [Before (L457-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L457-L531)

```diff
-       var iW, OW, EW, NW, LW;
-       let {
-         maps: cW,
-         votes: wW
-       } = WW;
-       const {
-         t: tW
-       } = (0, sW.B)(), ZW = (0, QW.g)(Oi, wW.getView()), {
-         isTouchScreen: lW,
-         openInGameMenuName: bW,
-         openEverythingMenuName: jW
-       } = (0, IW.p)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), UW = null !== bW || null !== jW, kW = (0, FW.e)();
-       (0, zW.b)(!0, !lW && !ZW.hidden && !UW && !kW, "shootingVoteStrip", !0), (0, mW.useEffect)((() => {
-         if (!ZW.hidden && !lW) return document.body.classList.add(Ei), () => {
-           document.body.classList.remove(Ei)
-         }
- ... (59 more removed lines; see GitHub link above)
+       return new Set(CC.flatMap((CC => CC.bonus ? [CC.output, CC.bonus.item] : [CC.output])).filter((CC => !ND.includes(CC))))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L535-L607` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1316) · [Before (L535-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L535-L607)

```diff
-       let {
-         map: iW,
-         chance: OW,
-         mine: EW,
-         onVote: NW,
-         showHeads: PW
-       } = WW;
-       const {
-         t: LW
-       } = (0, sW.B)(), [cW, wW, tW, ZW, lW, bW, , jW, UW] = iW, [kW, MW] = (0, mW.useState)(!1);
-       return (0, YW.jsxs)("button", {
-         type: "button",
-         className: xW()("ShootingMapCard", {
-           Mine: EW
-         }),
-         "aria-pressed": EW,
- ... (57 more removed lines; see GitHub link above)
+       return null === CC.inputSlot && void 0 === CC.inputSlots && void 0 === CC.powerMade && void 0 === CC.fluidMade && !CC.treeCutter && void 0 === CC.table
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L611-L623` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1320) · [Before (L611-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L611-L623)

```diff
-       let {
-         voters: iW
-       } = WW;
-       const OW = (0, lW.g)("players");
-       return (0, YW.jsx)("span", {
-         className: "ShootingMapCardHeads",
-         children: iW.slice(0, 8).map((WW => {
-           var iW;
-           return (null === (iW = OW.byId[WW]) || void 0 === iW ? void 0 : iW.cosmetics) && (0, YW.jsx)(eW, {
-             playerId: WW
-           }, WW)
-         }))
-       })
+       return !0 === CC.treeCutter
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L627-L648` → after: `L1325-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1325-L1326) · [Before (L627-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L627-L648)

```diff
-       let {
-         store: iW,
-         votes: OW,
-         variation: mW
-       } = WW;
-       const EW = fW(iW, "lobby"),
-         NW = (0, lW.g)("localPlayerAlive"),
-         PW = (0, lW.f)("connectedGame", (WW => WW.replay));
-       if ("lobby" !== EW.wire[0] || PW) return null;
-       const LW = EW.wire;
-       return (0, YW.jsxs)(YW.Fragment, {
-         children: [(0, YW.jsx)(wi, {
-           wire: LW,
-           startsAt: EW.startsAt,
-           variation: mW
-         }), NW && LW[9].length > 0 && (0, YW.jsx)(RW.h, {
- ... (6 more removed lines; see GitHub link above)
+       var DC, lC;
+       return null !== (DC = null === (lC = CC.fuels) || void 0 === lC ? void 0 : lC.some((CC => ol.includes(CC)))) && void 0 !== DC && DC
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L650-L703` → after: `L1328-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1328-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1328-L1346) · [Before (L650-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L650-L703)

```diff
-     const wi = (0, mW.memo)((function(WW) {
-       let {
-         wire: iW,
-         startsAt: OW,
-         variation: EW
-       } = WW;
-       const {
-         t: NW
-       } = (0, sW.B)(), [PW, LW] = (0, mW.useState)(null), [cW, wW] = (0, mW.useState)(null), tW = (0, GW.j)(PW, cW), [, ZW, , xW, lW, bW, jW, UW, kW] = iW, {
-         isTouchScreen: MW
-       } = (0, IW.p)(["isTouchScreen"]);
-       return (0, YW.jsx)("div", {
-         ref: wW,
-         className: "ShootingLobbyStatusContainer",
-         style: null === tW ? void 0 : {
-           top: tW
- ... (38 more removed lines; see GitHub link above)
+     const Pl = {
+         Coal: 32e3,
+         Charcoal: 32e3,
+         ...Object.fromEntries(MC.dd.map((CC => [CC, 8e3]))),
+         ...Object.fromEntries(MC.Hd.map((CC => [CC, 2e3]))),
+         "Voltite Cell": 12e4
+       },
+       Al = {
+         "Coal Deposit": "Coal",
+         "Iron Deposit": "Raw Iron",
+         "Stone Deposit": "Messy Stone",
+         "Copper Deposit": "Raw Copper",
+         "Gold Deposit": "Raw Gold",
+         "Voltite Deposit": "Raw Voltite",
+         "Uranium Deposit": "Raw Uranium"
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L706-L729` → after: `L1349-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1349-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1349-L1350) · [Before (L706-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L706-L729)

```diff
-       let {
-         waiting: iW,
-         startsAt: OW
-       } = WW;
-       const {
-         t: mW
-       } = (0, sW.B)(), EW = (0, kW.f)(iW ? 0 : OW);
-       return (0, YW.jsxs)("div", {
-         className: "ShootingLobbyCountdown",
-         children: [iW && (0, YW.jsx)("span", {
-           className: "ShootingLobbyCountdownLabel",
-           children: mW("shootingLobby:waiting")
-         }), !iW && (0, YW.jsxs)(YW.Fragment, {
-           children: [(0, YW.jsx)("span", {
-             className: "ShootingLobbyCountdownLabel",
-             children: mW("shootingLobby:startingIn")
- ... (8 more removed lines; see GitHub link above)
+       var DC;
+       return null !== (DC = Object.keys(Al).find((DC => Al[DC] === CC))) && void 0 !== DC ? DC : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L733-L755` → after: `L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1354) · [Before (L733-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L733-L755)

```diff
-       let {
-         team: iW,
-         count: OW,
-         cap: mW,
-         mine: EW
-       } = WW;
-       const {
-         t: NW
-       } = (0, sW.B)();
-       return (0, YW.jsxs)("span", {
-         className: xW()("ShootingLobbyTeam", {
-           Mine: EW,
-           Full: OW >= mW
-         }),
-         style: JW(iW, "tdm"),
-         children: [NW(hW[iW]), (0, YW.jsx)("span", {
- ... (7 more removed lines; see GitHub link above)
+       return BD.includes(CC)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L876-L892` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1358) · [Before (L876-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L876-L892)

```diff
-       let {
-         endsAt: iW,
-         label: OW
-       } = WW;
-       const mW = (0, kW.f)(iW);
-       return (0, YW.jsxs)("div", {
-         className: "CubeWarfareClock",
-         children: [(0, YW.jsx)("div", {
-           className: xW()("CubeWarfareClockTime", {
-             Urgent: mW < 60
-           }),
-           children: (0, kW.d)(mW)
-         }), (0, YW.jsx)("div", {
-           className: "CubeWarfareClockLabel",
-           children: OW
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return !0 !== CC.nuclear || KC()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L896-L948` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1410) · [Before (L896-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L896-L948)

```diff
-       const {
-         t: iW
-       } = (0, sW.B)(), OW = iW => WW.leaderboard.filter((WW => WW[2] === iW)), mW = {
-         team: "Red",
-         name: iW(hW.Red),
-         score: WW.redScore,
-         members: OW("Red")
-       }, EW = {
-         team: "Blue",
-         name: iW(hW.Blue),
-         score: WW.blueScore,
-         members: OW("Blue")
-       }, [NW, PW] = "Blue" === WW.myTeam ? [EW, mW] : [mW, EW], LW = (OW, mW) => (0, YW.jsxs)("div", {
-         className: xW()("CubeWarfareSide", mW, `Team-${OW.team}`, {
-           Mine: OW.team === WW.myTeam
-         }),
- ... (37 more removed lines; see GitHub link above)
+       return sl.includes(Ul(CC))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L952-L1005` → after: `L1414-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1414-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1414-L1415) · [Before (L952-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L952-L1005)

```diff
-       var iW;
-       const {
-         t: OW
-       } = (0, sW.B)(), mW = dW(), EW = null !== (iW = WW.second) && void 0 !== iW ? iW : WW.spectating || WW.playerCount > 1 ? WW.leader : null;
-       return (0, YW.jsxs)(YW.Fragment, {
-         children: [!WW.spectating && (0, YW.jsxs)("div", {
-           className: xW()("CubeWarfareSide", "Left", "Mine", "Ffa"),
-           style: {
-             "--team": (0, MW.lb)(WW.myTeam)
-           },
-           children: [(0, YW.jsx)("span", {
-             className: "CubeWarfareYouTag",
-             children: OW("shootingOverlays:you")
-           }), (0, YW.jsxs)("div", {
-             className: "CubeWarfareSideText",
-             children: [(0, YW.jsx)("div", {
- ... (38 more removed lines; see GitHub link above)
+       const DC = CC.indexOf("|");
+       return DC < 0 ? CC : CC.slice(0, DC)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1009-L1022` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1419) · [Before (L1009-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1009-L1022)

```diff
-       let {
-         score: iW,
-         target: OW
-       } = WW;
-       return (0, YW.jsx)("div", {
-         className: xW()("CubeWarfareStrip", {
-           Progress: OW > 0
-         }),
-         children: OW > 0 && (0, YW.jsx)("i", {
-           style: {
-             transform: `scaleX(${Math.min(1,iW/OW)})`
-           }
-         })
-       })
+       return Ul(CC) === yl ? "reactor" : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1046-L1103` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1423) · [Before (L1046-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1046-L1103)

```diff
-       let {
-         wire: iW,
-         touch: OW = !1
-       } = WW;
-       const {
-         t: mW
-       } = (0, sW.B)(), EW = iW[11], NW = iW[12], PW = NW.findIndex((WW => {
-         let [, iW] = WW;
-         return EW < iW
-       }));
-       return (0, YW.jsxs)("div", {
-         className: "CubeWarfarePerkColumn",
-         children: [(0, YW.jsxs)("div", {
-           className: "CubeWarfarePerkPoints SmallTextBold",
-           children: [(0, YW.jsx)(AW.c, {
-             name: "crosshairs"
- ... (42 more removed lines; see GitHub link above)
+       return Ul(CC) !== il ? null : CC.endsWith("|Water") ? "water" : CC.endsWith("|Waste") ? "waste" : "fuel"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1107-L1115` → after: `L1427-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1427-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1427-L1430) · [Before (L1107-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1107-L1115)

```diff
-       const [, iW] = (0, mW.useReducer)((WW => WW + 1), 0);
-       (0, mW.useEffect)((() => {
-         const OW = WW - performance.now();
-         if (0 === WW || OW <= 0) return;
-         const mW = window.setTimeout(iW, OW);
-         return () => {
-           window.clearTimeout(mW)
-         }
-       }), [WW])
+       const DC = dl(CC);
+       return null === DC ? null : ql(El[Rl[(Rl.indexOf(DC) + 1) % Rl.length]], function(CC) {
+         return CC.includes(Il)
+       }(CC))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1117` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1432-L1433) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1117)

```diff
-     const yi = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];
+     const Il = "|meta|rot1|Formed",
+       el = new Set([wl, ul, il]);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1119-L1130` → after: `L1435-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1435-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1435-L1448) · [Before (L1119-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1119-L1130)

```diff
-     function Ti(WW) {
-       let {
-         store: iW
-       } = WW;
-       const OW = ui(fW(iW, "kill"), 2500),
-         mW = dW();
-       return OW ? (0, YW.jsx)(Hi, {
-         victimName: mW(OW.wire[2]),
-         headshot: OW.wire[4],
-         killsThisLife: OW.wire[5],
-         gold: OW.wire[6]
-       }, OW.seq) : null
+     function ql(CC, DC) {
+       var lC;
+       const oC = Ul(CC);
+       if (!el.has(oC)) return CC;
+       if (oC !== il) return DC ? oC + Il : oC;
+       const aC = null !== (lC = dl(CC)) && void 0 !== lC ? lC : "fuel";
+       return DC ? "fuel" === aC ? oC + Il : `${oC}${Il}|${"water"===aC?"Water":"Waste"}` : El[aC]
+     }
+ 
+     function tl(CC, DC) {
+       const lC = ao(CC, DC);
+       if ("Air" === lC) return !1;
+       const oC = "reactor" === CC ? jl : Sl;
+       return Bl.some((CC => oC[CC].includes(lC))) || "reactor" === CC && sl.includes(lC)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1134-L1142` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1452) · [Before (L1134-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1134-L1142)

```diff
-       let {
-         store: iW
-       } = WW;
-       const OW = ui(fW(iW, "tier"), 3500);
-       return OW ? (0, YW.jsx)(ni, {
-         tier: OW.wire[1],
-         perk: OW.wire[2],
-         icon: OW.wire[3]
-       }, OW.seq) : null
+       return nl[CC]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1146-L1184` → after: `L1456-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1456-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1456-L1457) · [Before (L1146-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1146-L1184)

```diff
-       let {
-         victimName: iW,
-         headshot: OW,
-         killsThisLife: mW,
-         gold: EW
-       } = WW;
-       const {
-         t: NW
-       } = (0, sW.B)(), PW = yi[Math.min(mW, yi.length - 1)];
-       return (0, YW.jsxs)("div", {
-         className: "CubeWarfareKillPop",
-         children: [PW && (0, YW.jsx)("div", {
-           className: "CubeWarfareMultiKill SmallTextBold",
-           children: NW(PW)
-         }), (0, YW.jsxs)("div", {
-           className: "CubeWarfareKillLine SmallTextBold",
- ... (23 more removed lines; see GitHub link above)
+       var DC;
+       return null !== (DC = xl[CC]) && void 0 !== DC ? DC : xl[1]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1188-L1216` → after: `L1461-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1461-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1461-L1474) · [Before (L1188-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1188-L1216)

```diff
-       let {
-         tier: iW,
-         perk: OW,
-         icon: mW
-       } = WW;
-       const {
-         t: EW
-       } = (0, sW.B)();
-       return (0, YW.jsxs)("div", {
-         className: "CubeWarfareTierBanner",
-         children: [(0, YW.jsx)("div", {
-           className: "CubeWarfareTierIcon",
-           children: (0, YW.jsx)(AW.c, {
-             name: mW || "crosshairs"
-           })
-         }), (0, YW.jsxs)("div", {
- ... (13 more removed lines; see GitHub link above)
+       const [DC, , lC] = Jl(CC);
+       return [lC, 0, -DC]
+     }
+ 
+     function Vl(CC, DC, lC, oC, aC, PC) {
+       return {
+         ctrl: [CC[0], CC[1], CC[2]],
+         rot: xl[DC] ? DC : 1,
+         w: lC,
+         h: oC,
+         d: aC,
+         cu: PC[0],
+         cv: PC[1]
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1220` → after: `L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1478) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1220)

```diff
-       return Yi(WW ? WW.at + iW : 0), WW && performance.now() - WW.at < iW ? WW : null
+       return "reactor" === CC ? [Math.floor((DC - 1) / 2), 0] : [0, 0]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1224-L1242` → after: `L1481-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1481-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1481-L1487) · [Before (L1224-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1224-L1242)

```diff
-     function di() {
-       var WW, iW;
-       const OW = null === (WW = (0, oi.e)("currencyAmounts")) || void 0 === WW || null === (iW = WW.gold) || void 0 === iW ? void 0 : iW.amount,
-         [EW, NW] = (0, mW.useState)(0),
-         PW = (0, mW.useRef)(OW);
-       return (0, mW.useEffect)((() => {
-         void 0 !== OW && void 0 !== PW.current && OW > PW.current && NW((WW => WW + 1)), PW.current = OW
-       }), [OW]), void 0 === OW ? null : (0, YW.jsx)(RW.h, {
-         placement: "statBars",
-         children: (0, YW.jsxs)("div", {
-           className: xW()("CubeWarfareWallet SmallTextBold", {
-             Bump: EW > 0
-           }),
-           children: [(0, YW.jsx)(AW.c, {
-             name: "coins",
-             className: "CubeWarfareCoin"
- ... (3 more removed lines; see GitHub link above)
+     function Wl(CC, DC, lC, oC, aC) {
+       let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC.rot;
+       if (lC === CC.w && oC === CC.h && aC === CC.d && PC === CC.rot) return CC;
+       const [AC] = Hl(DC, CC.w);
+       if (CC.cu === AC && CC.cv <= 1) return Vl(CC.ctrl, PC, lC, oC, aC, Hl(DC, lC));
+       const KC = (CC, DC) => Math.max(1, Math.min(DC, CC));
+       return Vl(CC.ctrl, PC, lC, oC, aC, [KC(CC.cu, lC - 2), 0 === CC.cv ? 0 : KC(CC.cv, oC - 2)])
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1246-L1251` → after: `L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1494) · [Before (L1246-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1246-L1251)

```diff
-       let {
-         endsAt: iW
-       } = WW;
-       return 0 === iW ? null : (0, YW.jsx)(gi, {
-         endsAt: iW
-       }, iW)
+       return CC.w * CC.h * CC.d
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1255-L1260` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1498-L1499) · [Before (L1255-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1255-L1260)

```diff
-       let {
-         endsAt: iW
-       } = WW;
-       return Yi(iW), iW <= performance.now() ? null : (0, YW.jsx)("div", {
-         className: "CubeWarfareProtectionEdge"
-       })
+       const DC = Ol(CC.rot);
+       return [CC.ctrl[0] - DC[0] * CC.cu, CC.ctrl[1] - CC.cv, CC.ctrl[2] - DC[2] * CC.cu]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1264-L1286` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1503) · [Before (L1264-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1264-L1286)

```diff
-       let {
-         endsAt: iW
-       } = WW;
-       const {
-         t: OW
-       } = (0, sW.B)(), [EW] = (0, mW.useState)((() => Math.max(0, iW - performance.now())));
-       return Yi(iW), iW <= performance.now() ? null : (0, YW.jsxs)("div", {
-         className: "CubeWarfareProtection",
-         children: [(0, YW.jsx)(AW.c, {
-           name: "shield-halved",
-           className: "CubeWarfareProtectionIcon"
-         }), (0, YW.jsxs)("div", {
-           className: "CubeWarfareProtectionText SmallTextBold",
-           children: [OW("cubeWarfareHud:spawnProtected"), (0, YW.jsx)("small", {
-             children: OW("cubeWarfareHud:spawnProtectedHint")
-           })]
- ... (7 more removed lines; see GitHub link above)
+       return CC.cv * CC.d * CC.w + CC.cu
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1289-L1308` → after: `L1506-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1506-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1506-L1509) · [Before (L1289-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1289-L1308)

```diff
-     function Di(WW) {
-       let {
-         place: iW,
-         hidden: OW = !1,
-         children: mW
-       } = WW;
-       return "OverHotbar" !== iW ? (0, YW.jsx)("div", {
-         className: xW()("CubeWarfareCentreSlot", iW, {
-           Hidden: OW
-         }),
-         children: mW
-       }) : (0, YW.jsx)(RW.h, {
-         children: (0, YW.jsx)("div", {
-           className: "CubeWarfareOverHotbar",
-           children: (0, YW.jsx)("div", {
-             className: "CubeWarfareCentreSlot OverHotbar",
- ... (4 more removed lines; see GitHub link above)
+     function Yl(CC, DC) {
+       const lC = DC % CC.w,
+         oC = Math.floor(DC / CC.w) % CC.d;
+       return [lC, Math.floor(DC / (CC.w * CC.d)), oC]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1320-L1391` → after: `L1512-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1512-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1512-L1514) · [Before (L1320-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1320-L1391)

```diff
-     function fi(WW) {
-       let {
-         item: iW,
-         shotsLeft: OW,
-         clipSize: EW
-       } = WW;
-       const {
-         t: NW
-       } = (0, sW.B)(), PW = function(WW, iW, OW) {
-         const [EW, NW] = (0, mW.useState)(null), PW = (0, mW.useRef)(WW), LW = (0, mW.useRef)(0);
-         return (0, QW.e)("middleScreenBarInitiate", (WW => {
-           let {
-             duration: OW
-           } = WW;
-           OW >= 400 && PW.current < iW && NW({
-             key: ++LW.current,
- ... (56 more removed lines; see GitHub link above)
+     function Nl(CC, DC) {
+       const [lC, oC, aC] = Yl(CC, DC), PC = gl(CC), AC = Jl(CC.rot), KC = Ol(CC.rot);
+       return [PC[0] + KC[0] * lC - AC[0] * aC, PC[1] + oC, PC[2] + KC[2] * lC - AC[2] * aC]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1394-L1443` → after: `L1517-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1517-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1517-L1562) · [Before (L1394-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1394-L1443)

```diff
-     function Ci(WW) {
-       let {
-         store: iW
-       } = WW;
-       const OW = fW(iW, "hud"),
-         EW = fW(iW, "leaderboard"),
-         NW = (0, lW.f)("connectedGame", (WW => WW.replay));
-       ! function(WW) {
-         (0, mW.useEffect)((() => {
-           const iW = (0, xi.r)({
-               headshot: (iW, OW) => {
-                 var mW;
-                 const EW = performance.now(),
-                   NW = WW.get("killfeed").findLast((WW => {
-                     let {
-                       at: mW,
- ... (34 more removed lines; see GitHub link above)
+     function pl(CC, DC) {
+       const lC = gl(CC),
+         oC = Jl(CC.rot),
+         aC = Ol(CC.rot),
+         PC = DC[0] - lC[0],
+         AC = DC[2] - lC[2],
+         KC = PC * aC[0] + AC * aC[2],
+         LC = -(PC * oC[0] + AC * oC[2]),
+         vC = DC[1] - lC[1];
+       return KC < 0 || KC >= CC.w || vC < 0 || vC >= CC.h || LC < 0 || LC >= CC.d ? -1 : (vC * CC.d + LC) * CC.w + KC
+     }
+ 
+     function Co(CC, DC) {
+       if (DC === zl(CC)) return "ctrl";
+       const [lC, oC, aC] = Yl(CC, DC), PC = 0 === oC || oC === CC.h - 1, AC = Number(0 === lC || lC === CC.w - 1) + Number(PC) + Number(0 === aC || aC === CC.d - 1);
+       return AC >= 2 ? "edge" : 1 === AC ? PC ? "cap" : "wall" : "inside"
+ ... (30 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1447-L1475` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1592) · [Before (L1447-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1447-L1475)

```diff
-       let {
-         store: iW,
-         protectionEndsAt: OW
-       } = WW;
-       const {
-         isTouchScreen: mW
-       } = (0, IW.p)(["isTouchScreen"]), EW = (0, QW.g)("aimingOverlay", "none"), NW = (0, YW.jsx)(ei, {
-         endsAt: OW
-       }), PW = (0, YW.jsx)(Ji, {
-         store: iW
-       }), LW = (0, YW.jsx)(Ti, {
-         store: iW
-       });
-       if (!mW) return (0, YW.jsxs)(Di, {
-         place: "OverHotbar",
-         children: [NW, PW, LW]
- ... (13 more removed lines; see GitHub link above)
+       return ho.indexOf(Ul(CC))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1481-L1590` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1596) · [Before (L1481-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1481-L1590)

```diff
-       var iW, OW;
-       let {
-         store: EW,
-         variation: NW,
-         state: PW
-       } = WW;
-       const {
-         t: LW
-       } = (0, sW.B)(), cW = fW(EW, "death"), wW = fW(EW, "leaderboard"), tW = dW(), ZW = (0, mW.useRef)(performance.now()), xW = (0, mW.useRef)(PW.alive);
-       !PW.alive && xW.current && (ZW.current = performance.now()), xW.current = PW.alive;
-       const lW = (0, mW.useRef)(null);
-       cW && cW.at >= ZW.current - 3e3 && (lW.current = {
-         diedAt: ZW.current,
-         wire: cW.wire
-       });
-       const jW = (null === (iW = lW.current) || void 0 === iW ? void 0 : iW.diedAt) === ZW.current ? lW.current.wire : null,
- ... (94 more removed lines; see GitHub link above)
+       return Ul(CC) === vo
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1594-L1600` → after: `L1600-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1600-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1600-L1626) · [Before (L1594-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1594-L1600)

```diff
-       switch (WW) {
-         case "self":
-           return `${yW}diedSelf`;
-         case "void":
-           return `${yW}diedVoid`;
-         default:
-           return "respawnPage:youDied"
+       return [
+         [CC[0], CC[1], CC[2]],
+         [CC[0], CC[1] + 1, CC[2]]
+       ]
+     }
+     const yo = [
+       [0, 0, -1],
+       [1, 0, 0],
+       [0, 0, 1],
+       [-1, 0, 0]
+     ];
+ 
+     function io(CC, DC, lC) {
+       const oC = yo[DC];
+       return [CC[0] + oC[0] * lC, CC[1], CC[2] + oC[2] * lC]
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1605-L1635` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1649-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1649-L1666) · [Before (L1605-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1605-L1635)

```diff
-       let {
-         secondsLeft: iW,
-         totalSeconds: OW,
-         alive: mW
-       } = WW;
-       const EW = mW || iW <= 0,
-         NW = OW > 0 ? Math.min(1, iW / OW) : 0;
-       return (0, YW.jsxs)("div", {
-         className: "ShootingDeathRing",
-         children: [(0, YW.jsxs)("svg", {
-           viewBox: "0 0 44 44",
-           children: [(0, YW.jsx)("circle", {
-             className: "ShootingDeathRingTrack",
-             cx: "22",
-             cy: "22",
-             r: 19
- ... (15 more removed lines; see GitHub link above)
+       return Math.max(48 + 16 * CC, iC(CC).machineAllowance)
+     }
+     const wo = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];
+ 
+     function uo(CC) {
+       const DC = CC.split("|")[0];
+       return wo.includes(DC) ? "Solar Panel" : DC === Ql.c ? "Fluid Pipe" : ko(DC) >= 0 ? "Collider" : (lC = DC, xo.includes(lC) ? DC : null);
+       var lC
+     }
+     const jo = "buildAFactory2Game:solarPanelDescription";
+     const So = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];
+ 
+     function Bo(CC, DC) {
+       var lC;
+       return null !== (lC = So.find((lC => {
+         var oC;
+ ... (2 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1637-L1639` → after: `L1668-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1668-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1668-L1688) · [Before (L1637-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1637-L1639)

```diff
-     const ai = [1, 0, 2],
-       ri = [`${yW}place1`, `${yW}place2`, `${yW}place3`],
-       zi = [`${yW}place1Short`, `${yW}place2Short`, `${yW}place3Short`],
+     const so = "buildAFactory2Game:";
+     let Zo = null;
+     const Uo = {
+         Workbench: "lookWorkbench",
+         Furnace: "lookFurnace",
+         Chest: "lookChest",
+         Stone: "lookStone",
+         "Messy Stone": "lookMessyStone",
+         Gravel: "lookGravel",
+         Sand: "lookSand",
+         "Tilled Soil": "lookTilledSoil",
+         "Fertilised Soil": "lookFertilisedSoil",
+         "Wheat Seeds": "lookWheatGrowing",
+         Wheat: "lookWheatRipe",
+         "Loot Chest": "lookRuinChest"
+       },
+ ... (5 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1641-L1643` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1690) · [Before (L1641-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1641-L1643)

```diff
-         streak: `${yW}reasonTimeUp_streak`,
-         diamonds: `${yW}reasonTimeUp_diamonds`,
-         kills: `${yW}reasonTimeUp_kills`
+         "Forge Hopper": "lookForgeHopperNuclear"
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1646-L1648` → after: `L1693-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1693-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1693-L1721) · [Before (L1646-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1646-L1648)

```diff
-         streak: null,
-         diamonds: `${yW}reasonTarget_diamonds`,
-         kills: `${yW}reasonTarget_kills`
+         "Loot Chest": `${so}lookRuinChestName`
+       };
+ 
+     function eo(CC, DC) {
+       var lC, oC, aC;
+       let PC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC;
+       if ("Solar Panel" === uo(DC)) return {
+         name: (0, MC.Ge)(CC.displayName("Solar Panel")),
+         detail: jo,
+         detailItem: null
+       };
+       const AC = DC.endsWith(" Ore"),
+         LC = (Zo ??= new Set([...Object.keys((0, kl.j)()), ...Object.keys((0, Ql.p)())].map((CC => CC.split("|")[0]))), Zo).has(DC),
+         vC = AC || LC ? null : function(CC) {
+           var DC;
+           return CC.endsWith(" Log") && !CC.startsWith("Barkless ") ? "lookLog" : CC.endsWith(" Sapling") ? "lookSapling" : CC.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (DC = Uo[CC]) && void 0 !== DC ? DC : null
+ ... (13 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1652-L1665` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1751) · [Before (L1652-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1652-L1665)

```diff
-       let {
-         store: iW
-       } = WW;
-       const OW = fW(iW, "roundEnd"),
-         mW = fW(iW, "hud").wire,
-         EW = (0, lW.g)("localPlayerAlive"),
-         NW = (0, kW.f)(OW.lobbyAt),
-         PW = (0, lW.f)("connectedGame", (WW => WW.replay));
-       return "roundEnd" !== OW.wire[0] || !mW || !EW || NW <= 0 || PW ? null : (0, YW.jsx)(iO, {
-         wire: OW.wire,
-         hud: mW,
-         lobbyAt: OW.lobbyAt,
-         secondsLeft: NW
-       }, OW.lobbyAt)
+       return CC < hl.q - 24
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1667-L1759` → after: `L1753-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1753-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1753-L1755) · [Before (L1667-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1667-L1759)

```diff
-     const iO = (0, mW.memo)((function(WW) {
-       let {
-         wire: iW,
-         hud: OW,
-         lobbyAt: EW,
-         secondsLeft: NW
-       } = WW;
-       const {
-         t: PW
-       } = (0, sW.B)(), [LW] = (0, mW.useState)((() => Math.max(0, EW - performance.now()))), cW = dW(), [, wW, tW, ZW, , lW, AW, bW, jW, UW, , kW, MW, KW, SW, TW, HW, nW] = iW, [, , uW, eW, , gW, DW, VW] = OW, pW = "tdm" === uW, fW = WW => WW === DW ? PW(`${yW}teamYours`, {
-         team: PW(hW[WW])
-       }) : PW(hW[WW]);
-       return (0, YW.jsxs)("div", {
-         className: xW()("ShootingResults", "win" === wW ? "Won" : "Lost"),
-         style: {
-           "--lobbyMs": `${nW}ms`,
- ... (77 more removed lines; see GitHub link above)
+     const to = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
+     const Fo = "Wrench",
+       Jo = "Nova Wrench";
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1761-L1769` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1757-L1758) · [Before (L1761-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1761-L1769)

```diff
-     function OO(WW, iW, OW, mW, EW) {
-       const [, NW, PW, LW, , cW] = iW;
-       return mW && OW ? WW(`${yW}teamWins`, {
-         team: nW(LW) ? WW(hW[LW]) : LW
-       }) : mW ? "" === cW ? WW(`${yW}matchOver`) : WW(`${yW}playerWins`, {
-         name: EW(cW)
-       }) : "win" === NW ? WW(`${yW}victory`) : OW || 0 === PW ? WW(`${yW}defeat`) : PW <= ri.length ? WW(ri[PW - 1]) : WW(`${yW}placeNth`, {
-         place: String(PW)
-       })
+     function Oo(CC) {
+       return CC === Fo || CC === Jo
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1772-L1780` → after: `L1768-L16960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1768-L16960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L1768-L16960) · [Before (L1772-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1772-L1780)

```diff
-     function mO(WW, iW, OW, mW, EW) {
-       switch (iW) {
-         case "timeUp":
-           return WW(Fi[mW]);
-         case "target": {
-           const iW = Qi[mW];
-           return iW && EW > 0 ? WW(iW, {
-             target: String(EW)
-           }) : WW(`${yW}reasonTarget`)
+     function mo(CC) {
+       return CC.split("|")[0]
+     }
+ 
+     function fo(CC) {
+       const DC = /\|rot(\d)/.exec(CC);
+       return DC ? Number(DC[1]) : 1
+     }
+ 
+     function Go(CC) {
+       return CC % 4 + 1
+     }
+ 
+     function go(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+       return 1 === DC && "" === lC ? CC : `${CC}|meta|rot${DC}${lC}`
+ ... (15177 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1782-L1783` → after: `L16962-L16987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R16962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L16962-L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L16962-L16987) · [Before (L1782-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1782-L1783)

```diff
-         case "lastTeam":
-           return WW(OW ? `${yW}reasonLastTeam` : `${yW}reasonLastPlayer`)
+         return {
+           halfWidth: DC,
+           labelled: lC
+         }
+       }
+       halfWidthOf(CC) {
+         let DC = this.halfWidths.get(CC);
+         return void 0 === DC && (DC = CC.offsetWidth / 2, this.halfWidths.set(CC, DC), this.sizes.observe(CC), this.labels.add(CC)), DC
+       }
+       forgetGoneLabels() {
+         for (const CC of this.labels) CC.isConnected || (this.sizes.unobserve(CC), this.halfWidths.delete(CC), this.labels.delete(CC))
+       }
+       anchorOf(CC) {
+         const DC = CC.style.translate,
+           lC = this.anchors.get(CC);
+         if (lC && lC.translate === DC && lC.innerWidth === this.innerWidth && lC.innerHeight === this.innerHeight) return lC;
+ ... (10 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1787-L1827` → after: `L16992-L16994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R16992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L16992-L16994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L16992-L16994) · [Before (L1787-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1787-L1827)

```diff
-     function EO(WW) {
-       let {
-         entry: iW,
-         place: OW,
-         mvp: mW,
-         tdm: EW
-       } = WW;
-       const {
-         t: NW
-       } = (0, sW.B)(), PW = dW(), [LW, cW, wW, tW, ZW] = iW, bW = (0, lW.g)("players").localId;
-       return (0, YW.jsxs)("div", {
-         className: xW()("ShootingPodiumCard", `Place${OW+1}`, {
-           Mvp: mW,
-           Mine: LW === bW,
-           Team: EW
-         }),
- ... (25 more removed lines; see GitHub link above)
+     function mi(CC, DC) {
+       const lC = CC.rows.find((CC => CC.current));
+       return dC(CC.tutorial) && null !== lC && void 0 !== lC && lC.item && Ha(lC) && sC(lC.item).includes(DC) ? lC.item : null
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1831-L1849` → after: `L17026-L17030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17026-L17030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17026-L17030) · [Before (L1831-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1831-L1849)

```diff
-       var iW, OW;
-       let {
-         store: EW,
-         variation: NW
-       } = WW;
-       const PW = "lobby" !== (null !== (iW = null === (OW = fW(EW, "hud").wire) || void 0 === OW ? void 0 : OW[1]) && void 0 !== iW ? iW : "lobby");
-       return (0, mW.useEffect)((() => {
-         if (!PW) return;
-         const WW = (0, cW.I)(cW.H);
-         return () => {
-           WW(), (0, cW.m)()
-         }
-       }), [PW]), (0, mW.useEffect)((() => (0, cW.M)((WW => (0, YW.jsx)(Ri, {
-         store: EW,
-         variation: NW,
-         state: WW
- ... (3 more removed lines; see GitHub link above)
+       return DC => {
+         let lC = 0;
+         for (const oC of CC.getInventoryItems())(null === oC || void 0 === oC ? void 0 : oC.name) === DC && (lC += null === oC.amount ? 1 : Math.max(oC.amount, 0));
+         return lC
+       }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1852-L1861` → after: `L17033-L17034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17033-L17034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17033-L17034) · [Before (L1852-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1852-L1861)

```diff
-     function PO(WW) {
-       return (0, YW.jsxs)(YW.Fragment, {
-         children: [(0, YW.jsx)(Ci, {
-           ...WW
-         }), (0, YW.jsx)(NO, {
-           ...WW
-         }), (0, YW.jsx)(ci, {
-           ...WW
-         })]
-       })
+     function gi(CC, DC, lC, oC) {
+       CC.getClientOption(DC, "canCraft") && "inventory" !== Ra.e.get("openInGameMenuName") && (fi.open(lC, oC.get(), Gi(CC)), da.h.zb("toggleMenu", `inventory|${lC}`))
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1863-L1890` → after: `L17036-L17048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17036-L17048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17036-L17048) · [Before (L1863-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1863-L1890)

```diff
-     const LO = "CubeWarfareUi",
-       cO = "CubeWarfareFfa",
-       wO = function(WW, iW, OW, NW) {
-         let {
-           localPlayerId: PW
-         } = NW;
-         const ZW = new pW,
-           xW = "tdm" === OW ? "tdm" : "ffa";
-         let lW = null,
-           AW = null,
-           bW = null;
-         return {
-           onCreate: WW => {
-             document.body.classList.add(LO), document.body.classList.toggle(cO, "ffa" === xW), AW = new tW.d(WW, PW), bW = new mi((WW => {
-               LW.l.iZ(Oi, WW, !0)
-             }), (iW => {
- ... (12 more removed lines; see GitHub link above)
+     let zi = null,
+       Yi = !1;
+ 
+     function Ni(CC) {
+       const DC = (0, XP.d)();
+       CC === zi && DC === Yi || (zi = CC, Yi = DC, (0, Ma.s)(function(CC, DC) {
+         const lC = new Map;
+         for (let oC = CC + 1; oC <= aC.length; oC++) {
+           const aC = FP(oC, CC, DC);
+           if (aC)
+             for (const DC of iC(oC).unlocks) lC.set(DC, {
+               ...aC,
+               stepsAway: oC - CC
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1907-L1939` → after: `L17059-L17075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17059-L17075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17059-L17075) · [Before (L1907-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1907-L1939)

```diff
-   },
-   40710: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => NW
-     });
-     var mW = OW(62),
-       EW = OW(1283);
-     const NW = (0, mW.memo)((function(WW) {
-       let {
-         controller: iW
-       } = WW;
-       return (0, EW.jsxs)("div", {
-         className: "DamageFeedback",
-         ref: iW.bindElement,
-         children: [(0, EW.jsx)("div", {
-           className: "DamageFeedbackLow",
- ... (17 more removed lines; see GitHub link above)
+     }
+ 
+     function DX(CC, DC, lC) {
+       var oC, aC;
+       const PC = CC.getTargetedBlock();
+       if (!PC || ! function(CC, DC, lC) {
+           if ("Chest" !== DC) return !1;
+           const oC = CC.split("|")[0];
+           if (!vl(oC) || 0 === MD[oC].outputSlots.length) return !1;
+           const aC = yy(CC);
+           return lC[0] === aC[0] && lC[1] === aC[1] && lC[2] === aC[2]
+         }(lC, null === (oC = CC.joC(DC)) || void 0 === oC ? void 0 : oC.name, PC.normal)) return !1;
+       const [AC, KC, LC] = PC.Ry, vC = CC.getBlockId(AC, KC, LC);
+       return 0 === vC || !0 === (null === (aC = UC.j[vC]) || void 0 === aC ? void 0 : aC.canBePlacedOver)
+     }
+     var lX = lC(38480);
+ ... (1 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1941-L1964` → after: `L17077-L17078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17077-L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17077-L17078) · [Before (L1941-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1941-L1964)

```diff
-       constructor(WW, iW) {
-         let {
-           arcs: OW = !0,
-           edgeGlow: EW = !0,
-           lowHealthShade: NW = !0,
-           enabled: PW = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.api = WW, this.localPlayerId = iW, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, this.maxHealth = null, this.DE = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = WW => {
-           var iW, OW;
-           this.clearHits(), this.root = WW, this.lowLayer = null !== (iW = null === WW || void 0 === WW ? void 0 : WW.querySelector(".DamageFeedbackLow")) && void 0 !== iW ? iW : null, this.arcLayer = null !== (OW = null === WW || void 0 === WW ? void 0 : WW.querySelector(".Damag … [truncated]
-         }, this.parts = {
-           arcs: OW,
-           edgeGlow: EW,
- ... (8 more removed lines; see GitHub link above)
+       constructor(CC) {
+         this.toasts = CC, this.lastAt = -1 / 0
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1966-L1967` → after: `L17080-L17098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17080-L17098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17080-L17098) · [Before (L1966-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1966-L1967)

```diff
-       WK(WW) {
-         WW !== this.enabled && (this.enabled = WW, this.showCustomDamage(), WW || this.clearHits(), this.showRoot())
+       onAltAction(CC, DC, lC) {
+         const oC = CC.getTargetedBlock();
+         if (!oC || function(CC) {
+             const DC = CC.split("|")[0];
+             return vl(DC) || null !== uo(DC) || jC(DC) || rl.e.includes(DC)
+           }(lC) && !oX.has(lC.split("|")[0])) return;
+         const aC = CC.joC(DC);
+         if (!aC || !oX.has(aC.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
+         const PC = aC.typeObj.id,
+           [AC, KC, LC] = oC.Ry,
+           vC = CC.getBlockId(AC, KC, LC),
+           bC = UC.j[vC];
+         (0 === vC || null !== bC && void 0 !== bC && bC.Bk || null !== bC && void 0 !== bC && bC.canBePlacedOver) && CC.isSolidToPlayerBlockId(PC) && CC.canModifyBlockAt(AC, KC, LC) && CC.GlC(AC, KC, LC, PC) && !CC.GlC(AC, KC, LC, PC, DC) && (this.lastAt = Date.now(), this.toasts … [truncated]
+           baf2ToastText: [(0, MC.ee)({
+             translationKey: "buildAFactory2Game:beltStepBack"
+           }, MC.I.whiteUiText)],
+ ... (3 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1969-L1971` → after: `L17100-L17103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17100-L17103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17100-L17103) · [Before (L1969-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1969-L1971)

```diff
-       frame(WW) {
-         this.syncHealth(), this.cameraHeading = WW;
-         for (const iW of this.arcs) this.drawArcAngle(iW)
+     }
+     class PX {
+       constructor(CC) {
+         this.show = CC, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1973-L1997` → after: `L17105-L17130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17105-L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17105-L17130) · [Before (L1973-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L1973-L1997)

```diff
-       dispose() {
-         mW.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(EW)
-       }
-       showCustomDamage() {
-         document.body.classList.toggle(EW, this.enabled && this.parts.arcs)
-       }
-       showRoot() {
-         this.root && (this.root.style.display = this.enabled ? "" : "none")
-       }
-       syncHealth() {
-         const WW = this.api.getClientOption(this.localPlayerId, "_health"),
-           iW = this.api.getClientOption(this.localPlayerId, "_shield"),
-           OW = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
-         if (Object.is(WW, this.readHealth) && Object.is(iW, this.readShield) && Object.is(OW, this.readMaxHealth)) return;
-         if (this.readHealth = WW, this.readShield = iW, this.readMaxHealth = OW, null === WW || void 0 === WW || !OW) return this.lastHealthPool = null, this.maxHealth = null, this.DE = 1, this.dead = !1, void this.drawLow();
-         const mW = WW + (null !== iW && void 0 !== iW ? iW : 0);
- ... (9 more removed lines; see GitHub link above)
+       onMining(CC, DC, lC) {
+         var oC;
+         if (!DC) return this.started = null, void this.gatedThisHold.clear();
+         if (!CC) return void(this.started = null);
+         const aC = `${CC.x},${CC.y},${CC.z},${CC.eK}`;
+         if (aC === this.started) return;
+         this.started = aC;
+         const PC = qo(CC.y) ? Ny(CC.block, CC.eK, CC.level) : null;
+         if (null === PC || this.gatedThisHold.has(aC)) return;
+         this.gatedThisHold.add(aC);
+         const AC = CC.block.split("|")[0];
+         lC - (null !== (oC = this.hintedAt.get(AC)) && void 0 !== oC ? oC : -1 / 0) < 5e3 || (this.hintedAt.set(AC, lC), this.show({
+           baf2ToastText: py(PC, CC.block),
+           baf2ToastMs: 2500,
+           baf2ToastStyle: "baf2ToastWarn"
+         }))
+ ... (10 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2002-L2005` → after: `L17144-L17146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17144-L17146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17144-L17146) · [Before (L2002-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L2002-L2005)

```diff
-       onHurt(WW, iW) {
-         if (this.syncHealth(), this.dead || !this.enabled) return;
-         const OW = Math.min(1, this.takeDamageFrac(iW) / .3);
-         null !== WW && this.parts.arcs && this.showArc(WW, OW), this.parts.edgeGlow && this.flashEdge(null === WW ? null : WW - this.cameraHeading, .4 + .6 * OW)
+       return {
+         message: CC,
+         itemNames: DC([...new Set(lC)])
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2007-L2069` → after: `L17148-L17207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17148-L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17148-L17207) · [Before (L2007-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L2007-L2069)

```diff
-       takeDamageFrac(WW) {
-         if (void 0 !== WW && this.maxHealth) return WW / this.maxHealth;
-         if (performance.now() - this.lastDrop.at >= 300) return .12;
-         const {
-           frac: iW
-         } = this.lastDrop;
-         return this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, iW
-       }
-       drawLow() {
-         if (!this.lowLayer || !this.parts.lowHealthShade) return;
-         const WW = wW((NW - this.DE) / .25),
-           iW = wW((PW - this.DE) / .15000000000000002),
-           OW = this.DE < NW;
- ... (47 more removed lines; see GitHub link above)
+     }
+     const LX = "baf2MultiblockGuide";
+     const vX = new Map;
+     const bX = function(CC, DC, lC, aC) {
+       let {
+         localPlayerId: PC
+       } = aC;
+       const AC = new bK,
+         KC = new Nh,
+         vC = new Ak,
+         bC = new ak(vC),
+         cC = (CC, DC) => {
+           DC ? bC.observe(CC) : bC.unobserve(CC)
+         },
+         hC = new lk,
+         kC = new Lk(cC),
+ ... (44 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2073-L2154` → after: `L17285-L17287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17285-L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17285-L17287) · [Before (L2073-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L2073-L2154)

```diff
-       drawArcAngle(WW) {
-         const iW = WW.direction - this.cameraHeading;
-         (null === WW.drawnAngle || Math.abs(iW - WW.drawnAngle) > .005) && (WW.drawnAngle = iW, WW.element.style.rotate = `${iW}rad`)
-       }
-       flashEdge(WW, iW) {
-         var OW, mW, EW;
-         if (!this.root) return;
-         let NW = this.flashes.find((iW => null === iW.angle || null === WW ? iW.angle === WW : cW(iW.angle, WW) < .5));
-         if (!NW) {
-           const iW = document.createElement("div");
-           iW.className = "DamageFeedbackFlash";
-           const OW = iW.appendChild(document.createElement("div"));
-           OW.className = "DamageFeedbackFlashGlow", this.root.insertBefore(iW, this.arcLayer), NW = {
-             element: iW,
-             glow: OW,
-             angle: WW,
- ... (66 more removed lines; see GitHub link above)
+ 
+       function xD() {
+         (0, Xa.k)(), ED(null)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2156-L2157` → after: `L17289-L17495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17289-L17495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17289-L17495) · [Before (L2156-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L2156-L2157)

```diff
-       clearHits() {
-         for (const mW of this.arcs) {
+       let nD = new Set,
+         wD = !1;
+       const uD = {
+         onCreate: CC => {
+           yC = CC, yC.setGroundArrowStyle({
+             width: .6,
+             alpha: .5,
+             endAtSolidFace: !0
+           });
+           for (const DC of BD) {
+             const CC = MD[DC].inputSlots ? jK(AC) : nK(DC, AC, ZC, iC);
+             RD.push((0, ya.g)(DC, CC))
+           }
+           RD.push((0, Xa.I)((0, oC.createElement)(oC.Fragment, null, (0, oC.createElement)(ck, {
+             controller: kC
+           }), (0, oC.createElement)(oQ, {
+ ... (191 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2159-L2164` → after: `L17497-L17709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17497-L17709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17497-L17709) · [Before (L2159-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L2159-L2164)

```diff
-           null === (WW = mW.fade) || void 0 === WW || WW.cancel(), mW.fade = null, null === (iW = mW.pop) || void 0 === iW || iW.cancel(), mW.element.remove()
-         }
-         this.arcs.length = 0;
-         for (const mW of this.flashes) {
-           var OW;
-           null === (OW = mW.animation) || void 0 === OW || OW.cancel(), mW.element.remove()
+           if (!yC.getClientOption(PC, "canPickUpItems")) return;
+           const LC = null !== (AC = null === (KC = yC.joC(PC)) || void 0 === KC ? void 0 : KC.name) && void 0 !== AC ? AC : null,
+             vC = function(CC, DC) {
+               const lC = CC.split("|")[0];
+               return jC(lC) && DC !== Ka && "Sky Pack" !== DC ? lC : null
+             }(aC, LC);
+           if (null !== vC) return void(hD.tap(vC, performance.now()) && gi(yC, PC, vC, EC));
+           if (!Oo(LC)) return;
+           const bC = kD.isNewPress(performance.now()),
+             cC = function(CC, DC, lC) {
+               return !Oo(DC) || lC ? null : Yo(CC)
+             }(aC, LC, yC.isPlayerCrouching(PC));
+           null !== cC && bC && yC.zy(DC, lC, oC, cC)
+         },
+         onPlayerAttemptAltAction: (CC, DC, lC, oC, aC) => {
+           if (function(CC, DC, lC, oC, aC) {
+ ... (197 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2166-L2167` → after: `L17711-L17726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17711-L17726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17711-L17726) · [Before (L2166-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L2166-L2167)

```diff
-         this.flashes.length = 0
-       }
+       };
+       return uD
+     }
+   },
+   40557: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC,
+       h: () => KC
+     });
+     var oC = lC(382),
+       aC = lC(35846),
+       PC = lC(4738);
+ 
+     function AC(CC) {
+       const DC = (0, PC.c)(CC);
+       return (0, oC.ac)(CC, void 0 === DC ? void 0 : (0, aC.displayNameOf)(DC))
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2171` → after: `L17730-L17808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17730-L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17730-L17808) · [Before (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L2171)

```diff
-       return Math.abs(Math.atan2(Math.sin(WW - iW), Math.cos(WW - iW)))
+       return CC(AC(DC))
+     }
+   },
+   40594: (CC, DC, lC) => {
+     function oC(CC, DC, lC) {
+       const oC = new Set,
+         aC = new ResizeObserver(lC),
+         PC = () => {
+           const DC = new Set(document.querySelectorAll(CC));
+           let PC = !1;
+           for (const CC of oC) DC.has(CC) || (aC.unobserve(CC), oC.delete(CC), PC = !0);
+           for (const CC of DC) oC.has(CC) || (aC.observe(CC), AC.observe(CC, {
+             attributes: !0,
+             attributeFilter: ["class", "style"]
+           }), oC.add(CC));
+           PC && lC()
+ ... (63 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2175` → after: `L17823-L17828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17823-L17828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17823-L17828) · [Before (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L2175)

```diff
-       return Math.max(0, Math.min(1, WW))
+       let DC = oC.get(CC);
+       return DC || (DC = {
+         hidden: CC.hidden,
+         x: NaN,
+         y: NaN
+       }, oC.set(CC, DC)), DC
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2179` → after: `L17832-L17838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R17832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L17832-L17838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/281.js#L17832-L17838) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/281.js#L2179)

```diff
-       const OW = WW.indexOf(iW); - 1 !== OW && WW.splice(OW, 1)
+       const lC = aC(CC);
+       lC.hidden !== DC && (lC.hidden = DC, CC.hidden = DC)
+     }
+ 
+     function AC(CC, DC, lC) {
+       const oC = aC(CC);
+       oC.x === DC && oC.y === lC || (oC.x = DC, oC.y = lC, CC.style.translate = `${DC}vw ${lC}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L107) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   41084: (WW, iW, OW) => {
+   54173: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       PostMatchPodium: () => XC
+     });
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(35897),
+       KC = lC(54180),
+       LC = lC(54183),
+       vC = lC(2256),
+       bC = lC(2186),
+       cC = lC(1312),
+       hC = lC(38764),
+       kC = lC(1431);
+     const QC = [1, 0, 2],
+ ... (88 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L16` → after: `L109-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L109-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/282.js#L109-L123) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L16)

```diff
-       d: () => wW
-     });
-     var mW = OW(5397);
-     const EW = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
- 
-     function NW(WW) {
-       return new Promise(((iW, OW) => {
-         WW.onsuccess = () => {
-           iW(WW.result)
-         }, WW.onerror = () => {
-           OW(WW.error)
+       c: () => PC
+     });
+     var oC = lC(81),
+       aC = lC(4038);
+ 
+     function PC(CC, DC, lC) {
+       const PC = (0, oC.useRef)(null),
+         {
+           width: AC,
+           height: KC
+         } = (0, aC.e)(CC);
+       (0, oC.useEffect)((() => {
+         const lC = DC(CC.current);
+         return PC.current = lC, () => {
+           lC.close(), PC.current = null
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L18-L29` → after: `L125-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L125-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/282.js#L125-L147) · [Before (L18-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/282.js#L18-L29)

```diff
-       }))
-     }
- 
-     function PW(WW) {
-       return new Promise(((iW, OW) => {
-         WW.oncomplete = () => {
-           iW()
-         }, WW.onerror = () => {
-           OW(WW.error)
-         }, WW.onabort = () => {
-           var iW;
-           OW(null !== (iW = WW.error) && void 0 !== iW ? iW : new Error("IndexedDB transaction aborted"))
+       }), [CC, DC]), (0, oC.useEffect)((() => {
+         AC <= 0 || KC <= 0 || PC.current.resize(AC, KC)
+       }), [AC, KC]), (0, oC.useEffect)((() => {
+         PC.current.show(lC)
+       }), [lC])
+     }
+   },
+   54180: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => hC,
+       g: () => cC,
+       j: () => LC
+     });
+     var oC = lC(39204),
+       aC = lC(40763);
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L31-L52` → after: `L149-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L149-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/282.js#L149-L180) · [Before (L31-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/282.js#L31-L52)

```diff
-       }))
-     }
- 
-     function LW(WW) {
-       return IDBKeyRange.bound([WW], [WW, []])
-     }
- 
-     function cW(WW, iW) {
-       return IDBKeyRange.bound([WW, iW], [WW, iW, []])
-     }
-     class wW {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
- ... (6 more removed lines; see GitHub link above)
+       })))
+     }
+ 
+     function AC(CC, DC, lC) {
+       return {
+         RP: 3200,
+         loop: !0,
+         xP: {
+           Root: {
+             timeline: [0, .5, 1].map((CC => ({
+               timeFraction: CC,
+               position: {
+                 uP: "catmull-rom-spline",
+                 point: [0, .5 === CC ? .18 : 0, 0]
+               }
+             })))
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L55-L249` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/282.js#L183-L189) · [Before (L55-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/282.js#L55-L249)

```diff
-       putRecording(WW) {
-         this.write(["recordings"], (iW => {
-           iW.objectStore("recordings").put(WW)
-         }))
-       }
-       putVideoSequence(WW, iW, OW) {
-         this.write(["recordings", "videoSequences"], (mW => {
-           mW.objectStore("recordings").put(WW), mW.objectStore("videoSequences").put({
-             recordingId: WW.recordingId,
-             segmentId: iW,
-             sequence: OW
-           })
-         }))
-       }
-       appendVideo(WW, iW) {
-         this.write(["videoHeaders", "videoChunks"], (OW => {
- ... (179 more removed lines; see GitHub link above)
+     }
+     const KC = AC([0, 0, 0], [0, 0, 0], .07),
+       LC = (0, aC.b)((0, oC.g)(KC), "mobIdle"),
+       vC = AC([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       bC = AC([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       cC = (0, aC.b)((0, oC.g)(vC), "gunReady"),
+       hC = (0, aC.b)((0, oC.g)(bC), "gunAimed")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L251` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/282.js#L191) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/282.js#L251)

```diff
-   41041: (WW, iW, OW) => {
+   40763: (CC, DC, lC) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L253-L258` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/282.js#L193-L196) · [Before (L253-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/282.js#L253-L258)

```diff
-       e: () => cW,
-       h: () => NW,
-       l: () => LW
-     });
-     var mW = OW(41035);
-     const EW = new TextEncoder;
+       b: () => aC,
+       e: () => PC
+     });
+     const oC = new WeakMap;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L261-L307` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/282.js#L199) · [Before (L261-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/282.js#L261-L307)

```diff
-       return new Blob([EW.encode(`${JSON.stringify(WW)}\n`), iW], {
-         type: "text/plain"
-       })
-     }
-     class PW {
-       constructor(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = WW, this.relay = iW, this.nowMs = OW, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(WW, iW, OW, EW, PW) {
-         if (this.goesDirect(iW, OW)) return null;
-         const LW = NW({
-             token: this.token,
-             contentType: OW,
-             target: WW
-           }, iW),
- ... (31 more removed lines; see GitHub link above)
+       return oC.set(CC, DC), CC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L311-L783` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/282.js#L203-L205) · [Before (L311-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/282.js#L311-L783)

```diff
-       return void 0 === (null === WW || void 0 === WW ? void 0 : WW.relay) ? null : new PW(WW.token, WW.relay)
-     }
-     class cW {
-       constructor() {
-         this.relays = new Map
-       }
-       for (WW) {
-         let iW = this.relays.get(WW.recordingId);
-         return void 0 === iW && (iW = LW(WW.partJoiner), this.relays.set(WW.recordingId, iW)), iW
-       }
-     }
-   },
-   41067: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => AW,
-       f: () => lW,
- ... (457 more removed lines; see GitHub link above)
+       var DC;
+       return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L73) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   41109: (WW, iW, OW) => {
+   41870: (CC, DC, lC) => {
+     CC.exports = aC;
+     var oC = lC(393);
+ 
+     function aC(CC, DC) {
+       if (!(this instanceof aC)) return new aC(CC, DC);
+       var lC = oC.create();
+       oC.add(lC, CC, DC), this.base = oC.min(oC.create(), CC, lC), this.vec = oC.clone(DC), this.max = oC.max(oC.create(), CC, lC), this.mag = oC.length(this.vec)
+     }
+     var PC = aC.prototype;
+     PC.width = function() {
+       return this.vec[0]
+     }, PC.height = function() {
+       return this.vec[1]
+     }, PC.depth = function() {
+       return this.vec[2]
+ ... (54 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L75) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L6)

```diff
-       c: () => sw,
+       e: () => KC,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9-L131` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L78-L79) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L9-L131)

```diff
-     const mW = "0.9.4",
-       EW = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: mW
-       };
-     var NW = EW;
-     const PW = "$early_access_features",
-       LW = "$active_feature_flags",
-       cW = "$feature_flag_details",
-       wW = "$feature_flag_errors",
-       tW = "$feature_flag_evaluated_at",
-       ZW = "$feature_flag_request_id",
-       xW = "$minimal_flag_called_events",
-       lW = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var oC = lC(3009);
+     let aC = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L133-L134` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L81-L82) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L133-L134)

```diff
-     function AO(WW, iW) {
-       return -1 !== WW.indexOf(iW)
+     function PC(CC) {
+       return null !== aC && CC === aC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L143-L161` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L85-L86) · [Before (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L143-L161)

```diff
-     function UO(WW) {
-       var iW;
-       const OW = [];
-       return null !== (iW = JSON.stringify(WW, (function(WW, iW) {
-         if ("bigint" == typeof iW) return iW.toString();
-         if ("function" != typeof iW && "symbol" != typeof iW) {
-           if (iW instanceof Error) return {
-             name: iW.name,
-             message: iW.message,
-             stack: iW.stack
-           };
-           if (iW && "object" == typeof iW) {
-             for (; OW.length > 0 && OW[OW.length - 1] !== this;) OW.pop();
-             if (OW.includes(iW)) return "[Circular]";
-             OW.push(iW)
-           }
- ... (3 more removed lines; see GitHub link above)
+     function AC() {
+       this.ZN = !1, this.stopPropagation = !1, this.FN = !1, this.disabled = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L163-L175` → after: `L88-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L88-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L88-L127) · [Before (L163-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L163-L175)

```diff
-     const kO = Object.prototype,
-       sO = kO.hasOwnProperty,
-       MO = kO.toString,
-       KO = Array.isArray || function(WW) {
-         return "[object Array]" === MO.call(WW)
-       },
-       SO = WW => "function" == typeof WW,
-       YO = WW => WW === Object(WW) && !KO(WW),
-       yO = WW => {
-         if (YO(WW)) {
-           for (const iW in WW)
-             if (sO.call(WW, iW)) return !1;
-           return !0
+     class KC {
+       constructor(CC, DC) {
+         this.version = "0.7.0";
+         var lC = Object.assign({}, new AC, DC || {});
+         this.element = CC || document, this.ZN = !!lC.ZN, this.stopPropagation = !!lC.stopPropagation, this.FN = !!lC.FN, this.disabled = !!lC.disabled, this.filterEvents = (CC, DC) => !0, this.ignoreEvent = CC => !1, this.down = new oC.EventEmitter, this.up = new oC.EventEmitter … [truncated]
+           dx: 0,
+           dy: 0,
+           OlC: 0,
+           VlC: 0,
+           HlC: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? vC(this) : document.addEventListener("DOMContentLoaded", (CC => {
+           vC(this)
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L177-L188` → after: `L129-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L129-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L129-L138) · [Before (L177-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L177-L188)

```diff
-         return !1
-       },
-       TO = WW => void 0 === WW,
-       JO = WW => "[object String]" == MO.call(WW),
-       hO = WW => JO(WW) && 0 === WW.trim().length,
-       HO = WW => null === WW,
-       nO = WW => TO(WW) || HO(WW),
-       uO = WW => "[object Number]" == MO.call(WW) && WW == WW,
-       oO = WW => uO(WW) && WW > 0,
-       dO = WW => "[object Boolean]" === MO.call(WW),
-       eO = WW => AO(xO, WW),
-       vO = WW => AO(lO, WW);
+         return CC
+       }
+       jc() {
+         LC(this.mN), LC(this.pressCount), LC(this.releaseCount)
+       }
+     }
+ 
+     function LC(CC) {
+       for (var DC in CC) CC[DC] = 0
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L191` → after: `L141-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L141-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L141-L147) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L191)

```diff
-       return null === WW || "object" != typeof WW
+       window.addEventListener("keydown", yC.bind(null, CC, !0), !1), window.addEventListener("keyup", yC.bind(null, CC, !1), !1);
+       var DC = {
+         passive: !0
+       };
+       CC.element.addEventListener("touchstart", kC.bind(void 0, CC), {
+         passive: !1
+       }), CC.element.addEventListener("touchend", rC.bind(void 0, CC), DC), CC.element.addEventListener("mousedown", iC.bind(null, CC, !0), DC), window.document.addEventListener("mouseup", iC.bind(null, CC, !1), DC), CC.element.addEventListener("touchmove", XC.bind(null, CC), DC) … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L195` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L154) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L195)

```diff
-       return {}.toString.call(WW) === `[object ${iW}]`
+       DC.preventDefault(), QC(DC)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L199-L207` → after: `L158-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L158-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L158-L165) · [Before (L199-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L199-L207)

```diff
-       switch ({}.toString.call(WW)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return fO(WW, Error)
+       let DC = !1;
+       for (let lC = 0; lC < CC.touches.length; ++lC)
+         if (CC.touches[lC].identifier === hC) {
+           DC = !0;
+           break
+         } if (!DC) {
+         const DC = CC.changedTouches[0];
+         bC = DC.clientX, cC = DC.clientY, hC = DC.identifier
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L211-L212` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L169-L170) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L211-L212)

```diff
-     function pO(WW) {
-       return "u" > typeof Event && fO(WW, Event)
+     function rC(CC, DC) {
+       for (var lC = DC.changedTouches, oC = 0; oC < lC.length; ++oC) lC[oC].identifier === hC && (hC = null)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L215-L219` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L173-L177) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L215-L219)

```diff
-     function fO(WW, iW) {
-       try {
-         return WW instanceof iW
-       } catch (WW) {
-         return !1
+     function yC(CC, DC, lC) {
+       if (!CC.ignoreEvent(lC)) try {
+         uC(CC, lC), DC && lC.isTrusted && !lC.repeat && CC._keyStates[lC.code] && jC(CC, lC.code)
+       } finally {
+         SC(lC.code, DC, CC, lC)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L226-L231` → after: `L181-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L181-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L181-L195) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L226-L231)

```diff
-     function qO(WW, iW, OW, mW, EW, NW, PW) {
-       try {
-         var LW = WW[NW](PW),
-           cW = LW.value
-       } catch (WW) {
-         return void OW(WW)
+     function iC(CC, DC, lC) {
+       if (!CC.ignoreEvent(lC)) try {
+         uC(CC, lC)
+       } finally {
+         ! function(CC, DC, lC) {
+           if ("pointerId" in lC)
+             if (DC) {
+               if (null !== CC._touches.currID) return;
+               CC._touches.currID = lC.pointerId
+             } else {
+               if (CC._touches.currID !== lC.pointerId) return;
+               CC._touches.currID = null
+             } var oC = "button" in lC ? lC.button + 1 : 1;
+           SC("Mouse" + oC, DC, CC, lC)
+         }(CC, DC, lC)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L236-L245` → after: `L199-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L199-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L199-L215) · [Before (L236-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L236-L245)

```diff
-     function RO(WW) {
-       return function() {
-         var iW = this,
-           OW = arguments;
-         return new Promise((function(mW, EW) {
-           var NW = WW.apply(iW, OW);
- 
-           function PW(WW) {
-             qO(NW, mW, EW, PW, LW, "next", WW)
-           }
+     function XC(CC, DC) {
+       var lC = DC.movementX || DC.mozMovementX || 0,
+         oC = DC.movementY || DC.mozMovementY || 0;
+       if (DC.touches && 0 === (lC | oC)) {
+         var aC = function(CC) {
+           QC(CC);
+           for (let DC = 0; DC < CC.changedTouches.length; ++DC)
+             if (CC.changedTouches[DC].identifier == hC) {
+               const lC = CC.changedTouches[DC],
+                 oC = [lC.clientX - bC, lC.clientY - cC];
+               return bC = lC.clientX, cC = lC.clientY, oC
+             } return console.error(`Did not find touch id ${hC}`), [0, 0]
+         }(DC);
+         lC = aC[0], oC = aC[1]
+       }
+       CC.mN.dx += lC, CC.mN.dy += oC
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L247-L251` → after: `L217-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L217-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L217-L228) · [Before (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L247-L251)

```diff
-           function LW(WW) {
-             qO(NW, mW, EW, PW, LW, "throw", WW)
-           }
-           PW(void 0)
-         }))
+     function RC(CC, DC) {
+       uC(CC, DC);
+       var lC = 1;
+       switch (DC.deltaMode) {
+         case 0:
+           lC = 1;
+           break;
+         case 1:
+           lC = 12;
+           break;
+         case 2:
+           lC = CC.element.clientHeight || window.innerHeight
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L274-L275` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L233-L234) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L274-L275)

```diff
-     function rO(WW, iW, OW, mW, EW) {
-       return iW > OW && (mW.warn("min cannot be greater than max."), iW = OW), uO(WW) ? WW > OW ? (mW.warn(" cannot be  greater than max: " + OW + ". Using max value instead."), OW) : iW > WW ? (mW.warn(" cannot be less than min: " + iW + ". Using min value instead."), iW) : WW : … [truncated]
+     function EC(CC, DC) {
+       if (!CC.FN) return DC.preventDefault(), !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L277-L297` → after: `L236-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L236-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L236-L244) · [Before (L277-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L277-L297)

```diff
-     var zO = class {
-       constructor(WW) {
-         this._buckets = {}, this._onBucketRateLimited = WW._onBucketRateLimited, this._bucketSize = rO(WW.bucketSize, 0, 100, WW._logger), this._refillRate = rO(WW.refillRate, 0, this._bucketSize, WW._logger), this._refillInterval = rO(WW.refillInterval, 0, 864e5, WW._logger)
-       }
-       _applyRefill(WW, iW) {
-         const OW = Math.floor((iW - WW.lastAccess) / this._refillInterval);
-         OW > 0 && (WW.tokens = Math.min(WW.tokens + OW * this._refillRate, this._bucketSize), WW.lastAccess = WW.lastAccess + OW * this._refillInterval)
-       }
-       consumeRateLimit(WW) {
-         var iW;
-         const OW = Date.now(),
-           mW = String(WW);
-         let EW = this._buckets[mW];
-         return EW ? this._applyRefill(EW, OW) : (EW = {
-           tokens: this._bucketSize,
-           lastAccess: OW
- ... (5 more removed lines; see GitHub link above)
+     var xC = {
+       AltLeft: "altKey",
+       AltRight: "altKey",
+       ControlLeft: "ctrlKey",
+       ControlRight: "ctrlKey",
+       ShiftLeft: "shiftKey",
+       ShiftRight: "shiftKey",
+       MetaLeft: "metaKey",
+       MetaRight: "metaKey"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L476-L486` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L247-L248) · [Before (L476-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L476-L486)

```diff
-     function PE(WW) {
-       let iW = "";
-       for (let OW = 0; WW.length > OW; OW++) {
-         const mW = WW.charCodeAt(OW);
-         if (55296 > mW || mW > 56319) iW += 56320 > mW || mW > 57343 ? WW[OW] : "\ufffd";
-         else {
-           const mW = WW.charCodeAt(OW + 1);
-           56320 > mW || mW > 57343 ? iW += "\ufffd" : (iW += WW[OW] + WW[OW + 1], OW++)
-         }
-       }
-       return iW
+     function nC(CC, DC) {
+       return !!CC[xC[DC]] || ("AltRight" === DC || "ControlLeft" === DC) && "function" === typeof CC.getModifierState && !0 === CC.getModifierState("AltGraph")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L490-L498` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L252-L253) · [Before (L490-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L490-L498)

```diff
-       if (!iW) return WW;
-       let OW = [];
-       try {
-         OW = Object.keys(iW)
-       } catch (WW) {
-         OW = []
-       }
-       for (const mW of OW) {
-         let OW;
+       for (var lC in CC._modifiersHeldThroughBlur = {}, xC) CC._keyStates[lC] && (CC._modifiersHeldThroughBlur[lC] = !0);
+       DC && DC.isTrusted && function() {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L500` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L255) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L500)

```diff
-           OW = iW[mW]
+           return window.self !== window.top
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L502` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L257) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L502)

```diff
-           OW = NE
+           return !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L504-L511` → after: `L259-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L259-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L259-L262) · [Before (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L504-L511)

```diff
-         Object.defineProperty(WW, mW, {
-           value: OW,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return WW
+       }() && (clearTimeout(CC._blurRelease), CC._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var DC in CC._modifiersHeldThroughBlur = {}, CC._keyStates) CC._keyStates[DC] && !/^Mouse\d/.test(DC) && jC(CC, DC)
+       }), 0))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L545-L546` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L266-L268) · [Before (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L545-L546)

```diff
-       return "string" == typeof(OW = WW) && tE.test(OW) ? WW : iW();
-       var OW
+       var lC = CC._modifiersHeldThroughBlur;
+       if (lC && DC.isTrusted && document.hasFocus())
+         for (var oC in lC) delete lC[oC], CC._keyStates[oC] && oC !== DC.code && (nC(DC, oC) || jC(CC, oC))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L550` → after: `L272-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L272-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L272-L278) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L550)

```diff
-       const OW = new Error(iW);
+       const lC = {
+           code: DC,
+           preventDefault: () => {},
+           stopPropagation: () => {}
+         },
+         oC = aC;
+       aC = lC;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L552-L563` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L280-L283) · [Before (L552-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L552-L563)

```diff
-         Object.defineProperty(OW, "name", {
-           value: WW,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
-         })
-       } catch (WW) {}
-       return OW
-     }
- 
-     function lE(WW) {
-       return WW ? WW.split("#")[0] : WW
+         SC(DC, !1, CC, lC)
+       } finally {
+         aC = oC
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L566-L571` → after: `L286-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L286-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L286-L302) · [Before (L566-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L566-L571)

```diff
-     function AE(WW) {
-       try {
-         return WW()
-       } catch (WW) {
-         return
-       }
+     function SC(CC, DC, lC, oC) {
+       var aC = lC._keyBindmap[CC];
+       aC && (BC(lC._keyStates[CC], DC) && (lC._keyStates[CC] = DC, aC.forEach((CC => {
+         (!lC.filterEvents || lC.filterEvents(oC, CC)) && function(CC, DC, lC, oC) {
+           var aC = DC ? lC.pressCount : lC.releaseCount;
+           aC[CC] = (aC[CC] || 0) + 1;
+           var PC = lC._bindPressCount[CC] || 0;
+           (PC += DC ? 1 : -1) < 0 && (PC = 0);
+           lC._bindPressCount[CC] = PC;
+           var AC = lC.state[CC];
+           if (BC(AC, PC)) {
+             lC.state[CC] = PC > 0;
+             var KC = DC ? lC.down : lC.up;
+             lC.disabled || KC.emit(CC, oC)
+           }
+         }(CC, DC, lC, oC)
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L575-L576` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L306) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L575-L576)

```diff
-       const OW = setTimeout(WW, iW);
-       return null != OW && OW.unref && (null == OW || OW.unref()), OW
+       return CC ? !DC : DC
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L578-L580` → after: `L308-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L308-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L308-L383) · [Before (L578-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L578-L580)

```diff
- 
-     function jE(WW, iW, OW) {
-       return UE.apply(this, arguments)
+   },
+   41850: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC
+     });
+     class oC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
+         this.Tm = !1, this.qm = !1, this.Yy = 30, this.zW = 0, this.Jm = 100, this.ki = !1, this.fullscreen = !1, this.uE = function(CC) {}, this.Wm = function(CC, DC, lC) {}, this.sc = function() {}, this.aE = function() {}, this.lG = function() {}, this.onFullscreenChanged = fu … [truncated]
+           function(CC) {
+             if ("loading" === document.readyState) {
+               var DC = () => {
+                 document.removeEventListener("readystatechange", DC), CC()
+               };
+               document.addEventListener("readystatechange", DC)
+ ... (60 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L584-L599` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L387-L388) · [Before (L584-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L584-L599)

```diff
-       return (UE = RO((function*(WW, iW, OW) {
-         let mW;
-         try {
-           return yield Promise.race([WW, new Promise(((WW, EW) => {
-             mW = bE((() => {
-               try {
-                 null == OW || OW(), WW()
-               } catch (WW) {
-                 EW(WW)
-               }
-             }), iW)
-           }))])
-         } finally {
-           clearTimeout(mW)
-         }
-       }))).apply(this, arguments)
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
+       this.nowObject = performance || Date, this.pollTime = CC, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
```
