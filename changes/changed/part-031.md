# Changed — Bundle Modifications Report (Part 031 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `31 / 106` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 30. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L509-L511` → after: `L857-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L857-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L857-L905) · [Before (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L509-L511)

```diff
-     const GT = new class {
-       constructor(TT) {
-         this.deps = TT, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+ 
+     function Lo(pp, op) {
+       const [gp, Zp] = (0, Oo.g)(pp, op, window.devicePixelRatio);
+       ao.setSize(Math.max(gp, Math.floor(pp)), Math.max(Zp, Math.floor(op)))
+     }
+     let ko = 0;
+     class Mo {
+       constructor(pp, op) {
+         var gp;
+         this.framing = op, this.ready = So, this.dev = {
+           canvas: () => Ao,
+           captureFrame: pp => (0, Do.e)((() => this.closed ? null : Ao), (pp => {
+             const op = Io.onAfterRenderObservable.addOnce(pp);
+             return () => {
+               Io.onAfterRenderObservable.remove(op)
+             }
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L513` → after: `L907-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L907-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L907-L916) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L513)

```diff
-       play(TT, wT) {
+       isReady() {
+         return !!bo
+       }
+       setCosmetic(pp, op) {
+         Jo(pp, op)
+       }
+       setArmour(pp) {}
+       setParked(pp) {}
+       setStill(pp) {}
+       setNametag(pp) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L515-L528` → after: `L918-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L918-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L918-L1003) · [Before (L515-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L515-L528)

```diff
-         if (!this.deps.enabled()) return;
-         const dT = xT[TT],
-           yT = null !== wT && void 0 !== wT ? wT : dT.pattern;
-         if (null === yT) return void console.warn("No vibration pattern for", TT);
-         const rT = this.deps.now();
-         rT - this.lastAnyAt < 40 && dT.priority < this.playingPriority || rT - (null !== (NT = this.lastAt.get(TT)) && void 0 !== NT ? NT : -1 / 0) < dT.minGapMs || rT < this.playingUntil && dT.priority < this.playingPriority || (this.lastAt.set(TT, rT), this.lastAnyAt = rT, this … [truncated]
-       }
-     }({
-       vibrate: TT => {
-         navigator.vibrate([...TT])
-       },
-       now: () => performance.now(),
-       enabled: () => YT() && dT.b.get("isTouchScreen") && dT.b.get("clientEscMenuOptions").vibration && !(0, yT.i)()
-     })
+         null === (op = Vo) || void 0 === op || op.set(pp)
+       }
+       playEmote(pp) {
+         if (!io) return;
+         if (!pp) return void io.stopAnimation(ap.d.Emote);
+         const op = (0, Op.h)((0, Dp.l)(pp).animation);
+         io.startAnimation(op, ap.d.Emote, 0, Dp.e)
+       }
+       async untilDrawn(pp) {
+         if (await yo(), "cape" === pp && jo) {
+           const pp = jo.material,
+             op = null === pp || void 0 === pp ? void 0 : pp.diffuseTexture;
+           op && !op.isReady() && (await new Promise((pp => {
+             op.onLoadObservable.addOnce((() => {
+               pp()
+             }))
+ ... (70 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L530` → after: `L1005-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L1005-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L1005-L1014) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L530)

```diff
-   37467: (TT, wT, NT) => {
+   40646: (pp, op, gp) => {
+     function Zp(pp, op, gp) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
+       const Zp = document.createElement("canvas");
+       return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
+     }
+ 
+     function Tp(pp, op) {
+       return pp.getContext("2d", op)
+     }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L534` → after: `L1048-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L1048-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/206.js#L1048-L1055) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/206.js#L534)

```diff
-     const dT = 10
+     const Zp = 4e5,
+       Tp = 2;
+ 
+     function zp(pp, op, gp) {
+       let [zp, Op] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [pp, op], Dp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zp, ap = Math.min(Number.isFinite(gp) && gp > 0 ? gp : 1, Tp);
+       const Bp = Math.max(0, zp, pp) * Math.max(0, Op, op) * ap * ap;
+       return Bp > Dp && (ap *= Math.sqrt(Dp / Bp)), [Math.max(1, Math.floor(Math.max(0, pp) * ap)), Math.max(1, Math.floor(Math.max(0, op) * ap))]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/207.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/207.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L6)

```diff
-   11674: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       default: () => Kw
+   41554: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L49` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L8-L26) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L8-L49)

```diff
-     var dT = NT(1901),
-       yT = NT(26),
-       rT = NT(6734),
-       xT = NT(78),
-       YT = NT(1826);
-     var GT = NT(2496),
-       oT = NT(1891),
-       VT = NT(1720),
-       hT = NT(1414),
-       mT = NT(11678),
-       WT = NT(11687),
-       BT = NT(11694),
-       FT = NT(2918),
-       RT = NT(714),
-       ST = NT(1345),
-       AT = NT(1407),
- ... (26 more removed lines; see GitHub link above)
+     var Zp = gp(11669),
+       Tp = gp(2670),
+       zp = gp(1946);
+ 
+     function Op(pp) {
+       (0, Tp.d)("shotDamageToShow", pp);
+       const op = (0, Zp.f)(pp);
+       (0, zp.f)("yourAttackHit", op), (0, zp.f)("localGunHitmarker", pp), (0, zp.f)("damagedByOtherPlayer", op)
+     }
+   },
+   41496: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => ap
+     });
+     var Zp = gp(127),
+       Tp = gp(18),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L52-L54` → after: `L29-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L29-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L29-L132) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L52-L54)

```diff
-       (0, xT.useEffect)((() => {
-         vT.i.skipPlayWait()
-       }), [])
+       const pp = (0, Dp.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: op,
+           review: gp
+         } = (0, zp.i)("connectedGame");
+       return () => {
+         gp ? (0, Dp.navigateToHomePage)() : (0, Op.mb)((() => {
+           (0, Tp.j)("inGameReplay"), pp((0, Zp.c)(op))
+         }), "video_start")
+       }
+     }
+   },
+   43589: (pp, op, gp) => {
+     function Zp(pp) {
+       return "CubeBlock" === pp || "SlabBlock" === pp || "StairsBlock" === pp
+     }
+ ... (88 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L59-L60` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L137) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L59-L60)

