# Changed — Bundle Modifications Report (Part 036 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `36 / 104` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L88` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L213-L214) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L88)

```diff
-     function bm() {
+     function vU(UU, pU) {
+       const aU = UU;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L90` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L216-L217) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L90)

```diff
-         ...Om
+         lastKillAt: "number" === typeof(null === aU || void 0 === aU ? void 0 : aU.lastKillAt) && Number.isFinite(aU.lastKillAt) && aU.lastKillAt <= pU ? aU.lastKillAt : null,
+         restoresAt: Array.isArray(null === aU || void 0 === aU ? void 0 : aU.restoresAt) ? aU.restoresAt.filter((UU => "number" === typeof UU && UU > pU - 864e5 && UU <= pU)) : []
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L93-L98` → after: `L220-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L220-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L220-L323) · [Before (L93-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L93-L98)

```diff
-     Xm.k.subscribe("gameJoined", (() => {
-       nm() && (Om.maxMs = 0, em = {
-         atJoin: bm(),
-         joinedMs: performance.now()
-       })
-     }))
+     const AU = new class {
+       constructor(UU) {
+         this.deps = UU, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.drawFrameAt = null, this.frameHidden = !1, this.log = null, this.awaited = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
+       }
+       beforeFrame(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
+           EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+           cU = null;
+         "game" === aU && (cU = this.watch(pU, EU), EU && (this.drawFrameAt = pU)), this.frameAt = pU;
+         const XU = this.mark(pU, aU),
+           {
+             FQ: dU
+           } = UU;
+         return null === dU || void 0 === dU || dU(XU), cU
+       }
+       mark(UU, pU) {
+ ... (88 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L100` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L325) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L100)

```diff
-   44642: (mm, xm, Qm) => {
+   45193: (UU, pU, aU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L103` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L328-L329) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L103)

```diff
-       i: () => qm,
+       h: () => TU,
+       k: () => VU,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L105-L115` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L331) · [Before (L105-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L105-L115)

```diff
-       n: () => hm,
-       q: () => Wm,
-       u: () => sm,
-       w: () => Gm,
-       A: () => Um
-     });
-     var am = Qm(798),
-       Xm = Qm(89);
-     const Om = new(Qm(41985).b)(new URL(Qm.p + Qm.u(2), Qm.b), {
-       name: "blockIconWorker",
-       type: "module"
+       n: () => rU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L117-L139` → after: `L333-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L333-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L333-L361) · [Before (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L117-L139)

```diff
-     var nm = Qm(44644),
-       gm = Qm(1123),
-       Ym = Qm(3139),
-       cm = Qm(44659),
-       Km = Qm(44661);
-     const ym = 1e4,
-       em = 3e4,
-       Fm = 2e3,
-       bm = 1e4;
-     let Vm = null,
-       Dm = null,
-       um = null,
-       Pm = 0,
-       tm = !1,
-       Jm = 0,
-       Am = null,
- ... (7 more removed lines; see GitHub link above)
+     var EU = aU(4233),
+       cU = aU(1882),
+       XU = aU(42935),
+       dU = aU(42990),
+       HU = aU(42982),
+       sU = aU(45199),
+       hU = aU(45206);
+     const DU = 396,
+       vU = 1,
+       AU = 2,
+       nU = 3,
+       MU = 1,
+       KU = 2,
+       VU = {
+         Glb: 1,
+         LifeformAtlas: 2,
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L142-L150` → after: `L364-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L364-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L364-L378) · [Before (L142-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L142-L150)

```diff
-       const xm = new Promise(((xm, Qm) => {
-         const am = new Image;
-         am.crossOrigin = "anonymous", am.fetchPriority = "high", am.onload = () => {
-           xm(am)
-         }, am.onerror = () => {
-           Qm(new Error(`A block icon's texture did not load: ${mm.slice(0,100)}`))
-         }, am.src = mm
-       }));
-       return (0, Ym.f)(xm)
+       (0, dU.r)().catch((() => {}));
+       let pU = null;
+       return {
+         glbUrl: UU,
+         lifeformAtlasUrl: async UU => (await (0, dU.r)()).lifeformAtlasUrl(UU),
+         armourAtlasUrl: async () => (await aU.e(9).then((() => aU(40599)))).armourAtlasUrl,
+         capeUrl: async UU => (await (0, dU.r)()).capeUrl(UU),
+         attachmentImageUrl: async UU => (await (0, dU.r)()).attachmentImageUrl(UU),
+         blockImageUrl: async UU => (await (0, dU.r)()).blockImageUrl(UU),
+         groupAtlasUrl: async UU => (await (0, dU.r)()).groupAtlasUrl(UU),
+         particleTextureUrl: async UU => (await (0, dU.r)()).particleTextureUrl(UU),
+         particleItemUrl: async UU => (pU ??= aU.e(53).then((() => aU(56661))).catch((UU => {
+           throw pU = null, UU
+         })), (await pU).particleItemUrl(UU))
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L152-L158` → after: `L380-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L380-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L380-L487) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L152-L158)

```diff
- 
-     function Gm(mm) {
-       let xm = dm.get(mm);
-       if (void 0 === xm) {
-         xm = (0, gm.m)(sm(mm), bm, "the block atlas sheet timed out"), dm.set(mm, xm);
-         const Qm = () => {
-           dm.delete(mm)
+     class TU {
+       constructor(UU, pU) {
+         var aU, EU, cU, XU, DU;
+         let vU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = UU, this.onFailure = pU, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release  … [truncated]
+         const AU = null !== (aU = vU.pace) && void 0 !== aU ? aU : HU.f,
+           nU = null !== (EU = vU.load) && void 0 !== EU ? EU : (UU, pU, aU, EU) => (0, hU.p)(this, UU, vU.fetchImage, pU, aU, EU);
+         this.load = (UU, pU, aU, EU) => AU((() => nU(UU, pU, aU, EU))), this.release = null !== (cU = vU.release) && void 0 !== cU ? cU : UU => {
+           (0, hU.B)(this, UU)
+         }, this.fetchFile = null !== (XU = vU.fetchFile) && void 0 !== XU ? XU : UU => (0, dU.k)(UU), this.greyscaleArmour = null !== (DU = vU.greyscaleArmour) && void 0 !== DU ? DU : sU.e, this.onLateAnswer = vU.onLateAnswer
+       }
+       get waiting() {
+         return this.ready.length
+       }
+       get inFlight() {
+         return this.loading.size
+ ... (92 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L160` → after: `L489-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L489-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L489-L580) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L160)

```diff
-         xm.then(Qm, Qm)
+         this.loading.set(pU, aU), this.loadKey(UU).then((EU => {
+           this.gM || this.loading.get(pU) !== aU ? this.release(EU.id) : (this.loading.delete(pU), this.answerLoaded(UU, EU))
+         }), (EU => {
+           if (this.gM || this.loading.get(pU) !== aU) return;
+           this.loading.delete(pU), this.onFailure({
+             key: UU,
+             error: EU
+           });
+           const cU = lU(EU);
+           this.ready.push({
+             record: PU(UU, cU, null),
+             key: UU,
+             id: null
+           }), UU.kind !== VU.Particle && this.failed.add(pU), this.tryLater(UU, cU, 0)
+         }))
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L166-L172` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L585-L590) · [Before (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L166-L172)

```diff
-       var xm, Qm;
-       tm || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${mm}`), tm = !0, null === (xm = Vm) || void 0 === xm || xm.terminate(), Vm = null, Dm = null, Sm.clear(), rm.clear(), Tm.clear();
-       for (const {
-           answer: am
-         }
-         of km.values()) am(null);
-       km.clear(), null === (Qm = om) || void 0 === Qm || Qm()
+       let {
+         kind: pU,
+         index: aU,
+         word: EU
+       } = UU;
+       return `${pU}:${aU}:${EU}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L175-L176` → after: `L593-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L593-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L593-L600) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L175-L176)

```diff
-     function hm() {
-       return null !== Dm
+     function WU(UU, pU) {
+       if (null === UU) throw new qU(XU.c.NoUrl, `no URL for image ${fU(pU)}`);
+       return UU
+     }
+     class qU extends Error {
+       constructor(UU, pU) {
+         super(`${pU} is missing`), this.status = UU, this.name = "MissingImageError"
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L179-L214` → after: `L603-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L603-L609) · [Before (L179-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L179-L214)

```diff
-     function Um() {
-       return (0, Km.i)(), um ??= async function() {
-         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
-         if ("page" === am.e.ios_icon_worker_v1 && (0, Xm.isWebKit)()) return;
-         const mm = performance.now();
-         Am = mm;
-         try {
-           Vm = await async function() {
-             return await Om.ready(), Om.start()
-           }()
-         } catch (cm) {
-           return void fm(`did not start (${String(cm)})`)
-         }
-         let xm = () => {};
-         const Qm = new Promise((mm => {
-           xm = mm
- ... (20 more removed lines; see GitHub link above)
+     function lU(UU) {
+       if (UU instanceof qU) return UU.status;
+       const pU = !(UU instanceof hU.h);
+       if (pU && !(0, cU.d)(UU)) return XU.c.Other;
+       if (!pU && "decode" === UU.stage) return XU.c.Decode;
+       const aU = pU ? null : UU.cause;
+       return aU instanceof EU.i ? aU.retryable ? XU.c.HttpServer : XU.c.HttpRefused : "onLine" in navigator && !navigator.onLine ? XU.c.Offline : pU ? XU.c.DA : aU instanceof EU.q ? XU.c.Stalled : XU.c.Fetch
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L217-L230` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L614-L618) · [Before (L217-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L217-L230)

```diff
-     function Nm() {
-       return tm ? {
-         worker: "stopped",
-         workerStartMs: Zm
-       } : null !== Dm ? {
-         worker: "started",
-         workerStartMs: Zm
-       } : null !== Am ? {
-         worker: "starting",
-         workerStartMs: performance.now() - Am
-       } : {
-         worker: "none",
-         workerStartMs: Zm
-       }
+     function PU(UU, pU, aU) {
+       var EU, cU, XU;
+       const dU = new Uint8Array(16),
+         HU = new DataView(dU.buffer);
+       return HU.setUint8(0, UU.kind), HU.setUint8(1, UU.index), HU.setUint8(2, pU), HU.setUint32(4, UU.word, !0), HU.setUint32(8, null !== (EU = null === aU || void 0 === aU ? void 0 : aU.id) && void 0 !== EU ? EU : 0, !0), HU.setUint16(12, Math.min(null !== (cU = null === aU ||  … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L233-L242` → after: `L624-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L624-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L624-L644) · [Before (L233-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L233-L242)

```diff
-     function wm() {
-       if (null !== om || 0 === km.size) return;
-       const mm = new Promise((mm => {
-           om = mm
-         })),
-         xm = `did not answer in ${ym/1e3} s`;
-       (0, gm.m)(mm, ym, xm).then((() => {
-         om = null, wm()
-       }), (() => {
-         om = null, fm(xm)
+     function zU(UU) {
+       var pU;
+       const aU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       if (UU.byteLength < 20 || aU.getUint32(0, !0) !== IU || aU.getUint32(16, !0) !== ZU) return [];
+       let EU, cU = 20 + aU.getUint32(12, !0);
+       try {
+         EU = JSON.parse((new TextDecoder).decode(UU.subarray(20, cU)))
+       } catch {
+         return []
+       }
+       for (; cU + 8 <= UU.byteLength && aU.getUint32(cU + 4, !0) !== xU;) cU += 8 + aU.getUint32(cU, !0);
+       const XU = null !== (pU = EU.images) && void 0 !== pU ? pU : [];
+       if (0 === XU.length || cU + 8 > UU.byteLength) return XU.map((() => null));
+       const dU = UU.subarray(cU + 8, Math.min(UU.byteLength, cU + 8 + aU.getUint32(cU, !0)));
+       return XU.map((UU => {
+         var pU, aU, cU;
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L247-L248` → after: `L786-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L786-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L786-L806) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L247-L248)

```diff
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       mm.postMessage(xm, Qm)
+       return {
+         ...UU,
+         armourAtlasUrl: () => {
+           var aU, EU;
+           return null !== (aU = null === (EU = pU()) || void 0 === EU ? void 0 : EU.armourAtlasUrl()) && void 0 !== aU ? aU : UU.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: aU => sU(pU(), (UU => UU.LIFEFORM_ATLAS_PATHS[aU]), (() => UU.lifeformAtlasUrl(aU))),
+         groupAtlasUrl: aU => sU(pU(), (UU => UU.GROUP_ATLAS_PATHS[aU]), (() => UU.groupAtlasUrl(aU))),
+         particleItemUrl: EU => hU(pU(), (async () => {
+           const UU = await aU.e(53).then((() => aU(56661))).catch((() => null));
+           return (null === UU || void 0 === UU ? void 0 : UU.particleItemSprite(EU)) || null
+         }), (() => UU.particleItemUrl(EU))),
+         blockImageUrl: aU => hU(pU(), (async () => {
+           var UU, pU;
+           return null !== (UU = null === (pU = await HU()) || void 0 === pU ? void 0 : pU.blockImageName(aU)) && void 0 !== UU ? UU : null
+         }), (() => UU.blockImageUrl(aU)))
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L252-L255` → after: `L810-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L810-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L810-L816) · [Before (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L252-L255)

```diff
-       let am = mm.get(xm);
-       return void 0 === am && (am = Qm(), am.catch((() => {
-         mm.get(xm) === am && mm.delete(xm)
-       })), mm.set(xm, am)), am
+       return hU(UU, (async () => {
+         var UU;
+         const aU = await HU(),
+           EU = null === aU ? null : pU(aU),
+           cU = null !== (UU = null === EU || void 0 === EU ? void 0 : EU.slice(EU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
+         return "Player_Atlas" === cU ? null : cU
+       }), aU)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L258-L262` → after: `L819-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L819-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L819-L822) · [Before (L258-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L258-L262)

```diff
-       try {
-         const am = await createImageBitmap(xm);
-         Im(mm, Qm(am), [am])
-       } catch (am) {
-         fm(`could not take an image (${String(am)})`)
+       if (null !== UU) {
+         const aU = await pU(),
+           EU = null === aU ? null : UU.textureUrl(aU);
+         if (null !== EU) return EU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L266-L297` → after: `L828-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L828-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L828-L838) · [Before (L266-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L266-L297)

```diff
-     function pm(mm, xm) {
-       const Qm = (0, cm.e)(xm);
-       return Em(Sm, Qm, (async () => {
-         if ("string" !== typeof xm) try {
-           return void await
-           function(mm, xm) {
-             let {
-               sheetUrl: Qm,
-               key: am,
-               top: Xm,
-               size: Om
-             } = xm, nm = rm.get(Qm);
-             if (void 0 === nm) {
-               const xm = [];
-               nm = {
-                 cells: xm,
- ... (16 more removed lines; see GitHub link above)
+     function vU(UU) {
+       const pU = [EU.k.ArmourAtlas, EU.k.LifeformAtlas, EU.k.GroupAtlas, EU.k.BlockImage, EU.k.Particle];
+       UU.reload(pU, (UU => {
+         switch (UU.kind) {
+           case EU.k.Particle:
+             return UU.index === EU.l.Item;
+           case EU.k.LifeformAtlas:
+             return UU.word !== DU;
+           default:
+             return !0
+         }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L300-L319` → after: `L841-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L841-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L841-L849) · [Before (L300-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L300-L319)

```diff
-     async function lm(mm, xm, Qm) {
-       try {
-         const am = await createImageBitmap(await Gm(xm));
-         Im(mm, {
-           type: "sheet",
-           bitmap: am,
-           cells: Qm
-         }, [am])
-       } finally {
-         rm.delete(xm)
-       }
-     }
-     async function Mm(mm, xm) {
-       Um();
-       const Qm = Dm;
-       if (null === Qm) return null;
- ... (4 more removed lines; see GitHub link above)
+   },
+   45108: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => EU,
+       f: () => HU,
+       j: () => cU,
+       k: () => XU
+     });
+     const EU = 1e3;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L321-L328` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L851-L853) · [Before (L321-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L321-L328)

```diff
-     function im(mm, xm, Qm) {
-       const am = ++Jm;
-       return new Promise((Xm => {
-         const Om = xm(am);
-         km.set(am, {
-           icon: "draw" === Om.type || "drawModel" === Om.type,
-           answer: Xm
-         }), Im(mm, Om, Qm), wm()
+     function cU() {
+       sU((() => {
+         window.location.reload()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L331-L368` → after: `L856-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L856-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L856-L858) · [Before (L331-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L331-L368)

```diff
-     async function Wm(mm, xm, Qm) {
-       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const Xm = Um();
-       if (tm) return "no_worker";
-       if (Pm > 0) return "late";
-       let Om = !1;
-       const Ym = (async () => {
-         var gm;
-         if (null === Dm && await Xm, null === Dm || Om) return "no_worker";
-         const Ym = mm.slice();
-         if ((0, nm.i)(), null !== am) {
-           const mm = [...km.values()].filter((mm => {
-             let {
-               icon: xm
-             } = mm;
-             return xm
- ... (22 more removed lines; see GitHub link above)
+ 
+     function XU() {
+       return new Promise((() => {}))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L371-L377` → after: `L861-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L861-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L861-L870) · [Before (L371-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L371-L377)

```diff
-     function jm(mm, xm, Qm) {
-       return Mm((xm => Promise.all([mm.top, mm.left, mm.right].map((mm => pm(xm, mm))))), (am => {
-         const {
-           top: Xm,
-           left: Om,
-           right: nm,
-           itemType: gm
+     function dU(UU) {
+       sU((() => {
+         window.location.replace(UU(window.location.href))
+       }))
+     }
+ 
+     function HU(UU) {
+       Promise.resolve().then((() => aU(116))).then((pU => {
+         let {
+           currentUrl: aU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L379-L388` → after: `L872-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L872-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L872-L874) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L379-L388)

```diff
-         return {
-           type: "draw",
-           id: am,
-           top: (0, cm.e)(Xm),
-           left: (0, cm.e)(Om),
-           right: (0, cm.e)(nm),
-           itemType: gm,
-           size: xm,
-           outlineWidth: Qm
-         }
+         dU((() => aU.mergeSearchParamsInto(UU)))
+       }), (() => {
+         dU((() => UU))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L392-L412` → after: `L878-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L878-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L878-L891) · [Before (L392-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L392-L412)

```diff
-     function qm(mm, xm, Qm, am) {
-       return Mm((Qm => function(mm, xm, Qm) {
-         return Em(Tm, xm, (async () => {
-           const {
-             texture: am,
-             ...Xm
-           } = await Qm();
-           await Bm(mm, await sm(am), (mm => ({
-             type: "model",
-             name: xm,
-             bitmap: mm,
-             geometry: Xm
-           })))
-         }))
-       }(Qm, mm, xm)), (xm => ({
-         type: "drawModel",
- ... (5 more removed lines; see GitHub link above)
+     function sU(UU) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => aU(2485))).then((pU => {
+         let {
+           prepareForUnloadWithoutConfirmation: aU
+         } = pU;
+         try {
+           aU()
+         } catch (EU) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", EU), window.onbeforeunload = null
+         }
+         UU()
+       }), (() => {
+         window.onbeforeunload = null, UU()
+       })) : UU()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L415` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L894) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L415)

```diff
-   44644: (mm, xm, Qm) => {
+   42555: (UU, pU, aU) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L417-L419` → after: `L896-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L896-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L896-L907) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L417-L419)

```diff
-       d: () => Fm,
-       h: () => Km,
-       i: () => ym
+       D: () => PU,
+       E: () => WU,
+       F: () => lU,
+       c: () => BU,
+       e: () => rU,
+       g: () => zU,
+       k: () => RU,
+       n: () => fU,
+       r: () => qU,
+       u: () => TU,
+       y: () => uU,
+       z: () => FU
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L421-L425` → after: `L909-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L909-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L909-L947) · [Before (L421-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L421-L425)

```diff
-     var am = Qm(1680),
-       Xm = Qm(44652);
-     const Om = -1,
-       nm = new Set;
-     let gm = null;
+     var EU = aU(7974);
+     const cU = 30,
+       XU = 4,
+       dU = 10,
+       HU = 5,
+       sU = 3;
+     let hU = 0,
+       DU = [],
+       vU = !1,
+       AU = !1,
+       nU = null,
+       MU = !1,
+       KU = Number.NEGATIVE_INFINITY,
+       VU = [],
+       bU = [],
+       CU = [];
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L428-L432` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L950) · [Before (L428-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L428-L432)

```diff
-       let {
-         startTime: xm,
-         duration: Qm
-       } = mm;
-       for (const am of nm) am.addLongTask(xm, xm + Qm)
+       UU && !AU && (AU = !0, nU = performance.now())
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L436` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L954) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L436)

```diff
-       for (const mm of nm) mm.noteVisibility()
+       return nU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L440` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L958) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L440)

```diff
-       for (const xm of nm) xm.addIconAnswered(mm)
+       MU = UU
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L444` → after: `L962-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L962-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L962-L966) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L444)

```diff
-       for (const mm of nm) mm.addPictureSent()
+       return MU
+     }
+ 
+     function RU(UU) {
+       vU = UU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L448-L449` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L970) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L448-L449)

```diff
-       var mm;
-       nm.clear(), document.removeEventListener("visibilitychange", cm), null === (mm = gm) || void 0 === mm || mm.disconnect(), gm = null
+       return hU > 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L451-L501` → after: `L972-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L972-L976) · [Before (L451-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L451-L501)

```diff
-     class Fm {
-       constructor() {
-         this.hidden = new Xm.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === nm.size && (document.addEventListener("visibilitychange", cm), gm = (0, am.f)("longtask", Ym)), nm.add(this)
-       }
-       markSent(mm, xm, Qm) {
-         this.sent = {
-           atMs: performance.now(),
-           lastId: mm,
-           iconsAhead: xm,
-           iconsAheadLeft: xm,
-           iconsAheadMs: Om,
-           iconsDrawn: 0,
-           otherPictures: Qm
-         }
-       }
-       markUnsent() {
- ... (35 more removed lines; see GitHub link above)
+ 
+     function PU(UU) {
+       if ((0, EU.b)(UU), hU + DU.length > 0) {
+         const pU = xU() ? bU.length < sU ? 0 : Math.min(...bU) : 0;
+         if (vU || UU - KU < IU(Math.min(hU > 0 ? cU : 1 / 0, ...DU.map((UU => UU.fps))), pU) - XU) return !1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L503-L525` → after: `L978-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L978-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L978-L1004) · [Before (L503-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L503-L525)

```diff
-       sentNumbers(mm) {
-         if (null === this.sent) return {
-           sentAfterMs: Om,
-           iconsAhead: Om,
-           iconsAheadMs: Om,
-           iconsDrawn: Om,
-           otherPictures: Om
-         };
-         const {
-           atMs: xm,
-           iconsAhead: Qm,
-           iconsAheadLeft: am,
-           iconsAheadMs: Xm,
-           iconsDrawn: nm,
-           otherPictures: gm
-         } = this.sent;
- ... (7 more removed lines; see GitHub link above)
+       return KU = UU, !0
+     }
+ 
+     function IU(UU, pU) {
+       return Math.max(1e3 / UU, dU * pU)
+     }
+ 
+     function ZU(UU) {
+       return UU.costAware
+     }
+ 
+     function xU() {
+       return 0 === hU && DU.length > 0 && DU.every(ZU)
+     }
+ 
+     function zU() {
+ ... (11 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L527-L528` → after: `L1006-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1006-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1006-L1017) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L527-L528)

```diff
-       end() {
-         nm.delete(this), 0 === nm.size && em()
+     }
+ 
+     function uU(UU) {
+       xU() && (bU.push(UU), bU.length > HU && bU.shift());
+       for (const EU of CU) EU.draws++, EU.costMs += UU, EU.maxMs = Math.max(EU.maxMs, UU);
+       if (0 === VU.length) return;
+       const pU = VU;
+       VU = [];
+       for (const EU of pU) try {
+         EU()
+       } catch (aU) {
+         console.warn("[bloxd-previews] an after-draw callback threw", aU)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L532` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1021) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L532)

```diff
-   41985: (mm, xm, Qm) => {
+   45274: (UU, pU, aU) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L536-L544` → after: `L1025-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1025-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1025-L1027) · [Before (L536-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L536-L544)

```diff
-     const am = {
-       wait: function(mm) {
-         return new Promise((xm => {
-           setTimeout(xm, mm)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class Xm {
+     var EU = aU(45279),
+       cU = aU(45270);
+     const XU = new class {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L546-L553` → after: `L1029-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1029-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1029-L1045) · [Before (L546-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L546-L553)

```diff
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am;
-         this.url = mm, this.options = xm, this.timing = Qm, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = mm
-       }
-       ready() {
-         if (null === this.fetched) {
-           const mm = new AbortController;
-           this.fetchAbort = mm, this.fetched = this.fetchWithRetries(mm.signal).then((xm => (this.fetchAbort === mm && (this.fetchAbort = null), xm)))
+         this.pack = UU, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, UU.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(UU) {
+         if (void 0 === UU && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const pU = this.inGame();
+         if (this.game = UU, this.update(), this.inGame() !== pU)
+           for (const aU of this.gameListeners) aU()
+       }
+       inGame() {
+         return void 0 !== this.game
+       }
+       onGameChange(UU) {
+         return this.gameListeners.add(UU), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L557-L558` → after: `L1048-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1048-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1048-L1051) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L557-L558)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       unwantedLeave(UU) {
+         UU && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L560-L561` → after: `L1053-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1053-L1054) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L560-L561)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       rejoinHold() {
+         return this.hold
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L563-L564` → after: `L1056-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1056-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1056-L1057) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L563-L564)

```diff
-       get href() {
-         return this.url.href
+       releaseHold(UU) {
+         null !== UU && UU === this.hold && this.release()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L566-L567` → after: `L1059-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1059-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1059-L1062) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L566-L567)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
+       release() {
+         if (null === this.hold) return;
+         const UU = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, UU && this.setGame(void 0)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L569-L575` → after: `L1064-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1064-L1065) · [Before (L569-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L569-L575)

```diff
-       async fetchWithRetries(mm) {
-         for (let xm = 0;; xm++) {
-           const Qm = new URL(this.url);
-           if (xm > 0 && Qm.searchParams.set("cache-bust", `${Date.now()}-${xm}`), await this.fetchWhole(Qm, mm)) return this.scriptUrl = Qm, !0;
-           if (xm >= 3 || mm.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** xm), mm.aborted) return !1
-         }
+       setSettled(UU) {
+         this.settle = UU, this.update()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L577-L610` → after: `L1067-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1067-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1067-L1068) · [Before (L577-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L577-L610)

```diff
-       async fetchWhole(mm, xm) {
-         const Qm = new AbortController;
-         let am;
-         const Xm = () => {
-             clearTimeout(am), am = setTimeout((() => {
-               Qm.abort()
-             }), this.timing.stallMs)
-           },
-           Om = () => {
-             Qm.abort()
-           };
-         xm.addEventListener("abort", Om, {
-           once: !0
-         }), Xm();
-         try {
-           var nm;
- ... (18 more removed lines; see GitHub link above)
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, EU.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L612` → after: `L1070-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1070-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1070-L1085) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/314.js#L612)

```diff
-     }
+     }(cU.g)
+   },
+   45261: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
+   },
+   45252: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
+   },
+   45255: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   45249: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
+   },
+   45257: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   41988: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       rasterNametag: () => nm
+   45232: (UU, pU, aU) => {
+     function EU(UU) {
+       return `hidden ${UU.changes} changes, ${Math.round(UU.hiddenMs)} ms`
+     }
+     aU.d(pU, {
+       c: () => cU,
+       f: () => EU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L11` → after: `L12-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L12-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L12-L452) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L11)

```diff
-     var am = Qm(41993),
-       Xm = Qm(41997),
-       Om = Qm(42078);
-     async function nm(mm) {
+     class cU {
+       constructor() {
+         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
+       }
+       changed(UU) {
+         this.changes++, document.hidden ? this.hiddenSinceMs = UU : this.hiddenSinceMs >= 0 && (this.hiddenMs += UU - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+       }
+       totals(UU) {
+         return {
+           changes: this.changes,
+           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? UU - this.hiddenSinceMs : 0)
+         }
+       }
+     }
+   },
+   45239: (UU, pU, aU) => {
+ ... (425 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L13-L33` → after: `L454-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L454-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L454-L533) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/315.js#L13-L33)

```diff
-       await Om.l.load();
-       const Qm = {
-           name: mm.name,
-           info: null,
-           colour: null !== (xm = mm.nameColour) && void 0 !== xm ? xm : "default",
-           ranks: mm.ranks,
-           effects: [],
-           health: null,
-           Ig: null,
-           hideNameSeed: null,
-           player: !mm.isYou && void 0 === mm.relation
-         },
-         nm = document.createElement("canvas");
-       nm.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       dU.clear(), document.removeEventListener("visibilitychange", hU), null === (UU = HU) || void 0 === UU || UU.disconnect(), HU = null
+     }
+     class nU {
+       constructor() {
+         this.hidden = new cU.c, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === dU.size && (document.addEventListener("visibilitychange", hU), HU = (0, EU.g)("longtask", sU)), dU.add(this)
+       }
+       markSent(UU, pU, aU) {
+         this.sent = {
+           atMs: performance.now(),
+           lastId: UU,
+           iconsAhead: pU,
+           iconsAheadLeft: pU,
+           iconsAheadMs: XU,
+           iconsDrawn: 0,
+           otherPictures: aU
+         }
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L37-L46` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L537) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/315.js#L37-L46)

```diff
-   42e3: (mm, xm, Qm) => {
-     function am(mm, xm, Qm) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, xm).getContext("2d", Qm);
-       const am = document.createElement("canvas");
-       return am.width = mm, am.height = xm, am.getContext("2d", Qm)
-     }
- 
-     function Xm(mm, xm) {
-       return mm.getContext("2d", xm)
-     }
+   42577: (UU, pU, aU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L48-L50` → after: `L539-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L539-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L539-L617) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/315.js#L48-L50)

```diff
-       e: () => Xm,
-       h: () => am
-     })
+       b: () => cU
+     });
+     const EU = {
+       wait: function(UU) {
+         return new Promise((pU => {
+           setTimeout(pU, UU)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class cU {
+       constructor(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU;
+         this.url = UU, this.options = pU, this.timing = aU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
+       }
+ ... (63 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L6)

```diff
-   44848: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => gm
+   42580: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       rasterNametag: () => dU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8-L19` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L23) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L19)

```diff
-     var am = Qm(42447),
-       Xm = Qm(2720),
-       Om = Qm(5355);
-     const nm = 1e3;
- 
-     function gm(mm) {
-       let xm;
-       const Qm = () => {
-           clearTimeout(xm);
-           const mm = (0, Om.v)(),
-             Qm = (0, am.h)(mm);
-           null !== Qm && (xm = setTimeout(gm, Math.min(Qm - mm + nm, Xm.c)))
+     var EU = aU(42582),
+       cU = aU(42588),
+       XU = aU(42668);
+     async function dU(UU) {
+       var pU;
+       await XU.i.load();
+       const aU = {
+           name: UU.name,
+           info: null,
+           colour: null !== (pU = UU.nameColour) && void 0 !== pU ? pU : "default",
+           ranks: UU.ranks,
+           effects: [],
+           health: null,
+           bs: null,
+           hideNameSeed: null,
+           player: !UU.isYou && void 0 === UU.relation
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L21-L26` → after: `L25-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L25-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L25-L33) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/316.js#L21-L26)

```diff
-         gm = () => {
-           mm(), Qm()
-         },
-         Ym = (0, Om.p)(gm);
-       return Qm(), () => {
-         clearTimeout(xm), Ym()
+         dU = document.createElement("canvas");
+       dU.getContext("2d", {
+         willReadFrequently: !0
+       });
+       const [HU, sU] = (0, cU.e)((0, cU.f)(EU.d.Nametag, aU), dU, !0);
+       return 0 === HU || 0 === sU ? null : {
+         src: dU.toDataURL("image/png"),
+         width: HU,
+         height: sU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L30-L74` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L37-L41) · [Before (L30-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/316.js#L30-L74)

```diff
-   44843: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Om,
-       d: () => nm,
-       e: () => Xm
-     });
-     var am = Qm(42005);
- 
-     function Xm(mm) {
-       const xm = new Map;
-       for (const am of mm) {
-         var Qm;
-         if (am) xm.set(am.currency, (null !== (Qm = xm.get(am.currency)) && void 0 !== Qm ? Qm : 0) + am.amount)
-       }
-       return [...xm].map((mm => {
-         let [xm, Qm] = mm;
- ... (29 more removed lines; see GitHub link above)
+   42591: (UU, pU, aU) => {
+     function EU(UU, pU, aU) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, pU).getContext("2d", aU);
+       const EU = document.createElement("canvas");
+       return EU.width = UU, EU.height = pU, EU.getContext("2d", aU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L78-L84` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L45) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/316.js#L78-L84)

```diff
-       const Qm = [mm.newLevel, xm.newLevel].filter((mm => null !== mm));
-       return {
-         keys: [...mm.keys, ...xm.keys],
-         xp: mm.xp + xm.xp,
-         rewards: Xm([...mm.rewards, ...xm.rewards]),
-         newLevel: 0 === Qm.length ? null : Math.max(...Qm)
-       }
+       return UU.getContext("2d", pU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L717-L949` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L49-L50) · [Before (L717-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/316.js#L717-L949)

```diff
-       f: () => Vm,
-       j: () => bm,
-       n: () => ym
-     });
-     var am = Qm(39912);
-     const Xm = !1,
-       Om = 12e3,
-       nm = 101,
-       gm = am.c,
-       Ym = (() => {
-         const mm = (Om / 1e3) ** (1 / (nm - 2)),
-           xm = 1e3 / gm,
-           Qm = [0, 0];
-         for (let am = 2; am <= nm; am++) Qm.push(Qm[am - 1] + Math.round(xm * mm ** (am - 2)) * gm);
-         return Qm
-       })();
- ... (217 more removed lines; see GitHub link above)
+       f: () => EU
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L623) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/317.js#L4)

```diff
-   42099: (mm, xm, Qm) => {
+   45437: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => HU
+     });
+     var EU = aU(43083),
+       cU = aU(2788),
+       XU = aU(5405);
+     const dU = 1e3;
+ 
+     function HU(UU) {
+       let pU;
+       const aU = () => {
+           clearTimeout(pU);
+           const UU = (0, XU.A)(),
+             aU = (0, EU.i)(UU);
+           null !== aU && (pU = setTimeout(HU, Math.min(aU - UU + dU, cU.e)))
+ ... (604 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L15` → after: `L625-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L625-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L625-L682) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L15)

```diff
-       return Qm(42103)
-     }
- 
-     function Xm() {
-       return Qm(42112)
-     }
- 
-     function Om(mm) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
-     }
+       return {
+         hasRecord: !1,
+         releasedScopes: DU.c.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, EU.k)(),
+         claims: (0, EU.k)(),
+         counters: (0, EU.k)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, EU.k)()
+       }
+     }
+ 
+     function TU(UU) {
+ ... (42 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L17` → after: `L684-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L684-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L684-L793) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/317.js#L17)

```diff
-       d: () => Om,
+       c: () => DU,
+       f: () => sU,
+       h: () => hU
+     });
+     var EU = aU(43074),
+       cU = aU(5328),
+       XU = aU(5320),
+       dU = aU(5324);
+ 
+     function HU(UU) {
+       return (0, cU.f)() || EU.g.includes(UU)
+     }
+ 
+     function sU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, cU.f)() || (0, EU.d)(UU, pU, aU)
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L20` → after: `L796-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L796-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L796-L833) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/317.js#L20)

```diff
-     })
+     });
+     var EU = aU(139),
+       cU = aU(5320),
+       XU = aU(5324),
+       dU = aU(5314);
+     const HU = 3,
+       sU = 64,
+       hU = 20,
+       DU = 64,
+       vU = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function AU() {
+       return {
+         unlocks: (0, EU.k)(),
+         claims: (0, EU.k)(),
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L22-L23` → after: `L835-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L835-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L835-L928) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/317.js#L22-L23)

```diff
-   42103: (mm, xm, Qm) => {
-     mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   45405: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => VU
+     });
+     var EU = aU(139),
+       cU = aU(45409),
+       XU = aU(5320),
+       dU = aU(43069),
+       HU = aU(5324);
+ 
+     function sU(UU) {
+       return (0, HU.eb)(UU, Number.POSITIVE_INFINITY)
+     }
+ 
+     function hU(UU) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sU(UU)).reduce(((pU, aU) => pU + (0, HU.bb)(UU.achievements[aU])), 0)
+ ... (78 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L25-L26` → after: `L930-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L930-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L930-L954) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/317.js#L25-L26)

```diff
-   42112: (mm, xm, Qm) => {
-     mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   45416: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => HU
+     });
+     var EU = aU(5320),
+       cU = aU(5324);
+ 
+     function XU(UU, pU) {
+       var aU, XU;
+       const dU = (0, EU.l)(pU),
+         HU = dU && UU.getAchievementSet(dU.scope),
+         sU = null === (aU = UU.getDefinition(pU)) || void 0 === aU || null === (XU = aU.progress) || void 0 === XU ? void 0 : XU.counter;
+       return HU && void 0 !== sU ? (0, cU.W)(HU, sU).map((UU => (0, EU.g)(HU.scope, UU))) : []
+     }
+ 
+     function dU(UU, pU, aU) {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   42277: (mm, xm, Qm) => {
+   45046: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L6-L11)

```diff
-       d: () => am,
-       h: () => Km,
-       k: () => nm,
-       l: () => Xm,
-       o: () => gm,
-       p: () => cm
+       c: () => cU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L13-L44` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L13) · [Before (L13-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L13-L44)

```diff
-     class am extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
-     }
- 
-     function Xm(mm) {
-       return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
-     }
-     const Om = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function nm(mm) {
-       var xm;
-       return mm instanceof WebAssembly.RuntimeError || mm instanceof am || Xm(mm) && Om.test(null !== (xm = mm.stack) && void 0 !== xm ? xm : "")
-     }
- 
- ... (16 more removed lines; see GitHub link above)
+     var EU = aU(851);
+     const cU = (XU = function(UU) {
+       const pU = new URLSearchParams(UU).get("wasmFill");
+       return "any" === pU || "cores" === pU ? pU : null
+     }("undefined" === typeof window ? "" : window.location.search), dU = EU.b.wasm_fill_any_cores_v1, null !== XU ? "any" === XU : "any_cores" === dU);
+     var XU, dU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L46-L988` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L15) · [Before (L46-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L46-L988)

```diff
-   42137: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => JQ,
-       c: () => ex,
-       f: () => oQ,
-       g: () => dx,
-       j: () => px,
-       k: () => Bx,
-       o: () => eQ,
-       q: () => Sx,
-       s: () => ox,
-       w: () => PQ,
-       y: () => vQ,
-       C: () => cQ,
-       D: () => DQ,
-       F: () => bQ,
- ... (927 more removed lines; see GitHub link above)
+   42682: (UU, pU, aU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L990-L1094` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L17) · [Before (L990-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L990-L1094)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === wx(new URLSearchParams(mm).get(ym.e))
-       } catch {
-         return !1
-       }
-     }
- 
-     function bQ(mm) {
-       return !!DQ(mm) || mm instanceof Error && !(mm instanceof WebAssembly.RuntimeError) && mm.message.startsWith(`${fm.I.RenderSurfaceUnusable}:`)
-     }
-     const VQ = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;
- 
-     function DQ(mm) {
-       const xm = mm instanceof Nm.d ? mm.trap : mm,
-         {
- ... (89 more removed lines; see GitHub link above)
+       return aU(42688)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1098-L1102` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L21) · [Before (L1098-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L1098-L1102)

```diff
-       return Ym
-     }
- 
-     function ym(mm) {
-       null === Ym ? gm.push(mm) : cm(mm, Ym)
+       return aU(42693)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1106-L1112` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L25) · [Before (L1106-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L1106-L1112)

```diff
-       return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(140), Qm.e(228), Qm.e(107), Qm.e(267), Qm.e(310), Qm.e(167), Qm.e(293), Qm.e(137), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(114), Qm.e(292), Qm.e(171), Qm.e(271), Qm.e(60), Qm.e(128), Qm.e(351), Qm.e(337), Qm.e(3 … [truncated]
-         xm.loadAudio(mm), Ym = xm;
-         for (const mm of gm.splice(0)) cm(mm, xm);
-         return xm
-       })).catch((mm => {
-         throw Xm = null, mm
-       })), Xm
+       return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1688-L1806` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L30-L31) · [Before (L1688-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L1688-L1806)

```diff
-       i: () => Km,
-       m: () => nm
-     });
-     var am = Qm(1010),
-       Xm = Qm(1015);
-     let Om;
- 
-     function nm(mm) {
-       var xm;
-       const Qm = Om;
-       return Om = void 0, null !== (xm = Ym(mm)) && void 0 !== xm ? xm : Qm
-     }
- 
-     function gm(mm) {
-       let xm;
-       try {
- ... (103 more removed lines; see GitHub link above)
+       h: () => cU
+     })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1808-L1850` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L33-L34) · [Before (L1808-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L1808-L1850)

```diff
-   42224: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => cm
-     });
-     var am = Qm(941),
-       Xm = Qm(89),
-       Om = Qm(785);
-     const nm = new Set(["android", "ios"]);
-     let gm = null;
- 
-     function Ym() {
-       return gm ??= function() {
-         let mm = null;
-         try {
-           var xm, Qm, Xm;
-           const nm = document.createElement("canvas"),
- ... (27 more removed lines; see GitHub link above)
+   42688: (UU, pU, aU) => {
+     UU.exports = aU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1852-L1884` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L36-L37) · [Before (L1852-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/318.js#L1852-L1884)

```diff
-   42177: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => gm,
-       e: () => Ym
-     });
-     var am = Qm(785);
-     let Xm = !1;
- 
-     function Om() {
-       let mm = null;
-       try {
-         return mm = document.createElement("canvas").getContext("webgl2"), null !== mm
-       } catch {
-         return !1
-       } finally {
-         try {
- ... (17 more removed lines; see GitHub link above)
+   42693: (UU, pU, aU) => {
+     UU.exports = aU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L4)

```diff
-   42416: (mm, xm, Qm) => {
+   42873: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6` → after: `L6-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L6-L1187) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L6)

```diff
-       e: () => Vm
+       e: () => EU,
+       g: () => DU,
+       h: () => dU,
+       l: () => cU,
+       m: () => HU,
+       o: () => hU
+     });
+     class EU extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function cU(UU) {
+       return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
+     }
+ ... (1166 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L18` → after: `L1189-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1189-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1189-L1210) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L8-L18)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm),
-       nm = Qm(42432),
-       gm = Qm(5261),
-       Ym = Qm(42423),
-       cm = Qm(1835),
-       Km = Qm(1375);
-     const ym = new Map;
-     const em = 128;
-     let Fm = 0;
+     var EU = aU(8427),
+       cU = aU(6598),
+       XU = aU(1135),
+       dU = aU(6617);
+ 
+     function HU() {
+       return (0, cU.g)() || (0, dU.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, XU.e)() ? "low" : "classic"
+     }
+     const sU = {
+         classic: 0,
+         low: 1
+       },
+       hU = 0,
+       DU = 1,
+       vU = 2,
+       AU = 3,
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L21-L76` → after: `L1213-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1213-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1213-L1221) · [Before (L21-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L21-L76)

```diff
-       let {
-         src: xm,
-         silhouette: Qm
-       } = mm;
-       const [Xm] = (0, am.useState)((() => Fm++)), [Om, nm] = (0, am.useState)(!1);
-       if (Om) return null;
-       const gm = `AchievementArtOutline${Xm}${Qm?"Silhouette":""}`;
-       return (0, Km.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Km.jsxs)("filter", {
-           id: gm,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Km.jsx)("feComponentTransfer", {
-             in: Qm ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (40 more removed lines; see GitHub link above)
+       const pU = MU[UU] ??= ("low" === UU ? aU.e(46).then((() => aU.t(46295, 17))) : aU.e(45).then((() => aU.t(46300, 17)))).then((UU => {
+         let {
+           default: pU
+         } = UU;
+         return pU
+       }));
+       return pU.catch((() => {
+         MU[UU] === pU && delete MU[UU]
+       })), pU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L78-L87` → after: `L1223-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1223-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1223-L1235) · [Before (L78-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L78-L87)

```diff
-     const Vm = (0, am.memo)((function(mm) {
-       let {
-         scope: xm,
-         id: Qm,
-         locked: Xm,
-         hidden: em = !1,
-         lockBadge: Fm = !0,
-         className: Vm
-       } = mm;
-       const Dm = function(mm) {
+     class VU {
+       constructor(UU) {
+         this.module = UU, this.loading = {}
+       }
+       oV() {
+         return this.module.oV()
+       }
+       loaded(UU) {
+         return this.module.CUU(sU[UU])
+       }
+       ensure(UU) {
+         if (this.loaded(UU)) return Promise.resolve();
+         const pU = this.loading[UU] ??= KU(UU).then((pU => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L89-L129` → after: `L1237-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1237-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1237-L1249) · [Before (L89-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L89-L129)

```diff
-           const [Qm, Xm] = (0, am.useState)(null);
-           return (0, am.useEffect)((() => {
-             if (null === mm || ym.has(mm) || !(0, Ym.b)(mm)) return;
-             let xm = !0;
-             return (0, Ym.c)(mm).then((Qm => {
-               null !== Qm && (ym.set(mm, Qm), xm && Xm({
-                 scope: mm,
-                 art: Qm
-               }))
-             })), () => {
-               xm = !1
-             }
-           }), [mm]), null === mm ? null : (null === Qm || void 0 === Qm ? void 0 : Qm.scope) === mm ? Qm.art : null !== (xm = ym.get(mm)) && void 0 !== xm ? xm : null
-         }(em ? null : xm),
-         um = Dm && Object.hasOwn(Dm, Qm) ? Dm[Qm] : null,
-         Pm = em ? null : function(mm, xm) {
- ... (25 more removed lines; see GitHub link above)
+           const cU = this.module.rUU(sU[UU], pU);
+           if (cU !== hU) throw cU === vU && (0, EU.r)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${UU} look's file was refused (${null!==(aU=nU[cU])&&void 0!==aU?aU:cU})`)
+         }));
+         return pU.catch((() => {
+           this.loading[UU] === pU && delete this.loading[UU]
+         })), pU
+       }
+     }
+ 
+     function bU(UU) {
+       const pU = UU;
+       return "function" !== typeof pU.rUU || "function" !== typeof pU.CUU ? null : new VU(pU)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L131` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1251) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L131)

```diff
-   42423: (mm, xm, Qm) => {
+   42778: (UU, pU, aU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L133-L134` → after: `L1253-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1253-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1253-L1255) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L133-L134)

```diff
-       b: () => Om,
-       c: () => nm
+       e: () => sU,
+       i: () => DU,
+       m: () => hU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L136-L139` → after: `L1257-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1257-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1257-L1265) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L136-L139)

```diff
-     var am = Qm(5268);
-     const Xm = new Map([
-       [am._, () => Qm.e(360).then((() => Qm(54682))).then((mm => mm.default))]
-     ]);
+     var EU = aU(1729),
+       cU = aU(1041);
+     const XU = "wasmNoContextWaited",
+       dU = "wasmNoContextBlockedAt",
+       HU = cU.b + 1e4;
+ 
+     function sU(UU, pU) {
+       return UU && (0, EU.e)(dU, pU, EU.c), (0, EU.e)(XU, pU, EU.c) ? "full" : UU && hU(pU) > 0 ? "blockLeft" : null
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L142` → after: `L1268-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1268-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1268-L1270) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L142)

```diff
-       return Xm.has(mm)
+       var pU;
+       const aU = Number(null !== (pU = (0, EU.n)((0, EU.u)(), dU)) && void 0 !== pU ? pU : NaN) + HU - UU;
+       return aU > 0 && aU <= HU ? aU : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L144-L146` → after: `L1272-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1272-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1272-L1277) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L144-L146)

```diff
-     async function nm(mm) {
-       const xm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm).get(mm);
-       return xm ? xm().catch((xm => (console.error(`Failed to load achievement art for ${mm}`, xm), null))) : null
+ 
+     function DU() {
+       try {
+         var UU;
+         null === (UU = (0, EU.u)()) || void 0 === UU || UU.removeItem(dU)
+       } catch {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L149` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1280) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L149)

```diff
-   42456: (mm, xm, Qm) => {
+   42756: (UU, pU, aU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L151` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1282-L1283) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L151)

```diff
-       C: () => Am,
+       A: () => AU,
+       D: () => vU,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L153-L161` → after: `L1285-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1285-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1285-L1287) · [Before (L153-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L153-L161)

```diff
-       G: () => Jm,
-       I: () => Km,
-       K: () => Dm,
-       M: () => Pm,
-       P: () => Fm,
-       T: () => um,
-       V: () => sm,
-       Y: () => em,
-       e: () => Sm,
+       H: () => rU,
+       c: () => DU,
+       d: () => sU,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L163-L164` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1289-L1290) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L163-L164)

```diff
-       j: () => cm,
-       n: () => Zm,
+       i: () => MU,
+       m: () => bU,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L168-L169` → after: `L1293-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1293-L1294) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L168-L169)

```diff
-       v: () => om,
-       y: () => gm
+       t: () => VU,
+       x: () => KU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L171-L174` → after: `L1296-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1296-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1296-L1311) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L171-L174)

```diff
-     var am = Qm(5268),
-       Xm = Qm(5261),
-       Om = Qm(42447),
-       nm = Qm(5355);
+     var EU = aU(6655),
+       cU = aU(851),
+       XU = aU(106);
+     const dU = 1,
+       HU = 3,
+       sU = 4,
+       hU = 8,
+       DU = 16,
+       vU = 32,
+       AU = 64,
+       nU = 128,
+       MU = 512,
+       KU = 256,
+       VU = 1024,
+       bU = 2048,
+       CU = 16384;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L177` → after: `L1314-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1314-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1314-L1318) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L177)

```diff
-       return mm(`achievements:set_${xm}`)
+       return 0 === pU ? UU : (null !== UU && void 0 !== UU ? UU : 0) | pU
+     }
+ 
+     function TU(UU, pU, aU, EU) {
+       return (aU ? EU : "android" === pU) && "webgl" === UU ? dU : void 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L190-L198` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1322) · [Before (L190-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L190-L198)

```diff
-       let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const Om = mm(Ym[xm], {
-         game: gm(mm, Qm),
-         minutes: am.n
-       });
-       return null === Xm ? Om : mm("achievements:countsInWithMaxPerMinute", {
-         where: Om,
-         max: Xm
-       })
+       return "windows" !== pU || "webgl" !== UU && "webgpu" !== UU || "capped" !== aU ? void 0 : HU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L201-L215` → after: `L1325-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1325-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1325-L1328) · [Before (L201-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L201-L215)

```diff
-     function Km(mm, xm, Qm, Om) {
-       const nm = Om.filter((mm => {
-         var xm;
-         return (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Qm
-       })).length;
-       if (Qm === am._) return 1 === nm ? mm("achievements:toastBackfillAccountOne") : mm("achievements:toastBackfillAccountMany", {
-         count: nm.toLocaleString(xm)
-       });
-       const Ym = gm(mm, Qm);
-       return 1 === nm ? mm("achievements:toastBackfillOne", {
-         game: Ym
-       }) : mm("achievements:toastBackfillMany", {
-         count: nm.toLocaleString(xm),
-         game: Ym
-       })
+     function WU(UU) {
+       var pU;
+       const aU = (0, XU.pageOperatingSystem)();
+       return null !== (pU = TU(UU, aU, (0, XU.isMobileApp)(), (0, EU.h)())) && void 0 !== pU ? pU : fU(UU, aU, cU.b.cpu_warm_links_v1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L219-L224` → after: `L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1385) · [Before (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L219-L224)

```diff
-       const am = Qm.amount.toLocaleString(xm);
-       return 1 === Qm.amount ? mm(`achievements:reward_${Qm.currency}_one`, {
-         count: am
-       }) : mm(`achievements:reward_${Qm.currency}_many`, {
-         count: am
-       })
+       return "webgl" === UU && "windows" === pU ? aU() : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L227-L229` → after: `L1388-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1388-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1388-L1394) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L227-L229)

```diff
-     function em() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, Om.j)((0, nm.v)(mm))
+     function ZU(UU, pU, aU, EU) {
+       const cU = IU(UU, pU, EU);
+       if (null !== cU) return RU.has(cU) || FU.has(cU) && "capped" === aU ? lU : void 0
+     }
+ 
+     function xU(UU) {
+       return ZU(UU.backend, (0, dU.pageOperatingSystem)(), WU.b.khr_warm_links_v1, (() => (0, qU.c)(UU)))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L233` → after: `L1398-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1398-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1398-L1412) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L233)

```diff
-       return em(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? bm(mm, xm, Qm) : null
+       const EU = IU(UU, pU, aU);
+       return null !== EU && FU.has(EU)
+     }
+ 
+     function BU(UU) {
+       const {
+         khr_warm_links_v1: pU,
+         khr_later_links_v1: aU
+       } = WU.b;
+       return EU = UU.backend, cU = (0, dU.pageOperatingSystem)(), XU = aU, HU = () => (0, qU.c)(UU), "capped" === pU && "side_by_side" === XU && zU(EU, cU, HU) ? fU.m : 0;
+       var EU, cU, XU, HU
+     }
+ 
+     function uU(UU) {
+       return zU(UU.backend, (0, dU.pageOperatingSystem)(), (() => (0, qU.c)(UU)))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L237-L239` → after: `L1416-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1416-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1416-L1418) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L237-L239)

```diff
-       return Qm > 0 ? mm("achievements:seasonPassXp", {
-         xp: Qm.toLocaleString(xm)
-       }) : null
+       if ("android" === pU) return !1;
+       const EU = IU(UU, pU, aU);
+       return (null === EU || !PU.has(EU)) && void 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L242-L244` → after: `L1421-L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1421-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1421-L1542) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L242-L244)

```diff
-     function Vm(mm, xm, Qm, am) {
-       const Xm = null === Qm ? [] : [Qm];
-       for (const Om of am) Xm.push(ym(mm, xm, Om));
+     function NU(UU) {
+       return YU(UU.backend, (0, dU.pageOperatingSystem)(), (() => (0, qU.c)(UU)))
+     }
+     var LU = aU(42817),
+       GU = (aU(42877), aU(43036)),
+       SU = aU(993),
+       iU = aU(996),
+       jU = aU(871),
+       eU = aU(924);
+     const QU = new Set(["windows", "macos", "chrome_os"]);
+ 
+     function tU() {
+       const UU = (0, dU.getOperatingSystem)();
+       if ((0, dU.isWebKit)()) return {
+         vendor: "apple",
+         family: "apple",
+ ... (106 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L248-L249` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1547-L1548) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L248-L249)

```diff
-     function Dm(mm, xm, Qm, am) {
-       return Vm(mm, xm, Fm(mm, xm, Qm), am)
+     function Dp() {
+       hp = !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L252-L253` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1551-L1552) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L252-L253)

```diff
-     function um(mm, xm, Qm, am) {
-       return Vm(mm, xm, bm(mm, xm, Qm), am)
+     function vp() {
+       return hp
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L256-L266` → after: `L1555-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1555-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1555-L1614) · [Before (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L256-L266)

```diff
-     function Pm(mm, xm, Qm, am, Xm) {
-       const Om = Dm(mm, xm, Qm, am);
-       if (0 === Om.length) return null;
-       const nm = 1 === Om.length ? Om[0] : mm("achievements:claimAnd", {
-         first: Om.slice(0, -1).join(", "),
-         last: Om.at(-1)
-       });
-       return null === Xm ? nm : mm("achievements:toastClaimIn", {
-         what: nm,
-         game: gm(mm, Xm)
-       })
+     function Ap() {
+       return cp
+     }
+     let np = null;
+ 
+     function Mp(UU) {
+       np = UU, (0, vU.d)(UU), MU.c.noteOpened()
+     }
+     const Kp = "wasmClientRenderLost";
+ 
+     function Vp() {
+       nU.j.setItem(Kp, !0)
+     }
+ 
+     function bp() {
+       return !0 === nU.j.getItem(Kp)
+ ... (44 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L270` → after: `L1618-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1618-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1618-L1687) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L270)

```diff
-       return mm(`achievements:difficulty_${xm}`)
+       const aU = nU.g.getItem(pp);
+       return null === aU ? Ip(UU) : "none" === aU ? null : "string" === typeof aU && void 0 !== (0, EU.c)(UU, aU) ? aU : (pU && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(aU)}, is none of this client's: guessing WebGL2's`), "webgl")
+     }
+     async function Fp() {
+       if (null === LU.e) return Wp(null);
+       const UU = Rp(LU.e, !0);
+       return "webgl" === UU && (0, bU.b)((0, bU.i)()).catch((() => {})), null === UU ? null : LU.e[UU]()
+     }
+ 
+     function Pp() {
+       if (null !== ap || null === LU.e) return;
+       const UU = Rp(LU.e, !1);
+       ("webgl" === UU || "webgpu" === UU && (0, HU.n)()) && (0, Up.d)()
+     }
+ 
+     function Ip(UU) {
+ ... (54 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L274` → after: `L1699-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1699-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1699-L1705) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L274)

```diff
-       return xm.hidden ? mm("achievements:secretTitle") : xm.definition.title
+       if ("webgl" !== UU) return;
+       const aU = new URLSearchParams(pU).get(cU);
+       return "first" === aU || "last" !== aU && null
+     }
+ 
+     function dU(UU, pU, aU) {
+       return aU.includes("Windows") && "adreno_6" === (0, EU.k)(UU, pU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L278-L280` → after: `L1710-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1710-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1710-L1723) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L278-L280)

```diff
-       return mm("achievements:tier", {
-         tier: `${xm.index}/${xm.count}`
-       })
+       var aU, EU;
+       let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (aU = null === (EU = globalThis.navigator) || void 0 === EU ? void 0 : EU.userAgent) && void 0 !== aU ? aU : "";
+       try {
+         !1 === pU || HU.has(UU) || (HU.add(UU), UU.addEventListener("webglcontextrestored", (() => {
+           sU(UU, pU, cU)
+         })));
+         const aU = UU.getContext("webgl2");
+         if (null === aU || aU.isContextLost()) return !1;
+         if (!(null !== pU && void 0 !== pU ? pU : hU(aU, cU))) return !1;
+         const EU = aU.getExtension("WEBGL_provoking_vertex");
+         return null !== EU && (EU.provokingVertexWEBGL(EU.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
+       } catch (XU) {
+         return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", XU), !1
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L284-L286` → after: `L1727-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1727-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1727-L1769) · [Before (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L284-L286)

```diff
-       return xm.hidden ? xm.definition.hint ? mm("achievements:secretHint", {
-         hint: xm.definition.hint
-       }) : "" : xm.definition.description
+       var aU, EU;
+       const cU = UU.getExtension("WEBGL_debug_renderer_info");
+       return null !== cU && dU(String(null !== (aU = UU.getParameter(cU.UNMASKED_VENDOR_WEBGL)) && void 0 !== aU ? aU : ""), String(null !== (EU = UU.getParameter(cU.UNMASKED_RENDERER_WEBGL)) && void 0 !== EU ? EU : ""), pU)
+     }
+   },
+   42771: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => hU,
+       d: () => HU,
+       f: () => DU,
+       g: () => dU
+     });
+     var EU = aU(1064),
+       cU = aU(1072);
+     let XU;
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L290` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1773) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L290)

```diff
-       return null !== xm.unlockedAt || xm.hidden || null === xm.progressLimit ? null : mm(`achievements:progressLimit_${xm.progressLimit}`)
+       return "lost" !== UU && "frames_refused" !== UU ? {} : (0, EU.q)("frames_refused" === UU ? UU : null === pU || void 0 === pU ? void 0 : pU.reason, null === pU || void 0 === pU ? void 0 : pU.message)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L293-L302` → after: `L1784-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1784-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1784-L1800) · [Before (L293-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L293-L302)

```diff
-     function om(mm, xm, Qm) {
-       const am = mm(`achievements:rarity_${Qm.tier}`);
-       if (Qm.percent > 0 && Qm.percent < .1) return mm("achievements:rarityUnderTenth", {
-         tier: am
-       });
-       const Xm = Qm.percent < 1 ? 1 : 0;
-       return mm("achievements:rarityLine", {
-         tier: am,
-         percent: (Math.floor(Qm.percent * 10 ** Xm) / 10 ** Xm).toLocaleString(xm, {
-           maximumFractionDigits: Xm
+     function XU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+       if (void 0 === UU || cU.has(UU.prototype)) return;
+       cU.add(UU.prototype);
+       const pU = UU.prototype.requestDevice;
+       UU.prototype.requestDevice = function(UU) {
+         var aU;
+         const cU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.requiredLimits) && void 0 !== aU ? aU : {},
+           XU = Object.keys(cU).filter((UU => !(UU in this.limits)));
+         if (0 === XU.length) return pU.call(this, UU);
+         const dU = Object.fromEntries(Object.entries(cU).filter((UU => {
+           let [pU] = UU;
+           return pU in this.limits
+         })));
+         return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${XU.join(", ")}`), (0, EU.reportDroppedRequiredLimits)(XU), pU.call(this, {
+           ...UU,
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L304` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1802) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L304)

```diff
-       })
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L307-L312` → after: `L1809-L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1809-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1809-L1817) · [Before (L307-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L307-L312)

```diff
-     function Sm(mm, xm) {
-       return new Date(1e3 * xm).toLocaleDateString(mm, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+     function DU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+       if (void 0 === UU || sU.has(UU.prototype)) return;
+       sU.add(UU.prototype);
+       const pU = UU.prototype.requestDevice;
+       UU.prototype.requestDevice = function(UU) {
+         const aU = pU.call(this, UU);
+         return (null === UU || void 0 === UU ? void 0 : UU.label) === dU && aU.then(vU).catch((() => {})), aU
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L315-L320` → after: `L1820-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1820-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1820-L1827) · [Before (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L315-L320)

```diff
-     function Tm(mm, xm) {
-       return new Date(xm).toLocaleDateString(mm, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+     function vU(UU) {
+       var pU;
+       const aU = UU;
+       aU.addEventListener("uncapturederror", AU, {
+         once: !0
+       }), null === (pU = aU.lost) || void 0 === pU || pU.then((() => {
+         aU.removeEventListener("uncapturederror", AU)
+       })).catch((() => {}))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L323-L326` → after: `L1830-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1830-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1830-L1839) · [Before (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L323-L326)

```diff
-     function rm(mm, xm, Qm) {
-       return mm(`achievements:timeLeft_${Qm.unit}`, {
-         count: Qm.count.toLocaleString(xm)
-       })
+     function AU(UU) {
+       if (!hU) {
+         hU = !0;
+         try {
+           const {
+             error: pU
+           } = UU;
+           (0, EU.reportGpuRefused)(nU(pU), MU(null === pU || void 0 === pU ? void 0 : pU.message))
+         } catch {}
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L329-L332` → after: `L1842-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1842-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1842-L1855) · [Before (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L329-L332)

```diff
-     function dm(mm, xm, Qm) {
-       return mm("achievements:endsIn", {
-         time: rm(mm, xm, Qm)
-       })
+     function nU(UU) {
+       const pU = globalThis,
+         aU = aU => {
+           const EU = pU[aU];
+           return "function" === typeof EU && UU instanceof EU
+         };
+       return aU("GPUValidationError") ? "validation" : aU("GPUOutOfMemoryError") ? "memory" : aU("GPUInternalError") ? "internal" : "other"
+     }
+ 
+     function MU(UU) {
+       if ("string" !== typeof UU) return "unknown";
+       for (const [, pU] of UU.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)*)"/g))
+         if (pU !== dU) return HU.includes(pU) ? pU : "unlisted";
+       return "unknown"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L336-L340` → after: `L1874-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1874-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1874-L1909) · [Before (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L336-L340)

```diff
-       return mm("achievements:levelProgress", {
-         value: Qm.xpIntoLevel.toLocaleString(xm),
-         target: Qm.xpForNextLevel.toLocaleString(xm),
-         next: (Qm.level + 1).toLocaleString(xm)
-       })
+       const cU = "software_adapter" === UU.reason ? null : UU.adapter,
+         XU = null === cU || "" === cU.vendor ? null : (0, EU.j)(cU.vendor, cU.architecture);
+       return null !== XU && "other_intel" !== XU ? XU : dU.has(pU) ? null : aU()
+     }
+     let sU = null;
+ 
+     function hU() {
+       return sU ??= DU(), sU
+     }
+ 
+     function DU() {
+       let UU = null;
+       try {
+         var pU, aU, cU;
+         const dU = document.createElement("canvas"),
+           HU = {
+ ... (20 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L343-L345` → after: `L1912-L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1912-L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1912-L1944) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/319.js#L343-L345)

```diff
-   42402: (mm, xm, Qm) => {
-     const am = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coin … [truncated]
-     (0, Qm(1469).c)(am)
+   42762: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => HU,
+       g: () => sU
+     });
+     var EU = aU(840);
+     let cU = !1;
+ 
+     function XU() {
+       let UU = null;
+       try {
+         return UU = document.createElement("canvas").getContext("webgl2"), null !== UU
+       } catch {
+         return !1
+       } finally {
+         try {
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L4)

```diff
-   42416: (mm, xm, Qm) => {
+   43058: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L6)

```diff
-       e: () => Vm
+       d: () => bU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L9)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L11-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L11-L15) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L11-L15)

```diff
-       nm = Qm(42432),
-       gm = Qm(5261),
-       Ym = Qm(42423),
-       cm = Qm(1835),
-       Km = Qm(1375);
+       dU = aU(43069),
+       HU = aU(5320),
+       sU = aU(43066),
+       hU = aU(1932),
+       DU = aU(1455);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L27` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L44) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L27)

```diff
-       const gm = `AchievementArtOutline${Xm}${Qm?"Silhouette":""}`;
+       const HU = `AchievementArtOutline${cU}${aU?"Silhouette":""}`;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L71` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L88) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L71)

```diff
-           filter: `url(#${gm})`,
+           filter: `url(#${HU})`,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L87-L102` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L109) · [Before (L87-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L87-L102)

```diff
-       const Dm = function(mm) {
-           var xm;
-           const [Qm, Xm] = (0, am.useState)(null);
-           return (0, am.useEffect)((() => {
-             if (null === mm || ym.has(mm) || !(0, Ym.b)(mm)) return;
-             let xm = !0;
-             return (0, Ym.c)(mm).then((Qm => {
-               null !== Qm && (ym.set(mm, Qm), xm && Xm({
-                 scope: mm,
-                 art: Qm
-               }))
-             })), () => {
-               xm = !1
-             }
-           }), [mm]), null === mm ? null : (null === Qm || void 0 === Qm ? void 0 : Qm.scope) === mm ? Qm.art : null !== (xm = ym.get(mm)) && void 0 !== xm ? xm : null
-         }(em ? null : xm),
+       const sU = AU(cU ? null : pU),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L104-L107` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L111) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L104-L107)

```diff
-         Pm = em ? null : function(mm, xm) {
-           var Qm, am;
-           return null !== (Qm = null === (am = nm.f.getDefinition((0, gm.h)(mm, xm))) || void 0 === am ? void 0 : am.category) && void 0 !== Qm ? Qm : null
-         }(xm, Qm);
+         nU = cU ? null : VU(pU, aU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L109` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L113) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L109)

```diff
-         className: Om()("AchievementIcon", Pm && `AchievementTile-${Pm}`, Vm, {
+         className: XU()("AchievementIcon", nU && `AchievementTile-${nU}`, HU, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L131` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L135) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L131)

```diff
-   42423: (mm, xm, Qm) => {
+   43066: (UU, pU, aU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L134` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L138) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L134)

```diff
-       c: () => nm
+       e: () => dU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L136` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L140) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L136)

```diff
-     var am = Qm(5268);
+     var EU = aU(5324);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L138` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L142) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L138)

```diff
-       [am._, () => Qm.e(360).then((() => Qm(54682))).then((mm => mm.default))]
+       [EU.fb, () => aU.e(362).then((() => aU(55297))).then((UU => UU.default))]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L146` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L150) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L146)

```diff
-       return xm ? xm().catch((xm => (console.error(`Failed to load achievement art for ${mm}`, xm), null))) : null
+       return pU ? pU().catch((pU => (console.error(`Failed to load achievement art for ${UU}`, pU), null))) : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L149-L154` → after: `L153-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L153-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L153-L173) · [Before (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L149-L154)

```diff
-   55884: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       FriendsFeedAchievementIcon: () => ym,
-       getFriendsFeedAchievementDescription: () => cm,
-       getFriendsFeedAchievementTitle: () => Ym,
-       hasFriendsFeedAchievementIcon: () => Km
+   43085: (UU, pU, aU) => {
+     aU.d(pU, {
+       C: () => HU,
+       D: () => fU,
+       H: () => PU,
+       K: () => TU,
+       O: () => DU,
+       R: () => VU,
+       T: () => CU,
+       V: () => nU,
+       W: () => bU,
+       _: () => ZU,
+       ab: () => AU,
+       b: () => RU,
+       f: () => FU,
+       j: () => hU,
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L156-L185` → after: `L175-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L175-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/320.js#L175-L242) · [Before (L156-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/320.js#L156-L185)

```diff
-     var am = Qm(42432),
-       Xm = Qm(5261),
-       Om = Qm(42416),
-       nm = Qm(42423),
-       gm = Qm(1375);
- 
-     function Ym(mm) {
-       var xm, Qm;
-       return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.title) && void 0 !== xm ? xm : null
-     }
- 
-     function cm(mm) {
-       var xm, Qm;
-       return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.description) && void 0 !== xm ? xm : null
-     }
- 
- ... (14 more removed lines; see GitHub link above)
+     var EU = aU(5324),
+       cU = aU(5320),
+       XU = aU(43083),
+       dU = aU(5405);
+ 
+     function HU(UU, pU) {
+       return UU(`achievements:set_${pU}`)
+     }
+     const sU = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L4)

```diff
-   42440: (mm, xm, Qm) => {
+   43058: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L6-L8)

```diff
-       d: () => Km,
-       g: () => em,
-       j: () => ym
+       d: () => bU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L10` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L16) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L10)

```diff
-     var am = Qm(5268);
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(43069),
+       HU = aU(5320),
+       sU = aU(43066),
+       hU = aU(1932),
+       DU = aU(1455);
+     const vU = new Map;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L13` → after: `L19-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L19-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L19-L32) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L13)

```diff
-       return Number.isInteger(mm) && mm > 0 && mm <= am.q
+       var pU;
+       const [aU, cU] = (0, EU.useState)(null);
+       return (0, EU.useEffect)((() => {
+         if (null === UU || vU.has(UU) || !(0, sU.b)(UU)) return;
+         let pU = !0;
+         return (0, sU.e)(UU).then((aU => {
+           null !== aU && (vU.set(UU, aU), pU && cU({
+             scope: UU,
+             art: aU
+           }))
+         })), () => {
+           pU = !1
+         }
+       }), [UU]), null === UU ? null : (null === aU || void 0 === aU ? void 0 : aU.scope) === UU ? aU.art : null !== (pU = vU.get(UU)) && void 0 !== pU ? pU : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L15-L20` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L34-L35) · [Before (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L15-L20)

```diff
- 
-     function Om(mm, xm, Qm, Om) {
-       const Ym = (0, am.fb)(xm);
-       return void 0 === xm.reward || Om && Xm(xm.reward) || Ym.push(`reward must be an integer 1-${am.q}, in a set with a reward`), (0, am.db)(mm) || Ym.push(`id must match ${am.h} and not be a prototype key`), xm.progress && (Object.hasOwn(Qm, xm.progress.counter) || Ym.push(`pr … [truncated]
-     }
-     const nm = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+     const nU = 128;
+     let MU = 0;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L23` → after: `L38-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L38-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L38-L93) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L23)

```diff
-       return void 0 === mm || /(Z|[+-]\d\d:\d\d)$/.test(mm) && !Number.isNaN(Date.parse(mm))
+       let {
+         src: pU,
+         silhouette: aU
+       } = UU;
+       const [cU] = (0, EU.useState)((() => MU++)), [XU, dU] = (0, EU.useState)(!1);
+       if (XU) return null;
+       const HU = `AchievementArtOutline${cU}${aU?"Silhouette":""}`;
+       return (0, DU.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, DU.jsxs)("filter", {
+           id: HU,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, DU.jsx)("feComponentTransfer", {
+             in: aU ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L27-L30` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L97-L98) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L27-L30)

```diff
-       return void 0 === xm || void 0 !== mm.retiresAt && Date.parse(mm.retiresAt) <= Date.parse(xm) ? mm : {
-         ...mm,
-         retiresAt: xm
-       }
+       var aU, EU;
+       return null !== (aU = null === (EU = dU.h.getDefinition((0, HU.g)(UU, pU))) || void 0 === EU ? void 0 : EU.category) && void 0 !== aU ? aU : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L32-L696` → after: `L100-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L100-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L100-L143) · [Before (L32-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L32-L696)

```diff
-     const cm = function(mm) {
-         var xm, Qm, cm, Km, ym;
-         const em = null !== (xm = mm.counters) && void 0 !== xm ? xm : {},
-           Fm = function(mm) {
-             const xm = [],
-               Qm = mm.scope === am._;
-             (0, am.db)(mm.scope) || xm.push(`scope must match ${am.h} and not be a prototype key`), Qm !== (mm.games === am.v) ? xm.push(`games is "${am.v}" exactly for the ${am._} set`) : 0 === mm.games.length && xm.push("games must list at least one analytics id"), Number.isNaN … [truncated]
-             const {
-               seedVersion: Xm = null
-             } = mm;
-             null === Xm || Number.isInteger(Xm) && Xm > 0 || xm.push("seedVersion must be a positive integer");
-             for (const Om in mm.counters) {
-               (0, am.db)(Om) || xm.push(`counter ${Om} must match ${am.h} and not be a prototype key`);
-               const {
-                 kind: Xm = "sum",
-                 mirrorsStat: nm,
- ... (649 more removed lines; see GitHub link above)
+     const bU = (0, EU.memo)((function(UU) {
+       let {
+         scope: pU,
+         id: aU,
+         locked: EU,
+         hidden: cU = !1,
+         lockBadge: dU = !0,
+         className: HU
+       } = UU;
+       const sU = AU(cU ? null : pU),
+         vU = sU && Object.hasOwn(sU, aU) ? sU[aU] : null,
+         nU = cU ? null : VU(pU, aU);
+       return (0, DU.jsxs)("span", {
+         className: XU()("AchievementIcon", nU && `AchievementTile-${nU}`, HU, {
+           AchievementIconLocked: EU
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L698-L702` → after: `L145-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L145-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L145-L150) · [Before (L698-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L698-L702)

```diff
-     function em(mm, xm) {
-       var Qm;
-       let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const Xm = null === (Qm = Km.find((xm => xm.set.scope === mm))) || void 0 === Qm ? void 0 : Qm.set;
-       return void 0 !== Xm && Object.hasOwn("achievement" === am ? Xm.achievements : Xm.counters, xm)
+     function XU(UU) {
+       return cU.has(UU)
+     }
+     async function dU(UU) {
+       const pU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU).get(UU);
+       return pU ? pU().catch((pU => (console.error(`Failed to load achievement art for ${UU}`, pU), null))) : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L705-L710` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L153-L158) · [Before (L705-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L705-L710)

```diff
-   42447: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => gm,
-       f: () => nm,
-       h: () => Ym,
-       j: () => Om
+   56578: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       FriendsFeedAchievementIcon: () => vU,
+       getFriendsFeedAchievementDescription: () => hU,
+       getFriendsFeedAchievementTitle: () => sU,
+       hasFriendsFeedAchievementIcon: () => DU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L712-L713` → after: `L160-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L160-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L160-L164) · [Before (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L712-L713)

```diff
-     var am = Qm(2067),
-       Xm = Qm(5268);
+     var EU = aU(43069),
+       cU = aU(5320),
+       XU = aU(43058),
+       dU = aU(43066),
+       HU = aU(1455);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L716-L726` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L167-L168) · [Before (L716-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L716-L726)

```diff
-       return null !== function(mm) {
-         return (0, am.f)(mm)
-       }(mm)
-     }
- 
-     function nm(mm, xm) {
-       return Om(xm) ? (0, Xm.X)(mm) : 0
-     }
- 
-     function gm(mm, xm, Qm) {
-       return null !== xm || nm(mm, Qm) > 0
+       var pU, aU;
+       return null !== (pU = null === (aU = EU.h.getDefinition(UU)) || void 0 === aU ? void 0 : aU.title) && void 0 !== pU ? pU : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L730-L737` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L172-L173) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L730-L737)

```diff
-       let xm = null;
-       for (const {
-           startsAtMs: Qm,
-           endsAtMs: Xm
-         }
-         of am.k)
-         for (const am of [Qm, Xm]) am > mm && (null === xm || am < xm) && (xm = am);
-       return xm
+       var pU, aU;
+       return null !== (pU = null === (aU = EU.h.getDefinition(UU)) || void 0 === aU ? void 0 : aU.description) && void 0 !== pU ? pU : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L739-L801` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L175-L178) · [Before (L739-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L739-L801)

```diff
-   },
-   42432: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => gm,
-       f: () => Ym
-     });
-     var am = Qm(5261),
-       Xm = Qm(5268),
-       Om = Qm(42440),
-       nm = Qm(42447);
-     class gm {
-       constructor(mm) {
-         this.sets = mm, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const xm = mm.filter((mm => mm.games === Xm.v));
-         if (1 !== xm.length) throw new Error(`Expected one global achievement set, got ${xm.length}`);
-         this.globalSet = xm[0];
- ... (47 more removed lines; see GitHub link above)
+ 
+     function DU(UU) {
+       const pU = (0, cU.l)(UU);
+       return null !== pU && void 0 !== EU.h.getDefinition(UU) && (0, dU.b)(pU.scope)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L803` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L180-L181) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L803)

```diff
-     const Ym = new gm(Om.d.map((mm => {
+ 
+     function vU(UU) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L805` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L183) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L805)

```diff
-         set: xm
+         achievementKey: pU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L807-L808` → after: `L185-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L185-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/321.js#L185-L191) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/321.js#L807-L808)

```diff
-       return xm
-     })).sort(((mm, xm) => Number(xm.games === Xm.v) - Number(mm.games === Xm.v) || (mm.scope < xm.scope ? -1 : mm.scope > xm.scope ? 1 : 0))))
+       const aU = (0, cU.l)(pU);
+       return aU && EU.h.getDefinition(pU) ? (0, HU.jsx)(XU.d, {
+         scope: aU.scope,
+         id: aU.name,
+         locked: !1
+       }) : null
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L9` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L8) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L9)

```diff
-   42472: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       getPlayerAchievementsRequest: () => Am,
-       invalidatePlayerAchievements: () => Vm,
-       prefetchPlayerAchievements: () => Zm,
-       usePlayerAchievements: () => km
+   43074: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => AU,
+       d: () => MU,
+       g: () => nU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L11-L23` → after: `L10-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L10-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/322.js#L10-L690) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/322.js#L11-L23)

```diff
-     var am = Qm(54),
-       Xm = Qm(2229),
-       Om = Qm.n(Xm),
-       nm = Qm(433),
-       gm = Qm(447),
-       Ym = Qm(2469),
-       cm = Qm(1994),
-       Km = Qm(2244),
-       ym = Qm(2238),
-       em = Qm(1394);
-     const Fm = new(Om())({
-         ttl: 6e4,
-         max: 100
+     var EU = aU(5324);
+ 
+     function cU(UU) {
+       return Number.isInteger(UU) && UU > 0 && UU <= EU.t
+     }
+ 
+     function XU(UU, pU) {
+       return !pU && EU.v.includes(UU.currency) && EU.f.every((pU => {
+         var aU;
+         return cU(null === (aU = UU.byDifficulty) || void 0 === aU ? void 0 : aU[pU])
+       }))
+     }
+ 
+     function dU(UU, pU, aU, XU) {
+       const dU = (0, EU.mb)(pU);
+       return void 0 === pU.reward || XU && cU(pU.reward) || dU.push(`reward must be an integer 1-${EU.t}, in a set with a reward`), (0, EU.jb)(UU) || dU.push(`id must match ${EU.i} and not be a prototype key`), pU.progress && (Object.hasOwn(aU, pU.progress.counter) || dU.push(`pr … [truncated]
+ ... (665 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L25-L30` → after: `L692-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L692-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/322.js#L692-L717) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/322.js#L25-L30)

```diff
-       bm = new Set;
- 
-     function Vm() {
-       Fm.clear();
-       for (const mm of bm) mm()
-     }
+       AU = [{
+         set: vU
+       }],
+       nU = AU.map((UU => {
+         let {
+           set: pU
+         } = UU;
+         return pU.scope
+       }));
+ 
+     function MU(UU, pU) {
+       var aU;
+       let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const cU = null === (aU = AU.find((pU => pU.set.scope === UU))) || void 0 === aU ? void 0 : aU.set;
+       return void 0 !== cU && Object.hasOwn("achievement" === EU ? cU.achievements : cU.counters, pU)
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L33-L38` → after: `L720-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L720-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/322.js#L720-L725) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/322.js#L33-L38)

```diff
-       var xm, Qm, am;
-       return `${null!==(xm=mm.playerUrlId)&&void 0!==xm?xm:""}|${null!==(Qm=mm.playerLowerCaseName)&&void 0!==Qm?Qm:""}|${null!==(am=mm.achScope)&&void 0!==am?am:""}|${!0===mm.achAll}`
-     }
-     const um = new Set([420, 435]),
-       Pm = new WeakSet;
-     const tm = 1500;
+       return (0, EU.g)(UU)
+     }
+ 
+     function dU(UU) {
+       return null !== XU(UU)
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L41-L51` → after: `L728-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L728-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/322.js#L728-L739) · [Before (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/322.js#L41-L51)

```diff
-       const Qm = Dm(xm),
-         am = Fm.get(Qm);
-       if ((null === am || void 0 === am ? void 0 : am.userContext) === mm) return am.response;
-       const Xm = async function(mm, xm) {
-         try {
-           return await mm()
-         } catch (am) {
-           var Qm;
-           if (!(am instanceof nm.d) || 429 !== am.httpCode) throw am;
-           if (await (0, gm.J)((0, Km.i)(Math.max(tm, null !== (Qm = am.retryAfterMs) && void 0 !== Qm ? Qm : 0))), !xm()) throw Pm.add(am), am;
-           return mm()
+       return dU(pU) ? (0, cU.bb)(UU) : 0
+     }
+ 
+     function sU(UU, pU, aU) {
+       return null !== pU || HU(UU, aU) > 0
+     }
+ 
+     function hU(UU) {
+       let pU = null;
+       for (const {
+           startsAtMs: aU,
+           endsAtMs: cU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L53` → after: `L741-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L741-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/322.js#L741-L773) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/322.js#L53)

```diff
-       }((() => cm.b.makeSocialApiRequest("/social/get-player-achievements", mm, xm)), (() => {
+         of EU.l)
+         for (const EU of [aU, cU]) EU > UU && (null === pU || EU < pU) && (pU = EU);
+       return pU
+     }
+   },
+   43069: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => HU,
+       h: () => sU
+     });
+     var EU = aU(5320),
+       cU = aU(5324),
+       XU = aU(43074),
+       dU = aU(43083);
+     class HU {
+       constructor(UU) {
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L55-L56` → after: `L775-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L775-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/322.js#L775-L781) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/322.js#L55-L56)

```diff
-         return (null === (mm = Fm.get(Qm)) || void 0 === mm ? void 0 : mm.response) === Xm
-       })).then((mm => function(mm) {
+         return null !== (pU = this.setByScope.get(UU)) && void 0 !== pU ? pU : null
+       }
+       getAchievementSetsForGame(UU) {
+         var pU;
+         return null !== (pU = this.setsByGame.get(UU)) && void 0 !== pU ? pU : []
+       }
+       getModeKey(UU) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L58-L67` → after: `L783-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L783-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/322.js#L783-L799) · [Before (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/322.js#L58-L67)

```diff
-         return null === mm.achView ? mm : {
-           ...mm,
-           achReleasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
-           achOwnAll: null !== (Qm = mm.achOwnAll) && void 0 !== Qm ? Qm : null
-         }
-       }(mm)));
-       return Fm.set(Qm, {
-         userContext: mm,
-         response: Xm
-       }), Xm.catch((mm => {
+         return null !== (pU = null === (aU = this.getAchievementSetsForGame(UU)[0]) || void 0 === aU ? void 0 : aU.scope) && void 0 !== pU ? pU : UU
+       }
+       getDefinition(UU) {
+         const pU = (0, EU.l)(UU),
+           aU = pU && this.getAchievementSet(pU.scope);
+         return aU && Object.hasOwn(aU.achievements, pU.name) ? aU.achievements[pU.name] : null
+       }
+       getReward(UU) {
+         const pU = (0, EU.l)(UU),
+           aU = pU && this.getAchievementSet(pU.scope);
+         return aU ? (0, cU.V)(aU, pU.name) : null
+       }
+       givesClaimAt(UU, pU) {
+         const aU = this.getDefinition(UU);
+         return null !== aU && (0, dU.e)(aU, this.getReward(UU), pU)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L69-L142` → after: `L801-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L801-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/322.js#L801-L814) · [Before (L69-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/322.js#L69-L142)

```diff
-         ! function(mm) {
-           mm instanceof nm.d && um.has(mm.httpCode) || mm instanceof Error && Pm.has(mm) || (0, Ym.reportClientError)("uncaught", mm, `achievements_${(0,ym.f)(mm)}`)
-         }(mm), (null === (xm = Fm.get(Qm)) || void 0 === xm ? void 0 : xm.response) === Xm && Fm.delete(Qm)
-       })), Xm
-     }
- 
-     function Am(mm) {
-       return mm.urlId ? {
-         playerUrlId: mm.urlId
-       } : {
-         playerLowerCaseName: mm.name.toLowerCase()
-       }
-     }
- 
-     function Zm(mm, xm) {
-       Jm(mm, Am(xm))
- ... (58 more removed lines; see GitHub link above)
+         if (null === this.getReward(UU)) return !0;
+         const cU = null === (aU = (0, EU.l)(UU)) || void 0 === aU ? void 0 : aU.scope;
+         return void 0 !== cU && pU.includes(cU)
+       }
+       getKnownKeys(UU) {
+         return UU.filter((UU => null !== this.getDefinition(UU)))
+       }
+     }
+     const sU = new HU(XU.c.map((UU => {
+       let {
+         set: pU
+       } = UU;
+       return pU
+     })).sort(((UU, pU) => Number(pU.games === cU.A) - Number(UU.games === cU.A) || (UU.scope < pU.scope ? -1 : UU.scope > pU.scope ? 1 : 0))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L2)

```diff
- export const ids = [322, 323];
+ export const ids = [323];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4-L681` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L4-L681)

```diff
-   44864: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Ym,
-       f: () => gm
-     });
-     var am = Qm(5268),
-       Xm = Qm(1469),
-       Om = Qm(42456),
-       nm = Qm(1375);
- 
-     function gm(mm) {
-       return `AchievementDifficulty-${mm}`
-     }
- 
-     function Ym(mm) {
-       let {
- ... (662 more removed lines; see GitHub link above)
+   43099: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L688-L689` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L11-L12) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L688-L689)

```diff
-     var am = Qm(54),
-       Xm = Qm(2229),
+     var EU = aU(76),
+       cU = aU(2302),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L691-L697` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L14-L29) · [Before (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L691-L697)

```diff
-       nm = Qm(433),
-       gm = Qm(447),
-       Ym = Qm(2469),
-       cm = Qm(1994),
-       Km = Qm(2244),
-       ym = Qm(2238),
-       em = Qm(1394);
+       dU = aU(434),
+       HU = aU(455),
+       sU = aU(2526),
+       hU = aU(2056),
+       DU = aU(2322),
+       vU = aU(2314),
+       AU = aU(1482);
+ 
+     function nU(UU) {
+       var pU, aU;
+       return null === UU.achView ? UU : {
+         ...UU,
+         achReleasedScopes: null !== (pU = UU.achReleasedScopes) && void 0 !== pU ? pU : [],
+         achOwnAll: null !== (aU = UU.achOwnAll) && void 0 !== aU ? aU : null
+       }
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L711` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L43) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L711)

```diff
-       return `${null!==(xm=mm.playerUrlId)&&void 0!==xm?xm:""}|${null!==(Qm=mm.playerLowerCaseName)&&void 0!==Qm?Qm:""}|${null!==(am=mm.achScope)&&void 0!==am?am:""}|${!0===mm.achAll}`
+       return `${null!==(pU=UU.playerUrlId)&&void 0!==pU?pU:""}|${null!==(aU=UU.playerLowerCaseName)&&void 0!==aU?aU:""}|${null!==(EU=UU.achScope)&&void 0!==EU?EU:""}|${!0===UU.achAll}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L721-L730` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L67) · [Before (L721-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L721-L730)

```diff
-       const Xm = async function(mm, xm) {
-         try {
-           return await mm()
-         } catch (am) {
-           var Qm;
-           if (!(am instanceof nm.d) || 429 !== am.httpCode) throw am;
-           if (await (0, gm.J)((0, Km.i)(Math.max(tm, null !== (Qm = am.retryAfterMs) && void 0 !== Qm ? Qm : 0))), !xm()) throw Pm.add(am), am;
-           return mm()
-         }
-       }((() => cm.b.makeSocialApiRequest("/social/get-player-achievements", mm, xm)), (() => {
+       const cU = WU((() => hU.e.makeSocialApiRequest("/social/get-player-achievements", UU, pU)), (() => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L733-L740` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L70) · [Before (L733-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L733-L740)

```diff
-       })).then((mm => function(mm) {
-         var xm, Qm;
-         return null === mm.achView ? mm : {
-           ...mm,
-           achReleasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
-           achOwnAll: null !== (Qm = mm.achOwnAll) && void 0 !== Qm ? Qm : null
-         }
-       }(mm)));
+       })).then((UU => nU(UU)));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L746-L748` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L76) · [Before (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L746-L748)

```diff
-         ! function(mm) {
-           mm instanceof nm.d && um.has(mm.httpCode) || mm instanceof Error && Pm.has(mm) || (0, Ym.reportClientError)("uncaught", mm, `achievements_${(0,ym.f)(mm)}`)
-         }(mm), (null === (xm = Fm.get(Qm)) || void 0 === xm ? void 0 : xm.response) === Xm && Fm.delete(Qm)
+         TU(UU), (null === (pU = MU.get(aU)) || void 0 === pU ? void 0 : pU.response) === cU && MU.delete(aU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L785` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L113) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L785)

```diff
-         return Km((mm => mm.key === Ym && mm.userContext === xm && "loaded" === mm.state.status ? mm : {
+         return DU((UU => UU.key === sU && UU.userContext === pU && "loaded" === UU.state.status ? UU : {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L820-L839` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/323.js#L148) · [Before (L820-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/323.js#L820-L839)

```diff
-   },
-   42916: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Xm,
-       e: () => am,
-       h: () => gm
-     });
-     const am = "Plugin|Achievements",
-       Xm = 8,
-       Om = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function nm(mm) {
-       return "object" === typeof mm && null !== mm && !Array.isArray(mm)
-     }
- 
-     function gm(mm) {
- ... (4 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L2)

```diff
- export const ids = [324];
+ export const ids = [323, 324];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L87) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L4)

```diff
-   44573: (mm, xm, Qm) => {
+   45454: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => sU,
+       f: () => HU
+     });
+     var EU = aU(5324),
+       cU = aU(1609),
+       XU = aU(43085),
+       dU = aU(1455);
+ 
+     function HU(UU) {
+       return `AchievementDifficulty-${UU}`
+     }
+ 
+     function sU(UU) {
+       let {
+ ... (68 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L9` → after: `L91-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L91-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L91-L96) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L8-L9)

```diff
-     var am = Qm(1117),
-       Xm = Qm(857);
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(1609),
+       dU = aU(1932),
+       HU = aU(43085),
+       sU = aU(1455);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L11-L34` → after: `L98-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L98-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L98-L144) · [Before (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L11-L34)

```diff
-     function Om() {
-       return Date.now() - performance.now()
-     }
-     class nm {
-       constructor() {
-         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Om(), this.focused = !0, this.blurred = !1, this.resumed = … [truncated]
-           for (const xm of mm) this.viewChanges.push([xm.time, xm.isIntersecting]);
-           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
-         }, this.onHeartbeat = () => {
-           const mm = performance.now();
-           this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, mm - this.lastTimerMs), this.lastTimerMs = mm
-         }, this.onBlur = () => {
-           this.focused = !1, this.blurred = !0
-         }, this.onFocus = () => {
-           this.focused = !0
-         }, this.onLifecycle = () => {
- ... (8 more removed lines; see GitHub link above)
+     function hU(UU) {
+       let {
+         rarity: pU,
+         className: aU
+       } = UU;
+       const {
+         t: EU,
+         selectedLanguage: hU
+       } = (0, XU.J)();
+       return (0, sU.jsxs)("span", {
+         className: cU()("AchievementRarityLabel", `AchievementRarity-${pU.tier}`, aU),
+         children: [(0, sU.jsx)(dU.d, {
+           name: "gem"
+         }), (0, HU.y)(EU, hU.code, pU)]
+       })
+     }
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L36-L37` → after: `L146-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L146-L158) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L36-L37)

```diff
-       animationFrame() {
-         this.rafs++
+     }
+ 
+     function HU(UU) {
+       if (0 === UU.toClaim.length) return null;
+       const pU = UU.toClaim.filter((UU => UU.claimableHere)),
+         aU = pU.length > 0 ? pU : UU.toClaim;
+       let EU = 0;
+       for (const cU of aU) EU += cU.xp;
+       return {
+         keys: pU.map((UU => UU.key)),
+         xp: EU,
+         rewards: (0, cU.g)(aU.map((UU => UU.reward))),
+         here: pU.length > 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L39-L40` → after: `L160-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L160-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L160-L190) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L39-L40)

```diff
-       paced() {
-         (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
+     }
+ 
+     function sU(UU) {
+       let pU = null;
+       for (const aU of UU.toClaim) aU.claimableHere && (null === pU || aU.unlockedAt > pU) && (pU = aU.unlockedAt);
+       return pU
+     }
+ 
+     function hU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return vU((0, XU.r)(UU, pU, aU).filter((UU => !(0, EU.ib)(UU.definition, aU))), (0, EU.Z)(pU))
+     }
+ 
+     function DU(UU, pU) {
+       return (0, EU.eb)(UU, pU).length > 0
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L42-L61` → after: `L192-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L192-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L192-L246) · [Before (L42-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L42-L61)

```diff
-       words(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
-           am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Xm = mm ? this.rafs - 1 : this.rafs;
-         return function(mm) {
-           let xm = 0 === mm.rafs ? "raf:none" : "raf:some";
-           return xm += mm.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", mm.held > 0 && (xm += " pace:held"), mm.heldRunMs > 1e4 && (xm += " pace:stalled"), mm.blurred && (xm += " blur"), mm.resumed && (xm += " resumed"), mm.embedded && (xm += " embedded"), mm.offsc … [truncated]
-         }({
-           clockGainMs: Om() - this.startClockOffsetMs,
-           rafs: Xm,
-           longestTimerGapMs: this.seenTimers(xm).longestGapMs,
-           held: this.held,
-           heldRunMs: this.heldRunMs(mm, performance.now()),
-           blurred: this.blurred,
-           resumed: this.resumed,
-           embedded: this.embedded,
- ... (4 more removed lines; see GitHub link above)
+       return cU
+     }
+ 
+     function AU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const aU = UU.scopes.filter((UU => UU !== EU.fb)),
+         cU = UU => {
+           if (UU.scope === EU.fb) return aU.length;
+           const pU = aU.indexOf(UU.scope);
+           return -1 === pU ? aU.length + 1 : pU
+         };
+       return UU.shown.sets.filter((UU => DU(UU, pU))).sort(((UU, pU) => cU(UU) - cU(pU)))
+     }
+ 
+     function nU(UU, pU) {
+       return UU.tiers.some((UU => UU.key === pU))
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L64-L80` → after: `L249-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L249-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L249-L309) · [Before (L64-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L64-L80)

```diff
-       heldRunMs(mm, xm) {
-         const Qm = mm ? this.rafs - 1 : this.rafs;
-         return this.held > 0 && this.heldAtRaf === Qm ? xm - this.heldRunStartMs : 0
-       }
-       ran(mm, xm, Qm) {
-         mm > this.longestRunMs && (this.longestRunMs = mm, this.longestRunWord = xm, this.longestRunPartMs = Qm)
-       }
-       get heldRun() {
-         return null === this.longestRunWord ? null : {
-           ms: this.longestRunMs,
-           word: this.longestRunWord,
-           partMs: this.longestRunPartMs
-         }
-       }
-       focusWord() {
-         var mm;
- ... (1 more removed lines; see GitHub link above)
+       if (hU) return hU.key;
+       const DU = null === (aU = pU[0]) || void 0 === aU ? void 0 : aU.face.scope,
+         vU = void 0 !== DU && UU.scopes.includes(DU) ? bU(pU) : null;
+       if (null !== vU) return vU;
+       const AU = null !== (EU = null !== (cU = null !== (dU = pU.find((UU => {
+         let {
+           next: pU
+         } = UU;
+         return null !== pU && (0, XU.y)(pU)
+       }))) && void 0 !== dU ? dU : pU.find((UU => {
+         let {
+           next: pU
+         } = UU;
+         return null !== pU && !pU.hidden
+       }))) && void 0 !== cU ? cU : pU.find((UU => {
+         let {
+ ... (45 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L82-L86` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L311-L312) · [Before (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L82-L86)

```diff
-       seenTimers(mm) {
-         return {
-           timers: this.timers,
-           longestGapMs: Math.max(this.longestTimerGapMs, mm - this.lastTimerMs)
-         }
+       get() {
+         return this.rarities
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L88-L92` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L314-L316) · [Before (L88-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L88-L92)

```diff
-       seen(mm) {
-         return {
-           spanMs: Math.max(mm - this.startMs, 0),
-           rafs: this.rafs,
-           ...this.seenTimers(mm)
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L95-L99` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L319-L327) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L95-L99)

```diff
-       restart(mm) {
-         this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = mm, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.s … [truncated]
-       }
-       pause() {
-         null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
+       load() {
+         const UU = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && UU - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = UU, this.fetchRarities().then((UU => {
+           this.mocked || this.set(XU(UU))
+         }), (UU => {
+           console.error("Failed to load achievement rarities", UU)
+         })).finally((() => {
+           this.fetching = !1
+         })))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L101-L103` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L329-L330) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L101-L103)

```diff
-       stop() {
-         var mm, xm;
-         this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null … [truncated]
+       setMock(UU) {
+         this.mocked = !0, this.set(XU(UU))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L105-L110` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L332-L334) · [Before (L105-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L105-L110)

```diff
-       offscreenIn(mm) {
-         let xm = !0;
-         for (const [Qm, am] of this.viewChanges)
-           if (Qm <= this.startMs + 1e3) xm = am;
-           else if (Qm <= mm - 1e3 && !am) return !0;
-         return !xm
+       set(UU) {
+         this.rarities = UU;
+         for (const pU of this.listeners) pU()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L114` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L357) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L114)

```diff
-   42492: (mm, xm, Qm) => {
+   45457: (UU, pU, aU) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L119-L120` → after: `L362-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L362-L365) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L119-L120)

```diff
-       j: () => Ym,
-       m: () => tm
+       l: () => CU,
+       o: () => bU,
+       p: () => VU,
+       r: () => fU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L122-L148` → after: `L367-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L367-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L367-L386) · [Before (L122-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L122-L148)

```diff
-     var am = Qm(451),
-       Xm = Qm(2411),
-       Om = Qm(8532);
-     class nm {
-       constructor(mm, xm) {
-         this.width = mm, this.capacity = xm, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(mm * xm)
-       }
-       push(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Qm = this.data,
-           am = this.next * this.width;
-         for (let Xm = 0; Xm < this.width; Xm++) Qm[am + Xm] = mm[xm + Xm];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (11 more removed lines; see GitHub link above)
+     var EU = aU(76),
+       cU = aU(5324),
+       XU = aU(45461),
+       dU = aU(43085),
+       HU = aU(45465);
+     const sU = 6e4,
+       hU = 60 * sU,
+       DU = 24 * hU;
+ 
+     function vU(UU, pU) {
+       const aU = UU - pU;
+       return aU <= 0 ? null : aU >= DU ? {
+         unit: "days",
+         count: Math.floor(aU / DU)
+       } : aU >= hU ? {
+         unit: "hours",
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L187` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L391-L394) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L187)

```diff
-       return "js" === mm ? Km.jsClient : Km.wasmClient
+       let {
+         retiresAt: pU
+       } = UU;
+       return void 0 === pU ? null : Date.parse(pU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L189-L192` → after: `L396-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L396-L398) · [Before (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L189-L192)

```diff
-     class Pm {
-       constructor() {
-         this.steps = new nm(gm, ym), this.events = new nm(Fm.length, ym), this.frames = new nm(bm.length, ym), this.cameraSets = new nm(Om.t, 256), this.changes = new nm(Dm.length, 256)
-       }
+ 
+     function nU(UU) {
+       return UU.hidesCountdown ? null : AU(UU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L194-L243` → after: `L400-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L400-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L400-L409) · [Before (L194-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L194-L243)

```diff
-     const tm = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(Fm.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(mm, xm) {
-         this.startedClient = mm, this.startedAtMs = performance.now(), null !== this.rings ? this.change(um(mm)) : xm && this.allocate()
-       }
-       lockGained() {
-         this.allocate(), this.change(Km.lockGained)
-       }
-       allocate() {
-         null === this.rings && (this.rings = new Pm, null !== this.startedClient && this.changeAt(this.startedAtMs, um(this.startedClient), 1))
-       }
- ... (34 more removed lines; see GitHub link above)
+ 
+     function MU(UU, pU) {
+       return (0, cU.ib)(UU, pU) ? null : nU(UU)
+     }
+ 
+     function KU(UU, pU) {
+       let aU = null;
+       for (const EU of UU.tiers) {
+         const UU = null === EU.unlockedAt ? MU(EU.definition, pU) : null;
+         null !== UU && (null === aU || UU < aU) && (aU = UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L245` → after: `L411-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L411-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L411-L415) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L245)

```diff
-       toJson(mm, xm) {
+       return aU
+     }
+ 
+     function VU(UU) {
+       const pU = Object.values(UU.achievements).map((UU => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L247-L290` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L417-L419) · [Before (L247-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L247-L290)

```diff
-         const Xm = mm - 6e4,
-           Om = this.rings,
-           nm = function(mm, xm) {
-             var Qm;
-             let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Om = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.rows(am, Xm)) && void 0 !== Qm ? Qm : [];
-             return {
-               columns: xm,
-               fromMs: 0 === Om.length ? null : Om[0][am],
-               rows: Om
-             }
-           };
-         return {
-           version: am.c,
-           client: null !== (Qm = this.startedClient) && void 0 !== Qm ? Qm : "not started",
-           savedAt: (new Date).toISOString(),
- ... (28 more removed lines; see GitHub link above)
+         return null !== (pU = nU(UU)) && void 0 !== pU ? pU : Number.NaN
+       }));
+       return pU.length > 0 && !Number.isNaN(pU[0]) && pU.every((UU => UU === pU[0])) ? pU[0] : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L300-L301` → after: `L422-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L422-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L422-L449) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L300-L301)

```diff
-     function Xm() {
-       am = performance.now()
+     function bU(UU) {
+       if (void 0 === UU.retiresAt) return null;
+       const pU = void 0 === UU.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(UU.addedAt);
+       return Math.max(pU, Date.parse(UU.retiresAt) - DU)
+     }
+ 
+     function CU(UU, pU, aU, EU) {
+       let {
+         definition: XU,
+         unlockedAt: HU
+       } = aU;
+       const sU = null === HU ? MU(XU, EU) : null,
+         hU = null === sU ? null : vU(sU, EU);
+       if (null !== hU) return (0, dU.t)(UU, pU, hU);
+       if (!(0, cU.ib)(XU, EU)) return null;
+       const DU = bU(XU);
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L305` → after: `L453-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L453-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L453-L465) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L305)

```diff
-       return xm - am <= mm
+       const aU = [],
+         EU = [];
+       for (const cU of UU.shown.sets) {
+         const dU = rU(UU, cU, pU);
+         0 !== dU.length && ((0, XU.z)(cU, pU) ? aU.push(...dU) : EU.push({
+           set: cU,
+           badges: dU
+         }))
+       }
+       return aU.length > 0 ? [{
+         set: null,
+         badges: aU
+       }, ...EU] : EU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L307-L322` → after: `L467-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L467-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L467-L484) · [Before (L307-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L307-L322)

```diff
-   },
-   44571: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => am
-     });
-     const am = {
-       stop: () => am,
-       fade: () => am,
-       rate: () => am,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => am,
-       fadeRelativeVolume: () => am,
-       setPannerAttr: () => am,
-       setPosition: () => am,
-       setMuffle: () => am
+ 
+     function fU(UU) {
+       const [pU, aU] = (0, EU.useState)(Date.now);
+       let XU = Number.POSITIVE_INFINITY;
+       for (const EU of UU)
+         for (const UU of Object.values(EU.achievements)) {
+           const aU = (0, cU.ib)(UU, pU) ? null : AU(UU);
+           XU = Math.min(XU, null !== aU && void 0 !== aU ? aU : Number.POSITIVE_INFINITY)
+         }
+       return (0, EU.useEffect)((() => {
+         if (XU === Number.POSITIVE_INFINITY) return;
+         const UU = setTimeout((() => {
+           aU(Date.now())
+         }), Math.min(sU, XU - pU));
+         return () => {
+           clearTimeout(UU)
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L325` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L487) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L325)

```diff
-   44528: (mm, xm, Qm) => {
+   45465: (UU, pU, aU) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L327` → after: `L489-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L489-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L489-L498) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L327)

```diff
-       d: () => Fm
+       B: () => TU,
+       F: () => RU,
+       d: () => MU,
+       g: () => qU,
+       k: () => bU,
+       n: () => nU,
+       q: () => VU,
+       r: () => rU,
+       v: () => KU,
+       y: () => WU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L329-L461` → after: `L500-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L500-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L500-L507) · [Before (L329-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L329-L461)

```diff
-     var am = Qm(2724),
-       Xm = Qm(8514),
-       Om = Qm(42310),
-       nm = Qm(44439),
-       gm = Qm(44387);
-     const Ym = {
-       states: {
-         health: !0,
-         aura: !0,
-         hotbar: !0,
-         heldItemAim: !0,
-         crouching: !0,
-         flight: !0,
-         gliderBoostFuel: !0,
-         crosshairTarget: !0,
-         inventory: !0,
- ... (117 more removed lines; see GitHub link above)
+     var EU = aU(139),
+       cU = aU(5324),
+       XU = aU(5320),
+       dU = aU(43069),
+       HU = aU(45405),
+       sU = aU(42606),
+       hU = aU(5307);
+     const DU = new Map;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L464-L467` → after: `L510-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L510-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L510-L520) · [Before (L464-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L464-L467)

```diff
-       const xm = {
-         ...nm.d[mm]
-       };
-       for (const Qm of Object.keys(Ym[mm])) delete xm[Qm];
+       let pU = DU.get(UU);
+       if (!pU) {
+         pU = new Map;
+         for (const aU of (0, cU.Z)(UU)) aU.ids.forEach(((UU, EU) => {
+           pU.set(UU, {
+             index: EU + 1,
+             count: aU.ids.length
+           })
+         }));
+         DU.set(UU, pU)
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L471-L473` → after: `L524-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L524-L527) · [Before (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L471-L473)

```diff
-     function Km() {
-       var mm, xm;
-       return null === (mm = null === (xm = (0, Om.g)()) || void 0 === xm ? void 0 : xm.localPlayerAlive()) || void 0 === mm || mm
+     function AU(UU, pU) {
+       var aU;
+       const EU = null === (aU = pU.progress) || void 0 === aU ? void 0 : aU.counter;
+       return UU.scope === cU.fb && void 0 !== EU && cU.D.includes(EU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L476` → after: `L530-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L530-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L530-L567) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L476)

```diff
-     function ym() {
+     function nU(UU, pU, aU) {
+       var HU, sU, hU, DU;
+       const nU = pU.achievements[aU],
+         MU = (0, XU.g)(pU.scope, aU),
+         KU = Object.hasOwn(UU.unlocks, MU) ? UU.unlocks[MU] : null,
+         VU = UU.unclaimed.includes(MU),
+         bU = null !== (HU = null === (sU = nU.progress) || void 0 === sU ? void 0 : sU.target) && void 0 !== HU ? HU : 0,
+         CU = nU.progress && (0, XU.g)(pU.scope, nU.progress.counter),
+         rU = CU && Object.hasOwn(UU.counters, CU) ? UU.counters[CU] : 0,
+         TU = void 0 !== UU.otherPlayer,
+         fU = !TU && null === KU && void 0 !== nU.progress && bU > 1;
+       return {
+         key: MU,
+         scope: pU.scope,
+         id: aU,
+         definition: nU,
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L478-L561` → after: `L569-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L569-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L569-L589) · [Before (L478-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L478-L561)

```diff
-       return null !== (mm = null === (xm = (0, Om.g)()) || void 0 === xm ? void 0 : xm.localDeaths()) && void 0 !== mm ? mm : null
-     }
-     const em = {
-         current: Km,
-         watch: mm => {
-           let xm = Km(),
-             Qm = ym();
-           return (0, Xm.q)((() => {
-             const am = Km(),
-               Xm = ym(),
-               Om = null !== Xm && null !== Qm && Xm !== Qm;
-             Qm = Xm, Om ? (xm || mm(!0), mm(!1), am && mm(!0), xm = am) : am !== xm && (xm = am, mm(am))
-           }))
-         }
-       },
-       Fm = {
- ... (68 more removed lines; see GitHub link above)
+       const hU = (0, EU.k)();
+       for (const EU of pU.achUnlocked) hU[EU] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: aU,
+         shown: (0, HU.d)(dU.h, aU).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: hU,
+         claims: hU,
+         counters: (0, EU.k)(),
+         xp: null !== (cU = UU.achXp) && void 0 !== cU ? cU : 0,
+         level: (0, sU.m)(null !== (XU = UU.achXp) && void 0 !== XU ? XU : 0),
+         unclaimed: [],
+         claimable: [],
+         showcase: UU.achShowcase,
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L564-L575` → after: `L592-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L592-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L592-L597) · [Before (L564-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L564-L575)

```diff
-   },
-   44610: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Km,
-       e: () => cm,
-       h: () => Ym
-     });
-     var am = Qm(8532),
-       Xm = Qm(5031),
-       Om = Qm(8336);
-     let nm = !1,
-       gm = !1;
+     }
+ 
+     function KU(UU, pU) {
+       var aU, cU, XU;
+       return null !== (aU = (0, EU.c)(null !== (cU = null === (XU = UU.otherPlayer) || void 0 === XU ? void 0 : XU.secrets) && void 0 !== cU ? cU : {}, pU)) && void 0 !== aU ? aU : 0
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L578-L582` → after: `L600-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L600-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L600-L606) · [Before (L578-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L578-L582)

```diff
-       nm = !0;
-       try {
-         mm()
-       } finally {
-         nm = !1
+       const pU = new Map;
+       for (const {
+           definition: EU
+         }
+         of UU) {
+         var aU;
+         if (EU.hint) pU.set(EU.hint, (null !== (aU = pU.get(EU.hint)) && void 0 !== aU ? aU : 0) + 1)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L587-L600` → after: `L622-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L622-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L622-L650) · [Before (L587-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L587-L600)

```diff
-       if (nm) return !1;
-       switch (mm) {
-         case am.kb.MouseDown:
-         case am.kb.MouseUp:
-         case am.kb.TouchStart:
-         case am.kb.TouchEnd:
-         case am.kb.TouchCancel:
-         case am.kb.TouchButton:
-           return !0;
-         case am.kb.KeyDown:
-         case am.kb.KeyUp:
-           return 0 === (xm & Xm.e.Repeat) && !(0, Om.d)(document.activeElement);
-         default:
-           return !1
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(pU.achievements).map((aU => nU(UU, pU, aU))).filter((pU => CU(UU, pU.key) && (!(0, cU.ib)(pU.definition, aU) || null !== pU.unlockedAt)))
+     }
+ 
+     function TU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
+         EU = 0,
+         dU = 0,
+         HU = 0;
+       const sU = [];
+       for (const hU of (0, cU.eb)(pU, aU)) {
+         const aU = (0, XU.g)(pU.scope, hU);
+         if (!CU(UU, aU)) continue;
+         sU.push(hU);
+         const DU = (0, cU.bb)(pU.achievements[hU]);
+         HU += DU, Object.hasOwn(UU.unlocks, aU) && (EU++, dU += Object.hasOwn(UU.claims, aU) ? DU : 0)
+ ... (13 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L605-L607` → after: `L655-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L655-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L655-L678) · [Before (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L605-L607)

```diff
-       gm || (gm = !0, queueMicrotask((() => {
-         gm = !1, mm()
-       })))
+       return null === UU.progress ? 0 : UU.progress.value / UU.progress.target
+     }
+ 
+     function WU(UU) {
+       return null === UU.unlockedAt && !UU.hidden && !(0, cU.ib)(UU.definition) && null !== UU.progress && UU.progress.value > 0
+     }
+ 
+     function qU(UU, pU) {
+       return fU(pU) - fU(UU) || UU.xp - pU.xp
+     }
+     const lU = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+       [1, "I"]
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L610-L620` → after: `L681-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L681-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L681-L686) · [Before (L610-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L610-L620)

```diff
-   44734: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => am
-     });
-     const am = 2e3
-   },
-   44736: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => nm,
-       i: () => Om,
-       m: () => Xm
+   43099: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       getPlayerAchievementsRequest: () => lU,
+       invalidatePlayerAchievements: () => VU,
+       prefetchPlayerAchievements: () => RU,
+       usePlayerAchievements: () => FU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L622` → after: `L688-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L688-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L688-L697) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L622)

```diff
-     let am = null;
+     var EU = aU(76),
+       cU = aU(2302),
+       XU = aU.n(cU),
+       dU = aU(434),
+       HU = aU(455),
+       sU = aU(2526),
+       hU = aU(2056),
+       DU = aU(2322),
+       vU = aU(2314),
+       AU = aU(1482);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L625` → after: `L700-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L700-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L700-L715) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L625)

```diff
-       am = mm
+       var pU, aU;
+       return null === UU.achView ? UU : {
+         ...UU,
+         achReleasedScopes: null !== (pU = UU.achReleasedScopes) && void 0 !== pU ? pU : [],
+         achOwnAll: null !== (aU = UU.achOwnAll) && void 0 !== aU ? aU : null
+       }
+     }
+     const MU = new(XU())({
+         ttl: 6e4,
+         max: 100
+       }),
+       KU = new Set;
+ 
+     function VU() {
+       MU.clear();
+       for (const UU of KU) UU()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L629` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L719-L720) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L629)

```diff
-       am === mm && (am = null)
+       var pU, aU, EU;
+       return `${null!==(pU=UU.playerUrlId)&&void 0!==pU?pU:""}|${null!==(aU=UU.playerLowerCaseName)&&void 0!==aU?aU:""}|${null!==(EU=UU.achScope)&&void 0!==EU?EU:""}|${!0===UU.achAll}`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L632-L634` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L725-L726) · [Before (L632-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L632-L634)

```diff
-     function nm() {
-       var mm;
-       null === (mm = am) || void 0 === mm || mm()
+     function TU(UU) {
+       UU instanceof dU.c && CU.has(UU.httpCode) || UU instanceof Error && rU.has(UU) || (0, sU.reportClientError)("uncaught", UU, `achievements_${(0,vU.i)(UU)}`)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L636-L637` → after: `L728-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L728-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L728-L739) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L636-L637)

```diff
-   },
-   44579: (mm, xm, Qm) => {
+     const fU = 1500;
+     async function WU(UU, pU) {
+       try {
+         return await UU()
+       } catch (EU) {
+         var aU;
+         if (!(EU instanceof dU.c) || 429 !== EU.httpCode) throw EU;
+         if (await (0, HU.N)((0, DU.g)(Math.max(fU, null !== (aU = EU.retryAfterMs) && void 0 !== aU ? aU : 0))), !pU()) throw rU.add(EU), EU;
+         return UU()
+       }
+     }
+ 
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L639-L640` → after: `L741-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L741-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L741-L823) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L639-L640)

```diff
-       if (!Object.prototype.hasOwnProperty.call(mm, xm)) throw new TypeError("attempted to use private field on non-instance");
-       return mm
+       const aU = bU(pU),
+         EU = MU.get(aU);
+       if ((null === EU || void 0 === EU ? void 0 : EU.userContext) === UU) return EU.response;
+       const cU = WU((() => hU.e.makeSocialApiRequest("/social/get-player-achievements", UU, pU)), (() => {
+         var UU;
+         return (null === (UU = MU.get(aU)) || void 0 === UU ? void 0 : UU.response) === cU
+       })).then((UU => nU(UU)));
+       return MU.set(aU, {
+         userContext: UU,
+         response: cU
+       }), cU.catch((UU => {
+         var pU;
+         TU(UU), (null === (pU = MU.get(aU)) || void 0 === pU ? void 0 : pU.response) === cU && MU.delete(aU)
+       })), cU
+     }
+ 
+ ... (67 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L646` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L826) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L646)

```diff
-   44584: (mm, xm, Qm) => {
+   43518: (UU, pU, aU) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L648` → after: `L828-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L828-L830) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L648)

```diff
-       b: () => Xm
+       d: () => cU,
+       e: () => EU,
+       g: () => HU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L650` → after: `L832-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L832-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L832-L834) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L650)

```diff
-     var am = 0;
+     const EU = "Plugin|Achievements",
+       cU = 8,
+       XU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L653` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L837) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L653)

```diff
-       return "__private_" + am++ + "_" + mm
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L655` → after: `L839-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L839-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/324.js#L839-L844) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/324.js#L655)

```diff
-   }
+ 
+     function HU(UU) {
+       return dU(UU) && XU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   45450: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L13` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L14) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L13)

```diff
-   42505: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       showInterestPopup: () => Ym
-     });
-     Qm(7767);
-     var am = Qm(54),
-       Xm = Qm(1805),
-       Om = Qm(7770),
-       nm = Qm(7392),
-       gm = Qm(1375);
+   45138: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => HU
+     });
+     var EU = aU(1179),
+       cU = aU(908);
+ 
+     function XU(UU) {
+       let pU = 0 === UU.rafs ? "raf:none" : "raf:some";
+       return pU += UU.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", UU.held > 0 && (pU += " pace:held"), UU.heldRunMs > 1e4 && (pU += " pace:stalled"), UU.blurred && (pU += " blur"), UU.resumed && (pU += " resumed"), UU.embedded && (pU += " embedded"), UU.offscreen … [truncated]
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L17` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/325.js#L466) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/325.js#L17)

```diff
-         saved: !1
+         ...dU.e[UU]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L19-L22` → after: `L468-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L468-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/325.js#L468-L509) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/325.js#L19-L22)

```diff
-       return Xm.NotificationProvider.showCustomPopup({
-         body: xm => (0, gm.jsx)(cm, {
-           onSave: Qm => {
-             mm.saved = !0, (0, nm.n)(Qm), xm()
+       for (const aU of Object.keys(sU[UU])) delete pU[aU];
+       return pU
+     }
+ 
+     function DU() {
+       var UU, pU;
+       return null === (UU = null === (pU = (0, XU.j)()) || void 0 === pU ? void 0 : pU.localPlayerAlive()) || void 0 === UU || UU
+     }
+ 
+     function vU() {
+       var UU, pU;
+       return null !== (UU = null === (pU = (0, XU.j)()) || void 0 === pU ? void 0 : pU.localDeaths()) && void 0 !== UU ? UU : null
+     }
+     const AU = {
+         current: DU,
+         watch: UU => {
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L24-L46` → after: `L511-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L511-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/325.js#L511-L654) · [Before (L24-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/325.js#L24-L46)

```diff
-           onSkip: xm
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           mm.saved || (0, nm.r)("popup")
-         }
-       })
-     }
- 
-     function cm(mm) {
-       let {
-         onSave: xm,
-         onSkip: Qm
-       } = mm;
- ... (7 more removed lines; see GitHub link above)
+           playEmote: UU => {
+             var pU;
+             null === (pU = (0, XU.j)()) || void 0 === pU || pU.send(HU.c.PlayEmote, (0, HU.S)({
+               rs: UU
+             }))
+           },
+           applyTemporaryThirdPerson: UU => {
+             var pU;
+             let {
+               durationMs: aU
+             } = UU;
+             null === (pU = (0, XU.j)()) || void 0 === pU || pU.thirdPersonFor(aU)
+           },
+           bindCustomButtonKeys: UU => {
+             var pU;
+             null === (pU = (0, XU.j)()) || void 0 === pU || pU.bindCustomButtonKeys(UU)
+ ... (128 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L6)

```diff
-   42543: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       PartyStripFigures: () => Jm
+   43121: (UU, pU, aU) => {
+     aU.d(pU, {
+       showInterestPopup: () => sU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L16` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/326.js#L8-L33) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/326.js#L8-L16)

```diff
-     var am = Qm(54),
-       Xm = Qm(7844),
-       Om = Qm(39832),
-       nm = Qm(42546),
-       gm = Qm(42559),
-       Ym = Qm(7838),
-       cm = Qm(41957),
-       Km = Qm(41972),
-       ym = Qm(7842);
+     aU(7910);
+     var EU = aU(76),
+       cU = aU(1897),
+       XU = aU(7916),
+       dU = aU(7534),
+       HU = aU(1455);
+ 
+     function sU() {
+       const UU = {
+         saved: !1
+       };
+       return cU.NotificationProvider.showCustomPopup({
+         body: pU => (0, HU.jsx)(hU, {
+           onSave: aU => {
+             UU.saved = !0, (0, dU.l)(aU), pU()
+           },
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L19` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/326.js#L36-L46) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/326.js#L19)

```diff
-       return (0, cm.c)(mm)
+       let {
+         onSave: pU,
+         onSkip: aU
+       } = UU;
+       return (0, EU.useEffect)((() => {
+         (0, dU.j)()
+       }), []), (0, HU.jsx)(XU.c, {
+         onSave: pU,
+         onSkip: aU,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L6)

```diff
-   55065: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       PostMatchWinners: () => Fm
+   43129: (UU, pU, aU) => {
+     aU.d(pU, {
+       showLoginAskPopup: () => bU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L19` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L21) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L19)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm),
-       nm = Qm(39832),
-       gm = Qm(42546),
-       Ym = Qm(42559),
-       cm = Qm(2762),
-       Km = Qm(10845),
-       ym = Qm(10837),
-       em = Qm(1375);
-     const Fm = (0, am.memo)((function(mm) {
-       var xm, Qm;
+     var EU = aU(76),
+       cU = aU(1243),
+       XU = aU(871),
+       dU = aU(6078),
+       HU = aU(1609),
+       sU = aU(7544),
+       hU = aU(3125),
+       DU = aU(3787),
+       vU = aU(1651),
+       AU = aU(1482),
+       nU = aU(1455);
+     const MU = [cU.c.CRAZY_GAMES];
+ 
+     function KU(UU) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L21` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L23) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L21)

```diff
-         view: Xm
+         minutes: pU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L23-L42` → after: `L25-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L25-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L25-L34) · [Before (L23-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L23-L42)

```diff
-       const Fm = (0, cm.k)("players"),
-         bm = (0, am.useRef)(null),
-         Vm = Xm.winners.slice(0, (0, Km.w)(Xm)),
-         Dm = Xm.winners.length - Vm.length,
-         um = (0, am.useMemo)((() => Vm.map((mm => ({
-           cosmetics: (0, Km.i)(mm, Fm.byId),
-           size: 1.15,
-           nG: null,
-           animation: gm.h
-         })))), [Xm.report]),
-         Pm = (0, am.useMemo)((() => ({
-           figures: um,
-           shown: um.map((() => !0))
-         })), [um]);
-       return (0, Ym.b)(bm, nm.d, Pm), (0, em.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (4 more removed lines; see GitHub link above)
+       const {
+         t: aU
+       } = (0, HU.J)(), EU = (0, dU.b)(pU), {
+         userContext: cU,
+         isUserContextUpdating: XU
+       } = (0, AU.d)(), [sU, ...hU] = aU("loginAsk:played", {
+         time: EU
+       }).split(EU);
+       return (0, nU.jsxs)("div", {
+         className: "LoginAskPlayed SmallTextLight",
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L44-L47` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L36-L40) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L44-L47)

```diff
-           className: "PostMatchWinnersStage",
-           children: (0, em.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: bm
+           className: "LoginAskPlayedHead",
+           children: !XU && (0, nU.jsx)(DU.e, {
+             cosmetics: {
+               ...cU.getPlayerCosmetics()
+             }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L49-L64` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L42-L47) · [Before (L49-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L49-L64)

```diff
-         }), (0, em.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: Vm.map((mm => (0, em.jsxs)("div", {
-             className: Om()("PostMatchWinnersName", {
-               IsLocal: mm.isLocal
-             }),
-             children: [(0, em.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: mm.name
-             }), (0, em.jsx)(ym.e, {
-               row: mm
-             })]
-           }, mm.index)))
-         }), Dm > 0 && (0, em.jsxs)("div", {
-           className: "PostMatchWinnersMore SmallTextBold",
-           children: ["+", Dm]
+         }), (0, nU.jsxs)("div", {
+           className: "LoginAskPlayedText",
+           children: [sU, hU.length > 0 && (0, nU.jsx)("span", {
+             className: "LoginAskPlayedTime",
+             children: EU
+           }), hU.join(EU)]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L67-L74` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L50) · [Before (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L67-L74)

```diff
-     }))
-   },
-   42559: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Om
-     });
-     var am = Qm(54),
-       Xm = Qm(6397);
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L76-L91` → after: `L52-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L52-L65) · [Before (L76-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L76-L91)

```diff
-     function Om(mm, xm, Qm) {
-       const Om = (0, am.useRef)(null),
-         {
-           width: nm,
-           height: gm
-         } = (0, Xm.d)(mm);
-       (0, am.useEffect)((() => {
-         const Qm = xm(mm.current);
-         return Om.current = Qm, () => {
-           Qm.close(), Om.current = null
-         }
-       }), [mm, xm]), (0, am.useEffect)((() => {
-         nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
-       }), [nm, gm]), (0, am.useEffect)((() => {
-         Om.current.show(Qm)
-       }), [Qm])
+     function VU(UU) {
+       let {
+         minutes: pU
+       } = UU;
+       return (0, EU.useEffect)((() => {
+         (0, sU.e)()
+       }), []), (0, nU.jsx)(vU.e, {
+         level: 2,
+         surface: "sunken",
+         className: "LoginAskPopupWell",
+         children: (0, nU.jsx)(KU, {
+           minutes: pU
+         })
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L104-L109` → after: `L69-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L69-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L69-L84) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L104-L109)

```diff
-       let [Qm, am, Xm] = mm;
-       return [0, .5, 1].map((mm => ({
-         timeFraction: mm,
-         rotation: {
-           Bm: "catmull-rom-spline",
-           point: [Qm, am, Xm + (.5 === mm ? xm : 0)]
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "crazygames" === XU.siteUsed,
+         EU = !1;
+       const cU = (0, hU.d)({
+         className: "LoginAskPopup",
+         ignoreBackgroundPress: !0,
+         guardsPresses: !0,
+         keepsSize: !0,
+         onlyTypes: aU ? MU : void 0,
+         line: (0, nU.jsx)(VU, {
+           minutes: UU
+         }),
+         onLogin: () => {
+           EU = !0, (0, sU.g)()
+         },
+         onClose: () => {
+           EU || (0, sU.c)()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L111` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/327.js#L86-L87) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/327.js#L111)

```diff
-       })))
+       });
+       return cU.getResult().then(pU), cU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L183) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   42552: (mm, xm, Qm) => {
+   43176: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       PartyStripFigures: () => WU
+     });
+     var EU = aU(76),
+       cU = aU(7992),
+       XU = aU(40427),
+       dU = aU(43181),
+       HU = aU(43197),
+       sU = aU(7985),
+       hU = aU(42555),
+       DU = aU(42563),
+       vU = aU(7990);
+ 
+     function AU(UU) {
+       return (0, hU.c)(UU)
+ ... (164 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6-L7` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/328.js#L185) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L7)

```diff
-       e: () => Xm,
-       h: () => Om
+       d: () => XU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L9` → after: `L187-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L187-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/328.js#L187-L215) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/328.js#L9)

```diff
-     const am = new WeakMap;
+     var EU = aU(76),
+       cU = aU(6508);
+ 
+     function XU(UU, pU, aU) {
+       const XU = (0, EU.useRef)(null),
+         {
+           width: dU,
+           height: HU
+         } = (0, cU.e)(UU);
+       (0, EU.useEffect)((() => {
+         const aU = pU(UU.current);
+         return XU.current = aU, () => {
+           aU.close(), XU.current = null
+         }
+       }), [UU, pU]), (0, EU.useEffect)((() => {
+         dU <= 0 || HU <= 0 || XU.current.resize(dU, HU)
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L12-L87` → after: `L218-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L218-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/328.js#L218-L255) · [Before (L12-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/328.js#L12-L87)

```diff
-       return am.set(mm, xm), mm
-     }
- 
-     function Om(mm) {
-       var xm;
-       return null !== (xm = am.get(mm)) && void 0 !== xm ? xm : null
-     }
-   },
-   42556: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => gm
-     });
-     let am = function(mm) {
-         return mm[mm.Linear = 0] = "Linear", mm[mm.CatmullRomSpline = 1] = "CatmullRomSpline", mm
-       }({}),
-       Xm = function(mm) {
- ... (60 more removed lines; see GitHub link above)
+       let [aU, EU, cU] = UU;
+       return [0, .5, 1].map((UU => ({
+         timeFraction: UU,
+         rotation: {
+           Kc: "catmull-rom-spline",
+           point: [aU, EU, cU + (.5 === UU ? pU : 0)]
+         }
+       })))
+     }
+ 
+     function dU(UU, pU, aU) {
+       return {
+         Dc: 3200,
+         loop: !0,
+         Ac: {
+           Root: {
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L90-L316` → after: `L258-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L258-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/328.js#L258-L265) · [Before (L90-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/328.js#L90-L316)

```diff
-         const Om = [];
-         for (let cm = 0; cm < Xm.length; cm++) {
-           var nm, gm, Ym;
-           const mm = Xm[cm],
-             xm = null !== (nm = Xm[cm - 1]) && void 0 !== nm ? nm : mm,
-             am = null !== (gm = Xm[cm + 1]) && void 0 !== gm ? gm : mm,
-             Km = null !== (Ym = Xm[cm + 2]) && void 0 !== Ym ? Ym : am;
-           Om.push({
-             ...mm,
-             ...Qm(xm.post, xm.timeFraction, mm.post, mm.timeFraction, am.pre, am.timeFraction, Km.pre, Km.timeFraction)
-           })
-         }
-         return Om
-       }
-       createAnimationFrameWithoutPrecomputes(mm, xm, Qm) {
-         let am, Xm, Om = null;
- ... (211 more removed lines; see GitHub link above)
+       }
+     }
+     const HU = dU([0, 0, 0], [0, 0, 0], .07),
+       sU = (0, cU.e)((0, EU.d)(HU), "mobIdle"),
+       hU = dU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       DU = dU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       vU = (0, cU.e)((0, EU.d)(hU), "gunReady"),
+       AU = (0, cU.e)((0, EU.d)(DU), "gunAimed")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L69) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/329.js#L4)

```diff
-   42565: (mm, xm, Qm) => {
+   55699: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       PostMatchWinners: () => nU
+     });
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(40427),
+       HU = aU(43181),
+       sU = aU(43197),
+       hU = aU(2820),
+       DU = aU(11003),
+       vU = aU(10997),
+       AU = aU(1455);
+     const nU = (0, EU.memo)((function(UU) {
+       var pU, aU;
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L6` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/329.js#L71) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/329.js#L6)

```diff
-       settleGuestBackupConflict: () => Fm
+       d: () => XU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L8-L34` → after: `L73-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L73-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/329.js#L73-L85) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/329.js#L8-L34)

```diff
-     var am = Qm(1165),
-       Xm = Qm(2632),
-       Om = Qm(1595),
-       nm = Qm(2361),
-       gm = Qm(16),
-       Ym = Qm(3077),
-       cm = Qm(1485),
-       Km = Qm(1102),
-       ym = Qm(1397),
-       em = Qm(3097);
-     async function Fm() {
-       try {
-         await nm.d;
-         const xm = await ym.userContextManager.getCurrentUserContext(),
-           Qm = Km.c.heldConflict();
-         if (null === Qm) return;
- ... (11 more removed lines; see GitHub link above)
+     var EU = aU(76),
+       cU = aU(6508);
+ 
+     function XU(UU, pU, aU) {
+       const XU = (0, EU.useRef)(null),
+         {
+           width: dU,
+           height: HU
+         } = (0, cU.e)(UU);
+       (0, EU.useEffect)((() => {
+         const aU = pU(UU.current);
+         return XU.current = aU, () => {
+           aU.close(), XU.current = null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L36-L39` → after: `L87-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L87-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/329.js#L87-L141) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/329.js#L36-L39)

```diff
-         await async function(mm, xm) {
-           if ("reason" in xm) {
-             var Qm;
-             return "hasProgress" === xm.reason && (null === (Qm = Km.c.heldConflict()) || void 0 === Qm ? void 0 : Qm.pageAccountId) !== mm.pageAccountId ? void Vm("held", mm) : (await Km.c.settle(), void Vm("hasProgress" === xm.reason ? "RK" : xm.reason, mm))
+       }), [UU, pU]), (0, EU.useEffect)((() => {
+         dU <= 0 || HU <= 0 || XU.current.resize(dU, HU)
+       }), [dU, HU]), (0, EU.useEffect)((() => {
+         XU.current.show(aU)
+       }), [aU])
+     }
+   },
+   43181: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => AU,
+       g: () => vU,
+       i: () => sU
+     });
+     var EU = aU(43191),
+       cU = aU(43185);
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L41-L56` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/329.js#L143) · [Before (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/329.js#L41-L56)

```diff
-           if (!bm(await ym.userContextManager.getCurrentUserContext(), mm)) return void Vm("held", mm);
-           const {
-             backup: am
-           } = mm;
-           Vm("yielded", mm);
-           const {
-             gameAccountReleased: Xm
-           } = xm, Om = await (0, em.i)(am, {
-             leftKeepsGameAccount: !Xm,
-             gameAccountReleased: Xm
-           });
-           if (Om !== am.accountId) return void console.error(`The app's guest backup gave the device ${am.accountId}, but it signed in as ${Om}`);
-           (0, Ym.f)(await ym.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(Qm, am)
-       } catch (mm) {
-         console.error("Failed to settle the app's guest backup's conflict:", mm)
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L59-L80` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L146-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/329.js#L146-L151) · [Before (L59-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/329.js#L59-L80)

```diff
- 
-     function bm(mm, xm) {
-       let {
-         whamm: Qm,
-         type: Om
-       } = mm;
-       return Qm === xm.pageAccountId && null !== Om && (Om === am.b.ANONYMOUS || (0, Xm.e)(Om)) && !(0, gm.i)(gm.e.get("gameState"))
-     }
- 
-     function Vm(mm, xm) {
-       let {
-         unread: Qm,
-         pageAccountId: am,
-         backup: Xm
-       } = xm;
-       (0, Om.logClientLineFromEveryPage)("guest_backup_conflict", {
- ... (6 more removed lines; see GitHub link above)
+     const HU = dU([0, 0, 0], [0, 0, 0], .07),
+       sU = (0, cU.e)((0, EU.d)(HU), "mobIdle"),
+       hU = dU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       DU = dU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       vU = (0, cU.e)((0, EU.d)(hU), "gunReady"),
+       AU = (0, cU.e)((0, EU.d)(DU), "gunAimed")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L72` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/330.js#L4) · [Before (L4-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L72)

```diff
-   44522: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       reportLowDroppedToClassic: () => Fm,
-       reportShaderPackCouldntRun: () => ym,
-       reportShaderPackFailedInGame: () => em,
-       reportShaderPackSession: () => bm
-     });
-     var am = Qm(433),
-       Xm = Qm(896),
-       Om = Qm(1985),
-       nm = Qm(2469),
-       gm = Qm(1994),
-       Ym = Qm(42596),
-       cm = Qm(1189),
-       Km = Qm(42585);
- 
- ... (53 more removed lines; see GitHub link above)
+   43185: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L75-L77` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/330.js#L7) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/330.js#L75-L77)

```diff
-       g: () => Km,
-       i: () => Fm,
-       m: () => ym
+       f: () => XU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L79-L126` → after: `L9-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/330.js#L9-L318) · [Before (L79-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/330.js#L79-L126)

```diff
-     var am = Qm(135),
-       Xm = Qm(1108),
-       Om = Qm(1197),
-       nm = Qm(32);
-     const gm = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       Ym = "playSessionGameNameWithVariation",
-       cm = "wasMatchmakePlayer";
- 
-     function Km() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
-       (0, Om.i)(mm, gm)
-     }
- ... (32 more removed lines; see GitHub link above)
+     const EU = new WeakMap;
+ 
+     function cU(UU, pU) {
+       return EU.set(UU, pU), UU
+     }
+ 
+     function XU(UU) {
+       var pU;
+       return null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : null
+     }
+   },
+   43191: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => HU
+     });
+     let EU = function(UU) {
+ ... (294 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4-L138` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L6) · [Before (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L138)

```diff
-   54674: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       CLASSIC_MAX_PLAYERS: () => Um.e,
-       DOCS_AGENT_PART_CHARS: () => Bx.e,
-       DOCS_LLMS_FULL_TXT_PATH: () => Bx.i,
-       DOCS_LLMS_TXT_PATH: () => Bx.j,
-       DOCS_LLMS_TXT_URL: () => Bx.m,
-       DOCS_SLUG_PATTERN: () => Bx.p,
-       ROOT_LLMS_TXT_PATH: () => Bx.t,
-       allGamemodeSettings: () => am.c,
-       arcadeModeStaticConfig: () => Dm.c,
-       arenaStaticConfig: () => Yx,
-       backroomsStaticConfig: () => gx.e,
-       battleBoxStaticConfig: () => yx,
-       bedwarsStaticConfig: () => Gm.b,
-       bloxdAggregatorConfig: () => Ym.d,
- ... (119 more removed lines; see GitHub link above)
+   43207: (UU, pU, aU) => {
+     aU.d(pU, {
+       settleGuestBackupConflict: () => nU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L140-L421` → after: `L8-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L55) · [Before (L140-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/331.js#L140-L421)

```diff
-     var am = Qm(110),
-       Xm = Qm(1295),
-       Om = Qm(42615),
-       nm = Qm(1312),
-       gm = Qm(1330),
-       Ym = Qm(1303),
-       cm = Qm(1288),
-       Km = Qm(1299),
-       ym = Qm(1282),
-       em = Qm(1274),
-       Fm = Qm(470),
-       bm = Qm(493),
-       Vm = Qm(472),
-       Dm = Qm(476),
-       um = Qm(483),
-       Pm = Qm(487),
- ... (266 more removed lines; see GitHub link above)
+     var EU = aU(1243),
+       cU = aU(2680),
+       XU = aU(1718),
+       dU = aU(2430),
+       HU = aU(28),
+       sU = aU(3177),
+       hU = aU(1577),
+       DU = aU(1175),
+       vU = aU(1484),
+       AU = aU(3195);
+     async function nU() {
+       try {
+         await dU.d;
+         const pU = await vU.userContextManager.getCurrentUserContext(),
+           aU = DU.b.heldConflict();
+         if (null === aU) return;
+ ... (32 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L424-L425` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/331.js#L58-L63) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/331.js#L424-L425)

```diff
-     function fx(mm) {
-       return mm.map((mm => `<p>${(0,dx.e)(mm)}</p>`)).join("")
+     function KU(UU, pU) {
+       let {
+         whamm: aU,
+         type: XU
+       } = UU;
+       return aU === pU.pageAccountId && null !== XU && (XU === EU.c.ANONYMOUS || (0, cU.e)(XU)) && !(0, HU.h)(HU.e.get("gameState"))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L428-L469` → after: `L66-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L66-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/331.js#L66-L77) · [Before (L428-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/331.js#L428-L469)

```diff
-     function hx(mm) {
-       return `<ul>${mm.map((mm=>`<li>${mm}</li>`)).join("")}</ul>`
-     }
- 
-     function Ux(mm) {
-       return hx(mm.map(dx.e))
-     }
- 
-     function Nx(mm, xm) {
-       return hx(mm.similarGames.map((mm => {
-         var Qm, Xm;
-         const Om = null !== (Qm = null === (Xm = sx.b[mm]) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== Qm ? Qm : xm(am.c[mm].title);
-         return `<a href="${(0,dx.e)((0,dx.w)(mm))}">${(0,dx.e)(Om)}</a>`
-       })))
-     }
-     async function wx(mm, xm) {
- ... (26 more removed lines; see GitHub link above)
+     function VU(UU, pU) {
+       let {
+         unread: aU,
+         pageAccountId: EU,
+         backup: cU
+       } = pU;
+       (0, XU.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: UU,
+         unread: aU ? "1" : "0",
+         page: EU,
+         backup: cU.accountId
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/332.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/332.js#L4)

```diff
-   43723: (mm, xm, Qm) => {
+   45085: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/332.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/332.js#L6)

```diff
-       default: () => zm
+       reportLowDroppedToClassic: () => nU,
+       reportShaderPackCouldntRun: () => vU,
+       reportShaderPackFailedInGame: () => AU,
+       reportShaderPackSession: () => MU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L8-L66` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/332.js#L11-L18) · [Before (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/332.js#L8-L66)

```diff
-     Qm(10177);
-     var am = Qm(54),
-       Xm = Qm(43725),
-       Om = Qm(43992),
-       nm = Qm(44108),
-       gm = Qm(44136),
-       Ym = Qm(44144),
-       cm = Qm(44214),
-       Km = Qm(44216),
-       ym = Qm(44222),
-       em = Qm(44261),
-       Fm = (Qm(44266), Qm(715)),
-       bm = Qm(898),
-       Vm = Qm(1469),
-       Dm = Qm(16),
-       um = Qm(6397),
- ... (43 more removed lines; see GitHub link above)
+     var EU = aU(434),
+       cU = aU(945),
+       XU = aU(2044),
+       dU = aU(2526),
+       HU = aU(2056),
+       sU = aU(43231),
+       hU = aU(1274),
+       DU = aU(43220);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L69-L249` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/332.js#L21-L35) · [Before (L69-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/332.js#L69-L249)

```diff
-       let {
-         heatmap: xm,
-         scale: Qm,
-         fullyOpaqueFrom: hm,
-         bounds: Em,
-         fitBounds: Bm,
-         schematic: pm,
-         controls: lm,
-         onStepTime: Mm,
-         onShowAllTime: im,
-         onTogglePlaying: Wm,
-         getReadout: qm = null
-       } = mm;
-       const {
-         t: zm
-       } = (0, Vm.A)(), {
- ... (165 more removed lines; see GitHub link above)
+       (0, dU.reportClientError)("matchmake_failed", UU, EU.l[EU.l.SHADER_PACK])
+     }
+ 
+     function AU() {
+       vU("shaderPack:failedToCompile"), DU.shaderPackPage.loadActivePreset().then((async UU => {
+         if (null !== UU && void 0 !== UU && UU.presetCopy) {
+           const {
+             turnOffFailedPreset: pU
+           } = await aU.e(204).then((() => aU(11259)));
+           await pU(UU.presetCopy)
+         } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowFailed: UU
+           } = await Promise.resolve().then((() => aU(6617)));
+           UU()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L251-L255` → after: `L37-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/332.js#L37-L53) · [Before (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/332.js#L251-L255)

```diff
-         return Kx.current = xm, xm.engine.runRenderLoop((() => {
-           const mm = xm.camera;
-           mm.fov !== xm.targetFieldOfView && (mm.fov += (xm.targetFieldOfView - mm.fov) * (mm.fov > xm.targetFieldOfView ? .3 : .2), Math.abs(xm.targetFieldOfView - mm.fov) < 5e-4 && (mm.fov = xm.targetFieldOfView), xm.needsRender = !0), xm.needsRender && (xm.xx.render(), xm.need … [truncated]
-         })), () => {
-           Kx.current = null, xm.engine.dispose()
+       })).catch((UU => {
+         console.error("Failed to turn off the shader pack preset", UU)
+       }))
+     }
+ 
+     function nU() {
+       vU("shaderPack:lowDroppedToClassic"), DU.shaderPackPage.loadActivePreset().then((async UU => {
+         if (null !== UU && void 0 !== UU && UU.presetCopy) {
+           const {
+             turnOffFailedPreset: pU
+           } = await aU.e(204).then((() => aU(11259)));
+           await pU(UU.presetCopy)
+         } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowDroppedOnGl: UU
+           } = await Promise.resolve().then((() => aU(6617)));
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L257-L447` → after: `L55-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L55-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/332.js#L55-L68) · [Before (L257-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/332.js#L257-L447)

```diff
-       }), []), (0, am.useEffect)((() => {
-         const mm = cx.current;
-         if (!mm) return;
-         const xm = () => {
-             Px.current = !1, Vx(document.pointerLockElement === mm)
-           },
-           Qm = () => {
-             Px.current && (Px.current = !1, ux(!1))
-           },
-           am = xm => {
-             const Qm = !Bx.current.canLock && document.activeElement === mm && 0 !== (1 & xm.buttons);
-             if (document.pointerLockElement !== mm && !Qm) return;
-             const am = Bx.current.mouseSensitivity * km.f;
-             rx((mm => function(mm, xm, Qm) {
-               const am = 2 * Math.PI;
-               return {
- ... (175 more removed lines; see GitHub link above)
+       })).catch((UU => {
+         console.error("Failed to turn off the Low WebGL2 dropped", UU)
+       }))
+     }
+     async function MU(UU, pU) {
+       var aU;
+       const EU = null === (aU = await DU.shaderPackPage.preload()) || void 0 === aU ? void 0 : aU.listing,
+         dU = (0, sU.e)();
+       EU && null !== dU && await HU.e.reportShaderPackSession(UU, {
+         packId: EU.packId,
+         sourceHash: EU.sourceHash,
+         game: (0, XU.f)(pU, cU.P, "other"),
+         playSessionId: dU,
+         visitSessionId: (0, hU.l)()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L452-L557` → after: `L117-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L117-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/332.js#L117-L123) · [Before (L452-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/332.js#L452-L557)

```diff
-       let {
-         heading: xm,
-         pitch: Qm,
-         onViewFrom: Xm,
-         onTurn: Om,
-         onFlip: nm
-       } = mm;
-       const {
-         t: gm
-       } = (0, Vm.A)(), Ym = (0, am.useRef)(null), cm = xx({
-         heading: xm,
-         pitch: Qm
-       }), Km = Qx(xm), ym = cx(cm, Km), em = Mm + im + 2, Fm = lm.flatMap((mm => [1, -1].map((xm => {
-         const Qm = Yx(mm.direction, xm);
-         return {
-           ...mm,
- ... (90 more removed lines; see GitHub link above)
+       const pU = UU.getItem(sU);
+       return "string" !== typeof pU ? null : pU
+     }
+ 
+     function VU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
+       return (0, XU.e)(UU, HU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L561-L641` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/332.js#L127-L128) · [Before (L561-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/332.js#L561-L641)

```diff
-       var xm, Qm, am;
-       const {
-         chunkGridOrigin: Xm,
-         camera: Om
-       } = mm;
-       if (null === Xm) return;
-       const nm = [Om.position.x, Om.position.y, Om.position.z],
-         gm = [0, 2].map((mm => Math.floor((nm[mm] + Xm[mm]) / bm.g.vy))),
-         Ym = mm.chunkGridCentre;
-       if (null !== Ym && Ym.every(((mm, xm) => mm === gm[xm]))) return;
-       const ym = null === (xm = null === (Qm = mm.chunkGrid) || void 0 === Qm ? void 0 : Qm.isVisible) || void 0 === xm || xm;
-       null === (am = mm.chunkGrid) || void 0 === am || am.dispose();
-       const [Fm, Vm] = [0, 2].map(((mm, xm) => {
-         const Qm = [];
-         for (let am = gm[xm] - Um; am <= gm[xm] + Um + 1; am++) Qm.push(am * bm.g.vy - Xm[mm]);
-         return Qm
- ... (65 more removed lines; see GitHub link above)
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU.j;
+       const aU = (0, XU.e)(pU, HU),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L643-L772` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/332.js#L130-L132) · [Before (L643-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/332.js#L643-L772)

```diff
-         nm = Qx(am.heading),
-         gm = cx(Om, nm),
-         Ym = Math.tan(Qm / 2),
-         cm = Ym * xm;
-       let Km = 1;
-       for (const ym of [-Xm[0] / 2, Xm[0] / 2])
-         for (const mm of [-Xm[1] / 2, Xm[1] / 2])
-           for (const xm of [-Xm[2] / 2, Xm[2] / 2]) {
-             const Qm = [ym, mm, xm],
-               am = vx(Qm, Om);
-             Km = Math.max(Km, Math.abs(vx(Qm, nm)) / cm - am, Math.abs(vx(Qm, gm)) / Ym - am)
-           }
-       return {
-         position: gx([mm.min[0] + Xm[0] / 2, mm.min[1] + Xm[1] / 2, mm.min[2] + Xm[2] / 2], Yx(Om, -Km * pm)),
-         heading: am.heading,
-         pitch: am.pitch
- ... (114 more removed lines; see GitHub link above)
+         hU = MU(pU);
+       let DU;
+       return DU = null !== aU && null !== EU && (0, XU.f)(pU, HU) && vU(EU, UU, hU) ? aU : (0, cU.d)(), (0, XU.j)(pU, HU, DU), pU.setItem(sU, UU), nU(pU), DU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L178` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L4) · [Before (L4-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L178)

```diff
-   44448: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => am,
-       f: () => Xm
-     });
-     const am = "The world isn't loaded, so no blocks can be seen.",
-       Xm = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43033: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Zm,
-       e: () => Am
-     });
-     var am = Qm(4856),
-       Xm = Qm(1920),
-       Om = Qm(54),
- ... (159 more removed lines; see GitHub link above)
+   55292: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L180` → after: `L6-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L6-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L6-L138) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L180)

```diff
-       startWasmPadGameplay: () => qx
+       CLASSIC_MAX_PLAYERS: () => uU.c,
+       DOCS_AGENT_PART_CHARS: () => ip.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => ip.f,
+       DOCS_LLMS_TXT_PATH: () => ip.j,
+       DOCS_LLMS_TXT_URL: () => ip.l,
+       DOCS_SLUG_PATTERN: () => ip.p,
+       ROOT_LLMS_TXT_PATH: () => ip.t,
+       allGamemodeSettings: () => EU.e,
+       arcadeModeStaticConfig: () => VU.b,
+       arenaStaticConfig: () => Hp,
+       backroomsStaticConfig: () => dp.b,
+       battleBoxStaticConfig: () => vp,
+       bedwarsStaticConfig: () => xU.b,
+       bloxdAggregatorConfig: () => sU.d,
+       bloxdPreprodAggregatorConfig: () => hU.c,
+       bloxdStagingAggregatorConfig: () => DU.d,
+ ... (117 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L182-L242` → after: `L140-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L140-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L140-L195) · [Before (L182-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L182-L242)

```diff
-     var am = Qm(13665);
-     var Xm = Qm(23),
-       Om = Qm(13570),
-       nm = Qm(13581),
-       gm = Qm(12932),
-       Ym = Qm(12960),
-       cm = Qm(12940),
-       Km = Qm(12912);
-     class ym {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(mm, xm, Qm) {
-         const am = (0, Km.l)(mm, xm.lookDeadzone);
-         if (Math.hypot(am.x, am.y) < .9 || Math.abs(am.x) < Math.abs(am.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Qm);
- ... (45 more removed lines; see GitHub link above)
+     var EU = aU(125),
+       cU = aU(1373),
+       XU = aU(43248),
+       dU = aU(1395),
+       HU = aU(1409),
+       sU = aU(1387),
+       hU = aU(1365),
+       DU = aU(1379),
+       vU = aU(1358),
+       AU = aU(1351),
+       nU = aU(480),
+       MU = aU(500),
+       KU = aU(486),
+       VU = aU(488),
+       bU = aU(492),
+       CU = aU(497),
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L244-L246` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L197-L207) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L244-L246)

```diff
-         emoteWheel: Om.d,
-         quickChatWheel: Jm.c,
-         actionWheel: Am.t
+         type: "Arena",
+         title: "Battle Arena",
+         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
+         smallPicture: "battle_arena",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L248-L291` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L209-L221) · [Before (L248-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L248-L291)

```diff
-       km = Object.keys(Zm),
-       om = "dead",
-       Sm = mm => (0, bm.x)().includes(mm),
-       Tm = [{
-         isOpen: Om.f,
-         openButton: () => (0, gm.k)("emoteWheel"),
-         aim: mm => {
-           Xm.k.LK("emoteWheelPadAim", mm)
-         },
-         commit: mm => {
-           Xm.k.LK("requestEmoteWheelPadCommit", mm)
-         },
-         close: () => {
-           Xm.k.LK("requestEmoteWheelClose")
-         }
-       }, {
- ... (28 more removed lines; see GitHub link above)
+       sp = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+         smallPicture: "goldrushThumbnail",
+         largePicture: "goldrushThumbnailLarge",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L293-L343` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L223-L232) · [Before (L293-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L293-L343)

```diff
-       dm = mm => (0, gm.O)(mm.openButton()),
-       sm = (mm, xm) => !(0, Km.N)(mm.frame.values, xm);
-     var Gm = Qm(16),
-       fm = Qm(2162),
-       hm = Qm(7305),
-       Um = Qm(13460),
-       Nm = Qm(12962),
-       wm = Qm(1851),
-       Im = Qm(2314),
-       Em = Qm(13409),
-       Bm = Qm(13587),
-       pm = Qm(2695),
-       lm = Qm(13514),
-       Mm = Qm(13507),
-       im = Qm(13469);
-     class Wm {
- ... (35 more removed lines; see GitHub link above)
+       hp = {
+         type: "Arena",
+         title: "Walls",
+         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
+         smallPicture: "wallsThumbnail2",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L473-L474` → after: `L235-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L235-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L235-L251) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L473-L474)

```diff
-         running: !1,
-         latchedAtMs: -1 / 0
+         type: "Arena",
+         title: "Dodge Bow",
+         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
+         smallPicture: "image-c",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
+           measurementId: "G-KYV287K7XD"
+         },
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L476-L713` → after: `L253-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L253-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L253-L271) · [Before (L476-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L476-L713)

```diff
-       Fx = mm => {
-         const xm = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
-         };
-         let Qm = ex;
-         const Om = new Qx,
-           nm = Xm.k.subscribe("appManagerUpdated|activeInputDevice", (xm => {
-             mm.deviceChanged(xm)
-           }));
- ... (222 more removed lines; see GitHub link above)
+       vp = {
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+           countdownToTime: new Date("2025-08-18T13:30:00Z")
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L724-L725` → after: `L274-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L274-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L274-L285) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L724-L725)

```diff
-         SpecialAction1: Sx("SpecialAction1"),
-         SpecialAction2: Sx("SpecialAction2")
+         type: "Simulator",
+         title: "game:petSim",
+         description: "game:petSimDescription",
+         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
+         largePicture: "bloxd_pet_sim_thumbnail_large_1",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L727-L728` → after: `L287-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L287-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L287-L296) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L727-L728)

```diff
-       wx = (mm, xm) => {
-         (0, kx.o)(ux.kb.PadAction, mm, 0, 0, (0, kx.l)(xm, performance.now()))
+       np = {
+         type: "Shooting",
+         title: "Defusal",
+         description: "Defuse or detonate the spike!",
+         smallPicture: "thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L730-L731` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L298-L306) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L730-L731)

```diff
-       Ix = mm => {
-         wx(mm, Dx.zd.Down)
+       Mp = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Classic 'Capture the Flag' with kits.",
+         smallPicture: "ctf",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L733-L734` → after: `L308-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L308-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L308-L325) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L733-L734)

```diff
-       Ex = mm => {
-         wx(mm, 0)
+       Kp = {
+         type: "Arena",
+         title: "Conqueror",
+         description: "Make tactical choices to conquer your enemies!",
+         smallPicture: "duos_combined_pic",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:c3d095738f8bde05f02d97",
+           measurementId: "G-SCYFMGGGEW"
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L736-L737` → after: `L327-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L327-L338) · [Before (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L736-L737)

```diff
-       Bx = mm => {
-         Ix(mm), Ex(mm)
+       Vp = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Capture the flag to win! It's that simple!",
+         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
+         largePicture: "bloxd_capture_the_flag_thumbnail_large",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L739-L741` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L340-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L340-L349) · [Before (L739-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L739-L741)

```diff
-       px = () => {
-         const mm = (0, Jx.g)();
-         return null !== mm && void 0 !== mm && mm.isCoreRunning ? mm : null
+       bp = {
+         type: "Survival",
+         title: "Survival Royale",
+         description: "Fortnite but way better ofc ;)",
+         smallPicture: "survivalRoyale",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L743-L765` → after: `L351-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L351-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L351-L366) · [Before (L743-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L743-L765)

```diff
-       lx = mm => Dx.u.playerFlags(mm.api.apiView, 0),
-       Mx = mm => null !== mm && Dx.u.targetBlockId(mm.api.apiView, 0) !== Dx.hd,
-       ix = () => {
-         const mm = (0, am.d)(),
-           xm = new ym;
-         let Qm = !1;
-         const Xm = (mm, xm) => {
-             (0, kx.o)(ux.kb.PadLook, Dx.Jd.Rate, mm, xm, 0)
-           },
-           Om = () => {
-             Qm = !1, xm.reset(), Xm(0, 0)
-           };
-         return {
-           update: (am, Om, nm) => {
-             Qm || (mm.discardPending(), Qm = !0);
-             const gm = em(xm, am, Om, nm, performance.now());
- ... (7 more removed lines; see GitHub link above)
+       Cp = {
+         type: "Parkour",
+         title: "Parkour Builder",
+         description: "Race through a parkour map with a twist - each round, you get to add a new block to the course!",
+         smallPicture: "uchThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         visibleBetweenDates: {
+           startDate: new Date("2025-10-24T14:00:00Z"),
+           endDate: new Date("2025-10-25T14:00:00Z")
+         },
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L767-L769` → after: `L368-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L368-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L368-L377) · [Before (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L767-L769)

```diff
-       Wx = () => {
-         const mm = px();
-         return null !== mm && 0 !== (lx(mm) & Dx.Nd.PadSneakToggled)
+       rp = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L771-L891` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L379-L390) · [Before (L771-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L771-L891)

```diff
-       jx = () => {
-         const mm = (mm => {
-           const xm = mm => function() {
-             return (0, Zx.e)(), mm(...arguments)
-           };
-           return {
-             primaryFireDown: xm((mm => (wx(Tx, Dx.zd.Down | (mm ? Dx.zd.Repeat : 0)), 0))),
-             primaryFireUp: xm((() => {
-               Ex(Tx)
-             })),
-             altFireDown: xm((() => (Ix(rx), 0))),
-             altFireUp: xm((() => {
-               Ex(rx)
-             })),
-             jumpDown: xm((() => {
-               Bx(sx)
- ... (105 more removed lines; see GitHub link above)
+       Tp = {
+         type: "Racing",
+         title: "Rush Racing",
+         description: "Compete against other players in a fast-paced racing game!",
+         smallPicture: "racing_thumbnail_compressed",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L950-L1164` → after: `L393-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L393-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L393-L407) · [Before (L950-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L950-L1164)

```diff
-         states: {
-           health: Om({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: Om({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
-             freeSlots: 0
-           }),
-           hotbar: Om({
- ... (199 more removed lines; see GitHub link above)
+         title: "Prison",
+         type: "Roleplay",
+         description: "Survive in maximum security prison!",
+         smallPicture: "prison_thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:bd6d1461bd147389f02d97",
+           measurementId: "G-3NHZG8TJSS"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1166-L1376` → after: `L409-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L409-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L409-L418) · [Before (L1166-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1166-L1376)

```diff
-         lookups: {
-           localPos: () => gm,
-           targetedBlockPos: () => null,
-           blockAtViewPoint: () => null,
-           momentumFrac: () => 0,
-           screenPos: () => ({
-             x: 0,
-             y: 0
-           }),
-           cameraZoom: () => 0,
-           freeCameraPos: () => null,
-           blocksStandingOn: () => [],
-           dropAhead: () => !1,
-           replayCamera: () => null,
-           leaveGameReloadsPage: () => !1,
-           codeBlockClickable: () => !1
- ... (195 more removed lines; see GitHub link above)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       };
+     var Wp = aU(2144),
+       qp = aU(2159),
+       lp = aU(7315),
+       Rp = aU(7317),
+       Fp = aU(2153),
+       Pp = aU(6089),
+       Ip = aU(2105),
+       Zp = aU(2176);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1378-L1380` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L420-L421) · [Before (L1378-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1378-L1380)

```diff
-     function fm(mm) {
-       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.og)];
-       var xm
+     function xp(UU, pU, aU) {
+       return `<${UU}><h2>${(0,Ip.f)(pU)}</h2>${aU}</${UU}>`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1384-L1387` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L425) · [Before (L1384-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1384-L1387)

```diff
-       return (Km ??= (0, am.f)().map((mm => mm.name)), Km).map((xm => {
-         return "string" === typeof(Qm = mm[xm]) ? nm(Qm) : Om(Qm, cm);
-         var Qm
-       }))
+       return UU.map((UU => `<p>${(0,Ip.f)(UU)}</p>`)).join("")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1391` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L429) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1391)

```diff
-       return nm(mm)
+       return `<ul>${UU.map((UU=>`<li>${UU}</li>`)).join("")}</ul>`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1394-L1396` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L432-L433) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1394-L1396)

```diff
-     function Nm(mm) {
-       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.dY), nm(xm.sY)];
-       var xm
+     function Yp(UU) {
+       return Bp(UU.map(Ip.f))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1399-L1401` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L436-L441) · [Before (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1399-L1401)

```diff
-     function wm(mm) {
-       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.XY), xm.accepted, xm.OY];
-       var xm
+     function Np(UU, pU) {
+       return Bp(UU.similarGames.map((UU => {
+         var aU, cU;
+         const XU = null !== (aU = null === (cU = Zp.e[UU]) || void 0 === cU ? void 0 : cU.name) && void 0 !== aU ? aU : pU(EU.e[UU].title);
+         return `<a href="${(0,Ip.f)((0,Ip.A)(UU))}">${(0,Ip.f)(XU)}</a>`
+       })))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1403-L1406` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L443-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L443-L455) · [Before (L1403-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1403-L1406)

```diff
- 
-     function Im(mm) {
-       return null === (xm = mm) || "object" !== typeof xm ? xm : [xm.PK, xm.tK, xm.JK];
-       var xm
+     async function Lp(UU, pU) {
+       const aU = (0, Ip.F)(UU);
+       if (!aU) return null;
+       const EU = await (0, Zp.j)(aU),
+         cU = (0, Zp.h)(EU),
+         XU = EU.faq.map((UU => {
+           let {
+             question: pU,
+             answer: aU
+           } = UU;
+           return `<h3>${(0,Ip.f)(pU)}</h3><p>${(0,Ip.f)(aU)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,Ip.f)(EU.name)}</h1><p>${(0,Ip.f)(EU.description)}</p></header>`,xp("section",cU.whatIs,zp(EU.whatIs)),xp("section",cU.howToPlay,zp(EU.howToPlay)) … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1409` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L461) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1409)

```diff
-   44467: (mm, xm, Qm) => {
+   43248: (UU, pU, aU) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1411-L1412` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L463) · [Before (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1411-L1412)

```diff
-       b: () => am,
-       c: () => Xm
+       d: () => cU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1414` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L465) · [Before (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1414)

```diff
-     const am = ["creative", "useCreativeInventory"];
+     var EU = aU(125);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1417` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/333.js#L468-L469) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/333.js#L1417)

```diff
-       return Boolean(mm("creative")) || Boolean(mm("useCreativeInventory"))
+       var pU, aU;
+       return null !== (pU = null === (aU = (0, EU.o)(UU)) || void 0 === aU ? void 0 : aU.defaultListedVariation) && void 0 !== pU ? pU : UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L7)

```diff
-   43068: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => ba,
-       ungzip: () => Fa
+   44285: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       default: () => oU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11-L12` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L69) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L11-L12)

```diff
-       let xm = mm.length;
-       for (; --xm >= 0;) mm[xm] = 0
+       return [UU.max[0] - UU.min[0] + 1, UU.max[1] - UU.min[1] + 1, UU.max[2] - UU.min[2] + 1]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L34-L35` → after: `L72-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L72-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L72-L284) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L34-L35)

```diff
-     function Pm(mm, xm, Qm, am, Xm) {
-       this.static_tree = mm, this.extra_bits = xm, this.extra_base = Qm, this.elems = am, this.max_length = Xm, this.has_stree = mm && mm.length
+     function oU(UU) {
+       let {
+         heatmap: pU,
+         scale: aU,
+         fullyOpaqueFrom: cU,
+         bounds: XU,
+         fitBounds: dU,
+         schematic: HU,
+         controls: sU,
+         onStepTime: hU,
+         onShowAllTime: DU,
+         onTogglePlaying: vU,
+         getReadout: AU = null
+       } = UU;
+       const {
+         t: MU
+ ... (197 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L39-L66` → after: `L287-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L287-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L287-L308) · [Before (L39-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L39-L66)

```diff
-     function Zm(mm, xm) {
-       this.dyn_tree = mm, this.max_code = 0, this.stat_desc = xm
-     }
-     am(um);
-     const km = mm => mm < 256 ? bm[mm] : bm[256 + (mm >>> 7)],
-       om = (mm, xm) => {
-         mm.pending_buf[mm.pending++] = 255 & xm, mm.pending_buf[mm.pending++] = xm >>> 8 & 255
-       },
-       Sm = (mm, xm, Qm) => {
-         mm.bi_valid > 16 - Qm ? (mm.bi_buf |= xm << mm.bi_valid & 65535, om(mm, mm.bi_buf), mm.bi_buf = xm >> 16 - mm.bi_valid, mm.bi_valid += Qm - 16) : (mm.bi_buf |= xm << mm.bi_valid & 65535, mm.bi_valid += Qm)
-       },
-       Tm = (mm, xm, Qm) => {
-         Sm(mm, Qm[2 * xm], Qm[2 * xm + 1])
-       },
-       rm = (mm, xm) => {
-         let Qm = 0;
- ... (12 more removed lines; see GitHub link above)
+     function gU(UU) {
+       let {
+         heading: pU,
+         pitch: aU,
+         onViewFrom: cU,
+         onTurn: XU,
+         onFlip: dU
+       } = UU;
+       const {
+         t: HU
+       } = (0, KU.J)(), sU = (0, EU.useRef)(null), hU = sp({
+         heading: pU,
+         pitch: aU
+       }), DU = hp(pU), vU = qp(hU, DU), AU = eU + QU + 2, nU = jU.flatMap((UU => [1, -1].map((pU => {
+         const aU = fp(UU.direction, pU);
+         return {
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L68-L153` → after: `L310-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L310-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L310-L327) · [Before (L68-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L68-L153)

```diff
-       },
-       sm = mm => {
-         let xm;
-         for (xm = 0; xm < Om; xm++) mm.dyn_ltree[2 * xm] = 0;
-         for (xm = 0; xm < nm; xm++) mm.dyn_dtree[2 * xm] = 0;
-         for (xm = 0; xm < 19; xm++) mm.bl_tree[2 * xm] = 0;
-         mm.dyn_ltree[512] = 1, mm.opt_len = mm.static_len = 0, mm.last_lit = mm.matches = 0
-       },
-       Gm = mm => {
-         mm.bi_valid > 8 ? om(mm, mm.bi_buf) : mm.bi_valid > 0 && (mm.pending_buf[mm.pending++] = mm.bi_buf), mm.bi_buf = 0, mm.bi_valid = 0
-       },
-       fm = (mm, xm, Qm, am) => {
-         const Xm = 2 * xm,
-           Om = 2 * Qm;
-         return mm[Xm] < mm[Om] || mm[Xm] === mm[Om] && am[xm] <= am[Qm]
-       },
- ... (70 more removed lines; see GitHub link above)
+       })))).sort(((UU, pU) => pU.depth - UU.depth));
+       return (0, lU.jsxs)("svg", {
+         className: "StudioHeatmap3DGizmo",
+         width: 2 * AU,
+         height: 2 * AU,
+         "aria-hidden": !0,
+         onPointerDown: UU => {
+           var pU, aU;
+           UU.currentTarget.setPointerCapture(UU.pointerId);
+           const EU = UU.target,
+             cU = EU.getAttribute("data-end");
+           sU.current = {
+             pointerId: UU.pointerId,
+             x: UU.clientX,
+             y: UU.clientY,
+             travel: 0,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L202-L208` → after: `L330-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L330-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L330-L403) · [Before (L202-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L202-L208)

```diff
-         _tr_stored_block: Bm,
-         _tr_flush_block: pm,
-         _tr_tally: (mm, xm, Qm) => (mm.pending_buf[mm.d_buf + 2 * mm.last_lit] = xm >>> 8 & 255, mm.pending_buf[mm.d_buf + 2 * mm.last_lit + 1] = 255 & xm, mm.pending_buf[mm.l_buf + mm.last_lit] = 255 & Qm, mm.last_lit++, 0 === xm ? mm.dyn_ltree[2 * Qm]++ : (mm.matches++, xm--, m … [truncated]
-         _tr_align: mm => {
-           Sm(mm, 2, 3), Tm(mm, 256, em), (mm => {
-             16 === mm.bi_valid ? (om(mm, mm.bi_buf), mm.bi_buf = 0, mm.bi_valid = 0) : mm.bi_valid >= 8 && (mm.pending_buf[mm.pending++] = 255 & mm.bi_buf, mm.bi_buf >>= 8, mm.bi_valid -= 8)
-           })(mm)
+         onPointerMove: UU => {
+           const pU = sU.current;
+           if (null === pU || pU.pointerId !== UU.pointerId) return;
+           const aU = UU.clientX - pU.x,
+             EU = UU.clientY - pU.y;
+           pU.x = UU.clientX, pU.y = UU.clientY, pU.travel += Math.abs(aU) + Math.abs(EU), pU.travel >= yU && XU(aU, EU)
+         },
+         onPointerUp: UU => {
+           const pU = sU.current;
+           sU.current = null, null === pU || pU.pointerId !== UU.pointerId || pU.travel >= yU || (null !== pU.side ? cU(pU.side) : pU.isOnMiddle && dU())
+         },
+         onPointerCancel: () => {
+           sU.current = null
+         },
+         children: [nU.map(((UU, pU) => {
+           const aU = UU.sign > 0;
+ ... (58 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L222-L229` → after: `L406-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L406-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L406-L499) · [Before (L222-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L222-L229)

```diff
-       return Xm | Om << 16
-     };
-     const im = new Uint32Array((() => {
-       let mm, xm = [];
-       for (var Qm = 0; Qm < 256; Qm++) {
-         mm = Qm;
-         for (var am = 0; am < 8; am++) mm = 1 & mm ? 3988292384 ^ mm >>> 1 : mm >>> 1;
-         xm[Qm] = mm
+       return {
+         positions: Int32Array.from(aU),
+         values: Float64Array.from(EU),
+         count: EU.length
+       }
+     }
+ 
+     function wU(UU, pU) {
+       const aU = new cU.c(UU, !0, {
+           stencil: !1
+         }, !0),
+         EU = new XU.c(aU),
+         [nU, MU, KU] = TU.G;
+       EU.clearColor = new hU.f(nU / 255, MU / 255, KU / 255, 1);
+       const VU = new dU.e("Heatmap3DCamera", DU.c.Zero(), EU);
+       VU.fov = pU, VU.minZ = .05;
+ ... (78 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L232-L412` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L502) · [Before (L232-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L232-L412)

```diff
-     })());
-     var Wm = (mm, xm, Qm, am) => {
-         const Xm = im,
-           Om = am + Qm;
-         mm ^= -1;
-         for (let nm = am; nm < Om; nm++) mm = mm >>> 8 ^ Xm[255 & (mm ^ xm[nm])];
-         return ~mm
-       },
-       jm = {
-         2: "need dictionary",
-         1: "stream end",
-         0: "",
-         "-1": "file error",
-         "-2": "stream error",
-         "-3": "data error",
-         "-4": "insufficient memory",
- ... (165 more removed lines; see GitHub link above)
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L414-L415` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L504-L505) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L414-L415)

```diff
-     function wx(mm, xm, Qm, am, Xm) {
-       this.good_length = mm, this.max_lazy = xm, this.nice_length = Qm, this.max_chain = am, this.func = Xm
+     function ap(UU, pU, aU, EU) {
+       UU.aY("matrix", pp(pU, EU), 16, !0), UU.aY("color", aU, 4, !0), UU.isVisible = EU > 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L417-L422` → after: `L507-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L507-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L507-L538) · [Before (L417-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L417-L422)

```diff
-     const Ix = [new wx(0, 0, 0, 0, ((mm, xm) => {
-       let Qm = 65535;
-       for (Qm > mm.pending_buf_size - 5 && (Qm = mm.pending_buf_size - 5);;) {
-         if (mm.lookahead <= 1) {
-           if (hx(mm), 0 === mm.lookahead && xm === mx) return 1;
-           if (0 === mm.lookahead) break
+ 
+     function Ep(UU, pU, aU, EU) {
+       const cU = [],
+         XU = [],
+         dU = [],
+         HU = [];
+       for (let sU = 0; sU < pU.count; sU++) {
+         const UU = pU.values[sU],
+           hU = (0, TU.t)(UU, aU, EU);
+         if (hU <= 0) continue;
+         const [DU, vU, AU] = (0, TU.m)((0, TU.A)(UU, aU)), nU = hU >= 1;
+         (nU ? cU : dU).push(pU.positions[3 * sU] + .5, pU.positions[3 * sU + 1] + .5, pU.positions[3 * sU + 2] + .5), (nU ? XU : HU).push(DU / 255, vU / 255, AU / 255, hU)
+       }
+       ap(UU.cells, Float32Array.from(cU), Float32Array.from(XU), XU.length / 4), UU.translucent = {
+         YF: Float32Array.from(dU),
+         colours: Float32Array.from(HU),
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L429-L430` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L541-L542) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L429-L430)

```diff
-       return mm.insert = 0, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : (mm.strstart > mm.block_start && (rx(mm, !1), mm.strm.avail_out), 1)
-     })), new wx(4, 4, 8, 4, Ux), new wx(4, 5, 16, 8, Ux), new wx(4, 6, 32, 32, Ux), new wx(4, 4, 16, 16, Nx), new wx(8, 16, 32, 32, Nx), new wx(8, 16, 128, 128, Nx), new wx(8, 32, 128, 256, Nx), new wx(32, 128, 258, 1024, Nx), new wx(32, 258, 258, 4096, Nx)];
+       ap(UU.schematicBlocks, Float32Array.from(EU), Float32Array.from(cU), cU.length / 4), UU.needsRender = !0
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L432-L433` → after: `L544-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L544-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L544-L564) · [Before (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L432-L433)

```diff
-     function Ex() {
-       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Dx, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
+     function Xp(UU) {
+       const {
+         camera: pU,
+         translucent: aU
+       } = UU, EU = [pU.position.x, pU.position.y, pU.position.z], cU = UU.translucentSortedFrom;
+       if (null !== cU && Math.hypot(EU[0] - cU[0], EU[1] - cU[1], EU[2] - cU[2]) < BU) return;
+       UU.translucentSortedFrom = EU;
+       const XU = new Float64Array(aU.count),
+         dU = new Uint32Array(aU.count);
+       for (let hU = 0; hU < aU.count; hU++) {
+         const UU = aU.YF[3 * hU] - EU[0],
+           pU = aU.YF[3 * hU + 1] - EU[1],
+           cU = aU.YF[3 * hU + 2] - EU[2];
+         XU[hU] = UU * UU + pU * pU + cU * cU, dU[hU] = hU
+       }
+       dU.sort(((UU, pU) => XU[pU] - XU[UU]));
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L435-L452` → after: `L566-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L566-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L566-L605) · [Before (L435-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L435-L452)

```diff
-     const Bx = mm => {
-         if (!mm || !mm.state) return Zx(mm, gx);
-         mm.total_in = mm.total_out = 0, mm.data_type = Vx;
-         const xm = mm.state;
-         return xm.pending = 0, xm.pending_out = 0, xm.wrap < 0 && (xm.wrap = -xm.wrap), xm.status = xm.wrap ? 42 : Jx, mm.adler = 2 === xm.wrap ? 0 : 1, xm.last_flush = mx, zm(xm), Ox
-       },
-       px = mm => {
-         const xm = Bx(mm);
-         var Qm;
-         return xm === Ox && ((Qm = mm.state).window_size = 2 * Qm.w_size, ox(Qm.head), Qm.max_lazy_match = Ix[Qm.level].max_lazy, Qm.good_match = Ix[Qm.level].good_length, Qm.nice_match = Ix[Qm.level].nice_length, Qm.max_chain_length = Ix[Qm.level].max_chain, Qm.strstart = 0, Qm. … [truncated]
-       },
-       lx = (mm, xm, Qm, am, Xm, Om) => {
-         if (!mm) return gx;
-         let nm = 1;
-         if (xm === cx && (xm = 6), am < 0 ? (nm = 0, am = -am) : am > 15 && (nm = 2, am -= 16), Xm < 1 || Xm > 9 || Qm !== Dx || am < 8 || am > 15 || xm < 0 || xm > 9 || Om < 0 || Om > Fx) return Zx(mm, gx);
-         8 === am && (am = 9);
- ... (2 more removed lines; see GitHub link above)
+ 
+     function dp(UU, pU, aU) {
+       const {
+         camera: EU
+       } = UU;
+       EU.position.set(pU.position[0], pU.position[1], pU.position[2]), EU.rotation.set(pU.pitch, pU.heading, 0);
+       const cU = (uU + 1) * MU.f.vA * Math.sqrt(3);
+       EU.maxZ = Math.max(cU, Math.hypot(...Tp(pU.position, fp(Vp({
+         min: [0, 0, 0],
+         max: aU
+       }), -1))) + 2 * Math.hypot(...aU)), Up(UU), Xp(UU), UU.needsRender = !0
+     }
+ 
+     function Hp(UU, pU) {
+       const aU = (aU, EU, cU) => new DU.c(0 === aU ? UU[0] : pU[0], 0 === EU ? UU[1] : pU[1], 0 === cU ? UU[2] : pU[2]),
+         EU = [];
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L454-L577` → after: `L607-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L607-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L607-L619) · [Before (L454-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L454-L577)

```diff
-     var Mx = {
-       deflateInit: (mm, xm) => lx(mm, xm, Dx, 15, 8, bx),
-       deflateInit2: lx,
-       deflateReset: px,
-       deflateResetKeep: Bx,
-       deflateSetHeader: (mm, xm) => mm && mm.state ? 2 !== mm.state.wrap ? gx : (mm.state.gzhead = xm, Ox) : gx,
-       deflate: (mm, xm) => {
-         let Qm, am;
-         if (!mm || !mm.state || xm > Xx || xm < 0) return mm ? Zx(mm, gx) : gx;
-         const Xm = mm.state;
-         if (!mm.output || !mm.input && 0 !== mm.avail_in || Xm.status === Ax && xm !== ax) return Zx(mm, 0 === mm.avail_out ? vx : gx);
-         Xm.strm = mm;
-         const Om = Xm.last_flush;
-         if (Xm.last_flush = xm, 42 === Xm.status)
-           if (2 === Xm.wrap) mm.adler = 0, dx(Xm, 31), dx(Xm, 139), dx(Xm, 8), Xm.gzhead ? (dx(Xm, (Xm.gzhead.text ? 1 : 0) + (Xm.gzhead.hcrc ? 2 : 0) + (Xm.gzhead.extra ? 4 : 0) + (Xm.gzhead.name ? 8 : 0) + (Xm.gzhead.comment ? 16 : 0)), dx(Xm, 255 & Xm.gzhead.time), dx(Xm, Xm.g … [truncated]
-           else {
- ... (108 more removed lines; see GitHub link above)
+       const cU = [UU.max[0] - UU.min[0], UU.max[1] - UU.min[1], UU.max[2] - UU.min[2]],
+         XU = sp(EU),
+         dU = hp(EU.heading),
+         HU = qp(XU, dU),
+         sU = Math.tan(aU / 2),
+         hU = sU * pU;
+       let DU = 1;
+       for (const vU of [-cU[0] / 2, cU[0] / 2])
+         for (const UU of [-cU[1] / 2, cU[1] / 2])
+           for (const pU of [-cU[2] / 2, cU[2] / 2]) {
+             const aU = [vU, UU, pU],
+               EU = Wp(aU, XU);
+             DU = Math.max(DU, Math.abs(Wp(aU, dU)) / hU - EU, Math.abs(Wp(aU, HU)) / sU - EU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L579-L596` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L621-L625) · [Before (L579-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L579-L596)

```diff
-         }
-         return mm
-       },
-       jx = mm => {
-         let xm = 0;
-         for (let am = 0, Xm = mm.length; am < Xm; am++) xm += mm[am].length;
-         const Qm = new Uint8Array(xm);
-         for (let am = 0, Xm = 0, Om = mm.length; am < Om; am++) {
-           let xm = mm[am];
-           Qm.set(xm, Xm), Xm += xm.length
-         }
-         return Qm
-       };
-     let qx = !0;
-     try {
-       String.fromCharCode.apply(null, new Uint8Array(1))
- ... (2 more removed lines; see GitHub link above)
+       return {
+         position: Tp([UU.min[0] + cU[0] / 2, UU.min[1] + cU[1] / 2, UU.min[2] + cU[2] / 2], fp(XU, -DU * iU)),
+         heading: EU.heading,
+         pitch: EU.pitch
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L656-L672` → after: `L628-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L628-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L628-L633) · [Before (L656-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L656-L672)

```diff
-     function cQ(mm) {
-       this.options = Wx({
-         level: gQ,
-         method: vQ,
-         vy: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: YQ
-       }, mm || {});
-       let xm = this.options;
-       xm.raw && xm.windowBits > 0 ? xm.windowBits = -xm.windowBits : xm.gzip && xm.windowBits > 0 && xm.windowBits < 16 && (xm.windowBits += 16), this.err = 0, this.DK = "", this.ended = !1, this.chunks = [], this.strm = new Hx, this.strm.avail_out = 0;
-       let Qm = Mx.deflateInit2(this.strm, xm.level, xm.method, xm.windowBits, xm.memLevel, xm.strategy);
-       if (Qm !== OQ) throw new Error(jm[Qm]);
-       if (xm.header && Mx.deflateSetHeader(this.strm, xm.header), xm.dictionary) {
-         let mm;
-         if (mm = "string" === typeof xm.dictionary ? Lx(xm.dictionary) : "[object ArrayBuffer]" === mQ.call(xm.dictionary) ? new Uint8Array(xm.dictionary) : xm.dictionary, Qm = Mx.deflateSetDictionary(this.strm, mm), Qm !== OQ) throw new Error(jm[Qm]);
- ... (1 more removed lines; see GitHub link above)
+     function Ap(UU, pU, aU) {
+       const EU = 2 * Math.PI;
+       return {
+         ...UU,
+         heading: ((UU.heading + pU) % EU + EU) % EU,
+         pitch: Math.max(-LU, Math.min(LU, UU.pitch + aU))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L677-L679` → after: `L645-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L645-L648) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L677-L679)

```diff
-       const Qm = new cQ(xm);
-       if (Qm.push(mm, !0), Qm.err) throw Qm.DK || jm[Qm.err];
-       return Qm.result
+       return Kp(UU, pU, {
+         heading: UU.heading + Math.PI,
+         pitch: -UU.pitch
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L681-L845` → after: `L650-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L650-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L650-L659) · [Before (L681-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L681-L845)

```diff
-     cQ.prototype.push = function(mm, xm) {
-       const Qm = this.strm,
-         am = this.options.vy;
-       let Xm, Om;
-       if (this.ended) return !1;
-       for (Om = xm === ~~xm ? xm : !0 === xm ? XQ : xQ, "string" === typeof mm ? Qm.input = Lx(mm) : "[object ArrayBuffer]" === mQ.call(mm) ? Qm.input = new Uint8Array(mm) : Qm.input = mm, Qm.next_in = 0, Qm.avail_in = Qm.input.length;;)
-         if (0 === Qm.avail_out && (Qm.output = new Uint8Array(am), Qm.next_out = 0, Qm.avail_out = am), (Om === QQ || Om === aQ) && Qm.avail_out <= 6) this.onData(Qm.output.subarray(0, Qm.next_out)), Qm.avail_out = 0;
-         else {
-           if (Xm = Mx.deflate(Qm, Om), Xm === nQ) return Qm.next_out > 0 && this.onData(Qm.output.subarray(0, Qm.next_out)), Xm = Mx.deflateEnd(this.strm), this.onEnd(Xm), this.ended = !0, Xm === OQ;
-           if (0 !== Qm.avail_out) {
-             if (Om > 0 && Qm.next_out > 0) this.onData(Qm.output.subarray(0, Qm.next_out)), Qm.avail_out = 0;
-             else if (0 === Qm.avail_in) break
-           } else this.onData(Qm.output)
-         } return !0
-     }, cQ.prototype.onData = function(mm) {
-       this.chunks.push(mm)
- ... (149 more removed lines; see GitHub link above)
+ 
+     function Kp(UU, pU, aU) {
+       const EU = bp(UU),
+         cU = bp(aU),
+         XU = Tp(UU.position, fp(pU, -1)),
+         dU = [0, 1, 2].reduce(((UU, pU) => Tp(UU, fp(cU[pU], Wp(XU, EU[pU])))), [0, 0, 0]);
+       return {
+         position: Tp(pU, dU),
+         heading: aU.heading,
+         pitch: aU.pitch
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L847-L861` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L661) · [Before (L847-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L847-L861)

```diff
-       return 0 !== om && (Xm[Fm + om] = Vm - Am << 24 | 64 << 16), gm.bits = tm, 0
-     };
-     const {
-       Z_FINISH: tQ,
-       Z_BLOCK: JQ,
-       Z_TREES: AQ,
-       Z_OK: ZQ,
-       Z_STREAM_END: kQ,
-       Z_NEED_DICT: oQ,
-       Z_STREAM_ERROR: SQ,
-       Z_DATA_ERROR: TQ,
-       Z_MEM_ERROR: rQ,
-       Z_BUF_ERROR: dQ,
-       Z_DEFLATED: sQ
-     } = qm, GQ = 12, fQ = 30, hQ = mm => (mm >>> 24 & 255) + (mm >>> 8 & 65280) + ((65280 & mm) << 8) + ((255 & mm) << 24);
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L863-L864` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L663-L664) · [Before (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L863-L864)

```diff
-     function UQ() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function Vp(UU) {
+       return fp(Tp(UU.min, UU.max), .5)
```