```diff
-         onApply: wT,
-         onSkip: NT
+         result: op
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L64-L75` → after: `L141-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L141-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L141-L204) · [Before (L64-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L64-L75)

```diff
-       } = (0, hT.G)();
-       return OT(), (0, JT.jsx)(pT.g, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, JT.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [dT("customTexturePack:downloadPrompt"), (0, JT.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: dT("customTexturePack:authorWarning")
-           }), (0, JT.jsx)("div", {
-             className: "CustomTexturePackDownloaderSecondaryText",
-             children: dT("customTexturePack:existingPackSaved")
+       } = (0, rp.D)(), Zp = op[3];
+       return (0, Ap.jsxs)("div", {
+         className: ap()("BedwarsResultHeading", {
+           Won: "win" === op[1]
+         }),
+         children: [(0, Ap.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: Lp(gp, op)
+         }), "" !== Zp && (0, Ap.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, Fp.m)(Zp),
+           children: gp(`${yp}teamWins`, {
+             team: (0, Fp.j)(gp, Zp)
+           })
+         })]
+       })
+ ... (48 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L78-L85` → after: `L207-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L207-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L207-L231) · [Before (L78-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L78-L85)

```diff
-         confirm: {
-           text: "general:apply",
-           onClick: wT
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: NT
-         }
+         footer: (0, Ap.jsxs)(Ap.Fragment, {
+           children: [(0, Ap.jsx)("span", {
+             className: "BedwarsBoardWatching",
+             children: Dp.length > 0 && (0, Ap.jsxs)(Ap.Fragment, {
+               children: [(0, Ap.jsx)(Cp.e, {
+                 name: "eye"
+               }), " ", Tp(`${yp}watching`, {
+                 count: Dp.length
+               }), " ", (0, Ap.jsx)("span", {
+                 className: "BedwarsBoardWatchingNames",
+                 children: Dp.map(Ip).join(", ")
+               })]
+             })
+           }), (0, Ap.jsx)(Up.d, {
+             onClick: () => {
+               (0, zp.l)(), bp.b.openPage(Bp.t.LOBBY_LEADERBOARD)
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L91-L92` → after: `L237-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L237-L239) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L91-L92)

```diff
-         onRetry: wT,
-         onSkip: NT
+         team: [op, gp, Zp, , Tp],
+         mine: zp,
+         rows: Op
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L94-L104` → after: `L241-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L241-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L241-L304) · [Before (L94-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L94-L104)

```diff
-       return OT(), (0, JT.jsx)(pT.g, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: wT
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: NT
+       const {
+         t: Dp
+       } = (0, rp.D)(), Bp = (0, Vp.n)(), Ip = (0, Vp.j)(), lp = (0, qp.i)("lobbyLeaderboardRows"), bp = (0, qp.i)("players"), jp = [{
+         key: "name",
+         header: (0, Ap.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, Ap.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, Ap.jsx)(np, {
+               team: op,
+               gone: "gone" === gp
+             }), (0, Fp.j)(Dp, op), zp && (0, Ap.jsxs)("span", {
+               className: "MatchBoardYou",
+               children: [" \xb7 ", Dp(`${yp}you`)]
+             })]
+           }), (0, Ap.jsxs)("span", {
+ ... (48 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L108-L122` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L308-L310) · [Before (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L108-L122)

```diff
-     async function IT(TT, wT) {
-       let NT = !1;
-       const dT = VT.NotificationProvider.showCustomPopup({
-           body: wT => TT((() => {
-             NT = !0, wT()
-           }), wT),
-           disableExitButton: !0,
-           disablePressBackgroundToClose: !0
-         }),
-         yT = () => {
-           dT.tearDownNotification()
-         };
-       return null === wT || void 0 === wT || wT.addEventListener("abort", yT, {
-         once: !0
-       }), await dT.getResult(), null === wT || void 0 === wT || wT.removeEventListener("abort", yT), NT && !(null !== wT && void 0 !== wT && wT.aborted)
+ 
+     function Wp(pp) {
+       return 3 === pp || 5 === pp || 6 === pp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L125-L129` → after: `L313-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L313-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L313-L319) · [Before (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L125-L129)

```diff
-     function tT() {
-       return IT(((TT, wT) => (0, JT.jsx)(CT, {
-         onApply: TT,
-         onSkip: wT
-       })))
+     function cp(pp, op) {
+       var gp;
+       if ((null === pp || void 0 === pp ? void 0 : pp.name) !== op) return op;
+       const Zp = null === (gp = pp.cosmetics) || void 0 === gp ? void 0 : gp.nameColour;
+       return (0, Ap.jsx)(ip.d, {
+         text: (0, Ip.m)(pp.ranks, op, Zp === lp.c ? void 0 : Zp)
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L131-L156` → after: `L321-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L321-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L321-L340) · [Before (L131-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L131-L156)

```diff
-     tT.failed = (TT, wT) => {
-       return (0, aT.h)(wT) ? Promise.resolve(!1) : IT(((TT, wT) => (0, JT.jsx)(ZT, {
-         onRetry: TT,
-         onSkip: wT
-       })), NT);
-       var NT
-     };
-     let QT = {
-       wanted: !1
-     };
-     let HT = null;
- 
-     function Tw(TT) {
-       TT.setGamePackConfirm(tT), HT = TT
-     }
-     var ww = NT(1187),
- ... (10 more removed lines; see GitHub link above)
+ 
+     function Gp(pp) {
+       var op, gp;
+       const Zp = null === pp || void 0 === pp || null === (op = pp.values) || void 0 === op ? void 0 : op.rank,
+         Tp = null === pp || void 0 === pp || null === (gp = pp.values) || void 0 === gp ? void 0 : gp.mmrDisplay;
+       return void 0 === Zp || void 0 === Tp ? null : (0, Ap.jsxs)(Ap.Fragment, {
+         children: [(0, Ap.jsx)(ip.d, {
+           text: Zp
+         }), " \xb7 ", (0, Ap.jsx)(ip.d, {
+           text: Tp
+         })]
+       })
+     }
+     var wp = gp(65367);
+     const Pp = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L158` → after: `L342-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L342-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L342-L444) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L158)

```diff
-         super("A later join started before matchmaking ahead could")
+         super(Hp, {
+           hud: {
+             wire: null,
+             scheduleAt: [],
+             shrinkAt: 0,
+             matchEventAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+           leaderboard: [],
+ ... (87 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L161-L171` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L447-L449) · [Before (L161-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L161-L171)

```diff
-     var mw = NT(6819),
-       Ww = NT(11731),
-       Bw = NT(1553),
-       Fw = NT(2221),
-       Rw = NT(11738),
-       Sw = NT(1125),
-       Aw = NT(11745),
-       Dw = NT(1870),
-       Mw = NT(1145),
-       uw = NT(3160),
-       fw = NT(926);
+     var xp = gp(65375),
+       Qp = gp(65379),
+       Ep = gp(65383);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L173-L174` → after: `L451-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L451-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L451-L563) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L173-L174)

```diff
-     function kw() {
-       !(0, fw.e)("portrait_fov_v1") && (0, Mw.i)() && ((0, fw.j)("portrait_fov_v1"), (0, uw.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Dw.flushClientAnalyticsEvents)())
+     function hp(pp) {
+       let {
+         store: op,
+         votes: gp,
+         mode: Zp
+       } = pp;
+       const Tp = (0, Rp.e)(op, "lobby");
+       if ("lobby" !== Tp.wire[0]) return null;
+       const zp = Tp.wire;
+       return (0, Ap.jsx)(xp.c, {
+         status: (0, Ap.jsx)(tp, {
+           wire: zp,
+           startsAt: Tp.startsAt
+         }),
+         cards: zp[7].length > 0 && (0, Ap.jsx)(Ep.c, {
+           maps: zp[7],
+ ... (97 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L178-L181` → after: `L566-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L566-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L566-L588) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L178-L181)

```diff
-     function Uw(TT, wT, NT) {
-       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KT.i)();
-       const yT = (0, KT.f)((0, cT.c)(TT, wT), dT);
-       return void 0 === NT ? yT : (0, cT.k)(yT, NT)
+     function Bo(pp) {
+       let {
+         myTeam: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, rp.D)();
+       return (0, Ap.jsxs)("div", {
+         className: "BedwarsBedLostBanner",
+         children: [(0, Ap.jsxs)("div", {
+           className: "BedwarsBedLostTitle FullyFancyText",
+           children: [(0, Ap.jsx)("span", {
+             className: "BedwarsBedLostItem",
+             children: (0, Ap.jsx)(vp.b, {
+               itemName: (0, Fp.f)(op),
+               amount: 0
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L184-L185` → after: `L591-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L591-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L591-L654) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L184-L185)

```diff
-     function lw() {
-       GT.gameBridge.send("setLookSensitivity", (0, Aw.d)())
+     function Io(pp) {
+       let {
+         hud: op,
+         wire: gp,
+         moments: Tp,
+         matchEvents: zp,
+         onToastsUnder: Op
+       } = pp;
+       const [Dp, Bp] = (0, Zp.useState)(null), [Ip, lp] = (0, Zp.useState)(null), {
+         top: bp
+       } = (0, oo.I)(Ip, Dp), {
+         isTouchScreen: jp
+       } = (0, Kp.m)(["isTouchScreen"]), qp = (0, Zo.p)(go.g) && jp;
+       (0, To.d)(Ip, bp),
+       function(pp, op, gp) {
+         (0, zo.d)(pp, op, Oo, gp && (pp => {
+ ... (48 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L190-L195` → after: `L658-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L658-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L658-L701) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L190-L195)

```diff
-       return FT.d.setupDiscordLobby(TT, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: TT
-       }))).catch((TT => (console.error("Failed to setup discord lobby", TT), {
-         next: "back"
-       })))
+       let {
+         team: op,
+         mine: gp,
+         flashing: Zp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, rp.D)(), {
+         isTouchScreen: zp
+       } = (0, Kp.m)(["isTouchScreen"]), [Op, Dp, Bp, Ip, lp] = op, bp = "gone" !== Dp;
+       return (0, Ap.jsxs)("div", {
+         className: ap()("BedwarsTeamChip", {
+           Mine: gp,
+           Out: lp,
+           NoBed: !bp && !lp,
+           Flash: Zp
+ ... (28 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L199-L210` → after: `L705-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L705-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L705-L733) · [Before (L199-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L199-L210)

```diff
-       switch (TT.next) {
-         case "joinWithContext":
-           return gw(TT.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
-           };
-         case "joinByName":
-           return {
-             next: "matchmake"
-           }
-       }
+       let {
+         phase: op,
+         endsAt: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, rp.D)(), Tp = (0, Sp.i)(gp), zp = (0, Fp.w)(op);
+       return (0, Ap.jsxs)(po.b, {
+         level: 3,
+         surface: "hud",
+         className: ap()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === op,
+           Pulse: Tp <= 10
+         }),
+         children: [null !== zp && (0, Ap.jsx)("span", {
+           className: "BedwarsPhaseItem",
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L214-L216` → after: `L737-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L737-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L737-L780) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L214-L216)

```diff
-       if (null === TT || void 0 === TT || !TT.isError()) return !1;
-       const wT = TT.asError();
-       return wT.code === RT.r.REQUEST_TO_MATCHMAKING && !(0, Fw.b)(wT.debugResult.error)
+       let {
+         matchEvent: op,
+         endsAt: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, rp.D)(), Tp = (0, Sp.i)(gp), [zp, Op, , Dp, Bp] = op, Ip = Zp(`${Fp.d}matchEvent_${zp}`), lp = "running" === Op;
+       return (0, Ap.jsxs)(po.b, {
+         level: 3,
+         surface: "hud",
+         className: ap()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
+           Pulse: !lp && Tp <= 10
+         }),
+         style: {
+           "--event": Bp
+         },
+ ... (28 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L220` → after: `L784-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L784-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L784-L804) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L220)

```diff
-       return !0 === (null === TT || void 0 === TT ? void 0 : TT.isError()) && !0 === TT.asError().debugResult.serverWaitEnded
+       let {
+         endsAt: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, rp.D)(), Zp = (0, Sp.i)(op);
+       return (0, Ap.jsxs)(po.b, {
+         level: 3,
+         surface: "hud",
+         className: ap()("BedwarsPhaseChip Red SmallTextBold", {
+           Pulse: 0 !== op && Zp <= 10
+         }),
+         children: [(0, Ap.jsx)(Cp.e, {
+           name: "triangle-exclamation",
+           className: "BedwarsPhaseIcon"
+         }), (0, Ap.jsx)("span", {
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L222-L244` → after: `L806-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L806-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L806-L893) · [Before (L222-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L222-L244)

```diff
-     async function iw(TT, wT, NT, dT) {
-       const xT = (0, mw.H)(wT);
-       async function YT(TT, wT, NT, YT) {
-         if (YT.aborted) return null;
-         null === yT.b.get("gameEntrySource") && (0, yT.f)("directPlayUrl"), (0, nT.loadWasmPlay)().catch((() => {})), yT.b.set({
-           gameState: "findingLobby"
-         }), DT.h.Xh("loadingScreenState", "loadingPage:findingLobby");
-         const oT = await ST.userContextManager.getCurrentUserContext();
-         oT.markTrafficCodeWanted(), oT.playerHasRank("admin") || GT.gameBridge.send("setRequestedReview", null), GT.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: wT,
-           discordContext: TT instanceof PT.g ? TT.getSerialisableParams() : null
-         });
-         const VT = vT.i.playInputAt();
-         (0, yw.g)(null !== VT && void 0 !== VT ? VT : performance.now()), dT.fromTap = null !== VT, dT.mark("phase_join_started");
-         const hT = await async function(TT, wT, NT, dT, yT, xT, YT) {
-           try {
- ... (7 more removed lines; see GitHub link above)
+     const io = {
+       id: 0,
+       at: 0,
+       accent: {
+         tone: "Red"
+       },
+       iconItem: (0, Fp.f)("Red"),
+       title: "\xa0",
+       sub: ""
+     };
+ 
+     function Uo(pp) {
+       let {
+         toast: op,
+         sizer: gp = !1
+       } = pp;
+ ... (72 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L246-L275` → after: `L895-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L895-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L895-L917) · [Before (L246-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L246-L275)

```diff
-           return DT.h.Xh("matchmakeAndPlayStepCompleted", {
-             step: RT.r.LOAD_REQUIRED_LIBS,
-             totalSubSteps: 1
-           }), YT.mark("phase_libs"), (0, rT.matchmakeAndPlayMaybeUnloaded)(TT, wT, NT, dT, yT, xT, YT)
-         }(TT, wT, NT, oT, YT, xT, dT), mT = hT.isError() ? hT.asError() : null;
-         if (YT.aborted) return mT && (0, Yw.f)(hT), GT.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), null;
-         if (null !== mT && void 0 !== mT && mT.debugResult.Vd) return console.log("Join cancelled:", mT.message), null;
-         if (mT) return hT;
-         const {
-           gameNameWithVariation: WT,
-           lobbyName: BT
-         } = hT.getValue();
-         return lw(), (0, Bw.$)().setGameViewShown(!0), oT.recordJoin(WT, BT), (0, zT.h)(WT), (0, UT.U)(), hT
-       }
- ... (14 more removed lines; see GitHub link above)
+         }), [pp, op]), (0, Zp.useEffect)((() => (document.body.classList.toggle(Ro, gp), () => {
+           document.body.classList.remove(Ro)
+         })), [gp]), gp
+       }(gp, zp), Ip = function(pp) {
+         const op = (0, qp.h)("inventory", Fp.q),
+           gp = (0, Zp.useRef)(!1);
+         null === op ? gp.current = !1 : !gp.current && (0, Fp.r)(pp, op) && (gp.current = !0);
+         const Tp = gp.current ? op : null;
+         return (0, Zp.useMemo)((() => (0, Fp.E)(pp, Tp)), [pp, Tp])
+       }(op), lp = function(pp) {
+         var op, gp;
+         const Tp = (0, ro.m)((0, bp.h)(), Bp.t.SHOP),
+           [zp, Op] = (0, Zp.useState)([]),
+           Dp = (0, Zp.useRef)({}),
+           ap = (0, Zp.useRef)({}),
+           Ip = (0, Zp.useRef)(0);
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L277-L295` → after: `L919-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L919-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L919-L983) · [Before (L277-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L277-L295)

```diff
-           return null !== (oT = rT) && void 0 !== oT && oT.isError() && (0, Yw.f)(rT), rT
-         } catch (VT) {
-           if ((0, xw.reportClientError)("matchmake_failed", VT, "unexpected"), GT.gameBridge.send("leaveGame", {
-               reloadPath: yT.aborted ? null : "/"
-             }), yT.aborted) return null;
-           throw VT
-         } finally {
-           rT()
-         }
-       }), (async TT => {
-         var NT;
-         if (xT) return;
-         const dT = (0, UT.E)();
-         null !== dT && (await dT, TT.aborted) || (null !== (NT = jT.c[wT]) && void 0 !== NT && NT.playAdBeforeMatchmaking ? (vT.i.skipPlayWait(), await new Promise((TT => {
-           (0, UT.qb)((() => {
-             TT(!0)
- ... (3 more removed lines; see GitHub link above)
+           op && (window.clearTimeout(Ip.current), Ip.current = window.setTimeout((() => {
+             const pp = performance.now(),
+               op = Fp.c.flatMap((op => {
+                 var gp;
+                 const Zp = null !== (gp = ap.current[op]) && void 0 !== gp ? gp : 0;
+                 return Zp > 0 ? [{
+                   id: Fo++,
+                   currency: op,
+                   amount: Zp,
+                   until: pp + 1200
+                 }] : []
+               }));
+             ap.current = {}, Op((gp => [...gp.filter((op => {
+               let {
+                 until: gp
+               } = op;
+ ... (49 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L298` → after: `L992-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L992-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L992-L1000) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L298)

```diff
-     function Kw() {
+     function ko(pp) {
+       if (pp.length <= 4) return pp;
+       const op = pp.reduce(((pp, op) => op.at < pp.at ? op : pp));
+       return pp.filter((pp => pp !== op))
+     }
+     let Mo = 1;
+ 
+     function no(pp, op) {
+       var gp, Tp;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L301-L325` → after: `L1003-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1003-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1003-L1006) · [Before (L301-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L301-L325)

```diff
-       } = (0, hT.G)(), wT = (0, oT.useNavigatePreserveSearch)(), NT = (0, dT.z)(), FT = (0, dT.F)(), AT = (0, xT.useRef)({
-         t: TT,
-         navigate: wT
-       });
-       AT.current = {
-         t: TT,
-         navigate: wT
-       };
-       const cT = (0, xT.useRef)("");
-       cT.current = NT.pathname + NT.search;
-       const {
-         gameState: PT,
-         clientEscMenuOptions: zT
-       } = (0, yT.i)(["gameState", "clientEscMenuOptions"]), aT = (0, xT.useRef)(null), pT = (0, xT.useRef)(!1), OT = (0, xT.useRef)(!1), [CT, ZT] = (0, xT.useState)(0);
-       (0, YT.i)(Bw.e, (() => {
-         OT.current = !0, ZT((TT => TT + 1))
- ... (9 more removed lines; see GitHub link above)
+       } = (0, rp.D)(), Op = (0, Vp.n)(), Dp = (0, Vp.j)(), [ap, Bp] = (0, Zp.useState)(Lo), Ip = (0, Zp.useRef)(0), lp = (0, Zp.useRef)(0);
+       (0, Zp.useEffect)((() => {
+         if (op) return () => {
+           lp.current = performance.now()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L327-L419` → after: `L1008-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1008-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1008-L1056) · [Before (L327-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L327-L419)

```diff
-       }), []), (0, xT.useEffect)((() => {
-         var TT, wT, dT, xT;
-         const YT = OT.current;
-         OT.current = !1;
-         const {
-           t: hT,
-           navigate: lT
-         } = AT.current, bT = (0, ww.n)(FT, NT.search);
-         if (FT.lobbyName && !new URLSearchParams(NT.search).has("lobby")) return void lT(Uw(bT.gameNameWithVariation, bT.lobbyName, bT.review), {
-           replace: !0
-         });
-         let PT = Promise.resolve({
-           next: "matchmake"
-         });
-         const zT = (0, ww.e)(NT.pathname, bT.lobbyName, yT.b.get("discordContext"));
-         if (NT.pathname === ww.d) {
- ... (77 more removed lines; see GitHub link above)
+       }), [op]);
+       const [, bp] = (0, Zp.useReducer)((pp => pp + 1), 0), [jp, Cp] = (0, Zp.useState)(new Map), [ip, Up] = (0, Zp.useState)(null), [dp, vp] = (0, Zp.useState)(null), Sp = (0, Zp.useRef)(null);
+       Sp.current ??= Xo(pp.get("hud"));
+       const Rp = pp => {
+         const op = performance.now();
+         Bp((gp => function(pp, op) {
+           return {
+             ...pp,
+             waiting: ko([...pp.waiting, op])
+           }
+         }(gp, {
+           ...pp,
+           id: Mo++,
+           at: op
+         })))
+       };
+ ... (33 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L421-L422` → after: `L1058-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1058-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1058-L1086) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L421-L422)

```diff
-           }(mw.lobbyName, mw.game, tT, uw)
-         };
+           };
+         Ip.current = 0, Bp((pp => function(pp, op) {
+           return {
+             shown: {
+               toast: op,
+               until: op.at + 3e3
+             },
+             waiting: pp.waiting
+           }
+         }(pp, ip)))
+       })), (0, ep.f)(Hp("bedDestroyed"), (pp => {
+         if (!pp) return;
+         const [, op, gp, , Zp, , Tp] = pp.wire;
+         Tp ? Up({
+           until: performance.now() + 2500,
+           value: pp.seq
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L424-L547` → after: `L1088-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1088-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1088-L1099) · [Before (L424-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L424-L547)

```diff
-         const Sw = null !== aT.current;
-         aT.current = null, (0, Gw.j)(null);
-         const Aw = () => {
-           ZT || GT.gameBridge.latest("connectedGame").review ? (0, oT.navigateToHomePage)() : (pT.current = Sw, lT(-1))
-         };
-         let Dw = !1;
-         const Mw = NT.pathname + NT.search,
-           uw = () => !Dw && cT.current === Mw;
-         return (0, ow.b)(PT, Ww, (TT => {
-           let {
-             next: wT,
-             discordContext: NT
-           } = TT;
-           uw() && (tT.mark("phase_gate"), "matchmake" === wT ? iw(null !== NT && void 0 !== NT ? NT : bT.lobbyName, NT ? "classic" : bT.gameNameWithVariation, bT.directJoinVmUrl, tT).then((TT => {
-             if (null !== TT && uw())
-               if (TT.isError()) {
- ... (108 more removed lines; see GitHub link above)
+         const Zp = null === (gp = pp.get("hud").wire) || void 0 === gp ? void 0 : gp[3];
+         if (!op || op.wire[1] === Zp) return;
+         const Tp = op.wire[1];
+         Ap(Tp), Rp({
+           accent: {
+             team: Tp
+           },
+           iconItem: (0, Fp.f)(Tp),
+           title: zp(`${Fp.d}teamEliminated`, {
+             team: (0, Fp.j)(zp, Tp)
+           }),
+           sub: ""
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L549-L563` → after: `L1101-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1101-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1101-L1108) · [Before (L549-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L549-L563)

```diff
-       }), [PT, zT]), (0, xT.useEffect)((() => {
-         "inGame" === PT && lw()
-       }), [PT, zT]), (0, xT.useEffect)((() => {
-         if ("inGame" !== PT) return;
-         const TT = (0, Sw.y)(lw),
-           wT = (0, DT.i)("appManagerUpdated|isTouchScreen", lw),
-           NT = ((0, Sw.r)() && kw(), (0, Sw.y)((TT => {
-             TT && kw()
-           })));
-         return () => {
-           TT(), wT(), NT()
-         }
-       }), [PT]), (0, xT.useEffect)((() => {
-         "inGame" !== PT && yT.b.set({
-           openInGameMenuName: null
+       })), (0, ep.f)(Hp("finalKills"), (pp => {
+         const op = pp.at(-1);
+         op && op.wire[1] === Dp && vp({
+           until: performance.now() + 1800,
+           value: {
+             id: op.seq,
+             victimName: Op(op.wire[5])
+           }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L565-L577` → after: `L1110-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1110-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1110-L1156) · [Before (L565-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L565-L577)

```diff
-       }), [PT]);
-       const IT = function(TT) {
-           const wT = (0, yT.e)(TT),
-             [NT, dT] = (0, xT.useState)(0),
-             [rT, GT] = (0, xT.useState)(!1);
-           (0, YT.i)("gameJoined", (() => {
-             (0, yT.e)(yT.b.get("gameState")) && (dT((TT => TT + 1)), GT(!0))
-           })), (0, xT.useEffect)((() => {
-             wT || GT(!1)
-           }), [wT]);
-           const oT = "inGame" === TT;
-           return {
-             mounted: oT || wT && rT,
+       })), (0, ep.f)(Hp("upgrade"), (pp => {
+         if (!pp) return;
+         const [, op, gp, Zp, Tp] = pp.wire;
+         if (op === Dp) return;
+         const ap = (0, Fp.o)(zp, Zp, Tp);
+         Rp({
+           accent: {
+             tone: "Cyan"
+           },
+           iconItem: null,
+           title: "" === op ? zp(`${Fp.d}upgradeFree`, {
+             upgrade: ap
+           }) : zp(`${Fp.d}upgradeBought`, {
+             name: Op(gp),
+             upgrade: ap
+           }),
+ ... (31 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L579` → after: `L1158-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1158-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1158-L1178) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L579)

```diff
-             key: NT
+             waiting: Tp
+           } = pp, zp = null !== Zp && Zp.until > op;
+           if (gp > op) return zp ? {
+             shown: null,
+             waiting: ko([Zp.toast, ...Tp])
+           } : pp;
+           if (zp) return pp;
+           const Op = Tp.filter((pp => {
+             let {
+               at: Zp
+             } = pp;
+             return op - Math.max(Zp, gp) < 15e3
+           }));
+           if (0 === Op.length) return null === Zp && 0 === Tp.length ? pp : Lo;
+           const [Dp, ...ap] = Op;
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L581-L598` → after: `L1180-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1180-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1180-L1192) · [Before (L581-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L581-L598)

```diff
-         }(PT),
-         tT = function() {
-           const [, TT] = (0, xT.useState)(0);
-           return (0, xT.useEffect)((() => {
-             if (void 0 !== rT.JoinWaitPrewarm) return;
-             let wT = !0;
-             return rT.inGameUiLibrariesPromise.then((() => {
-               wT && TT((TT => TT + 1))
-             }), (() => {})), () => {
-               wT = !1
-             }
-           }), []), rT.JoinWaitPrewarm
-         }();
-       return (0, JT.jsxs)(JT.Fragment, {
-         children: [(0, yT.e)(PT) && void 0 !== tT && (0, JT.jsx)(tT, {}), IT.mounted && (0, JT.jsx)(rT.InGameUi, {
-           shown: IT.shown
- ... (2 more removed lines; see GitHub link above)
+         }(gp, pp, op ? 1 / 0 : Math.max(Ip.current, lp.current))))
+       }), [ap, Xp, kp, op]);
+       const mp = new Map([...jp].filter((pp => {
+           let [, op] = pp;
+           return op > Lp
+         }))),
+         Wp = [Xp ? np.until : 0, ...mp.values(), null !== (gp = null === ip || void 0 === ip ? void 0 : ip.until) && void 0 !== gp ? gp : 0, null !== (Tp = null === dp || void 0 === dp ? void 0 : dp.until) && void 0 !== Tp ? Tp : 0, kp && ap.waiting.length > 0 ? Ip.current : 0].f … [truncated]
+       return (0, So.e)(Wp.length > 0 ? Math.min(...Wp) : 0), {
+         toast: Xp && !Mp ? np.toast : null,
+         flashes: mp,
+         bedLost: ip && ip.until > Lp ? ip.value : null,
+         stamp: dp && dp.until > Lp ? dp.value : null
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L620-L651` → after: `L1195-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1195-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1195-L1200) · [Before (L620-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L620-L651)

```diff
-     function RT(TT, wT) {
-       const NT = !0 === wT.debugResult.gameRefused,
-         rT = NT || wT.code === dT.r.REQUEST_TO_MATCHMAKING ? (0, WT.m)(wT.message) : null;
-       if (null !== rT) return uT(TT, TT((0, WT.p)(rT)), TT(WT.o[rT])), !0;
-       if (NT) return async function(TT) {
-         const {
-           gameNameWithVariation: wT,
-           lobbyName: NT,
-           shownLobbyName: dT
-         } = GT.gameBridge.latest("connectedGame"), yT = "classic" === wT && (0, YT.v)(NT) ? dT : await (0, oT.g)(TT, wT, NT);
-         return "" !== yT ? TT("general:cantJoinGame", {
-           game: yT
-         }) : TT("general:cantJoinThisGame")
-       }(TT).then((NT => {
-         uT(TT, NT, wT.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function Xo(pp) {
+       var op, gp;
+       return new Map((null !== (op = null === (gp = pp.wire) || void 0 === gp ? void 0 : gp[6]) && void 0 !== op ? op : []).map(((op, gp) => {
+         let [Zp] = op;
+         return [Zp, pp.scheduleAt[gp]]
+       })))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L654-L657` → after: `L1203-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1203-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1203-L1260) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L654-L657)

```diff
-     function ST(TT, wT) {
-       !0 !== (null === wT || void 0 === wT ? void 0 : wT.takenDown) ? uT(TT, TT("general:cantJoinThisGame"), yT.c.customGameTakenDown.text) : DT(TT, "lock", TT("studio:gameTakenDownTitle", {
-         game: wT.name
-       }), TT("studio:viewInStudio"), wT.schematicId)
+     function mo(pp) {
+       let {
+         store: op,
+         mode: gp
+       } = pp;
+       const Tp = (0, Rp.e)(op, "hud"),
+         zp = (0, Vp.l)(),
+         [Op, Dp] = (0, Zp.useState)(!1),
+         ap = no(op, Op),
+         {
+           t: Bp
+         } = (0, rp.D)();
+       ! function(pp, op) {
+         (0, Zp.useEffect)((() => (0, fp.r)({
+           mark: (gp, Zp) => function(pp, op, gp, Zp) {
+             const Tp = null === op.victim.id ? (0, Fp.z)(op.withItem) : null;
+ ... (42 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L660-L676` → after: `L1266-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1266-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1266-L1341) · [Before (L660-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L660-L676)

```diff
-     function AT() {
-       return (0, rT.s)(GT.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function DT(TT, wT, NT, dT, yT) {
-       !0 === await hT.NotificationProvider.showPromptPopup({
-         icon: wT,
-         title: NT,
-         confirmText: dT,
-         cancelText: TT("general:cancel")
-       }).getResult() && (0, BT.navigatePreserveSearch)((0, FT.m)((0, xT.d)(yT), "manage"))
-     }
-     async function MT(TT) {
-       try {
-         return await VT.e.getGame(await mT.userContextManager.getCurrentUserContext(), TT, !0)
-       } catch (wT) {
-         return (0, VT.h)(wT) || console.error(`Failed to get game ${TT}`, wT), null
- ... (1 more removed lines; see GitHub link above)
+     function wo(pp) {
+       var op;
+       let {
+         store: gp,
+         state: Zp,
+         noTierLossKey: Tp
+       } = pp;
+       const {
+         t: zp
+       } = (0, rp.D)(), Op = (0, Vp.n)(), Dp = (0, Jo.d)((0, Rp.e)(gp, "death"), Zp.alive), Bp = (0, Rp.e)(gp, "hud").wire, Ip = kp(gp);
+       (0, co.g)(Zp.showing);
+       const [, lp = "other", bp = "", jp = "", qp = "", Cp = "", ip = []] = null !== Dp && void 0 !== Dp ? Dp : [], Up = "player" === lp && "" !== bp, dp = null === Bp || void 0 === Bp || null === (op = Bp[5].find((pp => {
+         let [op] = pp;
+         return op === Bp[3]
+       }))) || void 0 === op ? void 0 : op[1], Sp = Up && (0, Ap.jsxs)(Ap.Fragment, {
+         children: [Cp && (0, Ap.jsxs)(Ap.Fragment, {
+ ... (60 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L679-L685` → after: `L1344-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1344-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1344-L1364) · [Before (L679-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L679-L685)

```diff
-     function uT(TT, wT, NT) {
-       hT.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: wT,
-         subtitle: NT,
-         confirmText: TT("general:ok"),
-         cancelText: ""
+     function Po(pp) {
+       let {
+         loss: [op, gp, Zp]
+       } = pp;
+       const {
+         t: Tp
+       } = (0, rp.D)();
+       return (0, Ap.jsxs)(po.b, {
+         as: "span",
+         level: 2,
+         surface: "card",
+         className: "BedwarsDeathChip SmallTextBold",
+         children: ["" !== Zp && (0, Ap.jsx)("span", {
+           className: "BedwarsDeathItem",
+           children: (0, Ap.jsx)(vp.b, {
+             itemName: `${Zp} ${op}`,
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L708-L712` → after: `L1368-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1368-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1368-L1448) · [Before (L708-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L708-L712)

```diff
-     function mT() {
-       const TT = oT.currentUrl.getSearchParam(oT.MATCH_REPLAY_PARAM);
-       return null === TT ? null : (oT.currentUrl.removeSearchParam(oT.MATCH_REPLAY_PARAM), function(TT) {
-         return "string" === typeof TT && xT.test(TT)
-       }(TT) ? TT : null)
+     function Ho(pp) {
+       var op;
+       let {
+         store: gp,
+         actions: Tp,
+         showing: zp
+       } = pp;
+       const {
+         t: Op
+       } = (0, rp.D)(), Dp = (0, Rp.e)(gp, "hud").wire, ap = (0, Rp.e)(gp, "eliminations"), Bp = (0, Rp.e)(gp, "leaderboard"), Ip = kp(gp), lp = (0, Vp.j)(), [bp, jp] = (0, Zp.useState)(null);
+       (0, Zp.useLayoutEffect)((() => {
+         const pp = null === bp || void 0 === bp ? void 0 : bp.parentElement;
+         if (!bp || !pp) return;
+         const op = () => {
+           pp.style.setProperty("--bwCardWidth", `${bp.offsetWidth+1}px`);
+           const op = [...pp.querySelectorAll(".RespawnActionLabel")].some((pp => pp.offsetHeight > 1.6 * parseFloat(getComputedStyle(pp).fontSize)));
+ ... (65 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L715-L716` → after: `L1458-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1458-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1458-L1485) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L715-L716)

```diff
-     function WT() {
-       return oT.currentUrl.getSearchParam(oT.MATCH_REPLAY_PARAM)
+     function eo(pp) {
+       var op;
+       let {
+         store: gp
+       } = pp;
+       const Tp = (0, Rp.e)(gp, "roundEnd"),
+         [zp, , , Op = ""] = null !== (op = (0, Rp.e)(gp, "hud").wire) && void 0 !== op ? op : [],
+         Dp = (0, qp.i)("localPlayerAlive"),
+         ap = (0, Sp.i)(Tp.lobbyAt),
+         Bp = (0, Vp.l)(),
+         [Ip, lp] = (0, Zp.useState)(0),
+         {
+           isUiHidden: bp
+         } = (0, Kp.m)(["isUiHidden"]),
+         jp = !1 === (0, xo.i)(),
+         Cp = "roundEnd" === Tp.wire[0] && "ended" === zp && Dp && ap > 0 && !Bp && Ip !== Tp.lobbyAt && !bp && jp;
+ ... (12 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L720-L737` → after: `L1489-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1489-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1489-L1574) · [Before (L720-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L720-L737)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WT();
-       if (null === wT) return TT;
-       const NT = new URL(TT, window.location.origin);
-       return NT.searchParams.set(oT.MATCH_REPLAY_PARAM, wT), NT.pathname + NT.search + NT.hash
-     }
-     async function FT(TT) {
-       (0, hT.i)(hT.e.matchDownloading);
-       try {
-         return {
-           bytes: await GT.e.getMatchReplay(await VT.userContextManager.getCurrentUserContext(), TT),
-           source: {
-             fileName: TT.slice(TT.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (NT) {
-         const TT = NT instanceof YT.e && 435 === NT.httpCode && ("object" === typeof(wT = NT.responseBody) && null !== wT && wT.reason === dT.reason) ? hT.e.matchNotKept : hT.e.matchDownloadFailed;
- ... (2 more removed lines; see GitHub link above)
+       let {
+         wire: op,
+         myTeam: gp,
+         secondsLeft: Tp,
+         close: zp
+       } = pp;
+       const {
+         t: Op
+       } = (0, rp.D)(), Dp = (0, Qo.d)(), Bp = (0, Yo.l)(), [Ip] = (0, Zp.useState)((() => performance.now())), lp = (0, co.j)(Ip), [, bp, , jp, qp, ip, dp, vp, Sp, Rp] = op;
+       return (0, Ap.jsx)(ho.c, {
+         close: zp,
+         togglePointerLock: !1,
+         closeOnPressBackground: !1,
+         className: "BedwarsResultsScreen MatchResultsScreen",
+         children: (0, Ap.jsxs)("section", {
+           className: ap()("BedwarsResults", "win" === bp ? "Won" : "Lost"),
+ ... (70 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L739-L742` → after: `L1576-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1576-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1576-L1614) · [Before (L739-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L739-L742)

```diff
-       } finally {
-         (0, hT.h)(hT.e.matchDownloading)
-       }
-       var wT
+       })
+     }
+ 
+     function Ko(pp) {
+       let {
+         mvp: [op, gp, Zp, , , Tp, zp]
+       } = pp;
+       const {
+         t: Op
+       } = (0, rp.D)(), Dp = (0, Vp.n)();
+       return (0, Ap.jsxs)(po.b, {
+         level: 3,
+         surface: "panel",
+         className: "BedwarsResultsMvp",
+         style: (0, Fp.m)(Zp),
+         children: [(0, Ap.jsx)("span", {
+ ... (23 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L867` → after: `L1618-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1618-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1618-L1639) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L867)

```diff
-       return TT instanceof Error && YT.has(TT.message) ? TT.message : void 0
+       let {
+         entry: [op, gp],
+         mine: Zp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, rp.D)();
+       return (0, Ap.jsxs)("li", {
+         className: ap()("BedwarsResultsPlace SmallTextBold", {
+           Mine: Zp
+         }),
+         style: (0, Fp.m)(op),
+         children: [(0, Ap.jsxs)("span", {
+           className: "BedwarsResultsPlaceNumber",
+           children: ["#", gp]
+         }), (0, Ap.jsx)(np, {
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L871` → after: `L1643-L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1643-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1643-L1667) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L871)

```diff
-       dT.h.Xh("hideBottomMessage", TT.text)
+       var op, gp;
+       let {
+         store: Tp,
+         mode: Op
+       } = pp;
+       const Dp = "lobby" !== (null !== (op = null === (gp = (0, Rp.e)(Tp, "hud").wire) || void 0 === gp ? void 0 : gp[0]) && void 0 !== op ? op : "lobby");
+       return (0, Wo.e)(Dp), (0, Zp.useEffect)((() => {
+         const pp = (0, zp.O)((pp => (0, Ap.jsx)(wo, {
+             store: Tp,
+             state: pp,
+             noTierLossKey: Op.noTierLossKey
+           })), {
+             closesOnRespawn: !0
+           }),
+           op = (0, zp.F)(((pp, op) => (0, Ap.jsx)(Ho, {
+             store: Tp,
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L875-L880` → after: `L1671-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1671-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1671-L1678) · [Before (L875-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L875-L880)

```diff
-       var wT;
-       const NT = null !== (wT = TT.timeoutMs) && void 0 !== wT ? wT : "Error" === TT.type ? yT : rT;
-       dT.h.Xh("showBottomMessage", {
-         message: TT.text,
-         timeoutLength: NT,
-         type: TT.type
+       return (0, Ap.jsxs)(Ap.Fragment, {
+         children: [(0, Ap.jsx)(mo, {
+           ...pp
+         }), (0, Ap.jsx)(pg, {
+           ...pp
+         }), (0, Ap.jsx)(hp, {
+           ...pp
+         })]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L884` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1714) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L884)

```diff
-   11738: (TT, wT, NT) => {
+   38286: (pp, op, gp) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L886` → after: `L1716-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1716-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1716-L1717) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L886)

```diff
-       b: () => GT,
+       A: () => Ip,
+       E: () => rp,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L889` → after: `L1721-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1721-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1721-L1729) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L889)

```diff
-       i: () => rT
+       h: () => lp,
+       j: () => Bp,
+       m: () => Op,
+       o: () => Cp,
+       q: () => ip,
+       r: () => dp,
+       u: () => jp,
+       w: () => bp,
+       z: () => ap
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L891-L892` → after: `L1731-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1731-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1731-L1733) · [Before (L891-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L891-L892)

```diff
-     let dT = Promise.resolve(),
-       yT = !1;
+     var Zp = gp(441);
+     const Tp = "bedwarsHud:",
+       zp = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L895-L899` → after: `L1736-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1736-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1736-L1739) · [Before (L895-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L895-L899)

```diff
-       dT = TT, yT = !1;
-       const wT = () => {
-         dT === TT && (yT = !1)
-       };
-       TT.then(wT, wT)
+       if ("" !== pp) return {
+         "--team": (0, Zp.V)(pp),
+         "--teamText": (0, Zp.Y)(pp)
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L902-L903` → after: `L1742-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1742-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1742-L1743) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L902-L903)

```diff
-     function xT() {
-       return dT
+     function Dp(pp) {
+       return `${(0,Zp.U)(pp)} Bed`
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L906-L907` → after: `L1746-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1746-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1746-L1748) · [Before (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L906-L907)

```diff
-     function YT() {
-       yT = !0
+     function ap(pp) {
+       const op = /^_?(\w+) Bed$/.exec(pp);
+       return op ? (0, Zp.L)(op[1]) : null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L910-L911` → after: `L1751-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1751-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1751-L1752) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L910-L911)

```diff
-     function GT() {
-       return yT
+     function Bp(pp, op) {
+       return pp(`${Tp}team_${op}`)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L927-L928` → after: `L1755-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1755-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1755-L1766) · [Before (L927-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L927-L928)

```diff
-     function rT(TT) {
-       return xT(TT) === dT.c.gameOrPluginOnPlayerAuthRejected.code
+     function Ip(pp, op) {
+       return [...pp.filter((pp => {
+         let [gp] = pp;
+         return gp === op
+       })), ...pp.filter((pp => {
+         let [gp] = pp;
+         return gp !== op
+       }))]
+     }
+ 
+     function lp(pp, op) {
+       return pp(`${Tp}phase_${op}`)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L932` → after: `L1770-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1770-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1770-L1786) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L932)

```diff
-       return "object" === typeof TT && null !== TT ? TT.code : void 0
+       switch (pp) {
+         case "moonstone2":
+         case "moonstone3":
+           return "Moonstone";
+         case "diamond2":
+         case "diamond3":
+           return "Diamond";
+         case "centreGensRare":
+           return "Rare Lucky Block";
+         case "outerGensSuper":
+           return "Super Lucky Block";
+         case "bedsGone":
+           return "Red Bed";
+         case "unfortifyBeds":
+         case "slowerRespawns":
+           return null
+ ... (1 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L937` → after: `L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1790) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L937)

```diff
-       return "refused" === (null === TT || void 0 === TT ? void 0 : TT.at) && YT.has(TT.code)
+       return "slowerRespawns" === pp ? "hourglass" : "shield-halved"
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L939` → after: `L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1792) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L939)

```diff
-     let oT = 0;
+     const qp = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L941-L942` → after: `L1794-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1794-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1794-L1797) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L941-L942)

```diff
-     function VT() {
-       return oT++, 1 === oT ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function Cp(pp, op, gp) {
+       return qp.has(op) ? pp(`${Tp}upgrade_${op}`, {
+         level: (0, Zp.O)(gp)
+       }) : pp("alarm" === op && gp >= 2 ? `${Tp}upgrade_recallAlarm` : `${Tp}upgrade_${op}`)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L946-L947` → after: `L1801-L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1801-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1801-L1808) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L946-L947)

```diff
-       var wT;
-       return null !== (wT = Object.keys(yT.e).find((wT => yT.e[wT] === TT))) && void 0 !== wT ? wT : null
+       return pp.chest ? null : zp.map((op => {
+         let gp = 0;
+         for (const Tp of pp.player) {
+           var Zp;
+           if ((null === Tp || void 0 === Tp ? void 0 : Tp.name) === op) gp += null !== (Zp = Tp.amount) && void 0 !== Zp ? Zp : 1
+         }
+         return gp
+       })).join(",")
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L951` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1812) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L951)

```diff
-       return "notWhitelisted" === TT ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+       return pp.split(",").map(Number)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L953-L957` → after: `L1814-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1814-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1814-L1823) · [Before (L953-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L953-L957)

```diff
-     const WT = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+ 
+     function rp(pp, op) {
+       const gp = null === op ? void 0 : Up(op);
+       return Object.fromEntries(zp.map(((op, Zp) => {
+         var Tp;
+         const zp = pp[op],
+           Op = null !== (Tp = null === zp || void 0 === zp ? void 0 : zp.amount) && void 0 !== Tp ? Tp : 0,
+           Dp = null === zp || void 0 === zp ? void 0 : zp.inventoryAmount;
+         return [op, gp && void 0 !== Dp ? Math.max(0, Op + gp[Zp] - Dp) : Op]
+       })))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L968-L970` → after: `L1826-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1826-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1826-L1831) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L968-L970)

```diff
-     function xT() {
-       const TT = dT.b.get("clientEscMenuOptions");
-       return dT.b.get("isTouchScreen") || (0, rT.isMobile)() ? (0, yT.v)(TT) : TT.mouseSensitivity
+     function dp(pp, op) {
+       const gp = Up(op);
+       return zp.every(((op, Zp) => {
+         var Tp;
+         return (null === (Tp = pp[op]) || void 0 === Tp ? void 0 : Tp.inventoryAmount) === gp[Zp]
+       }))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L973` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1834) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L973)

```diff
-   11678: (TT, wT, NT) => {
+   65335: (pp, op, gp) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L975-L976` → after: `L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1836) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L975-L976)

```diff
-       b: () => oT,
-       f: () => GT
+       c: () => Dp
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L978` → after: `L1838-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1838-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1838-L1841) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L978)

```diff
-     var dT = NT(433);
+     var Zp = gp(441),
+       Tp = gp(41747),
+       zp = gp(43589);
+     const Op = ["Leaf Bed", "_Leaf Bed Head", ...Zp.Mc.flatMap((pp => [`${pp} Bed`, `_${pp} Bed Head`, `${pp} Strongbed`, `_${pp} Strongbed Head`]))];
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L980-L981` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1843) · [Before (L980-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L980-L981)

```diff
-     function yT(TT) {
-       if (!TT.startsWith("{")) return TT;
+     function Dp() {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L983-L986` → after: `L1845-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1845-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1845-L1853) · [Before (L983-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L983-L986)

```diff
-       try {
-         wT = JSON.parse(TT)
-       } catch {
-         return TT
+       return {
+         onCreate(op) {
+           pp = op
+         },
+         altVetoBlocks: Op,
+         onPlayerAttemptAltAction(op, gp, Zp, Op, Dp, ap) {
+           var Bp;
+           if ((0, Tp.b)(pp.getMetaInfo(Dp).rootName) && !pp.isEntityInteractable(ap) && (0, zp.f)(null === (Bp = pp.xG(op)) || void 0 === Bp ? void 0 : Bp.typeObj.type)) return "preventAction"
+         }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L996-L997` → after: `L1856-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1856-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1856-L1860) · [Before (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L996-L997)

```diff
-     var rT = NT(1414),
-       xT = NT(1475);
+   },
+   41747: (pp, op, gp) => {
+     function Zp(pp) {
+       return pp.includes("Leaf Bed")
+     }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1000` → after: `L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1863) · [Before (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L1000)

```diff
-       return (0, rT.A)(xT.f.get().getCurrentLanguageCode(), TT.translationKey, TT.params)
+       return / Bed(?: Head)?(?:\||$)/.test(pp) && !Zp(pp)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1004-L1005` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1867) · [Before (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L1004-L1005)

```diff
-       const wT = yT(TT);
-       return "string" === typeof wT ? wT : YT(wT)
+       return pp.includes(" Strongbed")
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L1009-L1015` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/207.js#L1871) · [Before (L1009-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/207.js#L1009-L1015)

```diff
-       const wT = yT(TT);
-       return "string" === typeof wT ? wT : YT({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: YT(wT)
-         }
-       })
+       return Zp(pp) || Tp(pp) || zp(pp)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L4)

```diff
-   37516: (TT, wT, NT) => {
+   38078: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L6-L9)

```diff
-       d: () => KT,
-       h: () => jT,
-       i: () => qT,
-       k: () => PT
+       c: () => zp,
+       g: () => Tp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L11-L48` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L9) · [Before (L11-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L11-L48)

```diff
-     var dT = NT(78),
-       yT = NT(425),
-       rT = NT(4081),
-       xT = NT(1501),
-       YT = NT(1828),
-       GT = NT(1763),
-       oT = NT(1414),
-       VT = NT(26),
-       hT = NT(37525),
-       mT = NT(37534),
-       WT = NT(37576);
-     const BT = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function FT(TT, wT) {
-       const NT = 0 === TT.kills ? null : wT(1 === TT.kills && TT.finalKill ? "postMatch:potgFinalKill" : BT[Math.min(TT.kills, BT.length - 1)]);
-       if (0 === TT.beds) return null !== NT && void 0 !== NT ? NT : "";
- ... (22 more removed lines; see GitHub link above)
+     var Zp = gp(18);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L51-L112` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L12) · [Before (L51-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L51-L112)

```diff
-       (0, dT.useLayoutEffect)((() => {
-         const NT = TT.current;
-         if (!wT || null === NT) return;
-         const dT = new ResizeObserver((() => {
-           xT()
-         }));
-         let yT = [];
- 
-         function rT(TT) {
-           return TT.map((TT => document.querySelector(TT))).filter((TT => null !== TT))
-         }
- 
-         function xT() {
-           var TT;
-           const wT = function() {
-               const TT = rT(XT),
- ... (46 more removed lines; see GitHub link above)
+       return pp && !op
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L116-L133` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L16) · [Before (L116-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L116-L133)

```diff
-       const TT = PT(),
-         wT = function() {
-           const [TT, wT] = (0, dT.useState)(eT);
-           return (0, dT.useEffect)((() => {
-             const TT = () => {
-               wT(eT)
-             };
-             return LT.add(TT), TT(), () => {
-               LT.delete(TT)
-             }
-           }), []), TT
-         }(),
-         NT = (0, RT.g)(),
-         yT = (0, hT.b)(),
-         {
-           isUiHidden: rT
- ... (2 more removed lines; see GitHub link above)
+       return Tp(Zp.b.get("isTouchScreen"), Zp.b.get("clientEscMenuOptions").touchActionButtons)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L137-L175` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L31) · [Before (L137-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L137-L175)

```diff
-       const {
-         isTouchScreen: TT,
-         openEverythingMenuName: wT
-       } = (0, VT.i)(["isTouchScreen", "openEverythingMenuName"]);
-       return !TT && null !== wT && wT !== yT.i.SHOP
-     }
-     const KT = (0, dT.memo)((function() {
-       const TT = iT(),
-         wT = cT(),
-         NT = null !== TT && !wT,
-         yT = (0, dT.useRef)(null);
-       return bT(yT, NT), NT ? (0, gT.jsx)("div", {
-         ref: yT,
-         className: "MatchReplayCardStandalone",
-         children: (0, gT.jsx)(qT, {
-           offer: TT,
- ... (23 more removed lines; see GitHub link above)
+       return zp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L178-L180` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L34-L35) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L178-L180)

```diff
-     function PT() {
-       const TT = (0, rT.l)("matchReplay");
-       return null !== TT && (0, mT.c)(TT.key) ? null : TT
+     function Dp(pp) {
+       pp !== zp && (zp = pp, Zp.e.Zl(Tp, pp))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L183-L230` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L38-L39) · [Before (L183-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L183-L230)

```diff
-     function qT(TT) {
-       let {
-         offer: wT,
-         close: NT,
-         escHint: dT = !1
-       } = TT;
-       const {
-         t: yT
-       } = (0, oT.G)(), rT = (0, ST.j)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
-         isTouchScreen: hT
-       } = (0, VT.i)(["isTouchScreen"]);
-       return (0, gT.jsxs)(xT.d, {
-         level: 2,
-         surface: "hud",
-         className: "MatchReplayCard",
-         children: [null !== wT.play && (0, gT.jsxs)("div", {
- ... (32 more removed lines; see GitHub link above)
+     function ap(pp, op) {
+       return null !== pp && null !== op && pp > op
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L233` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L42) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L233)

```diff
-   37580: (TT, wT, NT) => {
+   44092: (pp, op, gp) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L237-L239` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L45) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L237-L239)

```diff
-       g: () => GT,
-       j: () => VT,
-       n: () => WT
+       g: () => Dp
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L241-L263` → after: `L47-L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L47-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L47-L3261) · [Before (L241-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L241-L263)

```diff
-     var dT = NT(78),
-       yT = NT(1544),
-       rT = NT(26);
-     let xT = !1;
-     const YT = new yT.b;
- 
-     function GT() {
-       const [TT, wT] = (0, dT.useState)(xT);
-       return (0, dT.useEffect)((() => (wT(xT), YT.add(wT))), []), TT
-     }
-     const oT = 800;
- 
-     function VT(TT) {
-       return function(TT) {
-         const [wT, NT] = (0, dT.useState)((() => performance.now() >= TT));
-         return (0, dT.useEffect)((() => {
- ... (7 more removed lines; see GitHub link above)
+     var Zp = gp(12379),
+       Tp = gp(12357),
+       zp = gp(441),
+       Op = gp(12432);
+     const Dp = {
+       "Maple Door": {
+         positions: [{
+           block: "Maple Door",
+           x: 0,
+           y: 0,
+           z: 0
+         }, {
+           block: "_Maple Door Top",
+           x: 0,
+           y: 1,
+           z: 0
+ ... (3199 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L265-L269` → after: `L3263-L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3263-L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3263-L3473) · [Before (L265-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L265-L269)

```diff
-         }), [TT]), wT
-       }(TT + oT)
-     }
-     let hT = 0,
-       mT = 0;
+         }
+       }(),
+       ... function() {
+         const pp = {
+             1: pp => ({
+               x: 0,
+               z: pp
+             }),
+             2: pp => ({
+               x: pp,
+               z: 0
+             }),
+             3: pp => ({
+               x: 0,
+               z: -pp
+             }),
+ ... (195 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L272-L274` → after: `L3476-L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3476-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3476-L3631) · [Before (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L272-L274)

```diff
-       (0, dT.useEffect)((() => {
-         if (TT) return RT(hT + 1, mT), () => {
-           RT(hT - 1, mT)
+       return {
+         [`${pp} Banner`]: {
+           positions: [{
+             block: `${pp} Banner`,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${pp} Banner Flag|meta|rot1|bot`,
+             x: 0,
+             y: 1,
+             z: 0
+           }]
+         },
+         [`${pp} Banner|meta|rot2|bot`]: {
+           positions: [{
+ ... (140 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L276` → after: `L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3633) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L276)

```diff
-       }), [TT])
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L280-L286` → after: `L3637-L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3637-L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3637-L3729) · [Before (L280-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L280-L286)

```diff
-       (0, dT.useEffect)((() => {
-         if (TT) return rT.b.set({
-           isChatFoldedByPostMatch: !0
-         }), () => {
-           rT.b.set({
-             isChatFoldedByPostMatch: !1
-           })
+       const op = (0, zp.Wb)(pp);
+       return {
+         [op]: {
+           positions: [{
+             block: op,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${op} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+           }, {
+             block: `_${op} Top Right`,
+             x: -1,
+ ... (77 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L288` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3731) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L288)

```diff
-       }), [TT])
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L292-L294` → after: `L3735-L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3735-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3735-L3808) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L292-L294)

```diff
-       (0, dT.useEffect)((() => {
-         if (TT) return RT(hT, mT + 1), () => {
-           RT(hT, mT - 1)
+       const op = `_${pp} Back`,
+         gp = `_${pp} Dish`;
+       return {
+         [pp]: {
+           positions: [{
+             block: pp,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: op,
+             x: 0,
+             y: 0,
+             z: -1
+           }, {
+             block: gp,
+ ... (58 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L296` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3810) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L296)

```diff
-       }), [TT])
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L299-L306` → after: `L3813-L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3813-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3813-L3834) · [Before (L299-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L299-L306)

```diff
-     function RT(TT, wT) {
-       hT = TT, mT = wT, rT.b.set({
-         isUiHiddenByPostMatch: TT > 0
-       });
-       const NT = TT + wT > 0;
-       NT !== xT && (xT = NT, YT.forEach((TT => {
-         TT(NT)
-       })))
+     function lp(pp) {
+       const op = `Small ${pp} Pod`;
+       return {
+         [op]: {
+           positions: [{
+             block: op,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_Small ${pp} Pod Mid`,
+             x: 0,
+             y: 1,
+             z: 0
+           }, {
+             block: `_Small ${pp} Pod Top`,
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L308-L316` → after: `L3836-L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3836-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3836-L3839) · [Before (L308-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L308-L316)

```diff
-   },
-   37553: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => yT
-     });
-     var dT = NT(37559);
- 
-     function yT() {
-       return (0, dT.f)("Leave current game and play recording?")
+     for (const jp in Dp) {
+       for (const pp of Dp[jp].positions)
+         if (pp.id = Tp.k[pp.block].id, jp === pp.block && (0 !== pp.x || 0 !== pp.y || 0 !== pp.z)) throw new Error(`Multiblock "${jp}" has main block "${pp.block}" at non-origin position (${pp.x}, ${pp.y}, ${pp.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       Dp[Tp.k[jp].id] = Dp[jp]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L319` → after: `L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3859) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L319)

```diff
-   37576: (TT, wT, NT) => {
+   44246: (pp, op, gp) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L322-L323` → after: `L3862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3862) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L322-L323)

```diff
-       g: () => YT,
-       j: () => xT
+       f: () => Dp
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L325-L336` → after: `L3864-L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3864-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3864-L3873) · [Before (L325-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L325-L336)

```diff
-     var dT = NT(1720),
-       yT = NT(11707);
-     const rT = "Failed to load recording";
- 
-     function xT(TT, wT, NT) {
-       var rT;
-       console.error(wT), dT.NotificationProvider.showAlertPopup({
-         title: TT,
-         subtitle: null !== (rT = (0, yT.j)(wT)) && void 0 !== rT ? rT : NT,
-         confirmText: "OK"
-       })
-     }
+     var Zp = gp(12357),
+       Tp = gp(12413),
+       zp = gp(12415);
+     const Op = Tp.m.map((pp => {
+       let {
+         dx: op,
+         dz: gp
+       } = pp;
+       return [op, 0, gp]
+     }));
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L339` → after: `L3876-L3877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3876-L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3876-L3877) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L339)

```diff
-       xT(rT, TT, yT.e.cantOpen.text)
+       const op = Zp.k[pp];
+       return !!op && pp !== Zp.e && !op.model && !op.El && !1 !== op.solid && !op.nC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L354-L355` → after: `L3880-L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3880-L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3880-L3881) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L354-L355)

```diff
-       constructor(TT, wT) {
-         this.found = TT, this.scope = wT, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = TT.me, this.myTeam = null === TT.me ? void 0 : TT.teams.get(TT.me), this.subject = TT.ownRecording || "me" === wT ? TT.me : null
+       constructor(pp) {
+         this.model = pp, this.reshapeOffsets = [...Op, [0, -1, 0]]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L357-L375` → after: `L3883-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3883-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3883-L3885) · [Before (L357-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L357-L375)

```diff
-       shows(TT) {
-         const {
-           me: wT,
-           myTeam: NT
-         } = this, dT = "me" === this.scope;
-         switch (TT.kind) {
-           case "kill":
-             return !dT || TT.killer === wT || TT.victim === wT;
-           case "death":
-             return !dT || TT.victim === wT;
-           case "bed":
-             return !dT || TT.breaker === wT || TT.team === NT;
-           case "feed":
-             return !dT || TT.actor === wT || TT.targetId === wT;
-           case "armour":
-             return !dT && !this.found.ownRecording || TT.player === wT;
- ... (3 more removed lines; see GitHub link above)
+       handles(pp) {
+         const op = Zp.k[pp];
+         return (null === op || void 0 === op ? void 0 : op.model) === this.model && void 0 !== op.attachedTop
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L377-L439` → after: `L3887-L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3887-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3887-L3888) · [Before (L377-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L377-L439)

```diff
-       marker(TT) {
-         const {
-           subject: wT
-         } = this, NT = null === wT ? void 0 : this.myTeam;
-         switch (TT.kind) {
-           case "kill": {
-             const NT = TT.streak > 0 ? ` \xb7 ${TT.streak} kill streak` : "",
-               dT = `${TT.finalKill?"Final kill: ":""}${this.name(TT.killer)} eliminated ${this.name(TT.victim,"you")}${NT}`;
-             if (TT.victim === wT) return {
-               wm: TT.wm,
-               icon: "skull",
-               tone: "bad",
-               label: dT
-             };
-             const yT = TT.finalKill ? "star" : TT.streak > 0 ? "fire" : "swords";
-             return {
- ... (47 more removed lines; see GitHub link above)
+       affects(pp) {
+         return this.handles(pp) || Dp(pp) || (0, zp.t)(Zp.k[pp])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L441-L443` → after: `L3890-L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3890-L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3890-L3902) · [Before (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L441-L443)

```diff
-       name(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
-         return TT === this.me && this.found.ownRecording ? wT : this.found.names.get(TT) || YT
+       shape(pp, op, gp, Op, ap) {
+         let Bp = this.handles(pp(op, gp + 1, Op)) ? Tp.g : 0;
+         return Tp.m.forEach(((ap, Ip) => {
+           let {
+             dx: lp,
+             dz: bp
+           } = ap;
+           const jp = pp(op + lp, gp, Op + bp);
+           (this.handles(jp) || Dp(jp) || function(pp, op) {
+             const gp = Zp.k[pp];
+             return (0, zp.t)(gp) && (0, zp.p)(gp.meta.rot) === (0 !== Tp.m[op].dx)
+           }(jp, Ip)) && (Bp |= 1 << Ip)
+         })), (0, Zp.m)((0, Tp.k)(Zp.k[ap].meta.rootName, Bp))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L446-L527` → after: `L3905-L3919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3905-L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3905-L3919) · [Before (L446-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L446-L527)

```diff
-     var oT = NT(1544);
-     const VT = new class {
-       constructor(TT, wT, NT) {
-         this.scan = TT, this.replayId = wT, this.playbackMark = NT, this.listeners = new oT.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
-       }
-       async open(TT, wT) {
-         var NT, dT;
-         const yT = ++this.opens;
-         this.opening.add(yT), this.crop = null;
-         const rT = this.startScan(TT, yT);
-         try {
-           await wT()
-         } catch (oT) {
-           var xT;
-           throw this.opening.delete(yT), null === (xT = this.scanning.get(yT)) || void 0 === xT || xT.abort(), this.showSettled(), oT
-         }
- ... (66 more removed lines; see GitHub link above)
+   },
+   44212: (pp, op, gp) => {
+     function Zp(pp, op) {
+       var gp;
+       op || (op = {});
+       const Zp = null !== (gp = op.customAttributes) && void 0 !== gp ? gp : {};
+       var Tp, zp, Op;
+       "Gun" === (null === pp || void 0 === pp ? void 0 : pp.type) && (Zp.shotsLeft = null !== (Tp = null !== (zp = Zp.shotsLeft) && void 0 !== zp ? zp : null === (Op = Zp.gunStats) || void 0 === Op ? void 0 : Op.clipSize) && void 0 !== Tp ? Tp : pp.clipSize);
+       if (Zp.enchantmentTier && (Zp.enchantmentTier = Zp.enchantmentTier.toString()), Zp.enchantments)
+         for (const lp in Zp.enchantments) {
+           const pp = Zp.enchantments[lp];
+           if ("number" !== typeof pp) {
+             const op = parseInt(pp);
+             isNaN(op) || op < 0 ? Zp.enchantments[lp] = void 0 : Zp.enchantments[lp] = op > 1e9 ? 1e9 : op
+           }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L529-L538` → after: `L3921-L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3921-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3921-L3927) · [Before (L529-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L529-L538)

```diff
-       }
-       show(TT, wT, NT, dT) {
-         const yT = wT.found && NT.reduce(((TT, wT) => function(TT, wT, NT) {
-           const dT = TT.moments.filter((TT => TT.wm >= wT && TT.wm <= NT)).map((TT => ({
-             ...TT,
-             wm: TT.wm - wT
-           })));
-           return {
-             ...TT,
-             moments: dT
+       if (Zp.enchantmentData)
+         for (const lp in Zp.enchantmentData) {
+           const pp = Zp.enchantmentData[lp];
+           if (!pp) continue;
+           if ("object" !== typeof pp) {
+             Zp.enchantmentData[lp] = void 0;
+             continue
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L540-L573` → after: `L3929-L3962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3929-L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3929-L3962) · [Before (L540-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L540-L573)

```diff
-         }(TT, wT.start, wT.end)), wT.found);
-         this.shown = {
-           replayId: TT,
-           scan: wT,
-           crops: NT,
-           moments: yT,
-           openedMark: dT
-         }, this.changed()
-       }
-       changed() {
-         this.listeners.forEach((TT => {
-           TT()
-         }))
-       }
-     }((async function(TT, wT) {
-       var dT;
- ... (18 more removed lines; see GitHub link above)
+           const op = pp.icon,
+             gp = pp.description;
+           var Dp, ap, Bp, Ip;
+           if ("string" !== typeof op) Zp.enchantmentData[lp].icon = null !== (Dp = null === op || void 0 === op || null === (ap = op.toString) || void 0 === ap ? void 0 : ap.call(op)) && void 0 !== Dp ? Dp : void 0;
+           if ("string" !== typeof gp) Zp.enchantmentData[lp].description = null !== (Bp = null === gp || void 0 === gp || null === (Ip = gp.toString) || void 0 === Ip ? void 0 : Ip.call(gp)) && void 0 !== Bp ? Bp : void 0
+         }
+       return op.customAttributes = Zp, op
+     }
+     gp.d(op, {
+       e: () => Zp
+     })
+   },
+   44237: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Sp,
+       f: () => ap,
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L575-L576` → after: `L3964-L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3964-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3964-L3965) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L575-L576)

```diff
-       return null !== (TT = null === (wT = yT.gameBridge.latest("replayEdits")) || void 0 === wT ? void 0 : wT.playbackMark) && void 0 !== TT ? TT : null
-     }));
+       return "string" === typeof(null === pp || void 0 === pp || null === (op = pp.persisted) || void 0 === op || null === (gp = op.shared) || void 0 === gp ? void 0 : gp.text)
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L579` → after: `L3968-L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3968-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3968-L3970) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L579)

```diff
-       return VT.open(TT, (() => (0, rT.d)().open(TT, wT)))
+       let [gp, , Zp] = op;
+       const [zp, , Op] = Tp.w[pp][jp];
+       return gp * zp + Zp * Op
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L583` → after: `L3974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3974) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L583)

```diff
-       VT.noteCrop(TT, wT, NT)
+       return gp[1] - op[1] || Up(pp, op) - Up(pp, gp)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L586-L626` → after: `L3977-L3982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3977-L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3977-L3982) · [Before (L586-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L586-L626)

```diff
-     function WT(TT) {
-       const [, wT] = (0, dT.useReducer)((TT => TT + 1), 0);
-       (0, dT.useEffect)((() => (wT(), VT.subscribe(wT))), []), (0, dT.useEffect)((() => {
-         VT.noteReplayId(TT)
-       }), [TT]);
-       const NT = VT.momentsFor(TT),
-         yT = VT.openedMarkFor(TT),
-         rT = VT.scopeFor(TT),
-         xT = null === NT || null === NT.me ? "all" : null !== rT && void 0 !== rT ? rT : NT.ownRecording ? "me" : "all",
-         oT = (0, dT.useMemo)((() => null === NT ? [] : function(TT, wT) {
-           const NT = new GT(TT, null === TT.me ? "all" : wT);
-           return TT.moments.filter((TT => NT.shows(TT))).map((TT => NT.marker(TT)))
-         }(NT, xT)), [NT, xT]),
-         hT = (0, dT.useCallback)((wT => {
-           null !== TT && VT.chooseScope(TT, wT)
-         }), [TT]);
- ... (25 more removed lines; see GitHub link above)
+     function dp(pp, op, gp, zp, Dp) {
+       var ap;
+       let Ip = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pp(op[0], op[1], op[2]);
+       if (!(Bp[Ip - Op] & 1 << gp)) return null;
+       const [lp, bp, jp] = Tp.w[Dp][gp], qp = [op[0] + lp, op[1] + bp, op[2] + jp], Cp = pp(qp[0], qp[1], qp[2]), ip = null === (ap = Zp.k[Cp]) || void 0 === ap ? void 0 : ap.meta;
+       return (null === ip || void 0 === ip ? void 0 : ip.rootId) === zp && ip.rot === Dp && Bp[Cp - Op] & 1 << (1 ^ gp) ? qp : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L647-L684` → after: `L3985-L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3985-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L3985-L3997) · [Before (L647-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L647-L684)

```diff
-     function BT(TT) {
-       return WT.has(TT)
-     }
-     async function FT(TT) {
-       await DT(await (0, rT.d)(TT))
-     }
-     async function RT(TT, wT) {
-       if (!mT && ST(TT)) {
-         mT = !0;
-         try {
-           if (!await (0, oT.c)() || !ST(TT)) return;
-           const dT = await (0, rT.d)(TT).catch((wT => {
-             var NT;
-             wT instanceof Error && wT.message === xT.e.matchNotKept.text && (WT.add(TT), (null === (NT = yT.b.values.matchReplay) || void 0 === NT ? void 0 : NT.key) === TT && yT.b.apply({
-               matchReplay: null
-             }));
- ... (22 more removed lines; see GitHub link above)
+     function Vp(pp, op, gp, zp) {
+       const Op = pp(op, gp, zp);
+       if (!ap(Op)) return null;
+       const {
+         rootId: Dp,
+         rot: Bp
+       } = Zp.k[Op].meta, lp = (op, gp) => {
+         let Zp = op,
+           Tp = 1;
+         for (let zp = dp(pp, Zp, gp, Dp, Bp); zp && Tp < Ip; zp = dp(pp, Zp, gp, Dp, Bp)) Zp = zp, Tp++;
+         return {
+           end: Zp,
+           cells: Tp
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L689-L691` → after: `L4013-L4027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4013-L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4013-L4027) · [Before (L689-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L689-L691)

```diff
-     function ST(TT) {
-       var wT;
-       return (null === (wT = yT.b.values.matchReplay) || void 0 === wT ? void 0 : wT.key) === TT && AT() && !(0, YT.f)()
+     function vp(pp, op) {
+       for (const gp of function(pp) {
+           let {
+             anchor: op,
+             rot: gp,
+             width: Zp,
+             height: zp
+           } = pp;
+           const [Op, , Dp] = Tp.w[gp][jp], ap = [];
+           for (let Tp = 0; Tp < zp; Tp++)
+             for (let pp = 0; pp < Zp; pp++) ap.push([op[0] + Op * pp, op[1] - Tp, op[2] + Dp * pp]);
+           return ap
+         }(pp))
+         if (ip(op(gp[0], gp[1], gp[2]))) return gp;
+       return null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L694` → after: `L4030-L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4030-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4030-L4032) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L694)

```diff
-     function AT() {
+     function Sp(pp, op, gp, Tp, zp) {
+       const Op = pp(gp, Tp, zp);
+       if (!ap(Op)) return null;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L696-L699` → after: `L4034-L4057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4034-L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4034-L4057) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L696-L699)

```diff
-         websocketUrl: TT,
-         replay: wT
-       } = dT.gameBridge.latest("connectedGame");
-       return null !== TT && !wT
+         rootId: Dp,
+         rot: Bp
+       } = Zp.k[Op].meta, Ip = [
+         [gp, Tp, zp]
+       ], bp = new Set([Ip[0].join()]);
+       let jp = Ip[0],
+         qp = null;
+       for (let Zp = 0; Zp < Ip.length; Zp++) {
+         const gp = Ip[Zp];
+         if (rp(Bp, gp, jp) < 0 && (jp = gp), ip(op(gp[0], gp[1], gp[2]))) {
+           const op = Vp(pp, gp[0], gp[1], gp[2]);
+           (!qp || rp(Bp, op.anchor, qp.anchor) < 0) && (qp = op)
+         }
+         for (let op = 0; op < 4 && Ip.length < lp; op++) {
+           const Zp = dp(pp, gp, op, Dp, Bp);
+           Zp && !bp.has(Zp.join()) && (bp.add(Zp.join()), Ip.push(Zp))
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L701-L702` → after: `L4059-L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4059-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4059-L4078) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L701-L702)

```diff
-     async function DT(TT) {
-       (0, YT.i)(!0), await (0, GT.f)(TT.bytes, TT.source), dT.gameBridge.send("setReplayPlaying", !0)
+ 
+     function Rp(pp, op, gp, Op, Dp) {
+       if (null !== gp && ap(gp)) {
+         const {
+           rootName: pp,
+           rot: op
+         } = Zp.k[gp].meta;
+         if (Tp.w[op].some((pp => {
+             let [op, gp, Zp] = pp;
+             return op === Op[0] && gp === Op[1] && Zp === Op[2]
+           }))) return {
+           root: pp,
+           rot: op
+         }
+       }
+       const [Bp, Ip] = Tp.o[Dp], lp = pp(op[0] - Bp, op[1], op[2] - Ip);
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L705` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4081) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L705)

```diff
-   37346: (TT, wT, NT) => {
+   44233: (pp, op, gp) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L707` → after: `L4083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4083) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L707)

```diff
-       e: () => rT
+       b: () => Zp
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L709-L721` → after: `L4085-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4085-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4085-L4122) · [Before (L709-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L709-L721)

```diff
-     var dT = NT(6498),
-       yT = NT(6485);
- 
-     function rT(TT) {
-       let {
-         children: wT,
-         showing: NT,
-         globallyUniqueKey: rT,
-         alwaysMountChildren: xT = !1,
-         doGameplayStartStopOnShow: YT = !0,
-         keepsMovement: GT = !1
-       } = TT;
-       return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
+     const Zp = {
+       qa: 1,
+       fluidDrag: -1,
+       fluidDragHorizontal: -1,
+       fluidDragVertical: -1,
+       gravityMultiplier: 2,
+       width: .5,
+       height: 1.8,
+       canRun: !0,
+       jumpMultiplier: 1,
+       upwardImpulseOnUse: 0,
+       canAutoStep: !0,
+       canAutoStepByBlock: {},
+       riderOffset: [0, 0, 0],
+       pose: "standing",
+       effect: null,
+ ... (22 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L724` → after: `L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4125) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L724)

```diff
-   37589: (TT, wT, NT) => {
+   44229: (pp, op, gp) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L733-L738` → after: `L4129-L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4129-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4129-L4131) · [Before (L733-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L733-L738)

```diff
-       i: () => RT,
-       m: () => GT,
-       n: () => oT,
-       r: () => VT,
-       u: () => hT,
-       w: () => DT
+       h: () => Xp,
+       l: () => tp,
+       m: () => cp
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L740-L786` → after: `L4133-L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4133-L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4133-L4248) · [Before (L740-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L740-L786)

```diff
-     var dT = NT(78),
-       yT = NT(4720),
-       rT = NT(4203),
-       xT = NT(32),
-       YT = NT(6174);
-     const GT = 8,
-       oT = "InGameHeaderContainer",
-       VT = "TopRightElements",
-       hT = "TopRightAlerts";
- 
-     function mT(TT) {
-       const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
-       return (0, dT.useLayoutEffect)((() => {
-         if (!TT) return;
-         const wT = document.querySelector(`.${oT}`),
-           NT = document.querySelector(`.${VT}`),
- ... (31 more removed lines; see GitHub link above)
+     var Zp = gp(9068),
+       Tp = gp(12357),
+       zp = gp(44233),
+       Op = gp(441);
+     const Dp = {
+         qa: .25,
+         fluidDrag: 2,
+         fluidDragHorizontal: 0,
+         fluidDragVertical: 2,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.2,
+         canRun: !1,
+         jumpMultiplier: 0,
+         canAutoStep: !1,
+         canAutoStepByBlock: Object.fromEntries(Op.wc.map((pp => [pp, !0]))),
+ ... (100 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L789-L792` → after: `L4251-L4264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4251-L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4251-L4264) · [Before (L789-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L789-L792)

```diff
-       return fT(TT).some((TT => {
-         var NT;
-         return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
-       }))
+       return {
+         ...bp,
+         speedMultiplier: op,
+         fluidSpeedMultiplier: .02,
+         effect: {
+           name: "Driving",
+           icon: pp
+         },
+         horizontalBounciness: 0,
+         steering: {
+           ...lp,
+           turnRate: 1.65
+         }
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L796` → after: `L4330-L4339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4330-L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4330-L4339) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L796)

```diff
-       return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
+       return {
+         model: "cameraDirection",
+         maxSpeed: pp,
+         minSpeed: .5,
+         pitchAcceleration: .0125,
+         friction: 0,
+         impulseDecayTicks: 100,
+         biasMagnitude: 1.5,
+         excessVelocityBleedPerTick: .5
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L799-L802` → after: `L4408-L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4408-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4408-L4415) · [Before (L799-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L799-L802)

```diff
-     function kT(TT, wT) {
-       const NT = TT.getBoundingClientRect(),
-         dT = new DOMMatrixReadOnly(getComputedStyle(TT).transform).m41;
-       return NT.width > 0 && wT.left < NT.right - dT + GT && wT.right > NT.left - dT - GT
+     function Vp(pp) {
+       return {
+         effect: {
+           name: "Floating",
+           icon: `${pp} Balloon`,
+           duration: 16e3
+         }
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L805-L807` → after: `L4418-L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4418-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4418-L4429) · [Before (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L805-L807)

```diff
-       top: null,
-       bottom: null,
-       belowToasts: null
+       [Zp.o.ROTATION_1]: {
+         fixedHeading: 0
+       },
+       [Zp.o.ROTATION_2]: {
+         fixedHeading: Math.PI / 2
+       },
+       [Zp.o.ROTATION_3]: {
+         fixedHeading: Math.PI
+       },
+       [Zp.o.ROTATION_4]: {
+         fixedHeading: -Math.PI / 2
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L809-L829` → after: `L4431-L4446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4431-L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4431-L4446) · [Before (L809-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L809-L829)

```diff
- 
-     function UT(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT,
-         NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [YT, oT] = (0, dT.useState)(XT), VT = (0, dT.useRef)(null);
-       return (0, dT.useLayoutEffect)((() => {
-         if (!TT) return;
-         const dT = new ResizeObserver((() => {
-           fT()
-         }));
-         dT.observe(TT), wT && wT !== TT && dT.observe(wT);
-         let YT = [],
-           mT = null;
- 
-         function ST(TT, wT, NT) {
- ... (5 more removed lines; see GitHub link above)
+     var Sp = function(pp) {
+       return pp[pp.Unset = 0] = "Unset", pp[pp.Off = 1] = "Off", pp[pp.On = 2] = "On", pp
+     }(Sp || {});
+     class Rp {
+       constructor(pp, op) {
+         this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
+           ...zp.b,
+           ...pp
+         };
+         const gp = {};
+         for (const zp in op) {
+           const pp = Number(zp);
+           gp[pp] = {
+             ...this.baseSettings,
+             ...op[pp]
+           }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L831-L835` → after: `L4448-L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4448-L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4448-L4508) · [Before (L831-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L831-L835)

```diff
- 
-         function uT(TT) {
-           var NT, dT;
-           const yT = null !== (NT = null === wT || void 0 === wT || null === (dT = wT.offsetParent) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== NT ? NT : 0;
-           return Math.ceil(TT + GT / 2) - Math.round(yT)
+         this.tierSettings = {
+           ...gp
+         };
+         const Zp = {},
+           Tp = {};
+         for (const zp in this.baseSettings) {
+           const pp = this.baseSettings[zp];
+           if ("number" !== typeof pp) continue;
+           let op = pp,
+             gp = pp;
+           for (const Zp in this.tierSettings) {
+             const pp = this.tierSettings[Zp][zp];
+             "number" === typeof pp && (pp > gp && (gp = pp), pp < op && (op = pp))
+           }
+           Zp[zp] = op, Tp[zp] = gp
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L838-L870` → after: `L4513-L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4513-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4513-L4514) · [Before (L838-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L838-L870)

```diff
-         function fT() {
-           var wT;
-           const rT = TT.getBoundingClientRect(),
-             xT = Math.ceil(rT.bottom),
-             oT = function() {
-               var TT, wT;
-               const NT = BT.map((TT => document.querySelector(TT))).filter((TT => null !== TT));
-               mT = yT ? document.querySelector(RT) : null;
-               const rT = null === (TT = mT) || void 0 === TT ? void 0 : TT.closest(FT),
-                 xT = null === (wT = mT) || void 0 === wT ? void 0 : wT.closest(`.${hT}`);
-               return YT = DT(dT, YT, mT && rT && xT ? [...NT, mT, rT, xT] : NT), NT
-             }(),
-             VT = function(TT) {
-               if (!mT) return null;
-               const wT = mT.getBoundingClientRect();
-               return wT.height <= 0 ? null : MT(mT, TT) ? uT(wT.bottom) : null
- ... (17 more removed lines; see GitHub link above)
+     function Fp(pp) {
+       return (0, Op.Ac)(pp) ? null : (0, Op.Z)(Tp.q, (op => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L872-L873` → after: `L4516-L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4516-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4516-L4524) · [Before (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L872-L873)

```diff
-         null === (TT = VT.current) || void 0 === TT || TT.call(VT)
-       }), [YT.top, YT.belowToasts]), YT
+         return null !== (gp = pp[(0, Tp.h)(op)]) && void 0 !== gp ? gp : 1
+       }), Float64Array)
+     }
+ 
+     function Ap(pp) {
+       return (0, Op.Ac)(pp) ? null : (0, Op.Z)(Tp.q, (op => {
+         const gp = pp[(0, Tp.h)(op)];
+         return void 0 === gp ? Sp.Unset : gp ? Sp.On : Sp.Off
+       }), Uint8Array)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L884` → after: `L4527-L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4527-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4527-L4582) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L884)

```diff
-       reason: "matchNotKept"
+       [Zp.l.DEFAULT]: new Rp(zp.b, {}),
+       [Zp.l.BOAT]: new Rp(Dp, ap),
+       [Zp.l.GLIDER]: new Rp(ip, Up),
+       [Zp.l.BALLOON]: new Rp(rp, dp),
+       [Zp.l.SLEEPING]: new Rp({
+         canRun: !1,
+         jumpMultiplier: 0,
+         speedMultiplier: 0,
+         pose: "sleeping",
+         effect: {
+           name: "Sleeping",
+           icon: "Red Bed"
+         },
+         movementForceMultiplier: 0,
+         disableBaseMovement: !0
+       }, vp),
+ ... (40 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L886-L893` → after: `L4584-L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4584-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4584-L4604) · [Before (L886-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L886-L893)

```diff
-     const yT = "replays/m/",
-       rT = "A-Za-z0-9_",
-       xT = new RegExp(`^${yT.replace(/\//g,"\\/")}\\d{8}\\/[${rT}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var YT = NT(714),
-       GT = NT(1876),
-       oT = NT(129),
-       VT = NT(1345),
-       hT = NT(11707);
+     const sp = (0, Tp.m)("Water"),
+       Jp = (0, Tp.m)("Lava"),
+       Lp = (0, Tp.m)("Air"),
+       kp = {
+         physicsState: {
+           type: Zp.l.CAR,
+           tier: Zp.f.KART
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null
+       },
+       Mp = {
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null,
+ ... (5 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L895-L899` → after: `L4606-L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4606-L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4606-L4627) · [Before (L895-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L895-L899)

```diff
-     function mT() {
-       const TT = oT.currentUrl.getSearchParam(oT.MATCH_REPLAY_PARAM);
-       return null === TT ? null : (oT.currentUrl.removeSearchParam(oT.MATCH_REPLAY_PARAM), function(TT) {
-         return "string" === typeof TT && xT.test(TT)
-       }(TT) ? TT : null)
+     function np(pp, op, gp) {
+       return {
+         meshItemName: `INTERNAL_MESH_${pp}`,
+         physicsState: {
+           type: Zp.l.CAR,
+           tier: op
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null,
+         seats: [{
+           role: "driver",
+           localOffset: [0, .25, -.2]
+         }],
+         settings: {
+           effect: {
+ ... (6 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L902-L903` → after: `L4838-L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4838-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4838-L4844) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L902-L903)

```diff
-     function WT() {
-       return oT.currentUrl.getSearchParam(oT.MATCH_REPLAY_PARAM)
+     function Gp(pp, op) {
+       const gp = pp.validBlockIds;
+       if (Array.isArray(gp)) return gp.includes(op);
+       if (op === Lp) return !1;
+       if ("solidBlocks" === gp) return !0 !== Tp.k[op].El;
+       if ("solidBlocksOrFluid" === gp) return !0;
+       throw new Error(`Unsupported validBlockIds for ${op}: ${JSON.stringify(gp)}`)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L907-L918` → after: `L4969-L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4969-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L4969-L5005) · [Before (L907-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L907-L918)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WT();
-       if (null === wT) return TT;
-       const NT = new URL(TT, window.location.origin);
-       return NT.searchParams.set(oT.MATCH_REPLAY_PARAM, wT), NT.pathname + NT.search + NT.hash
-     }
-     async function FT(TT) {
-       (0, hT.i)(hT.e.matchDownloading);
-       try {
-         return {
-           bytes: await GT.e.getMatchReplay(await VT.userContextManager.getCurrentUserContext(), TT),
-           source: {
-             fileName: TT.slice(TT.lastIndexOf("/") + 1)
+       var op;
+       return null === pp || void 0 === pp ? null : null !== (op = Pp[pp]) && void 0 !== op ? op : null
+     }
+     const Yp = {
+         meshAttachment: {
+           size: 3,
+           offset: [0, .72, .3],
+           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+         }
+       },
+       xp = {
+         "Wood Hang Glider": {
+           ...Yp,
+           physicsState: {
+             type: Zp.l.GLIDER,
+             tier: Zp.h.WOOD
+ ... (21 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L921-L938` → after: `L5008-L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L5008-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L5008-L5010) · [Before (L921-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L921-L938)

```diff
-       } catch (NT) {
-         const TT = NT instanceof YT.e && 435 === NT.httpCode && ("object" === typeof(wT = NT.responseBody) && null !== wT && wT.reason === dT.reason) ? hT.e.matchNotKept : hT.e.matchDownloadFailed;
-         throw new Error(TT.text, {
-           cause: NT
-         })
-       } finally {
-         (0, hT.h)(hT.e.matchDownloading)
-       }
-       var wT
-     }
-   },
-   37567: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => YT,
-       g: () => rT,
-       i: () => yT
- ... (2 more removed lines; see GitHub link above)
+       };
+     const Qp = new Set(Object.values(Pp).map((pp => pp.physicsState.type))),
+       Ep = new Set(Object.values(xp).map((pp => pp.physicsState.type)));
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L941` → after: `L5013-L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R5013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L5013-L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L5013-L5015) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L941)

```diff
-       dT = TT
+       return pp === Zp.l.DEFAULT || function(pp) {
+         return Qp.has(pp) || Ep.has(pp)
+       }(pp)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L944-L969` → after: `L5018-L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L5018-L5019) · [Before (L944-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L944-L969)

```diff
-     function rT() {
-       return dT
-     }
-     let xT = !1;
-     async function YT(TT, wT) {
-       if (!xT) {
-         xT = !0;
-         try {
-           const [{
-             reloadBloxd: dT
-           }, {
-             NotificationProvider: yT
-           }] = await Promise.all([Promise.resolve().then((() => NT(2230))), Promise.resolve().then((() => NT(1720)))]);
-           if (!TT || !0 === await yT.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
- ... (10 more removed lines; see GitHub link above)
+     function tp(pp) {
+       return !hp(pp) && pp !== Zp.l.SLEEPING
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L972` → after: `L5022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L5022) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L972)

```diff
-   37559: (TT, wT, NT) => {
+   44254: (pp, op, gp) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L975` → after: `L5025-L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R5025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L5025-L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L5025-L5027) · [Before (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L975)

```diff
-       f: () => xT
+       f: () => Op,
+       j: () => Tp,
+       k: () => Dp
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L977-L987` → after: `L5029-L5041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L5029-L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/208.js#L5029-L5041) · [Before (L977-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/208.js#L977-L987)

```diff
-     var dT = NT(2496),
-       yT = NT(1720);
-     async function rT(TT) {
-       return !0 === await yT.NotificationProvider.showPromptPopup({
-         title: TT,
-         confirmText: "general:yes",
-         cancelText: "general:no"
-       }).getResult()
-     }
-     async function xT(TT) {
-       return null === dT.gameBridge.latest("connectedGame").websocketUrl || rT(TT)
+     var Zp = gp(448);
+     const Tp = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...gp(773).w.map((pp => `${pp} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
+       zp = ["Obby RPG"];
+ 
+     function Op(pp) {
+       const op = pp.indexOf("|");
+       return -1 === op ? {
+         item: pp,
+         clientPredictedThrower: null
+       } : {
+         item: pp.slice(0, op),
+         clientPredictedThrower: pp.slice(op + 1)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [209];
+ export const ids = [209, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L4)

```diff
-   11719: (TT, wT, NT) => {
+   41048: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L7` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L7-L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L7)

```diff
-       g: () => YT
+       f: () => jp,
+       j: () => Cp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L9-L24` → after: `L10-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L10-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L10-L157) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L9-L24)

```diff
-     var dT = NT(869),
-       yT = NT(2104);
-     class rT {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(TT) || this.marks.set(TT, wT)
-       }
-       markAnswer(TT, wT) {
-         this.mark("ahead" === TT ? "phase_ahead_answered" : "phase_own_answered", wT.at);
-         const NT = "ahead" === TT ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === wT.askedAt || this.asks.has(NT) || this.asks.set(NT, {
-           sentAtMs: wT.askedAt,
-           readAtMs: wT.at
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(4400),
+       Op = gp(41060),
+       Dp = gp(41080),
+       ap = gp(1521),
+       Bp = gp(41056),
+       Ip = gp(41077),
+       lp = gp(1620);
+ 
+     function bp(pp) {
+       let {
+         achievementKey: op,
+         unlockedAt: gp
+       } = pp;
+       const {
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L27-L34` → after: `L160-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L160-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L160-L210) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L27-L34)

```diff
-       arrivals() {
-         return dT.O.flatMap((TT => {
-           const wT = this.asks.get(TT),
-             NT = void 0 === wT ? void 0 : (0, yT.f)(wT.sentAtMs, wT.readAtMs);
-           return void 0 === NT ? [] : [
-             [TT, NT]
-           ]
-         }))
+       return (0, Dp.jsxs)("div", {
+         className: "PlayerProfileAchievementsClaim",
+         children: [bp > 0 && (0, Dp.jsx)(Tp.m, {
+           className: "PlayerProfileAchievementsClaimButton",
+           disabled: lp.claiming,
+           onClick: () => {
+             lp.send((() => gp(op.keys)))
+           },
+           children: [1 === bp ? ap("achievements:profileClaimOne") : ap("achievements:profileClaimMany", {
+             count: bp.toLocaleString(Ip)
+           }), ...null === qp ? [] : [qp]].join(" \xb7 ")
+         }), lp.failed && (0, Dp.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+           children: ap("achievements:claimFailed")
+         }), null !== Cp && (0, Dp.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+ ... (35 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L36-L43` → after: `L212-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L212-L218) · [Before (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L36-L43)

```diff
-       marked() {
-         return dT.O.flatMap((TT => {
-           var wT;
-           const NT = null !== (wT = this.marks.get(TT)) && void 0 !== wT ? wT : xT.marks.get(TT);
-           return void 0 === NT ? [] : [
-             [TT, NT]
-           ]
-         }))
+       if (0 === gp.length && 0 === Op.length) return null;
+       const ap = new Set(Op);
+       return {
+         keys: gp,
+         xp: Dp,
+         inGames: Op.length,
+         inGameScope: 1 === ap.size ? [...ap][0] : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L46-L49` → after: `L221-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L221-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L221-L232) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L46-L49)

```diff
-     const xT = new rT;
- 
-     function YT(TT) {
-       xT.mark(TT)
+ 
+     function Bp(pp) {
+       return pp.achSets.filter((pp => pp.achScope !== Tp.kb && pp.achUnlocked > 0)).sort(((pp, op) => op.achUnlocked - pp.achUnlocked || op.achUnlocked / op.achTotal - pp.achUnlocked / pp.achTotal))
+     }
+     const Ip = 4;
+ 
+     function lp(pp) {
+       return pp > Ip + 1 ? Ip : pp
+     }
+ 
+     function bp(pp) {
+       return pp.achRecent.filter((op => null === op.achKey || !pp.achShowcase.includes(op.achKey)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L52` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L235) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L52)

```diff
-   11716: (TT, wT, NT) => {
+   54550: (pp, op, gp) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L54-L57` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L237-L238) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L54-L57)

```diff
-       importClientLoad: () => hT,
-       loadWasmPlay: () => BT,
-       loadWasmPlayAhead: () => FT,
-       loadWasmPreviews: () => RT
+       LegacyPlayerProfileAchievements: () => Rp,
+       default: () => Sp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L59-L66` → after: `L240-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L240-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L240-L513) · [Before (L59-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L59-L66)

```diff
-     var dT = NT(5698),
-       yT = NT(3073),
-       rT = NT(2840),
-       xT = NT(6698),
-       YT = NT(4863),
-       GT = NT(6742),
-       oT = NT(11719);
-     let VT = null;
+     gp(54530), gp(41039);
+     var Zp = gp(64),
+       Tp = gp(41099),
+       zp = gp(1521),
+       Op = gp(43423),
+       Dp = gp(43435),
+       ap = gp(43430),
+       Bp = (gp(54539), gp(1840)),
+       Ip = gp(43322),
+       lp = gp(44590),
+       bp = gp(1655),
+       jp = gp(41085),
+       qp = gp(1620);
+ 
+     function Cp(pp) {
+       let {
+ ... (258 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L69-L104` → after: `L516-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L516-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/209.js#L516-L546) · [Before (L69-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/209.js#L69-L104)

```diff
-       return Promise.all([NT.e(104), NT.e(119), NT.e(285), NT.e(157), NT.e(178), NT.e(292), NT.e(264), NT.e(177), NT.e(290), NT.e(81)]).then((() => NT(41930)))
-     }
- 
-     function mT() {
-       return Promise.all([NT.e(100), NT.e(104), NT.e(119), NT.e(285), NT.e(157), NT.e(178), NT.e(292), NT.e(264), NT.e(263), NT.e(177), NT.e(103), NT.e(288), NT.e(297), NT.e(290), NT.e(123), NT.e(324), NT.e(88)]).then((() => NT(41991)))
-     }
- 
-     function WT() {
-       Promise.all([NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(119), NT.e(322), NT.e(323), NT.e(118), NT.e(304), NT.e(293), NT.e(123), NT.e(61)]).then((() => NT(42170))).catch((() => {}))
-     }
- 
-     function BT() {
-       return xT.e.cancelDownloadForJoin(), (0, YT.b)(), (0, yT.e)(), (0, GT.i)(), (0, rT.h)(), WT(), hT().then((TT => {
-         let {
-           startJoinLoad: wT
-         } = TT;
- ... (20 more removed lines; see GitHub link above)
+       return (0, zp.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const ap = new class {
+       constructor(pp) {
+         this.deps = pp, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       }
+       play(pp, op) {
+         var gp;
+         if (!this.deps.enabled()) return;
+         const Zp = Op[pp],
+           Tp = null !== op && void 0 !== op ? op : Zp.pattern;
+         if (null === Tp) return void console.warn("No vibration pattern for", pp);
+         const zp = this.deps.now();
+         zp - this.lastAnyAt < 40 && Zp.priority < this.playingPriority || zp - (null !== (gp = this.lastAt.get(pp)) && void 0 !== gp ? gp : -1 / 0) < Zp.minGapMs || zp < this.playingUntil && Zp.priority < this.playingPriority || (this.lastAt.set(pp, zp), this.lastAnyAt = zp, this … [truncated]
+       }
+     }({
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L2)

```diff
- export const ids = [209, 210];
+ export const ids = [210];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L7)

```diff
-   11719: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => rT,
-       g: () => YT
+   11962: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => co
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L9-L11` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L8-L156) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L9-L11)

```diff
-     var dT = NT(869),
-       yT = NT(2104);
-     class rT {
+     var Zp = gp(2030),
+       Tp = gp(18),
+       zp = gp(6892),
+       Op = gp(64),
+       Dp = gp(1946);
+     var ap = gp(2611),
+       Bp = gp(2023),
+       Ip = gp(1840),
+       lp = gp(1521),
+       bp = gp(11966),
+       jp = gp(11970),
+       qp = gp(11974),
+       Cp = gp(3033),
+       ip = gp(762),
+       Up = gp(1446),
+       rp = gp(1514),
+ ... (133 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L13` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L158) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L13)

```diff
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+         super("A later join started before matchmaking ahead could")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L15-L17` → after: `L160-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L160-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L160-L209) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L15-L17)

```diff
-       mark(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(TT) || this.marks.set(TT, wT)
+     }
+     var qo = gp(6960),
+       Co = gp(12023),
+       io = gp(1678),
+       Uo = gp(2339),
+       ro = gp(12028),
+       Vo = gp(1198),
+       vo = gp(12030),
+       So = gp(2007),
+       Ro = gp(1212),
+       Fo = gp(3289),
+       Ao = gp(988);
+ 
+     function yo() {
+       !(0, Ao.f)("portrait_fov_v1") && (0, Ro.i)() && ((0, Ao.l)("portrait_fov_v1"), (0, Fo.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, So.flushClientAnalyticsEvents)())
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L19-L24` → after: `L211-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L211-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L211-L547) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L19-L24)

```diff
-       markAnswer(TT, wT) {
-         this.mark("ahead" === TT ? "phase_ahead_answered" : "phase_own_answered", wT.at);
-         const NT = "ahead" === TT ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === wT.askedAt || this.asks.has(NT) || this.asks.set(NT, {
-           sentAtMs: wT.askedAt,
-           readAtMs: wT.at
+     }
+ 
+     function Xo(pp) {
+       if (null === pp || void 0 === pp || !pp.isError()) return !1;
+       const op = pp.asError();
+       return op.code === ip.o.REQUEST_TO_MATCHMAKING && !(0, Uo.d)(op.debugResult.error)
+     }
+ 
+     function mo(pp) {
+       return !0 === (null === pp || void 0 === pp ? void 0 : pp.isError()) && !0 === pp.asError().debugResult.serverWaitEnded
+     }
+     async function Wo(pp, op, gp, Zp) {
+       const Op = (0, qo.E)(op);
+       async function Dp(pp, op, gp, Dp) {
+         if (Dp.aborted) return null;
+         null === Tp.b.get("gameEntrySource") && (0, Tp.j)("directPlayUrl"), (0, xp.loadWasmPlay)().catch((() => {})), Tp.b.set({
+ ... (321 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L26-L49` → after: `L549-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L549-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L549-L594) · [Before (L26-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L26-L49)

```diff
-       }
-       arrivals() {
-         return dT.O.flatMap((TT => {
-           const wT = this.asks.get(TT),
-             NT = void 0 === wT ? void 0 : (0, yT.f)(wT.sentAtMs, wT.readAtMs);
-           return void 0 === NT ? [] : [
-             [TT, NT]
-           ]
-         }))
-       }
-       marked() {
-         return dT.O.flatMap((TT => {
-           var wT;
-           const NT = null !== (wT = this.marks.get(TT)) && void 0 !== wT ? wT : xT.marks.get(TT);
-           return void 0 === NT ? [] : [
-             [TT, NT]
- ... (8 more removed lines; see GitHub link above)
+       }), [cp, wp]), (0, Op.useEffect)((() => {
+         "inGame" === cp && Lo()
+       }), [cp, wp]), (0, Op.useEffect)((() => {
+         if ("inGame" !== cp) return;
+         const pp = (0, Vo.t)(Lo),
+           op = (0, dp.f)("appManagerUpdated|isTouchScreen", Lo),
+           gp = ((0, Vo.n)() && yo(), (0, Vo.t)((pp => {
+             pp && yo()
+           })));
+         return () => {
+           pp(), op(), gp()
+         }
+       }), [cp]);
+       const fp = function(pp) {
+           const op = (0, Tp.h)(pp),
+             [gp, Zp] = (0, Op.useState)(0),
+ ... (30 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L52-L143` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L597) · [Before (L52-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L52-L143)

```diff
-   11723: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => oT,
-       e: () => rT,
-       f: () => YT,
-       j: () => xT,
-       m: () => GT
-     });
-     let dT = null,
-       yT = 0;
- 
-     function rT(TT, wT) {
-       return `${wT}\n${null!==TT&&void 0!==TT?TT:""}`
-     }
- 
-     function xT(TT) {
- ... (76 more removed lines; see GitHub link above)
+   11974: (pp, op, gp) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L148-L167` → after: `L602-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L602-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L602-L631) · [Before (L148-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L148-L167)

```diff
-     var dT = NT(714),
-       yT = NT(2279),
-       rT = NT(5785),
-       xT = NT(6210),
-       YT = NT(2221);
-     const GT = new WeakSet;
- 
-     function oT(TT) {
-       return !0 !== TT.Vd && !(0, YT.b)(TT.error)
-     }
- 
-     function VT(TT) {
-       const wT = TT.asError(),
-         {
-           debugResult: NT
-         } = wT;
- ... (4 more removed lines; see GitHub link above)
+     var Zp = gp(762),
+       Tp = gp(937),
+       zp = gp(792),
+       Op = gp(1362),
+       Dp = gp(421),
+       ap = gp(2611),
+       Bp = gp(3048),
+       Ip = gp(2011),
+       lp = gp(1840),
+       bp = gp(1446),
+       jp = gp(11970),
+       qp = gp(2023),
+       Cp = gp(2050);
+ 
+     function ip(pp, op) {
+       const gp = !0 === op.debugResult.gameRefused,
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L169-L173` → after: `L633-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L633-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L633-L671) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L169-L173)

```diff
-         error: VT
-       } = NT;
-       if (VT instanceof rT.u && "default" !== VT.packSource) {
-         const TT = (0, xT.e)("js", "game" === VT.packSource ? "game" : "page", (0, xT.h)(VT));
-         (0, yT.reportClientError)("texture_pack", VT, TT)
+         joinFailure: Op
+       } = op.debugResult, Ip = "refused" === (null === Op || void 0 === Op ? void 0 : Op.at) ? Op.code : null;
+       return Ip === Tp.d.reviewLobbyEmpty.code ? (vp(pp, pp("general:cantJoinThisGame"), Tp.d.reviewLobbyEmpty.text), !0) : Ip === Tp.d.schematicNotPublished.code ? (async function(pp, op) {
+         const gp = rp(),
+           Zp = await Vp(gp);
+         if (null === Zp || Zp.gamePublished || !await async function(pp) {
+             const op = await bp.userContextManager.getCurrentUserContext();
+             return !op.playerHasRank("developer") || op.getPlayerName() === pp.owner.name
+           }(Zp)) return void vp(pp, pp("general:cantJoinThisGame"), op);
+         await dp(pp, "rocket-launch", pp("studio:gameNotPublishedTitle", {
+           game: Zp.name
+         }), pp("studio:publishInStudio"), gp)
+       }(pp, op.message), !0) : (Ip === Tp.d.schematicBanned.code || Ip === Tp.d.customGameTakenDown.code) && (Vp(rp()).then((op => {
+         Up(pp, op)
+       })), !0)
+     }
+ ... (23 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L177` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L685) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L177)

```diff
-   11731: (TT, wT, NT) => {
+   11983: (pp, op, gp) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L181` → after: `L746-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L746-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L746-L914) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L181)

```diff
-       l: () => oT,
+       k: () => ap
+     });
+     var Zp = gp(20);
+     const Tp = 1500,
+       zp = 1e3,
+       Op = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+ ... (153 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L183` → after: `L916-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L916-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L916-L918) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L183)

```diff
-       q: () => WT
+       o: () => lp,
+       q: () => jp,
+       t: () => bp
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L185-L199` → after: `L920-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L920-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/210.js#L920-L1010) · [Before (L185-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/210.js#L185-L199)

```diff
-     var dT = NT(714),
-       yT = NT(1466),
-       rT = NT(2272);
-     const xT = 5e3;
- 
-     function YT(TT) {
-       return TT.code !== dT.r.REQUEST_TO_MATCHMAKING || !0 === TT.debugResult.Vd ? null : void 0 !== TT.debugResult.error ? (0, rT.i)(TT.debugResult.error) ? "unreachable" : null : TT.message === dT.u || TT.message === dT.n ? "noServer" : null
-     }
- 
-     function GT(TT, wT) {
-       return yT.c.errorWithCode(TT, dT.r.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== wT && Number.isFinite(wT) ? {
-           retryAfterMs: wT
-         } : {}
+     var Zp = gp(937),
+       Tp = gp(6752);
+ 
+     function zp(pp) {
+       return Op(pp) === Zp.d.gameOrPluginOnPlayerAuthRejected.code
+     }
+ 
+     function Op(pp) {
+       return "object" === typeof pp && null !== pp ? pp.code : void 0
+     }
+     const Dp = new Set([Zp.d.failedConnectionArgs.code, Zp.d.failedConnectionArgs2.code, Zp.d.failedConnectionArgs4.code, Zp.d.failedConnectionArgs5.code]);
+ 
+     function ap(pp) {
+       return "refused" === (null === pp || void 0 === pp ? void 0 : pp.at) && Dp.has(pp.code)
+     }
+     let Bp = 0;
+ ... (75 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/211.js#L4-L52) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/211.js#L4)

```diff
-   11750: (TT, wT, NT) => {
+   12e3: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       h: () => Dp
+     });
+     var Zp = gp(923),
+       Tp = gp(2233);
+     class zp {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(pp) || this.marks.set(pp, op)
+       }
+       markAnswer(pp, op) {
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/211.js#L54-L57) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/211.js#L6)

```diff
-       pageBody: () => dT
+       importClientLoad: () => lp,
+       loadWasmPlay: () => qp,
+       loadWasmPlayAhead: () => Cp,
+       loadWasmPreviews: () => ip
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L8-L41` → after: `L59-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L59-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/211.js#L59-L102) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/211.js#L8-L41)

```diff
-     const dT = {
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
-       faq: [{
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
-       }, {
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
-       }, {
-         question: "What happens after your bed is destroyed?",
-         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
-       }, {
- ... (18 more removed lines; see GitHub link above)
+     var Zp = gp(5932),
+       Tp = gp(3207),
+       zp = gp(2977),
+       Op = gp(6863),
+       Dp = gp(5043),
+       ap = gp(6898),
+       Bp = gp(12e3);
+     let Ip = null;
+ 
+     function lp() {
+       return Promise.all([gp.e(104), gp.e(119), gp.e(292), gp.e(158), gp.e(179), gp.e(299), gp.e(271), gp.e(178), gp.e(297), gp.e(81)]).then((() => gp(42975)))
+     }
+ 
+     function bp() {
+       return Promise.all([gp.e(100), gp.e(104), gp.e(119), gp.e(292), gp.e(158), gp.e(179), gp.e(270), gp.e(299), gp.e(271), gp.e(178), gp.e(103), gp.e(295), gp.e(304), gp.e(297), gp.e(123), gp.e(331), gp.e(88)]).then((() => gp(43034)))
+     }
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/212.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/212.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/212.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/212.js#L2)

```diff
- export const ids = [212];
+ export const ids = [211, 212];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/212.js#L4-L90) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/212.js#L4)

```diff
-   11754: (TT, wT, NT) => {
+   12e3: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       h: () => Dp
+     });
+     var Zp = gp(923),
+       Tp = gp(2233);
+     class zp {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(pp) || this.marks.set(pp, op)
+       }
+       markAnswer(pp, op) {
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L6-L32` → after: `L92-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L92-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/212.js#L92-L275) · [Before (L6-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/212.js#L6-L32)

```diff
-       pageBody: () => dT
-     });
-     const dT = {
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
-       faq: [{
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
-       }, {
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
-       }, {
-         question: "How is Lucky Bedwars different from normal Bedwars?",
- ... (11 more removed lines; see GitHub link above)
+       importClientLoad: () => lp,
+       loadWasmPlay: () => qp,
+       loadWasmPlayAhead: () => Cp,
+       loadWasmPreviews: () => ip
+     });
+     var Zp = gp(5932),
+       Tp = gp(3207),
+       zp = gp(2977),
+       Op = gp(6863),
+       Dp = gp(5043),
+       ap = gp(6898),
+       Bp = gp(12e3);
+     let Ip = null;
+ 
+     function lp() {
+       return Promise.all([gp.e(104), gp.e(119), gp.e(292), gp.e(158), gp.e(179), gp.e(299), gp.e(271), gp.e(178), gp.e(297), gp.e(81)]).then((() => gp(42975)))
+ ... (168 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/213.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/213.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L4)

```diff
-   11759: (TT, wT, NT) => {
+   12033: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L9-L13)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L15-L16)

```diff
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L18-L19)

```diff
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L21-L22)

```diff
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L24-L25)

```diff
-         question: "What are the best Skywars kits?",
-         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L27-L28)

```diff
-         question: "What do perks do in Bloxd Skywars?",
-         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L30-L31)

```diff
-         question: "How do I get Gold in Skywars?",
-         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L33-L34)

```diff
-         question: "How many players fit in one Skywars match?",
-         answer: "Up to 12 players fight it out in each free-for-all match."
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L36-L37` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/213.js#L36-L40) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/213.js#L36-L37)

```diff
-         question: "What does the compass do in Skywars?",
-         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
+       }, {
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/214.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/214.js#L4)

```diff
-   11767: (TT, wT, NT) => {
+   12036: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/214.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/214.js#L9-L13)

```diff
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/214.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/214.js#L15-L16)

```diff
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/214.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/214.js#L18-L19)

```diff
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/214.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/214.js#L21-L22)

```diff
-         question: "How often do you get items in Lucky Towers?",
-         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/214.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/214.js#L24-L25)

```diff
-         question: "What items can you get in Lucky Towers?",
-         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/214.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/214.js#L27-L28)

```diff
-         question: "Which random events can happen in Lucky Towers?",
-         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/214.js#L30-L31) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/214.js#L30-L34)

```diff
-         question: "Which maps are in Lucky Towers?",
-         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
-       }, {
-         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
-         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/215.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/215.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166)

#### 1. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/215.js#L4)

```diff
-   11773: (TT, wT, NT) => {
+   12043: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/215.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/215.js#L9-L13)

```diff
-       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
-       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
-       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
-       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
-       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/215.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/215.js#L15-L16)

```diff
-         question: "What is Lucky Blocks Battlegrounds?",
-         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/215.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/215.js#L18-L19)

```diff
-         question: "How do you win Lucky Blocks Battlegrounds?",
-         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/215.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/215.js#L21-L22)

```diff
-         question: "How do I get Lucky Blocks?",
-         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
+         question: "Can I play Skywars in my browser?",
+         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/215.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/215.js#L24-L25)

```diff
-         question: "What is the Ultra Lucky Block?",
-         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
+         question: "What are the best Skywars kits?",
+         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/215.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/215.js#L27-L28)

```diff
-         question: "What's inside Bloxd lucky blocks?",
-         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
+         question: "What do perks do in Bloxd Skywars?",
+         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/215.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/215.js#L30-L31)

```diff
-         question: "Can other players attack me in my base?",
-         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
+         question: "How do I get Gold in Skywars?",
+         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L33-L34` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/215.js#L33-L37) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/215.js#L33-L34)

```diff
-         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
-         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
+         question: "How many players fit in one Skywars match?",
+         answer: "Up to 12 players fight it out in each free-for-all match."
+       }, {
+         question: "What does the compass do in Skywars?",
+         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/216.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/216.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800)

#### 1. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/216.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/216.js#L4)

```diff
-   11780: (TT, wT, NT) => {
+   12047: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/216.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/216.js#L9-L13)

```diff
-       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
-       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
-       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
-       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
-       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
+       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
+       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
+       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
+       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
+       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/216.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/216.js#L15-L16)

```diff
-         question: "What is Bloxd Survival?",
-         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
+         question: "What is Lucky Towers?",
+         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/216.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/216.js#L18-L19)

```diff
-         question: "How do I protect my base in Bloxd Survival?",
-         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
+         question: "How do you win in Bloxd Lucky Towers?",
+         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/216.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/216.js#L21-L22)

```diff
-         question: "Why did my build disappear?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
+         question: "How often do you get items in Lucky Towers?",
+         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/216.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/216.js#L24-L25)

```diff
-         question: "Is stealing and griefing allowed in Bloxd Survival?",
-         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
+         question: "What items can you get in Lucky Towers?",
+         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/216.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/216.js#L27-L28)

```diff
-         question: "Can I make a private server in Bloxd Survival?",
-         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
+         question: "Which random events can happen in Lucky Towers?",
+         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/216.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/216.js#L30-L31)

```diff
-         question: "What happens if I log out during a fight?",
-         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+         question: "Which maps are in Lucky Towers?",
+         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/216.js#L33-L34) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/216.js#L33-L37)

```diff
-         question: "Will my world still be there tomorrow?",
-         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
-       }, {
-         question: "Which Bloxd survival mode should I play?",
-         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
+         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
+         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/217.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/217.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/217.js#L4)

```diff
-   11782: (TT, wT, NT) => {
+   12050: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/217.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/217.js#L9-L13)

```diff
-       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
-       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
-       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
-       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
-       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
+       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
+       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
+       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
+       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/217.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/217.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Lucky Blocks Battlegrounds?",
+         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/217.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/217.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How do you win Lucky Blocks Battlegrounds?",
+         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/217.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/217.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "How do I get Lucky Blocks?",
+         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/217.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/217.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "What is the Ultra Lucky Block?",
+         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/217.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/217.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "What's inside Bloxd lucky blocks?",
+         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/217.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/217.js#L30-L31)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
+         question: "Can other players attack me in my base?",
+         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L33-L40` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/217.js#L33-L34) · [Before (L33-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/217.js#L33-L40)

```diff
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
-       }, {
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
-       }, {
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
+         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/218.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/218.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82)

#### 1. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/218.js#L4)

```diff
-   11790: (TT, wT, NT) => {
+   12054: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/218.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/218.js#L9-L13)

```diff
-       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
-       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
-       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
-       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
-       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
+       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
+       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
+       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
+       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/218.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/218.js#L15-L16)

```diff
-         question: "What is Bloxd Day and Night Survival?",
-         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
+         question: "What is Bloxd Survival?",
+         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/218.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/218.js#L18-L19)

```diff
-         question: "How do I stop monsters spawning near my base in Bloxd?",
-         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
+         question: "How do I protect my base in Bloxd Survival?",
+         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/218.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/218.js#L21-L22)

```diff
-         question: "How do I skip the night in Day & Night Survival?",
-         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
+         question: "Why did my build disappear?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/218.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/218.js#L24-L25)

```diff
-         question: "What happens to monsters when the sun comes up?",
-         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
+         question: "Is stealing and griefing allowed in Bloxd Survival?",
+         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/218.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/218.js#L27-L28)

```diff
-         question: "How are Days Survived counted?",
-         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
+         question: "Can I make a private server in Bloxd Survival?",
+         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/218.js#L30-L37) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/218.js#L30-L31)

```diff
-         question: "Can I change the day and night settings on my own server?",
-         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
+         question: "What happens if I log out during a fight?",
+         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+       }, {
+         question: "Will my world still be there tomorrow?",
+         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
+       }, {
+         question: "Which Bloxd survival mode should I play?",
+         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/219.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/219.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/219.js#L4)

```diff
-   11798: (TT, wT, NT) => {
+   12056: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/219.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/219.js#L9-L13)

```diff
-       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
-       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
-       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
-       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
-       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
+       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
+       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
+       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
+       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
+       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/219.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/219.js#L15-L16)

```diff
-         question: "What is Bloxd Survival with Guns?",
-         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
+         question: "What is Bloxd Peaceful?",
+         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/219.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/219.js#L18-L19)

```diff
-         question: "How do you make a gun in Bloxd Survival with Guns?",
-         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
+         question: "Can you die in Bloxd Peaceful?",
+         answer: "No. There's no health bar, so mobs and other players can't hurt you."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/219.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/219.js#L21-L22)

```diff
-         question: "How many guns are there in Survival with Guns?",
-         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
+         question: "Is there PvP in Bloxd Peaceful?",
+         answer: "There isn't. Players can't attack each other in Peaceful."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/219.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/219.js#L24-L25)

```diff
-         question: "Do mobs carry guns in Bloxd?",
-         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
+         question: "Are there mobs in Bloxd Peaceful?",
+         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/219.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/219.js#L27-L28)

```diff
-         question: "Can my pets use guns?",
-         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
+         question: "What's the difference between Peaceful and Survival in Bloxd?",
+         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/219.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/219.js#L30-L31)

```diff
-         question: "Can I turn guns on in a private server?",
-         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
+         question: "Is Bloxd Peaceful good for beginners?",
+         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L33-L34` → after: `L33-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L33-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/219.js#L33-L40) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/219.js#L33-L34)

```diff
-         question: "How is Survival with Guns different from regular Survival?",
-         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
+         question: "Can I play Bloxd Peaceful with friends?",
+         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
+       }, {
+         question: "How do I keep my builds safe in Peaceful?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
+       }, {
+         question: "How do I save my progress in Bloxd Peaceful?",
+         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/220.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/220.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557)

#### 1. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/220.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/220.js#L4)

```diff
-   11804: (TT, wT, NT) => {
+   12064: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/220.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/220.js#L9-L13)

```diff
-       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
-       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
-       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
-       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
-       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
+       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
+       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
+       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
+       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
+       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/220.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/220.js#L15-L16)

```diff
-         question: "What is Bloxd Creative?",
-         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
+         question: "What is Bloxd Day and Night Survival?",
+         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/220.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/220.js#L18-L19)

```diff
-         question: "Can you fly in Bloxd Creative?",
-         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
+         question: "How do I stop monsters spawning near my base in Bloxd?",
+         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/220.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/220.js#L21-L22)

```diff
-         question: "What is Superflat in Bloxd?",
-         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
+         question: "How do I skip the night in Day & Night Survival?",
+         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/220.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/220.js#L24-L25)

```diff
-         question: "How do I make a free build server in Bloxd?",
-         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
+         question: "What happens to monsters when the sun comes up?",
+         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/220.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/220.js#L27-L28)

```diff
-         question: "Can you use TNT in Bloxd Creative?",
-         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
+         question: "How are Days Survived counted?",
+         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/220.js#L30-L31) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/220.js#L30-L34)

```diff
-         question: "Why did my build disappear in Bloxd Creative?",
-         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
-       }, {
-         question: "What's the difference between Creative and Plots?",
-         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
+         question: "Can I change the day and night settings on my own server?",
+         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/221.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/221.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/221.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/221.js#L4)

```diff
-   11811: (TT, wT, NT) => {
+   12067: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/221.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/221.js#L9-L13)

```diff
-       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
-       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
-       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
-       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
-       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
+       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
+       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
+       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
+       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
+       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/221.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/221.js#L15-L16)

```diff
-         question: "What is Bloxd Plots?",
-         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
+         question: "What is Bloxd Survival with Guns?",
+         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/221.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/221.js#L18-L19)

```diff
-         question: "How do I save my plot in Bloxd Plots?",
-         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
+         question: "How do you make a gun in Bloxd Survival with Guns?",
+         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/221.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/221.js#L21-L22)

```diff
-         question: "How do I build with friends in Bloxd Plots?",
-         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
+         question: "How many guns are there in Survival with Guns?",
+         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/221.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/221.js#L24-L25)

```diff
-         question: "Can other players break my build?",
-         answer: "No. Only you and the players you've added can change blocks on your plot. Changed your mind about someone? Use Remove Player from Plot."
+         question: "Do mobs carry guns in Bloxd?",
+         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/221.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/221.js#L27-L28)

```diff
-         question: "How big is a plot in Bloxd Plots?",
-         answer: "Each plot is a 91\xd791 block build area with no height limit. Roads 5 blocks wide run between them."
+         question: "Can my pets use guns?",
+         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L30-L31` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/221.js#L30-L34) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/221.js#L30-L31)

```diff
-         question: "How many plots can one player own?",
-         answer: "Up to 5 each."
+         question: "Can I turn guns on in a private server?",
+         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
+       }, {
+         question: "How is Survival with Guns different from regular Survival?",
+         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/222.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/222.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/222.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/222.js#L4)

```diff
-   11817: (TT, wT, NT) => {
+   12072: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/222.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/222.js#L9-L13)

```diff
-       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
-       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
-       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
-       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
-       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
+       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
+       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
+       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
+       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
+       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/222.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/222.js#L15-L16)

```diff
-         question: "What is Bloxd Skyblock?",
-         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
+         question: "What is Bloxd Creative?",
+         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/222.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/222.js#L18-L19)

```diff
-         question: "How do you play Bloxd Skyblock?",
-         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
+         question: "Can you fly in Bloxd Creative?",
+         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/222.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/222.js#L21-L22)

```diff
-         question: "What skills are in Bloxd Skyblock?",
-         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
+         question: "What is Superflat in Bloxd?",
+         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/222.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/222.js#L24-L25)

```diff
-         question: "What are the Dungeons in Bloxd Skyblock?",
-         answer: "Timed challenges like the Crumbling Crypt and the Frozen Hollow. You fight through the rooms and then face a boss, such as the Gravewarden or the Frostbound Knight. You can play each dungeon on Easy, Medium, Hard or Insane, and your best times are saved."
+         question: "How do I make a free build server in Bloxd?",
+         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/222.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/222.js#L27-L28)

```diff
-         question: "How do I trade in Bloxd Skyblock?",
-         answer: "Find Up Dog the auctioneer in the Hub and open the Open Market. That's where you buy and sell items with other players, and it only works in the Hub."
+         question: "Can you use TNT in Bloxd Creative?",
+         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/222.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/222.js#L30-L31)

```diff
-         question: "Can I visit other players' islands?",
-         answer: "You can. Type /visit and a player's name, as long as they're in the same game and their island is open. Owners pick who's allowed in, and /home brings you back to your own island."
+         question: "Why did my build disappear in Bloxd Creative?",
+         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/222.js#L33-L34) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/222.js#L33-L37)

```diff
-         question: "What happened at Cragrock Mines?",
-         answer: "A huge meteor crashed into it, and the dwarves who live there need your help. Take the portal from the Hub, explore the mines and dig for ores."
-       }, {
-         question: "Does my island save between sessions?",
-         answer: "Yep. Your island, skills, Gold Coins, quests and dungeon progress all save. Log in to an account so nothing gets lost if your browser data is cleared."
+         question: "What's the difference between Creative and Plots?",
+         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/223.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/223.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/223.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/223.js#L4)

```diff
-   11823: (TT, wT, NT) => {
+   12081: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/223.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/223.js#L9-L13)

```diff
-       whatIs: ["One block, floating in the sky, with a nametag that says \"I'm your One Block, break me!\" That's how every Bloxd One Block island starts. Break it and it comes straight back as something new, so you keep getting blocks, items and chests. Survive up there, unlock  … [truncated]
-       howToPlay: ["Break your One Block. Then break it again. And again. The more blocks you mine, the more phases you unlock, from the Forest and Plains right up to the Moon and beyond. Each phase changes what your block turns into, so there's always something new popping up. On … [truncated]
-       features: ["19 Phases to Unlock, from Forest to the Abyss", "Super Mining, Super Digging and Mega Chop Skills", "One Village Hub with Shops, a Bank and Treasure Chests", "Daily and Weekly Quests", "Painter's, Monster Hunter's and Farmer's Guilds", "Chat Events like Trivia,  … [truncated]
-       tips: ["Open every chest you find. That's where your Gold Coins come from.", "Put your coins in the bank, where your balance stays safe forever.", "Save 1,000, 50,000 or 1,000,000 coins in the bank to unlock gold portal skins.", "Level up your skills, then right click to us … [truncated]
-       similarGames: ["skyblock", "skyIslands", "classic_survival"],
+       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
+       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
+       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
+       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
+       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/223.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/223.js#L15-L16)

```diff
-         question: "What is Bloxd One Block?",
-         answer: "A sky challenge where you start on a single floating block. Break it to get new blocks, items and chests, unlock phases and grow your island into an empire."
+         question: "What is Bloxd Plots?",
+         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/223.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/223.js#L18-L19)

```diff
-         question: "Is Bloxd One Block a skyblock game?",
-         answer: "Sort of. You start with one block in the sky and build everything from there. Bloxd Skyblock is a different mode, though: that one's an RPG with skills, quests and dungeons, while One Block is all about breaking your block to unlock 19 phases."
+         question: "How do I save my plot in Bloxd Plots?",
+         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/223.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/223.js#L21-L22)

```diff
-         question: "How many phases are in Bloxd One Block?",
-         answer: "19, from Forest and Plains through Ocean, Desert and Dungeon to the Moon, the Canyon and the Abyss. Mine enough blocks to unlock each one. When you've got them all, you can change phase."
+         question: "How do I build with friends in Bloxd Plots?",
+         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/223.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/223.js#L24-L25)

```diff
-         question: "How do I get to the Hub in One Block?",
-         answer: "Grab 3 Gold Coins from chests, bridge over to the portal island nearby and walk into your portal. Type /home to come back."
+         question: "Can other players break my build?",
+         answer: "No. Only you and the players you've added can change blocks on your plot. Changed your mind about someone? Use Remove Player from Plot."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/223.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/223.js#L27-L28)

```diff
-         question: "Where do One Block coins come from?",
-         answer: "Chests from your One Block and the Hub treasure chests, daily and weekly quests, or watching an ad for coins."
+         question: "How big is a plot in Bloxd Plots?",
+         answer: "Each plot is a 91\xd791 block build area with no height limit. Roads 5 blocks wide run between them."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/223.js#L30-L31) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/223.js#L30-L34)

```diff
-         question: "How do I open my portal in One Block?",
-         answer: "Type /open in chat. You can also add visitors in your island access settings, even if your portal is closed."
-       }, {
-         question: "Can I have more than one island?",
-         answer: "Yes. The Island Manager lets you create new islands, rename them, load another save or delete one, up to a maximum number of islands."
+         question: "How many plots can one player own?",
+         answer: "Up to 5 each."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/224.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/224.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/224.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/224.js#L4)

```diff
-   11828: (TT, wT, NT) => {
+   12090: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/224.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/224.js#L9-L13)

```diff
-       whatIs: ["Claim an island, grab the loot and fight for every diamond you can get. Bloxd Sky Islands is a scored PvP match across floating islands, where you explore, mine resources and battle for diamonds and glory. Each phase brings better loot, and whoever has the highest … [truncated]
-       howToPlay: ["Place your Protector on an island to claim it. Other players can't change blocks or open chests there, and you'll always respawn on it. You only get one island at a time, but you can release it and claim another later. Then off you go to explore, mine and grab  … [truncated]
-       features: ["Solo, Teams, Blitz and PvE Modes", "Claim Your Own Island with a Protector", "4 Phases: Gather, Arms Race, Escalation and Chaos", "Bows, Explosives, Guns, Rockets and Diamond Gear", "Loot Drops, Diamond Surges and Diamond Bounties", "Quests, Perks and Buried Tre … [truncated]
-       tips: ["Claim an island early so you've got a safe base to respawn on", "Grab tools and resources during Gather, before the big fights kick off", "Hang on to your diamonds. They count towards your score", "Watch the loot timer and get to new drops first", "Don't camp on the … [truncated]
-       similarGames: ["skywars", "bedwars", "skyblock", "oneBlock"],
+       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
+       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
+       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
+       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
+       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/224.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/224.js#L15-L16)

```diff
-         question: "What is Bloxd Sky Islands?",
-         answer: "A round-based PvP mode. You claim a floating island, gear up through four phases and battle other players for the top score."
+         question: "What is Bloxd Skyblock?",
+         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/224.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/224.js#L18-L19)

```diff
-         question: "How is the winner decided in Bloxd Sky Islands?",
-         answer: "Whoever has the highest score when time runs out. Score is your kills plus the diamonds you're holding, and in Teams the highest-scoring team takes it."
+         question: "How do you play Bloxd Skyblock?",
+         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/224.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/224.js#L21-L22)

```diff
-         question: "How do I claim an island in Sky Islands?",
-         answer: "Put your Protector down on an island. Nobody else can change its blocks or open its chests, and you'll always respawn there."
+         question: "What skills are in Bloxd Skyblock?",
+         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/224.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/224.js#L24-L25)

```diff
-         question: "Which modes does Sky Islands have?",
-         answer: "Solo, Teams, Blitz (a faster match) and PvE. In PvE your score comes from mob kills instead of player kills, so you claim an island and go after mobs."
+         question: "What are the Dungeons in Bloxd Skyblock?",
+         answer: "Timed challenges like the Crumbling Crypt and the Frozen Hollow. You fight through the rooms and then face a boss, such as the Gravewarden or the Frostbound Knight. You can play each dungeon on Easy, Medium, Hard or Insane, and your best times are saved."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/224.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/224.js#L27-L28)

```diff
-         question: "Where do you find diamonds in Sky Islands?",
-         answer: "Mine them, grab them from loot drops and Diamond Surges, or win fights for them. Players drop some of their diamonds when they're knocked out."
+         question: "How do I trade in Bloxd Skyblock?",
+         answer: "Find Up Dog the auctioneer in the Hub and open the Open Market. That's where you buy and sell items with other players, and it only works in the Hub."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/224.js#L30-L37) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/224.js#L30-L31)

```diff
-         question: "What is a diamond bounty?",
-         answer: "If you're one of the top three scorers and you stay on the diamond island too long, you get a bounty and hunters can see you. Move to another island to get rid of it."
+         question: "Can I visit other players' islands?",
+         answer: "You can. Type /visit and a player's name, as long as they're in the same game and their island is open. Owners pick who's allowed in, and /home brings you back to your own island."
+       }, {
+         question: "What happened at Cragrock Mines?",
+         answer: "A huge meteor crashed into it, and the dwarves who live there need your help. Take the portal from the Hub, explore the mines and dig for ores."
+       }, {
+         question: "Does my island save between sessions?",
+         answer: "Yep. Your island, skills, Gold Coins, quests and dungeon progress all save. Log in to an account so nothing gets lost if your browser data is cleared."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/225.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/225.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/225.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/225.js#L4)

```diff
-   11832: (TT, wT, NT) => {
+   12094: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/225.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/225.js#L9-L13)

```diff
-       whatIs: ["The world is ending, and the only way out is up. Bloxd Build a Factory is the original factory mode on Bloxd. You automate a factory, build a rocket and launch it to escape before time runs out. It's a race against everyone else in your world, the fastest launches … [truncated]
-       howToPlay: ["Place your first Chest (or bed) and you'll get an Auto Miner and, in public lobbies, a Protector. Craft some Pipes and hook the Auto Miner up to the Chest. Open the Auto Miner, put some Coal in to fuel it, and now it mines for you.", "Next up, craft an Extracto … [truncated]
-       features: ["Factory Automation with a Rocket Race at the End", "Auto Miners, Auto Crafters and Auto Harvesters", "Pipes, Extractor, Splitter, Filter and Merger Pipes", "Solar Panels and Wire for Power", "Leaderboard for Best Launch Time and Rocket Stage", "Fresh World Every … [truncated]
-       tips: ["Follow the tutorial and you'll have your first Auto Miner running in no time", "Keep your Auto Miners topped up with Coal so they never stop", "Use Extractor Pipes to feed Chests into your Auto Crafters", "Filter and Splitter Pipes sort items into the right machines … [truncated]
-       similarGames: ["buildAFactory2", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["One block, floating in the sky, with a nametag that says \"I'm your One Block, break me!\" That's how every Bloxd One Block island starts. Break it and it comes straight back as something new, so you keep getting blocks, items and chests. Survive up there, unlock  … [truncated]
+       howToPlay: ["Break your One Block. Then break it again. And again. The more blocks you mine, the more phases you unlock, from the Forest and Plains right up to the Moon and beyond. Each phase changes what your block turns into, so there's always something new popping up. On … [truncated]
+       features: ["19 Phases to Unlock, from Forest to the Abyss", "Super Mining, Super Digging and Mega Chop Skills", "One Village Hub with Shops, a Bank and Treasure Chests", "Daily and Weekly Quests", "Painter's, Monster Hunter's and Farmer's Guilds", "Chat Events like Trivia,  … [truncated]
+       tips: ["Open every chest you find. That's where your Gold Coins come from.", "Put your coins in the bank, where your balance stays safe forever.", "Save 1,000, 50,000 or 1,000,000 coins in the bank to unlock gold portal skins.", "Level up your skills, then right click to us … [truncated]
+       similarGames: ["skyblock", "skyIslands", "classic_survival"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/225.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/225.js#L15-L16)

```diff
-         question: "What is Bloxd Build a Factory?",
-         answer: "A factory automation race. You automate your factory, build a rocket and try to escape the dying world as fast as you can."
+         question: "What is Bloxd One Block?",
+         answer: "A sky challenge where you start on a single floating block. Break it to get new blocks, items and chests, unlock phases and grow your island into an empire."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/225.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/225.js#L18-L19)

```diff
-         question: "How do you build a rocket in Bloxd Build a Factory?",
-         answer: "Place your Rocket Ship from your inventory, then feed it resources from your factory to upgrade it stage by stage. Once it's finished, launch it to beat the game."
+         question: "Is Bloxd One Block a skyblock game?",
+         answer: "Sort of. You start with one block in the sky and build everything from there. Bloxd Skyblock is a different mode, though: that one's an RPG with skills, quests and dungeons, while One Block is all about breaking your block to unlock 19 phases."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/225.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/225.js#L21-L22)

```diff
-         question: "What's the goal in Build a Factory?",
-         answer: "Launch a rocket and escape the dying world. Your final time gets saved, and the quickest launches end up on the leaderboard."
+         question: "How many phases are in Bloxd One Block?",
+         answer: "19, from Forest and Plains through Ocean, Desert and Dungeon to the Moon, the Canyon and the Abyss. Mine enough blocks to unlock each one. When you've got them all, you can change phase."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/225.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/225.js#L24-L25)

```diff
-         question: "How often does the Build a Factory world reset?",
-         answer: "Every 6 hours. After you launch, you can jump into another lobby and play again, or hang around until your world resets."
+         question: "How do I get to the Hub in One Block?",
+         answer: "Grab 3 Gold Coins from chests, bridge over to the portal island nearby and walk into your portal. Type /home to come back."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/225.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/225.js#L27-L28)

```diff
-         question: "What is the Persistent world in Build a Factory?",
-         answer: "It's a Build a Factory world that never resets. You can build up to 5 Auto Miners, 5 Auto Crafters and 5 Auto Harvesters per chunk, and you launch rockets to climb the leaderboard and reach the Moon."
+         question: "Where do One Block coins come from?",
+         answer: "Chests from your One Block and the Hub treasure chests, daily and weekly quests, or watching an ad for coins."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/225.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/225.js#L30-L31)

```diff
-         question: "How do you get to the Moon in Build a Factory?",
-         answer: "In the Persistent world, launch a rocket. You'll land on the Moon, where you can mine Lunite. No rocket to get back? Open the shop to return home."
+         question: "How do I open my portal in One Block?",
+         answer: "Type /open in chat. You can also add visitors in your island access settings, even if your portal is closed."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/225.js#L33-L34) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/225.js#L33-L37)

```diff
-         question: "What does Lunite do?",
-         answer: "You use it to craft Lunite Auto Miners, Auto Crafters and Auto Harvesters. They run 1.5\xd7 faster, and the Lunite Auto Crafter and Auto Harvester can sometimes give you extra items."
-       }, {
-         question: "What's the difference between Build a Factory and Build a Factory 2?",
-         answer: "Build a Factory is a race to launch a rocket in a shared world that resets. In Build a Factory 2 you get your own floating factory island that you grow at your own pace."
+         question: "Can I have more than one island?",
+         answer: "Yes. The Island Manager lets you create new islands, rename them, load another save or delete one, up to a maximum number of islands."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/226.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/226.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843)

#### 1. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/226.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/226.js#L4)

```diff
-   11839: (TT, wT, NT) => {
+   12099: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/226.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/226.js#L9-L13)

```diff
-       whatIs: ["Build machines on your own floating island and watch them work! That's Bloxd Build a Factory 2 in one line. You mine ore, link your machines up with conveyor belts and turn a couple of drills into a massive, fully automated factory. Never played a factory game bef … [truncated]
-       howToPlay: ["Use your Workbench to make a Machine Bench. Build a Burner Drill, stick it on an ore Deposit and give it fuel, and it starts mining by itself. Belt the ore into a Crusher to turn it into Grit (that's crushed ore), then into a Smelter to make bars. From there yo … [truncated]
-       features: ["Your Own Floating Factory Island", "Conveyor Belts, Fast Belts, Splitters, Sorting Gates, Belt Lifts and Tunnels", "Drills, Crushers, Smelters, Presses, Wire Mills, Assemblers and More", "Tier Up Your Core to Unlock New Machines, Then Build the Star Spire", "Pow … [truncated]
-       tips: ["Use Deposit Seeds to grow Deposits that never run out", "Crush ore into Grit before you smelt it and you'll get twice the bars", "Teach a Sorting Gate an item and it'll send that item down its own belt", "A Power Coupler makes Crushers, Smelters and Alloy Kilns twic … [truncated]
-       similarGames: ["survivalFactory", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["Claim an island, grab the loot and fight for every diamond you can get. Bloxd Sky Islands is a scored PvP match across floating islands, where you explore, mine resources and battle for diamonds and glory. Each phase brings better loot, and whoever has the highest … [truncated]
+       howToPlay: ["Place your Protector on an island to claim it. Other players can't change blocks or open chests there, and you'll always respawn on it. You only get one island at a time, but you can release it and claim another later. Then off you go to explore, mine and grab  … [truncated]
+       features: ["Solo, Teams, Blitz and PvE Modes", "Claim Your Own Island with a Protector", "4 Phases: Gather, Arms Race, Escalation and Chaos", "Bows, Explosives, Guns, Rockets and Diamond Gear", "Loot Drops, Diamond Surges and Diamond Bounties", "Quests, Perks and Buried Tre … [truncated]
+       tips: ["Claim an island early so you've got a safe base to respawn on", "Grab tools and resources during Gather, before the big fights kick off", "Hang on to your diamonds. They count towards your score", "Watch the loot timer and get to new drops first", "Don't camp on the … [truncated]
+       similarGames: ["skywars", "bedwars", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/226.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/226.js#L15-L16)

```diff
-         question: "What is Build a Factory 2 on Bloxd?",
-         answer: "An idle factory builder. You build machines on your own floating island, connect them with conveyor belts and let them make everything for you."
+         question: "What is Bloxd Sky Islands?",
+         answer: "A round-based PvP mode. You claim a floating island, gear up through four phases and battle other players for the top score."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/226.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/226.js#L18-L19)

```diff
-         question: "Is Build a Factory 2 an idle factory game?",
-         answer: "Partly. Once it's set up, your factory runs by itself while you explore the Wilds or plan your next build. It pauses while you're offline and carries on where it stopped when you come back."
+         question: "How is the winner decided in Bloxd Sky Islands?",
+         answer: "Whoever has the highest score when time runs out. Score is your kills plus the diamonds you're holding, and in Teams the highest-scoring team takes it."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/226.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/226.js#L21-L22)

```diff
-         question: "How do I unlock new machines in Build a Factory 2?",
-         answer: "Tier up your Core by giving it the parts it asks for, like Motors and, later on, Logic Boards. Every new tier unlocks more machines and items."
+         question: "How do I claim an island in Sky Islands?",
+         answer: "Put your Protector down on an island. Nobody else can change its blocks or open its chests, and you'll always respawn there."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/226.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/226.js#L24-L25)

```diff
-         question: "What's the best way to power my factory?",
-         answer: "You've got a few options. Burn Coal or Charcoal in a Generator, build Solar Panels (they keep running at night at half power), or run Volt Engines on Voltite Cells for loads of power. Add Charge Vaults to store more."
+         question: "Which modes does Sky Islands have?",
+         answer: "Solo, Teams, Blitz (a faster match) and PvE. In PvE your score comes from mob kills instead of player kills, so you claim an island and go after mobs."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/226.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/226.js#L27-L28)

```diff
-         question: "What are the Wilds?",
-         answer: "The land below your island. Drop down to mine rare ore, loot ruin chests for Salvage, explore the Old Works and break fallen comets for Comet Cores."
+         question: "Where do you find diamonds in Sky Islands?",
+         answer: "Mine them, grab them from loot drops and Diamond Surges, or win fights for them. Players drop some of their diamonds when they're knocked out."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/226.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/226.js#L30-L31)

```diff
-         question: "Can friends help build my factory?",
-         answer: "Definitely. Invite friends to a shared co-op island, or use /visit to have a look around other players' islands."
+         question: "What is a diamond bounty?",
+         answer: "If you're one of the top three scorers and you stay on the diamond island too long, you get a bounty and hunters can see you. Move to another island to get rid of it."
```
