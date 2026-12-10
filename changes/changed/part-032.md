# Changed — Bundle Modifications Report (Part 032 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `32 / 73` (**366** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 031](part-031.md) · [Part 033 →](part-033.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9)

#### 57. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L775-L782` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L577) · [Before (L775-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L775-L782)

```diff
-         return Zs(ss) && null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getPadGlyphIconUrl(ss)) && void 0 !== ws ? ws : null
-       },
-       Ps = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Es.e, ns.h, ns.e],
-       xs = ss => {
-         const ws = Ps.map((ws => us.j.subscribe(ws, ss)));
-         return () => {
-           for (const ss of ws) us.j.unsubscribe(ss)
-         }
+         this.here !== this.drawnHere && (null === (Er = this.drawnCell) || void 0 === Er || Er.removeAttribute(lr), this.drawnCell = xr.querySelector(`[data-district="${this.here}"]`), null === (Br = this.drawnCell) || void 0 === Br || Br.setAttribute(lr, ""), this.drawnHere = th … [truncated]
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L784-L802` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L579-L580) · [Before (L784-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L784-L802)

```diff
-   },
-   11239: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => cs,
-       c: () => ns
-     });
-     let us = null;
-     const ns = function(ss) {
-         const ws = {
-           cycle: ss,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return us = ws, () => {
-           us === ws && (us = null)
-         }
-       },
- ... (3 more removed lines; see GitHub link above)
+       dispose() {
+         this.unbind(), this.reset()
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L804-L841` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L582-L583) · [Before (L804-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L804-L841)

```diff
-   },
-   42516: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => cs,
-       h: () => ns
-     });
-     var us = Gs(418);
-     const ns = (0, us.Jb)([0, 0, -1]),
-       cs = [{
-         name: "S",
-         bearing: (0, us.Jb)([0, 0, 1])
-       }, {
-         name: "E",
-         bearing: (0, us.Jb)([-1, 0, 0])
-       }, {
-         name: "N",
- ... (22 more removed lines; see GitHub link above)
+       setBanner(rr) {
+         null === rr && null === this.banner || (this.banner = rr, Br.l.Un(Lr, rr))
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L844-L853` → after: `L586-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L586-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L586-L598) · [Before (L844-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L844-L853)

```diff
-   },
-   42532: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => us,
-       i: () => cs
-     });
-     const us = 1 / .6,
-       ns = {
-         kind: "smokePuff"
-       };
+     const Fr = {
+         blend: "person-walking",
+         clues: "magnifying-glass",
+         bells: "bells",
+         tree: "tree-christmas",
+         coal: "coins",
+         caught: "eyes",
+         coaled: "user-secret",
+         give: "gift"
+       },
+       ar = ["blend", "clues", "bells", "tree", "coal"],
+       Cr = "secretSantaGiftedTipNext";
+     const Ar = "secretSantaTipChanged";
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L855-L856` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L600-L601) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L855-L856)

```diff
-       constructor(ss, ws, Gs) {
-         this.style = ss, this.capacity = ws, this.half = Gs, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       constructor() {
+         this.shown = null, this.count = 0, this.vx = null, this.hideTimer = null
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L858-L869` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L603-L604) · [Before (L858-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L858-L869)

```diff
-       emit(ss, ws, Gs) {
-         var us;
-         let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (Gs === this.lastFrame) return !1;
-         if (this.lastFrame = Gs, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const cs = null !== (us = this.particles) && void 0 !== us ? us : this.make(ss, ws, Gs);
-         return cs && (cs.moveTo(ws, this.half), cs.emit(ns)), !0
-       }
-       make(ss, ws, Gs) {
-         if (Gs - this.failedFrame < this.retryFrames && Gs >= this.failedFrame) return null;
-         const cs = ss.createParticles(function(ss, ws) {
+       Tn(rr) {
+         this.clearTimers(), this.vx = setTimeout((() => {
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L871-L903` → after: `L606-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L606-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L606-L622) · [Before (L871-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L871-L903)

```diff
-           const [
-             [cs, Es, Ks],
-             [bs, os, Zs]
-           ] = ss.colours, [Us, Ps] = "number" === typeof ss.alpha ? [ss.alpha, ss.alpha] : ss.alpha;
-           return {
-             texture: null !== (Gs = ss.texture) && void 0 !== Gs ? Gs : ss.soft ? ns : "square_particle",
-             capacity: ws,
-             minLifeTime: ss.life[0] / us,
-             maxLifeTime: ss.life[1] / us,
-             minEmitPower: ss.power[0] * us,
-             maxEmitPower: ss.power[1] * us,
-             minSize: ss.size[0],
-             maxSize: ss.size[1],
-             emitRate: 0,
-             gravity: [0, ss.lift * us * us, 0],
-             dir1: [-ss.spread, 1, -ss.spread],
- ... (17 more removed lines; see GitHub link above)
+           this.vx = null;
+           const {
+             tip: or,
+             next: mr
+           } = function(rr, Wr) {
+             if ("caught" === rr || "coaled" === rr) return {
+               tip: rr,
+               next: Wr
+             };
+             const or = Wr % ar.length;
+             return {
+               tip: ar[or],
+               next: or + 1
+             }
+           }(rr, null !== (Wr = Xr.g.getItem(Cr)) && void 0 !== Wr ? Wr : 0);
+           "gifted" === rr && Xr.g.setItem(Cr, mr), this.showNow(or)
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L905-L906` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L624-L625) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L905-L906)

```diff
-       hide() {
-         this.hidden = !0, this.dispose()
+       show(rr) {
+         this.clearTimers(), this.showNow(rr)
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L908-L910` → after: `L627-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L627-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L627-L645) · [Before (L908-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L908-L910)

```diff
-       dispose() {
-         var ss;
-         null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.retryFrames = 0
+       clear() {
+         this.clearTimers(), this.set(null)
+       }
+       showNow(rr) {
+         this.set({
+           tip: rr,
+           id: ++this.count
+         }), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.set(null)
+         }), 6e3)
+       }
+       getShown() {
+         return this.shown
+       }
+       set(rr) {
+         rr !== this.shown && (this.shown = rr, Br.l.Un(Ar, rr))
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L920-L951` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L649-L651) · [Before (L920-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L920-L951)

```diff
-       constructor(ss, ws) {
-         this.api = ss, this.style = ws, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, us.isMobile)() ? ws.touch : ws.d … [truncated]
-         const {
-           half: Gs,
-           low: ns,
-           high: cs
-         } = ws.box;
-         this.boxHalfExtents = [Gs, (cs - ns) / 2, Gs]
-       }
-       onAfterRender(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const Gs = performance.now(),
-           us = 0 === this.lastMs ? 0 : Math.min(Gs - this.lastMs, 250) / 1e3;
-         this.lastMs = Gs;
-         const {
-           half: ns,
- ... (16 more removed lines; see GitHub link above)
+       constructor(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.at = rr, this.minSpanMs = Wr, this.element = null, this.animation = null
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L953-L954` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L653-L654) · [Before (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L953-L954)

```diff
-       isRoofed() {
-         return this.roofed
+       bind(rr, Wr, or) {
+         this.element = rr, this.run(Wr, or)
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L956` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L656) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L956)

```diff
-       dispose() {
+       run(rr) {
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L958-L967` → after: `L658-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L658-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L658-L666) · [Before (L958-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L958-L967)

```diff
-         null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
-       }
-       hasRoof(ss) {
-         let [ws, Gs, us] = ss;
-         const ns = Math.floor(ws),
-           cs = Math.floor(us);
-         let Es = 0;
-         for (let Ks = Math.floor(Gs) + 1; Ks <= Math.floor(Gs) + this.style.box.high; Ks++)
-           if (Es = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ns, Ks, cs)) ? Es + 1 : 0, Es >= this.style.roofThickness) return !0;
-         return !1
+         let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
+         if (null === (Wr = this.animation) || void 0 === Wr || Wr.cancel(), this.animation = null, !this.element || null === rr) return;
+         const mr = Math.max(1, or, this.minSpanMs),
+           xr = mr - or,
+           Vr = rr => Math.max(0, Math.min(1, rr / mr));
+         this.animation = this.element.animate([this.at(Vr(Math.max(0, rr) + xr)), this.at(Vr(xr))], {
+           duration: Math.max(1, rr),
+           fill: "forwards"
+         })
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L979-L993` → after: `L670-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L670-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L670-L673) · [Before (L979-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L979-L993)

```diff
-     function cs(ss, ws, Gs, us) {
-       let [ns, cs, Es] = ss;
-       return [{
-         timeFraction: 0,
-         minColor: [ns, cs, Es, 0]
-       }, {
-         timeFraction: Gs,
-         minColor: [ns, cs, Es, ws]
-       }, {
-         timeFraction: us,
-         minColor: [ns, cs, Es, ws]
-       }, {
-         timeFraction: 1,
-         minColor: [ns, cs, Es, 0]
-       }]
+     function Or() {
+       return new wr((rr => ({
+         opacity: .5 + .5 * rr
+       })), 5e3)
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1072` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L677) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1072)

```diff
-         this.value = null, this.listeners = new Set
+         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1074-L1077` → after: `L679-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L679-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L679-L943) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1074-L1077)

```diff
-       set(ss) {
-         if (ss !== this.value) {
-           this.value = ss;
-           for (const ss of this.listeners) ss()
+       press(rr, Wr, or) {
+         var mr, xr;
+         this.forgetOldRoundTrips(rr);
+         const Vr = rr - this.lastPressAt;
+         if (this.lastPressAt = rr, Vr < this.quietMs() || this.awaitingTimedOut(rr) || "idle" !== this.state || or || rr < this.cooldownUntil || null === Wr) return 0;
+         const Zr = Math.max(0, Wr.awaySpeed) * ((null !== (mr = this.averageRoundTrip) && void 0 !== mr ? mr : 300) / 1e3);
+         return Wr.QS + Zr > 5 ? 0 : (this.state = "predicted", this.predictedAt = rr, 500 + (null !== (xr = this.averageRoundTrip) && void 0 !== xr ? xr : 0))
+       }
+       Tn(rr, Wr, or) {
+         const mr = Wr > 0 || !or,
+           xr = "predicted" === this.state;
+         return or && (this.cooldownUntil = rr + 1e3), mr && xr ? this.learnRoundTrip(rr, rr - this.predictedAt) : mr && this.awaitingTimedOut(rr) && (this.timedOutPressAt = null), Wr > 0 ? (this.state = "confirmed", xr ? null : {
+           kind: "start",
+           ms: Wr
+         }) : "idle" === this.state ? null : (this.state = "idle", {
+           kind: "end",
+ ... (249 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1080-L1082` → after: `L946-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L946-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L946-L1088) · [Before (L1080-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1080-L1082)

```diff
-       claim(ss) {
-         return this.set(ss), () => {
-           this.value === ss && this.set(null)
+       stopRing() {
+         var rr, Wr, or;
+         null === (rr = this.ringAnimation) || void 0 === rr || rr.cancel(), null === (Wr = this.ringEndAnimation) || void 0 === Wr || Wr.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (or = this.ring) || void 0 === or || or.classList.remove(...tr)
+       }
+     }
+ 
+     function vr(rr, Wr) {
+       return 0 === rr || Wr - rr > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Wr : Math.min(rr, Wr)
+     }
+     var Mr = or(1425);
+     const Jr = "secretSantaControlsShown",
+       qr = (0, xr.memo)((function(rr) {
+         let {
+           controller: Wr
+         } = rr;
+         const {
+ ... (127 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1085-L1086` → after: `L1091-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1091-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1091-L1120) · [Before (L1085-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1085-L1086)

```diff
-       get() {
-         return this.value
+       setShown(rr) {
+         rr !== this.shown && (this.shown = rr, document.body.classList.toggle("SecretSantaGiveKeyOn", rr))
+       }
+       OE(rr, Wr) {
+         const {
+           api: or,
+           drawn: mr,
+           eye: xr
+         } = this;
+         return xr[0] = Wr[0], xr[1] = Wr[1] + WW, xr[2] = Wr[2], this.candidates.length = 0, or.forEachEntity((Vr => {
+             if (or.isLocalPlayer(Vr) || !or.isEntityInteractable(Vr) || !or.isEntityDrawn(Vr) || !or.readDrawnPosition(Vr, mr)) return;
+             const Zr = Math.hypot(mr[0] - Wr[0], mr[1] - Wr[1], mr[2] - Wr[2]);
+             if (Zr > 5 || jr(xr, rr.cameraDirection, mr) > 90) return;
+             const dr = this.feet[this.candidates.length] ??= [0, 0, 0];
+             dr[0] = mr[0], dr[1] = mr[1], dr[2] = mr[2], this.candidates.push({
+               id: Vr,
+ ... (14 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1088-L1090` → after: `L1122-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1122-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1122-L1128) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1088-L1090)

```diff
-       subscribe(ss) {
-         return this.listeners.add(ss), () => {
-           this.listeners.delete(ss)
+       canSee(rr, Wr) {
+         const {
+           api: or
+         } = this, mr = Wr[0] - rr[0], xr = Wr[1] + 1.2 - rr[1], Vr = Wr[2] - rr[2], Zr = Math.ceil(Math.hypot(mr, xr, Vr) / .25);
+         for (let dr = 1; dr < Zr; dr++) {
+           const Wr = dr / Zr;
+           if (or.isSolidToPlayerBlockId(or.getBlockId(Math.floor(rr[0] + mr * Wr), Math.floor(rr[1] + xr * Wr), Math.floor(rr[2] + Vr * Wr)))) return !1
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1096-L1099` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1243) · [Before (L1096-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1096-L1099)

```diff
-       const [ws, Gs] = (0, us.useState)((() => ss.get()));
-       return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
-         Gs(ss.get())
-       })))), [ss]), ws
+       return rr && SW[rr] || "snowflake"
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1101-L1114` → after: `L1245-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1245-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1245-L1270) · [Before (L1101-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1101-L1114)

```diff
-   },
-   40616: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Zs,
-       g: () => Ps,
-       i: () => Ms,
-       k: () => os
-     });
-     var us = Gs(22),
-       ns = Gs(3853),
-       cs = Gs(3858),
-       Es = Gs(3861),
-       Ks = Gs(4020),
-       bs = Gs(25);
+     const BW = "SecretSantaDistrictBanner",
+       NW = {
+         animationDuration: "2200ms"
+       },
+       UW = (0, xr.memo)((function(rr) {
+         let {
+           controller: Wr
+         } = rr;
+         const {
+           t: or
+         } = (0, nr.v)(), mr = (0, Er.i)(Lr, Wr.district.getBanner());
+         return mr ? (0, Mr.jsxs)("div", {
+           className: dr()(BW, `District-${mr.key}`),
+           style: NW,
+           children: [(0, Mr.jsx)("span", {
+             className: "SecretSantaDistrictBannerIcon",
+ ... (10 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1116-L1117` → after: `L1272-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1272-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1272-L1285) · [Before (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1116-L1117)

```diff
-     function os(ss, ws) {
-       return (!(0, Es.d)() || 0 === ss && 0 === ws) && (0, cs.A)(ns.l.Joystick, 0, ss, ws, 0)
+     function LW(rr) {
+       let {
+         scarf: Wr,
+         className: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, nr.v)();
+       return (0, Mr.jsxs)("span", {
+         className: dr()("SecretSantaScarf", `Scarf-${Wr}`, or),
+         children: [(0, Mr.jsx)("span", {
+           className: "SecretSantaScarfSwatch"
+         }), mr(`secretSantaHud:scarfName_${Wr}`)]
+       })
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1120-L1126` → after: `L1288-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1288-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1288-L1291) · [Before (L1120-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1120-L1126)

```diff
-       Action1: 1,
-       Action2: 2,
-       Action3: 3,
-       Attack: 4,
-       Use: 5,
-       Interact: 6,
-       Boost: 7
+       santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2 … [truncated]
+       elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIr … [truncated]
+       bobble: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAhiSURBVHic7Z3NbyLnHce/z/AywOKOQX6RnY3Xa4fNhjarKk262kpppV62p16r/gu99FJVzanKIWqUW9VjLr30Rcqtp+6lVTdqV5us0qrakmbdOAY7JDEE+xlgYICZpwdmyDDGhoFhnsH7fC6rNQw8+n2Yhy/ … [truncated]
+       antlers: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA9mSURBVHic7Z1bbBzXecd/Z2b2Tu0sL6Luomj5EtuyIyuNaFu24zoJDAeIgxoOEgF5cF7aoA9N0YfAaVEkRRAU8EtbIH0o2qAFGtRI6xcngC+xYyduZIFB4kvDWKFki16JomiSu+Tscnd2dmfm9GFnyd3lrr … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1130` → after: `L1295-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1295-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1295-L1310) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1130)

```diff
-       return ss.classList.contains("TouchKeyHit") && xs() ? null : ss.firstElementChild
+       let {
+         hat: Wr,
+         className: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, nr.v)();
+       return (0, Mr.jsxs)("span", {
+         className: dr()("SecretSantaHat", `Hat-${Wr}`, or),
+         children: [(0, Mr.jsx)("img", {
+           className: "SecretSantaHatIcon",
+           src: lW[Wr],
+           alt: "",
+           draggable: !1
+         }), mr(`secretSantaHud:hatName_${Wr}`)]
+       })
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1134-L1140` → after: `L1314-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1314-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1314-L1330) · [Before (L1134-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1134-L1140)

```diff
-       return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
-         whole: !xs(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: qs(Us(ss))
-       }
+       let {
+         scarf: Wr,
+         hat: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, nr.v)();
+       return (0, Mr.jsx)(Mr.Fragment, {
+         children: aW(mr("secretSantaHud:lookName", {
+           scarf: pW,
+           hat: KW
+         }), (0, Mr.jsx)(LW, {
+           scarf: Wr
+         }), (0, Mr.jsx)(QW, {
+           hat: or
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1143-L1144` → after: `L1333-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1333-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1333-L1342) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1143-L1144)

```diff
-     function xs() {
-       return document.documentElement.classList.contains(Ks.m)
+     function aW(rr) {
+       for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
+       const Vr = [];
+       return rr.split(pW).forEach(((rr, Wr) => {
+         Wr > 0 && Vr.push(or[0]), rr.split(KW).forEach(((rr, Wr) => {
+           Wr > 0 && Vr.push(or[1]), Vr.push(rr)
+         }))
+       })), Vr.map(((rr, Wr) => (0, Mr.jsx)(xr.Fragment, {
+         children: rr
+       }, Wr)))
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1148-L1151` → after: `L1443-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1443-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1443-L1495) · [Before (L1148-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1148-L1151)

```diff
-       return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
-         width: ss.offsetWidth,
-         height: ss.offsetHeight
-       }
+       let {
+         controller: Wr,
+         nextHintAt: or,
+         note: mr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, nr.v)(), Zr = (0, ZW.i)(or), [dr, Rr] = (0, xr.useState)(null), [gr, Xr] = (0, xr.useState)(null);
+       (0, xr.useLayoutEffect)((() => {
+         if (!dr) return;
+         const rr = () => {
+           const rr = dr.offsetWidth,
+             Wr = dr.offsetHeight;
+           Xr((or => or && or.width === rr && or.height === Wr ? or : {
+             width: rr,
+             height: Wr
+ ... (37 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1154-L1156` → after: `L1498-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1498-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1498-L1516) · [Before (L1154-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1154-L1156)

```diff
-     function ks(ss, ws) {
-       const Gs = ss => Math.min(65535, Math.round(4 * ss));
-       return (Gs(ss) | Gs(ws) << 16) >>> 0
+     function wW(rr) {
+       let {
+         scarf: Wr,
+         hat: or
+       } = rr;
+       return (0, Mr.jsxs)(Mr.Fragment, {
+         children: [(0, Mr.jsx)(LW, {
+           scarf: Wr,
+           className: "SecretSantaClueChip"
+         }), null !== or && (0, Mr.jsxs)(Mr.Fragment, {
+           children: [(0, Mr.jsx)("span", {
+             className: "SecretSantaClueJoin",
+             children: "+"
+           }), (0, Mr.jsx)(QW, {
+             hat: or,
+             className: "SecretSantaClueChip"
+ ... (3 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1160-L1164` → after: `L1520-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1520-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1520-L1537) · [Before (L1160-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1160-L1164)

```diff
-       return {
-         x: ss.left + ss.width / 2,
-         y: ss.top + ss.height / 2,
-         radius: Math.min(ss.width, ss.height) / 2
-       }
+       let {
+         kind: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, nr.v)(), {
+         icon: mr,
+         text: xr
+       } = CW[Wr];
+       return (0, Mr.jsxs)("div", {
+         className: dr()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Wr}`),
+         children: [(0, Mr.jsx)("span", {
+           className: "SecretSantaClueNoteIcon",
+           children: (0, Mr.jsx)(ur.e, {
+             name: mr
+           })
+ ... (2 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1166-L1208` → after: `L1539-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1539-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1539-L1543) · [Before (L1166-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1166-L1208)

```diff
-     const Ms = new class {
-       constructor(ss) {
-         this.write = ss, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
-       }
-       set(ss, ws) {
-         let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         ws ? this.elements.set(ss, {
-           element: ws,
-           hidden: Gs
-         }) : this.elements.delete(ss), this.measureOne(ss)
-       }
-       measure() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           left: this.canvasLeft,
-           top: this.canvasTop
-         };
- ... (27 more removed lines; see GitHub link above)
+     const kW = "SecretSantaTip",
+       hW = (0, xr.memo)((function(rr) {
+         let {
+           controller: Wr
+         } = rr;
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1210-L1230` → after: `L1545-L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1545-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1545-L2864) · [Before (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1210-L1230)

```diff
-           rect: Gs,
-           element: us
-         } = ws, cs = Qs(Gs);
-         this.write(ns.l.TouchZone, ss, cs.x - this.canvasLeft, cs.y - this.canvasTop, ks(Gs.width, Gs.height));
-         const Es = qs(Us(us));
-         this.write(ns.l.TouchZone, 256 | ss, 0, 0, Es ? ks(Es.width, Es.height) : 0)
-       }
-       shown(ss) {
-         const ws = this.elements.get(ss),
-           Gs = us.e.get("worldPanelHud");
-         if (!ws || ws.hidden || "none" === Gs) return null;
-         const ns = ws.element.getBoundingClientRect();
-         return ns.width <= 0 || ns.height <= 0 ? null : {
-           rect: ns,
-           element: ws.element
-         }
- ... (5 more removed lines; see GitHub link above)
+           t: or
+         } = (0, nr.v)(), mr = (0, Er.i)(Ar, Wr.tips.getShown());
+         return mr ? (0, Mr.jsxs)("div", {
+           className: kW,
+           style: {
+             animationDuration: "6000ms"
+           },
+           children: [(0, Mr.jsx)("span", {
+             className: "SecretSantaTipIcon",
+             children: (0, Mr.jsx)(ur.e, {
+               name: Fr[mr.tip]
+             })
+           }), (0, Mr.jsxs)("span", {
+             className: "SecretSantaTipText",
+             children: [(0, Mr.jsxs)("span", {
+               className: "SecretSantaTipTitle",
+ ... (1304 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (126 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1-L2)

```diff
- export const id = 31;
- export const ids = [31];
+ export const id = 32;
+ export const ids = [32];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L4-L518` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4) · [Before (L4-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4-L518)

```diff
-   40631: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Qs,
-       h: () => ls,
-       k: () => xs,
-       m: () => ms,
-       o: () => Ps,
-       p: () => Cs,
-       r: () => Ms
-     });
-     var us = Gs(37308),
-       ns = Gs(3925),
-       cs = Gs(3932),
-       Es = Gs(11239),
-       Ks = Gs(1730),
-       bs = Gs(40146),
- ... (499 more removed lines; see GitHub link above)
+   64549: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L522` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L8) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L522)

```diff
-     var us = Gs(67);
+     var mr = or(68);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L528-L532` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L14-L18) · [Before (L528-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L528-L532)

```diff
-     var Es = Gs(3925),
-       Ks = Gs(43605),
-       bs = Gs(43602),
-       os = Gs(43321),
-       Zs = Gs(1294),
+     var Zr = or(3976),
+       dr = or(64293),
+       Rr = or(64287),
+       gr = or(63940),
+       Xr = or(1247),
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L534-L539` → after: `L20-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L20-L25) · [Before (L534-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L534-L539)

```diff
-       Ps = Gs(1656),
-       xs = Gs(40655),
-       qs = Gs(1389),
-       ks = Gs(43325),
-       Qs = Gs(43329),
-       Ms = Gs(418);
+       Sr = or(1644),
+       Er = or(40518),
+       Br = or(1329),
+       Nr = or(63952),
+       Ur = or(63960),
+       zr = or(423);
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L544` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L30) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L544)

```diff
-       return "tdm" === ws && Ds(ss) ? cs[ss] : null !== (Gs = (0, Ms.yb)(ss)) && void 0 !== Gs ? Gs : "#ffffff"
+       return "tdm" === Wr && Qr(rr) ? Vr[rr] : null !== (or = (0, zr.wb)(rr)) && void 0 !== or ? or : "#ffffff"
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L553-L554` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L39-L40) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L553-L554)

```diff
-         Red: `${ls}teamRed`,
-         Blue: `${ls}teamBlue`
+         Red: `${Dr}teamRed`,
+         Blue: `${Dr}teamBlue`
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L557-L559` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L43-L45) · [Before (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L557-L559)

```diff
-         diamonds: `${ls}mutation_diamonds`,
-         explosives: `${ls}mutation_explosives`,
-         gungame: `${ls}mutation_gungame`
+         diamonds: `${Dr}mutation_diamonds`,
+         explosives: `${Dr}mutation_explosives`,
+         gungame: `${Dr}mutation_gungame`
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L575-L576` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L61-L62) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L575-L576)

```diff
-     var zs = Gs(43337),
-       Os = Gs(1481);
+     var Cr = or(63969),
+       Ar = or(1425);
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L579-L581` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L65-L67) · [Before (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L579-L581)

```diff
-         streak: `${ls}scoreIs_streak`,
-         diamonds: `${ls}scoreIs_diamonds`,
-         kills: `${ls}scoreIs_kills`
+         streak: `${Dr}scoreIs_streak`,
+         diamonds: `${Dr}scoreIs_diamonds`,
+         kills: `${Dr}scoreIs_kills`
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L592-L593` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L78-L79) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L592-L593)

```diff
-       } = (0, qs.B)(), cs = (0, zs.c)(Gs, "leaderboard"), Es = (0, zs.c)(Gs, "hud"), [, Ks = "lobby", , bs = "normal", , , os = "", , , Zs = null] = null !== (ws = Es.wire) && void 0 !== ws ? ws : [], Ms = (0, xs.k)("match" === Ks ? Es.endsAt : 0), Cs = (0, Qs.j)(), ms = "tdm" == … [truncated]
-       return (0, Os.jsxs)(ks.j, {
+       } = (0, Br.v)(), Vr = (0, Cr.h)(or, "leaderboard"), Zr = (0, Cr.h)(or, "hud"), [, dr = "lobby", , Rr = "normal", , , gr = "", , , Xr = null] = null !== (Wr = Zr.wire) && void 0 !== Wr ? Wr : [], zr = (0, Er.i)("match" === dr ? Zr.endsAt : 0), pr = (0, Ur.k)(), Kr = "tdm" == … [truncated]
+       return (0, Ar.jsxs)(Nr.f, {
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L595` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L81) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L595)

```diff
-         title: ns(ms ? `${ls}teamDeathmatch` : `${ls}freeForAll`),
+         title: xr(Kr ? `${Dr}teamDeathmatch` : `${Dr}freeForAll`),
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L612` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L98) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L612)

```diff
-             children: ns(`${ls}kdLegend`)
+             children: xr(`${Dr}kdLegend`)
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L625` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L111) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L625)

```diff
-           title: ns(`${ls}players`),
+           title: xr(`${Dr}players`),
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L642` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L128) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L642)

```diff
-       } = (0, qs.B)(), Es = (0, Qs.p)(), Ks = [{
+       } = (0, Br.v)(), Zr = (0, Ur.p)(), dr = [{
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L649` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L135) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L649)

```diff
-               children: [" \xb7 ", cs(`${ls}you`)]
+               children: [" \xb7 ", Vr(`${Dr}you`)]
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L658-L659` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L144-L145) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L658-L659)

```diff
-           title: cs(`${ls}kills`),
-           children: cs(`${ls}killsShort`)
+           title: Vr(`${Dr}kills`),
+           children: Vr(`${Dr}killsShort`)
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L664-L665` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L150-L151) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L664-L665)

```diff
-           title: cs(`${ls}deaths`),
-           children: cs(`${ls}deathsShort`)
+           title: Vr(`${Dr}deaths`),
+           children: Vr(`${Dr}deathsShort`)
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L669` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L155) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L669)

```diff
-         header: cs(`${ls}score`)
+         header: Vr(`${Dr}score`)
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L671` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L157) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L671)

```diff
-       return (0, Os.jsx)(ks.g, {
+       return (0, Ar.jsx)(Nr.e, {
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L678` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L164) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L678)

```diff
-           return (0, Os.jsx)(ks.c, {
+           return (0, Ar.jsx)(Nr.d, {
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L685` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L171) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L685)

```diff
-               className: Us()("ShootingBoardPlace", `Place${xs}`),
+               className: nr()("ShootingBoardPlace", `Place${Er}`),
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L693` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L179) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L693)

```diff
-     var Ts = Gs(43345);
+     var hr = or(63976);
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L696` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L182) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L696)

```diff
-       return `shooting:${ss}`
+       return `shooting:${rr}`
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L698` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L184) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L698)

```diff
-     class Ss extends zs.b {
+     class br extends Cr.e {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L725` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L211) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L725)

```diff
-           case ns: {
+           case xr: {
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L729` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L215) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L729)

```diff
-               startsAt: "lobby" === ss[0] ? (0, Ts.c)(ss[2], this.get("lobby").startsAt) : 0
+               startsAt: "lobby" === rr[0] ? (0, hr.d)(rr[2], this.get("lobby").startsAt) : 0
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L755-L756` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L241-L242) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L755-L756)

```diff
-           endsAt: (0, Ts.c)(ss[4], us ? Gs.endsAt : 0),
-           spawnProtectionEndsAt: 0 === ss[13] ? 0 : (0, Ts.c)(ss[13], Gs.spawnProtectionEndsAt)
+           endsAt: (0, hr.d)(rr[4], mr ? or.endsAt : 0),
+           spawnProtectionEndsAt: 0 === rr[13] ? 0 : (0, hr.d)(rr[13], or.spawnProtectionEndsAt)
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L772-L774` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L258-L260) · [Before (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L772-L774)

```diff
-     var ts = Gs(43354),
-       Rs = Gs(43357),
-       Ws = Gs(43359);
+     var Gr = or(63983),
+       tr = or(63986),
+       er = or(63993);
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L785` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L271) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L785)

```diff
-       } = (0, qs.B)(), Es = (0, zs.c)(Gs, "lobby");
+       } = (0, Br.v)(), Zr = (0, Cr.h)(or, "lobby");
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L788` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L274) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L788)

```diff
-       return (0, Os.jsx)(ts.e, {
+       return (0, Ar.jsx)(Gr.c, {
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L796` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L282) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L796)

```diff
-           myVoteWeight: null !== (ws = Ks[10]) && void 0 !== ws ? ws : 1,
+           myVoteWeight: null !== (Wr = dr[10]) && void 0 !== Wr ? Wr : 1,
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L812-L813` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L298-L299) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L812-L813)

```diff
-       } = (0, qs.B)(), [, cs, , Es, Ks, bs, os, Zs, Us] = ws;
-       return (0, Os.jsxs)(Rs.j, {
+       } = (0, Br.v)(), [, Vr, , Zr, dr, Rr, gr, Xr, nr] = Wr;
+       return (0, Ar.jsxs)(tr.g, {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L817` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L303) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L817)

```diff
-           children: [(0, Os.jsx)(Rs.c, {
+           children: [(0, Ar.jsx)(tr.d, {
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L823` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L309) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L823)

```diff
-           }), (0, Os.jsx)(Rs.n, {
+           }), (0, Ar.jsx)(tr.j, {
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L825` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L311) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L825)

```diff
-           }), (0, Os.jsx)(Rs.c, {
+           }), (0, Ar.jsx)(tr.d, {
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L832` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L318) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L832)

```diff
-         }), "ffa" === us && (0, Os.jsx)(Rs.g, {
+         }), "ffa" === mr && (0, Ar.jsx)(tr.f, {
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L838-L843` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L324-L329) · [Before (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L838-L843)

```diff
-     var ps = Gs(22),
-       vs = Gs(1730),
-       Ys = Gs(40445),
-       as = Gs(37527),
-       fs = Gs(2437),
-       Ns = Gs(43361);
+     var Mr = or(20),
+       Jr = or(1725),
+       qr = or(40308),
+       Hr = or(37595),
+       ur = or(2439),
+       Tr = or(64002);
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L852` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L338) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L852)

```diff
-       } = (0, qs.B)(), {
+       } = (0, Br.v)(), {
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L854` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L340) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L854)

```diff
-       } = (0, ps.t)(["isTouchScreen"]), [Ks, bs] = (0, us.useState)(null), [os, Zs] = (0, us.useState)(null), {
+       } = (0, Mr.s)(["isTouchScreen"]), [dr, Rr] = (0, mr.useState)(null), [gr, Xr] = (0, mr.useState)(null), {
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L856-L857` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L342-L343) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L856-L857)

```diff
-       } = (0, as.q)(os, Ks, Es);
-       (0, Ns.e)(Ks, Us);
+       } = (0, Hr.G)(gr, dr, Zr);
+       (0, Tr.b)(dr, nr);
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L875` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L361) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L875)

```diff
-             target: "diamonds" === xs ? ks : 0,
+             target: "diamonds" === Er ? Nr : 0,
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L909` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L395) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L909)

```diff
-               children: (0, Os.jsx)(fs.e, {
+               children: (0, Ar.jsx)(ur.b, {
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L920` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L406) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L920)

```diff
-             children: (0, Os.jsx)(fs.e, {
+             children: (0, Ar.jsx)(ur.b, {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L943` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L429) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L943)

```diff
-       const us = (0, xs.k)(ws);
+       const mr = (0, Er.i)(Wr);
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L961` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L447) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L961)

```diff
-       } = (0, qs.B)(), Gs = ws => ss.leaderboard.filter((ss => ss[2] === ws)), us = {
+       } = (0, Br.v)(), or = Wr => rr.leaderboard.filter((rr => rr[2] === Wr)), mr = {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L972` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L458) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L972)

```diff
-         className: Us()("CubeWarfareSide", us, `Team-${Gs.team}`, {
+         className: nr()("CubeWarfareSide", mr, `Team-${or.team}`, {
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L987` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L473) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L987)

```diff
-               children: (0, Os.jsx)(Qs.c, {
+               children: (0, Ar.jsx)(Ur.e, {
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1018` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L504) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1018)

```diff
-       } = (0, qs.B)(), us = (0, Qs.p)(), ns = null !== (ws = ss.second) && void 0 !== ws ? ws : ss.spectating || ss.playerCount > 1 ? ss.leader : null;
+       } = (0, Br.v)(), mr = (0, Ur.p)(), xr = null !== (Wr = rr.second) && void 0 !== Wr ? Wr : rr.spectating || rr.playerCount > 1 ? rr.leader : null;
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1023` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L509) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1023)

```diff
-             "--team": (0, Ms.yb)(ss.myTeam)
+             "--team": (0, zr.wb)(rr.myTeam)
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1082` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L568) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1082)

```diff
-             transform: `scaleX(${Math.min(1,ws/Gs)})`
+             transform: `scaleX(${Math.min(1,Wr/or)})`
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1087` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L573) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1087)

```diff
-     var ww = Gs(40631);
+     var jr = or(40486);
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1094` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L580) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1094)

```diff
-       } = (0, ps.t)(["isTouchScreen"]);
+       } = (0, Mr.s)(["isTouchScreen"]);
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1101` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L587) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1101)

```diff
-       }) : (0, Os.jsx)(ww.h, {
+       }) : (0, Ar.jsx)(jr.d, {
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1116` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L602) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1116)

```diff
-       } = (0, qs.B)(), ns = ws[11], cs = ws[12], Es = cs.findIndex((ss => {
+       } = (0, Br.v)(), xr = Wr[11], Vr = Wr[12], Zr = Vr.findIndex((rr => {
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1143` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L629) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1143)

```diff
-                   transform: `scaleY(${Qs})`
+                   transform: `scaleY(${Ur})`
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1169` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L655) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1169)

```diff
-     var nw = Gs(43371);
+     var oW = or(64018);
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1176` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L662) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1176)

```diff
-       const Gs = ow((0, zs.c)(ws, "kill"), 2500),
+       const or = RW((0, Cr.h)(Wr, "kill"), 2500),
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1190` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L676) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1190)

```diff
-       const Gs = ow((0, zs.c)(ws, "tier"), 3500);
+       const or = RW((0, Cr.h)(Wr, "tier"), 3500);
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1207` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L693) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1207)

```diff
-       } = (0, qs.B)(), Es = Ew[Math.min(us, Ew.length - 1)];
+       } = (0, Br.v)(), Zr = mW[Math.min(mr, mW.length - 1)];
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1226` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L712) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1226)

```diff
-             children: [`+${ns}`, (0, Os.jsx)(Ps.e, {
+             children: [`+${xr}`, (0, Ar.jsx)(Sr.e, {
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1248` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L734) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1248)

```diff
-       } = (0, qs.B)();
+       } = (0, Br.v)();
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1273` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L759) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1273)

```diff
-       return (0, nw.d)(ss ? ss.at + ws : 0), ss && performance.now() - ss.at < ws ? ss : null
+       return (0, oW.e)(rr ? rr.at + Wr : 0), rr && performance.now() - rr.at < Wr ? rr : null
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1275` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L761) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1275)

```diff
-     var Zw = Gs(3882);
+     var gW = or(3951);
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1279` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L765) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1279)

```diff
-       const Gs = null === (ss = (0, Zw.i)("currencyAmounts")) || void 0 === ss || null === (ws = ss.gold) || void 0 === ws ? void 0 : ws.amount,
+       const or = null === (rr = (0, gW.n)("currencyAmounts")) || void 0 === rr || null === (Wr = rr.gold) || void 0 === Wr ? void 0 : Wr.amount,
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1284` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L770) · [Before (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1284)

```diff
-       }), [Gs]), void 0 === Gs ? null : (0, Os.jsx)(ww.h, {
+       }), [or]), void 0 === or ? null : (0, Ar.jsx)(jr.d, {
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1311` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L797) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1311)

```diff
-       return (0, nw.d)(ws), ws <= performance.now() ? null : (0, Os.jsx)("div", {
+       return (0, oW.e)(Wr), Wr <= performance.now() ? null : (0, Ar.jsx)("div", {
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1322-L1323` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L808-L809) · [Before (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1322-L1323)

```diff
-       } = (0, qs.B)(), [ns] = (0, us.useState)((() => Math.max(0, ws - performance.now())));
-       return (0, nw.d)(ws), ws <= performance.now() ? null : (0, Os.jsxs)("div", {
+       } = (0, Br.v)(), [xr] = (0, mr.useState)((() => Math.max(0, Wr - performance.now())));
+       return (0, oW.e)(Wr), Wr <= performance.now() ? null : (0, Ar.jsxs)("div", {
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1336` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L822) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1336)

```diff
-             "--cubeWarfareDrainMs": `${ns}ms`
+             "--cubeWarfareDrainMs": `${xr}ms`
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1341-L1342` → after: `L827-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L827-L828) · [Before (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1341-L1342)

```diff
-     var kw = Gs(43364),
-       Qw = Gs(2280);
+     var BW = or(64015),
+       NW = or(2289);
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1361` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L847) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1361)

```diff
-       } = (0, qs.B)(), Es = function(ss, ws, Gs) {
+       } = (0, Br.v)(), Zr = function(rr, Wr, or) {
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1363` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L849) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1363)

```diff
-         return (0, vs.i)("middleScreenBarInitiate", (ss => {
+         return (0, Jr.e)("middleScreenBarInitiate", (rr => {
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1371` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L857) · [Before (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1371)

```diff
-         })), (0, vs.i)("middleScreenBarRemove", (() => {
+         })), (0, Jr.e)("middleScreenBarRemove", (() => {
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1388` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L874) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1388)

```diff
-       return (0, Os.jsx)(ww.h, {
+       return (0, Ar.jsx)(jr.d, {
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1401` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L887) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1401)

```diff
-               children: `/ ${ns}`
+               children: `/ ${xr}`
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1408` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L894) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1408)

```diff
-                 "--cubeWarfareReloadMs": `${Es.ms}ms`
+                 "--cubeWarfareReloadMs": `${Zr.ms}ms`
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1413` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L899) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1413)

```diff
-             children: (0, Os.jsx)(fs.e, {
+             children: (0, Ar.jsx)(ur.b, {
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1418` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L904) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1418)

```diff
-           }), Ks && null === Es && (0, Os.jsx)(Qw.c, {
+           }), dr && null === Zr && (0, Ar.jsx)(NW.e, {
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1431-L1433` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L917-L919) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1431-L1433)

```diff
-       const Gs = (0, zs.c)(ws, "hud"),
-         ns = (0, zs.c)(ws, "leaderboard"),
-         cs = (0, Qs.n)();
+       const or = (0, Cr.h)(Wr, "hud"),
+         xr = (0, Cr.h)(Wr, "leaderboard"),
+         Vr = (0, Ur.o)();
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1436` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L922) · [Before (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1436)

```diff
-           const ws = (0, Ys.p)({
+           const Wr = (0, qr.w)({
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1449` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L935) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1449)

```diff
-               streakLabel: ss => `\xd7${ss}`
+               streakLabel: rr => `\xd7${rr}`
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1451` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L937) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1451)

```diff
-             Gs = (0, Ys.m)(Mw);
+             or = (0, qr.s)(UW);
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1486` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L972) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1486)

```diff
-       } = (0, ps.t)(["isTouchScreen"]), ns = (0, vs.k)("aimingOverlay", "none"), cs = (0, Os.jsx)(Pw, {
+       } = (0, Mr.s)(["isTouchScreen"]), xr = (0, Jr.i)("aimingOverlay", "none"), Vr = (0, Ar.jsx)(nW, {
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1510-L1511` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L996-L997) · [Before (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1510-L1511)

```diff
-     var gw = Gs(43386),
-       rw = Gs(405),
+     var KW = or(64033),
+       LW = or(412),
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1513-L1514` → after: `L999-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L999-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L999-L1000) · [Before (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1513-L1514)

```diff
-       yw = Gs(43393),
-       Fw = Gs(43377);
+       QW = or(64040),
+       FW = or(64027);
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1525` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1011) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1525)

```diff
-       } = (0, qs.B)(), Es = (0, zs.c)(Gs, "death"), Ks = (0, zs.c)(Gs, "leaderboard"), bs = (0, Qs.p)(), os = (0, Fw.e)(Es, ns.alive), [, Zs, Us, xs, ks, Ms, ms, gs, rs] = null !== os && void 0 !== os ? os : [], Ds = "player" === Zs && "" !== Us, ys = null === (ws = Ks.find((ss = … [truncated]
+       } = (0, Br.v)(), Zr = (0, Cr.h)(or, "death"), dr = (0, Cr.h)(or, "leaderboard"), Rr = (0, Ur.p)(), gr = (0, FW.g)(Zr, xr.alive), [, Xr, nr, Er, Nr, zr, Kr, Lr, lr] = null !== gr && void 0 !== gr ? gr : [], Qr = "player" === Xr && "" !== nr, Fr = null === (Wr = dr.find((rr = … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1532-L1534` → after: `L1018-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1018-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1018-L1020) · [Before (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1532-L1534)

```diff
-           killerId: Ds && null !== Us && void 0 !== Us ? Us : null,
-           eyebrow: Ds && cs(`${ls}killedBy`),
-           title: Ds ? bs(null !== xs && void 0 !== xs ? xs : "") : cs(Ow(Zs)),
+           killerId: Qr && null !== nr && void 0 !== nr ? nr : null,
+           eyebrow: Qr && Vr(`${Dr}killedBy`),
+           title: Qr ? Rr(null !== Er && void 0 !== Er ? Er : "") : Vr(CW(Xr)),
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1538` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1024) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1538)

```diff
-               children: (0, Os.jsx)(fs.e, {
+               children: (0, Ar.jsx)(ur.b, {
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1549` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1035) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1549)

```diff
-               }), " ", cs(`${ls}headshot`)]
+               }), " ", Vr(`${Dr}headshot`)]
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1555` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1041) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1555)

```diff
-           children: [(0, Os.jsx)(Qs.i, {
+           children: [(0, Ar.jsx)(Ur.j, {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1557-L1558` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1043-L1044) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1557-L1558)

```diff
-             label: cs(`${ls}killsThisLife`)
-           }), (0, Os.jsx)(Qs.i, {
+             label: Vr(`${Dr}killsThisLife`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1563-L1564` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1049-L1050) · [Before (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1563-L1564)

```diff
-             label: cs(`${ls}streakPoints`)
-           }), (0, Os.jsx)(Qs.i, {
+             label: Vr(`${Dr}streakPoints`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1568-L1569` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1054-L1055) · [Before (L1568-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1568-L1569)

```diff
-             value: `+${rs}`,
-             label: cs(`${ls}goldEarned`),
+             value: `+${lr}`,
+             label: Vr(`${Dr}goldEarned`),
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1574` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1060) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1574)

```diff
-           children: [(0, Os.jsx)(Dw.h, {
+           children: [(0, Ar.jsx)(lW.e, {
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1577-L1578` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1063-L1064) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1577-L1578)

```diff
-               ps.e.set({
-                 openEverythingMenuName: rw.u.SHOP
+               Mr.d.set({
+                 openEverythingMenuName: LW.o.SHOP
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1584` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1070) · [Before (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1584)

```diff
-               children: [cs(`${ls}changeLoadout`), (0, Os.jsx)(Qw.c, {
+               children: [Vr(`${Dr}changeLoadout`), (0, Ar.jsx)(NW.e, {
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1600` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1086) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1600)

```diff
-           return `${ls}diedSelf`;
+           return `${Dr}diedSelf`;
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1602` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1088) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1602)

```diff
-           return `${ls}diedVoid`;
+           return `${Dr}diedVoid`;
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1607` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1093) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1607)

```diff
-     var Iw = Gs(2365);
+     var AW = or(2376);
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1609-L1610` → after: `L1095-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1095-L1096) · [Before (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1609-L1610)

```diff
-       Bw = [`${ls}place1`, `${ls}place2`, `${ls}place3`],
-       Hw = [`${ls}place1Short`, `${ls}place2Short`, `${ls}place3Short`],
+       wW = [`${Dr}place1`, `${Dr}place2`, `${Dr}place3`],
+       OW = [`${Dr}place1Short`, `${Dr}place2Short`, `${Dr}place3Short`],
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1612-L1614` → after: `L1098-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1098-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1098-L1100) · [Before (L1612-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1612-L1614)

```diff
-         streak: `${ls}reasonTimeUp_streak`,
-         diamonds: `${ls}reasonTimeUp_diamonds`,
-         kills: `${ls}reasonTimeUp_kills`
+         streak: `${Dr}reasonTimeUp_streak`,
+         diamonds: `${Dr}reasonTimeUp_diamonds`,
+         kills: `${Dr}reasonTimeUp_kills`
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1618-L1619` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1104-L1105) · [Before (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1618-L1619)

```diff
-         diamonds: `${ls}reasonTarget_diamonds`,
-         kills: `${ls}reasonTarget_kills`
+         diamonds: `${Dr}reasonTarget_diamonds`,
+         kills: `${Dr}reasonTarget_kills`
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1626-L1630` → after: `L1112-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1112-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1112-L1116) · [Before (L1626-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1626-L1630)

```diff
-       const Gs = (0, zs.c)(ws, "roundEnd"),
-         us = (0, zs.c)(ws, "hud").wire,
-         ns = (0, Iw.f)("localPlayerAlive"),
-         cs = (0, xs.k)(Gs.lobbyAt),
-         Es = (0, Qs.n)();
+       const or = (0, Cr.h)(Wr, "roundEnd"),
+         mr = (0, Cr.h)(Wr, "hud").wire,
+         xr = (0, AW.j)("localPlayerAlive"),
+         Vr = (0, Er.i)(or.lobbyAt),
+         Zr = (0, Ur.o)();
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1647` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1133) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1647)

```diff
-       } = (0, qs.B)(), [Ks] = (0, us.useState)((() => Math.max(0, ns - performance.now()))), bs = (0, Qs.p)(), [, os, Zs, xs, , ks, Ms, Cs, rs, Ds, , ys, zs, Is, es, Bs, Hs, Ts] = ws, [, , hs, Ss, , ts, Rs, Ws] = Gs, Vs = "tdm" === hs, Ls = ss => ss === Rs ? Es(`${ls}teamYours`,  … [truncated]
+       } = (0, Br.v)(), [dr] = (0, mr.useState)((() => Math.max(0, xr - performance.now()))), Rr = (0, Ur.p)(), [, gr, Xr, Er, , Nr, zr, pr, lr, Qr, , Fr, Cr, fr, wr, Or, kr, hr] = Wr, [, , cr, br, , Gr, tr, er] = or, Ir = "tdm" === cr, vr = rr => rr === tr ? Zr(`${Dr}teamYours`,  … [truncated]
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1653-L1654` → after: `L1139-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1139-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1139-L1140) · [Before (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1653-L1654)

```diff
-           "--lobbyMs": `${Ts}ms`,
-           "--lobbyElapsedMs": `${Math.max(0,Ts-Ks)}ms`
+           "--lobbyMs": `${hr}ms`,
+           "--lobbyElapsedMs": `${Math.max(0,hr-dr)}ms`
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1656` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1142) · [Before (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1656)

```diff
-         children: [(0, Os.jsx)(Qs.g, {
+         children: [(0, Ar.jsx)(Ur.h, {
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1680` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1166) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1680)

```diff
-               children: "win" === os ? Es(`${ls}youWonWith`) : Es(`${ls}playerWonWith`, {
+               children: "win" === gr ? Zr(`${Dr}youWonWith`) : Zr(`${Dr}playerWonWith`, {
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1701` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1187) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1701)

```diff
-           children: [(0, Os.jsx)(Qs.i, {
+           children: [(0, Ar.jsx)(Ur.j, {
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1703-L1704` → after: `L1189-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1189-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1189-L1190) · [Before (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1703-L1704)

```diff
-             label: Es(`${ls}kills`)
-           }), (0, Os.jsx)(Qs.i, {
+             label: Zr(`${Dr}kills`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1706-L1707` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1192-L1193) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1706-L1707)

```diff
-             label: Es(`${ls}deaths`)
-           }), (0, Os.jsx)(Qs.i, {
+             label: Zr(`${Dr}deaths`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1712-L1713` → after: `L1198-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1198-L1199) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1712-L1713)

```diff
-             label: Es(`${ls}bestStreak`)
-           }), (0, Os.jsx)(Qs.i, {
+             label: Zr(`${Dr}bestStreak`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1717-L1718` → after: `L1203-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1203-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1203-L1204) · [Before (L1717-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1717-L1718)

```diff
-             value: `+${Hs}`,
-             label: Es(`${ls}goldEarned`),
+             value: `+${kr}`,
+             label: Zr(`${Dr}goldEarned`),
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1724` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1210) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1724)

```diff
-             children: Es(`${ls}backToLobby`, {
+             children: Zr(`${Dr}backToLobby`, {
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1737` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1223) · [Before (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1737)

```diff
-       return us && Gs ? ss(`${ls}teamWins`, {
+       return mr && or ? rr(`${Dr}teamWins`, {
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1739` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1225) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1739)

```diff
-       }) : us ? "" === bs ? ss(`${ls}matchOver`) : ss(`${ls}playerWins`, {
+       }) : mr ? "" === Rr ? rr(`${Dr}matchOver`) : rr(`${Dr}playerWins`, {
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1741` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1227) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1741)

```diff
-       }) : "win" === cs ? ss(`${ls}victory`) : Gs || 0 === Es ? ss(`${ls}defeat`) : Es <= Bw.length ? ss(Bw[Es - 1]) : ss(`${ls}placeNth`, {
+       }) : "win" === Vr ? rr(`${Dr}victory`) : or || 0 === Zr ? rr(`${Dr}defeat`) : Zr <= wW.length ? rr(wW[Zr - 1]) : rr(`${Dr}placeNth`, {
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1754` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1240) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1754)

```diff
-           }) : ss(`${ls}reasonTarget`)
+           }) : rr(`${Dr}reasonTarget`)
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1757` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1243) · [Before (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1757)

```diff
-           return ss(Gs ? `${ls}reasonLastTeam` : `${ls}reasonLastPlayer`)
+           return rr(or ? `${Dr}reasonLastTeam` : `${Dr}reasonLastPlayer`)
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1770` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1256) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1770)

```diff
-       } = (0, qs.B)(), Es = (0, Qs.p)(), [Ks, bs, os, Zs, xs] = ws, ks = (0, Qs.j)();
+       } = (0, Br.v)(), Zr = (0, Ur.p)(), [dr, Rr, gr, Xr, Er] = Wr, Nr = (0, Ur.k)();
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1772` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1258) · [Before (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1772)

```diff
-         className: Us()("ShootingPodiumCard", `Place${Gs+1}`, {
+         className: nr()("ShootingPodiumCard", `Place${or+1}`, {
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1785` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1271) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1785)

```diff
-           children: (0, Os.jsx)(Qs.c, {
+           children: (0, Ar.jsx)(Ur.e, {
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1790` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1276) · [Before (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1790)

```diff
-           children: [cs(Hw[Gs]), us && ` \xb7 ${cs(`${ls}mvp`)}`]
+           children: [Vr(OW[or]), mr && ` \xb7 ${Vr(`${Dr}mvp`)}`]
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1796` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1282) · [Before (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1796)

```diff
-           children: cs(`${ls}podiumStats`, {
+           children: Vr(`${Dr}podiumStats`, {
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1810-L1811` → after: `L1296-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1296-L1297) · [Before (L1810-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1810-L1811)

```diff
-       const Ks = "lobby" !== (null !== (ws = null === (Gs = (0, zs.c)(ns, "hud").wire) || void 0 === Gs ? void 0 : Gs[1]) && void 0 !== ws ? ws : "lobby");
-       return (0, gw.c)(Ks), (0, us.useEffect)((() => (0, Es.V)((ss => (0, Os.jsx)(zw, {
+       const dr = "lobby" !== (null !== (Wr = null === (or = (0, Cr.h)(xr, "hud").wire) || void 0 === or ? void 0 : or[1]) && void 0 !== Wr ? Wr : "lobby");
+       return (0, KW.d)(dr), (0, mr.useEffect)((() => (0, Zr.O)((rr => (0, Ar.jsx)(aW, {
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1844` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1330) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1844)

```diff
-             document.body.classList.add(vw), document.body.classList.toggle(Yw, "ffa" === Ps), qs = new bs.d(ss, Zs), ks = (0, os.e)(ss), xs = (0, Es.Z)((0, us.createElement)(us.Fragment, null, (0, us.createElement)(Ks.e, {
+             document.body.classList.add(MW), document.body.classList.toggle(JW, "ffa" === Sr), Br = new Rr.d(rr, Xr), Nr = (0, gr.e)(rr), Er = (0, Zr.P)((0, mr.createElement)(mr.Fragment, null, (0, mr.createElement)(dr.e, {
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1866` → after: `L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1352) · [Before (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1866)

```diff
-             if (Us.Wo(ss, ws), ss === ns) {
+             if (nr.Tn(rr, Wr), rr === xr) {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L1-L2)

```diff
- export const id = 32;
- export const ids = [32];
+ export const id = 33;
+ export const ids = [33];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4)

```diff
-   43808: (ss, ws, Gs) => {
+   64551: (rr, Wr, or) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (100 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1-L2)

```diff
- export const id = 33;
- export const ids = [33];
+ export const id = 34;
+ export const ids = [34, 67];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4)

```diff
-   7107: (ss, ws, Gs) => {
+   64555: (rr, Wr, or) => {
+     var mr = {
+       "./combat_1.png": 64563,
+       "./dungeon_crumbling_crypt.png": 64565,
+       "./dungeon_frozen_hollow.png": 64574,
+       "./dungeon_wildwood_grove.png": 64582,
+       "./dungeons.png": 64591,
+       "./farming_1.png": 64594,
+       "./fishing_1.png": 64598,
+       "./hub.png": 64604,
+       "./island.png": 64610,
+       "./mining_1.png": 64614,
+       "./mining_1_bridge.png": 64621,
+       "./mining_1_gallery.png": 64628,
+       "./mining_1_hollow.png": 64636,
+       "./mining_1_village.png": 64644
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7` → after: `L42-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L42-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L42-L132) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7)

```diff
-       g: () => Ms
+       h: () => Er,
+       j: () => Kr,
+       k: () => Sr,
+       n: () => pr,
+       r: () => zr
+     });
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
+ 
+ ... (75 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L134) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9)

```diff
-     var us = Gs(1294),
+     var mr = or(1247),
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11-L17` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L136-L142) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11-L17)

```diff
-       cs = Gs(67),
-       Es = Gs(1389),
-       Ks = Gs(7115),
-       bs = Gs(2277),
-       os = Gs(3882),
-       Zs = Gs(7121),
-       Us = Gs(1481);
+       Vr = or(68),
+       Zr = or(1329),
+       dr = or(7052),
+       Rr = or(2286),
+       gr = or(3951),
+       Xr = or(7058),
+       nr = or(1425);
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L35` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L160) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L35)

```diff
-           "--word-delay": `${ws.delayMs}ms`
+           "--word-delay": `${Wr.delayMs}ms`
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L37-L38` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L162-L163) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L37-L38)

```diff
-         children: (0, Us.jsx)(Ks.d, {
-           text: "icon" === ws.kind ? `[[${ws.icon}]]` : ws.text
+         children: (0, nr.jsx)(dr.b, {
+           text: "icon" === Wr.kind ? `[[${Wr.icon}]]` : Wr.text
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L49` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L174) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L49)

```diff
-       } = (0, Es.B)(), us = (0, cs.useMemo)((() => (0, Zs.e)((0, Zs.h)(ws).plan.pieces)), [ws, Gs.code]);
+       } = (0, Zr.v)(), mr = (0, Vr.useMemo)((() => (0, Xr.b)((0, Xr.d)(Wr).plan.pieces)), [Wr, or.code]);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L54` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L179) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L54)

```diff
-         children: [ws.speakerName && (0, Us.jsx)(bs.b, {
+         children: [Wr.speakerName && (0, nr.jsx)(Rr.d, {
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L69` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L194) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L69)

```diff
-       const ss = (0, os.i)("dialogue");
+       const rr = (0, gr.n)("dialogue");
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L82` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L207) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L82)

```diff
-   7115: (ss, ws, Gs) => {
+   7052: (rr, Wr, or) => {
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L84` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L209) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L84)

```diff
-       d: () => Ks
+       b: () => dr
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L86-L89` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L211-L214) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L86-L89)

```diff
-     var us = Gs(67),
-       ns = Gs(405),
-       cs = Gs(2437),
-       Es = Gs(1481);
+     var mr = or(68),
+       xr = or(412),
+       Vr = or(2439),
+       Zr = or(1425);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L97-L98` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L222-L223) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L97-L98)

```diff
-       return (0, ns.gc)(ws).forEach(((ss, ws) => {
-         if ("string" === typeof ss || !(0, cs.h)(ss.icon)) return void(Ks += "string" === typeof ss ? ss : ss.icon);
+       return (0, xr._b)(Wr).forEach(((rr, Wr) => {
+         if ("string" === typeof rr || !(0, Vr.d)(rr.icon)) return void(dr += "string" === typeof rr ? rr : rr.icon);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L107` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L232) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L107)

```diff
-               children: (0, Es.jsx)(cs.e, {
+               children: (0, Zr.jsx)(Vr.b, {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L119` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L244) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L119)

```diff
-   37308: (ss, ws, Gs) => {
+   37380: (rr, Wr, or) => {
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L121` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L246) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L121)

```diff
-       e: () => cs
+       b: () => Vr
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L123-L124` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L248-L249) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L123-L124)

```diff
-     var us = Gs(6339),
-       ns = Gs(6342);
+     var mr = or(6273),
+       xr = or(6278);
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L135` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L260) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L135)

```diff
-       return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L138` → after: `L263-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L263-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L263-L283) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L138)

```diff
-   7121: (ss, ws, Gs) => {
+   11231: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr,
+       f: () => xr
+     });
+     let mr = null;
+     const xr = function(rr) {
+         const Wr = {
+           cycle: rr,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return mr = Wr, () => {
+           mr === Wr && (mr = null)
+         }
+       },
+       Vr = () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L141` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L286) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L141)

```diff
-       h: () => Ts
+       f: () => Vr
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L143-L167` → after: `L288-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L288-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L288-L291) · [Before (L143-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L143-L167)

```diff
-     var us = Gs(7128),
-       ns = Gs(405);
-     const cs = 120,
-       Es = 260,
-       Ks = 1.15,
-       bs = 1.2,
-       os = 2,
-       Zs = 1.08,
-       Us = .8,
-       Ps = .95,
-       xs = 8,
-       qs = "[\"')\\]\u300d\u300f\uff09]*",
-       ks = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${qs}$`),
-       Qs = new RegExp(`[?\uff1f]${qs}$`),
-       Ms = new RegExp(`[!\uff01]${qs}$`),
-       ls = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (9 more removed lines; see GitHub link above)
+     const mr = new WeakMap;
+ 
+     function xr(rr, Wr) {
+       return mr.set(rr, Wr), rr
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L172-L177` → after: `L296-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L296-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L296-L348) · [Before (L172-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L172-L177)

```diff
-       if (ms.test(ss)) return 1;
-       const Gs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         us = Gs.replace(/[^0-9]/g, "");
-       if (us.length > 0 && !/\p{L}/u.test(Gs)) return Math.min(us.length, 4);
-       const ns = null !== (ws = Gs.match(rs)) && void 0 !== ws ? ws : [];
-       if (0 === ns.length) {
+       return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
+     }
+   },
+   64264: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => mr
+     });
+     class mr {
+       constructor(rr, Wr, or) {
+         this.Un = rr, this.beforeOpen = Wr, this.afterClose = or, this.open = !1, this.wE = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.wE && (this.open = !0, this.beforeOpen(this), this.emit())
+         }, this.close = () => {
+           this.closePanel(!1)
+         }, this.dismiss = () => {
+           this.closePanel(!0)
+         }
+ ... (37 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L179-L180` → after: `L350-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L350-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L350-L967) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L179-L180)

```diff
-         const ss = null !== (cs = null === (Es = Gs.match(/\p{L}/gu)) || void 0 === Es ? void 0 : Es.length) && void 0 !== cs ? cs : 0;
-         return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), xs)
+         const mr = (0, xr.g)(rr);
+         or = !1, "pig_napoleon" === (null === mr || void 0 === mr || null === (Vr = mr.opts.textures) || void 0 === Vr ? void 0 : Vr.head) ? or = !0 : "npc_pig_head" === (null === mr || void 0 === mr || null === (Zr = mr.opts.textures) || void 0 === Zr ? void 0 : Zr.head) && (or  … [truncated]
+       }
+       return "sitting" === or ? "sitting" === rr.pose : or
+     }(0, Vr.c)("skyblock", ((rr, Wr) => {
+       Wr.setFacingTolerance(Zr(rr) ? 0 : null)
+     }));
+     class dr {
+       constructor(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.api = rr, this.alsoVisit = Wr, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = rr => {
+           var Wr;
+           const or = this.api.getEntityInfo(rr);
+           or && (Zr(or, this.meshFacingCache) && (this.api.setFacingTolerance(rr, 0), this.nextFacing.add(rr)), null === (Wr = this.alsoVisit) || void 0 === Wr || Wr.call(this, rr, or))
+         }
+       }
+ ... (602 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L188` → after: `L1117-L9772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1117-L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1117-L9772) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L188)

```diff
-       return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       return `rgb(${pW[rr].join(", ")})`
+     }
+ 
+     function LW(rr, Wr, or) {
+       if (!or) return rr(Wr);
+       const mr = {};
+       for (const [xr, Vr] of Object.entries(or)) mr[xr] = "string" === typeof Vr ? Vr : rr(Vr.translationKey);
+       return rr(Wr, mr)
+     }
+     class lW {
+       constructor(rr, Wr) {
+         this.now = rr, this.getJournal = Wr, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
+       }
+       enqueue(rr) {
+         const Wr = QW(rr);
+         if (Wr) this.pending.push(rr);
+ ... (8640 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L192-L193` → after: `L9776-L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9776-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9776-L9817) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L192-L193)

```diff
-       const ws = ss.replace(/[^\p{L}]/gu, "");
-       return ws.length >= 2 && ws === ws.toUpperCase() && ws !== ws.toLowerCase()
+       let {
+         controller: Wr
+       } = rr;
+       return (0, Nx.jsxs)(Nx.Fragment, {
+         children: [(0, Nx.jsx)(hx, {
+           controller: Wr.map,
+           navigation: Wr.navigation
+         }), (0, Nx.jsx)(Gx, {
+           controller: Wr.skills,
+           surface: "menu"
+         }), (0, Nx.jsx)(Hx, {
+           controller: Wr.quests,
+           surface: "menu"
+         }), (0, Nx.jsx)(FV, {
+           controller: Wr.dungeons
+         }), (0, Nx.jsx)(AV, {
+ ... (26 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L197-L273` → after: `L9823-L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9823-L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9823-L9919) · [Before (L197-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L197-L273)

```diff
-       var Gs;
-       const xs = ws && (0, us.j)(ws),
-         qs = null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.syllableMs) && void 0 !== Gs ? Gs : us.b,
-         Cs = function(ss) {
-           const ws = [];
-           for (const us of (0, ns.gc)(ss))
-             if ("string" === typeof us)
-               for (const ss of us.split(/(\s+)/)) {
-                 if ("" === ss) continue;
-                 if (/^\s+$/.test(ss)) {
-                   ws.push({
-                     kind: "space",
-                     text: ss
-                   });
-                   continue
-                 }
- ... (61 more removed lines; see GitHub link above)
+       const or = [{
+         sound: "rpgKnifeSlice1",
+         beat: Io,
+         lead: 260,
+         volume: .5,
+         rate: 1
+       }, {
+         sound: "sweep6",
+         beat: Io,
+         lead: 140,
+         volume: .35,
+         rate: .85
+       }, {
+         sound: "rpgMetalPot1",
+         beat: Io,
+         lead: 100,
+ ... (81 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L275` → after: `L9921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9921) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L275)

```diff
-           es += us * qs + (ks.test(Ms.text) ? Es : ls.test(Ms.text) ? cs : 0)
+           return
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L278-L288` → after: `L9929-L9955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9929-L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9929-L9955) · [Before (L278-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L278-L288)

```diff
-       return {
-         pieces: Cs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
-           kind: "icon",
-           icon: ss.text,
-           delayMs: ss.delayMs
-         } : {
-           kind: "word",
-           text: ss.text,
-           delayMs: ss.delayMs
-         })),
-         blips: Is
+       getLocalHook() {
+         var rr, Wr;
+         return null !== (rr = null === (Wr = this.localHook) || void 0 === Wr ? void 0 : Wr.hookId) && void 0 !== rr ? rr : null
+       }
+       afterRender() {
+         if (0 === this.pending.size) return;
+         const rr = this.deps.now();
+         for (const [Wr, {
+             untilMs: or,
+             biteAtMs: mr
+           }] of this.pending)(this.settle(Wr, mr) || rr > or) && this.pending.delete(Wr)
+       }
+       dispose() {
+         this.pending.clear(), this.localHook = null
+       }
+       settle(rr, Wr) {
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L291-L298` → after: `L9958-L10051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9958-L10051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9958-L10051) · [Before (L291-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L291-L298)

```diff
-     var Is = Gs(1389),
-       es = Gs(1436),
-       Bs = Gs(2314);
- 
-     function Hs(ss) {
-       if ("string" === typeof ss) return ss;
-       const ws = es.f.get().getCurrentLanguageCode();
-       return (0, Is.w)(ws, ss.translationKey, (0, Is.u)(ss.params, Bs.b.shown))
+     var Nd = or(3673);
+     const Ud = {
+         0: [15],
+         1: [40, 60, 40],
+         2: [40, 60, 40, 60, 60],
+         3: [30, 50, 30, 50, 90]
+       },
+       zd = {
+         1: {
+           count: 24,
+           rise: 2.5,
+           colour: [79, 237, 237]
+         },
+         2: {
+           count: 40,
+           rise: 3.5,
+ ... (78 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L300-L306` → after: `L10053-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10053-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10053-L10100) · [Before (L300-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L300-L306)

```diff
- 
-     function Ts(ss) {
-       const ws = void 0 === ss.voice ? null : (0, us.m)(ss.voice),
-         Gs = ws && (0, us.j)(ws);
-       return {
-         plan: Os(Hs(ss.line), Gs),
-         synth: Gs
+     var pd = or(1383),
+       Kd = or(2330),
+       Ld = or(37),
+       ld = or(64315),
+       Qd = or(860);
+     const Fd = Qd.c.QE * Qd.c.playerEyeToHeightRatio;
+     class Cd {
+       constructor(rr) {
+         this.host = rr, this.lava = [], this.loop = null, this.nextUpdateAt = 0
+       }
+       get listsLava() {
+         return this.lava.length > 0
+       }
+       Tn(rr) {
+         this.lava = rr, this.nextUpdateAt = 0
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L309-L313` → after: `L10103-L10155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10103-L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10103-L10155) · [Before (L309-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L309-L313)

```diff
- 
-     function hs(ss) {
-       const ws = [];
-       let Gs = [];
-       for (const [ns, cs] of ss.entries()) {
+     var Ad = or(2436),
+       fd = or(63924);
+     const wd = {
+       "Grey Portal": "Gray"
+     };
+     for (const td of Sr.Oc) wd[`${td} Portal`] = td;
+     const Od = Object.keys(wd),
+       kd = Object.fromEntries(Od.map((rr => [rr, (0, Sr.Z)(Sr.E[`${(0,Sr.Td)(wd[rr])}Team`])])));
+     Object.fromEntries(Od.map((rr => [rr, Sr.E[`${(0,Sr.Td)(wd[rr])}UiText`]])));
+     class hd {
+       constructor(rr, Wr) {
+         this.presentation = rr, this.portal = Wr, this.unlocked = void 0
+       }
+       Tn(rr) {
+         const Wr = !1 === this.unlocked && rr;
+         this.unlocked = rr, this.yn();
+ ... (37 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L315` → after: `L10157-L10164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10157-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10157-L10164) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L315)

```diff
-         "space" === cs.kind && (" " !== cs.text || "icon" !== (null === (us = ss[ns + 1]) || void 0 === us ? void 0 : us.kind)) ? (Gs.length > 0 && ws.push(Gs), ws.push([cs]), Gs = []) : Gs.push(cs)
+         const Wr = this.unlocked ? this.portal.unlockedBlock : null !== (rr = this.portal.lockedBlock) && void 0 !== rr ? rr : "Light Gray Portal",
+           {
+             min: or,
+             max: mr
+           } = this.portal;
+         for (let xr = or[0]; xr <= mr[0]; xr++)
+           for (let rr = or[1]; rr <= mr[1]; rr++)
+             for (let Vr = or[2]; Vr <= mr[2]; Vr++) this.presentation.hasChunk(xr, rr, Vr) && this.presentation.bD(xr, rr, Vr) !== Wr && this.presentation.LS(xr, rr, Vr, Wr)
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L320` → after: `L10692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10692) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L320)

```diff
-   42498: (ss, ws, Gs) => {
+   64077: (rr, Wr, or) => {
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L359` → after: `L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10731) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L359)

```diff
-   11432: (ss, ws, Gs) => {
+   64542: (rr, Wr, or) => {
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L361` → after: `L10733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10733) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L361)

```diff
-       d: () => Ks,
+       b: () => xr,
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L364-L366` → after: `L10736-L10757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10736-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10736-L10757) · [Before (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L364-L366)

```diff
-     var us = Gs(22),
-       ns = Gs(1593),
-       cs = Gs(100);
+     var mr = or(64534);
+ 
+     function xr(rr, Wr, or) {
+       return [100 * (or.mapMaxX - rr) / (or.mapMaxX - or.mapMinX), 100 * (Wr - or.mapMinZ) / (or.mapMaxZ - or.mapMinZ)]
+     }
+ 
+     function Vr(rr, Wr, or, Vr) {
+       const [Zr, dr] = xr(rr, Wr, Vr), Rr = mr.d - or;
+       return {
+         rotation: Rr,
+         transform: `rotate(${Rr}rad) translate(-${Zr}%, -${dr}%)`
+       }
+     }
+   },
+   11425: (rr, Wr, or) => {
+     or.d(Wr, {
+ ... (6 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L426` → after: `L10817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10817) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L426)

```diff
-           ns = null !== ws && void 0 !== ws ? ws : us.pattern;
+           xr = null !== Wr && void 0 !== Wr ? Wr : mr.pattern;
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L429` → after: `L10820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10820) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L429)

```diff
-         cs - this.lastAnyAt < 40 && us.priority < this.playingPriority || cs - (null !== (Gs = this.lastAt.get(ss)) && void 0 !== Gs ? Gs : -1 / 0) < us.minGapMs || cs < this.playingUntil && us.priority < this.playingPriority || (this.lastAt.set(ss, cs), this.lastAnyAt = cs, this … [truncated]
+         Vr - this.lastAnyAt < 40 && mr.priority < this.playingPriority || Vr - (null !== (or = this.lastAt.get(rr)) && void 0 !== or ? or : -1 / 0) < mr.minGapMs || Vr < this.playingUntil && mr.priority < this.playingPriority || (this.lastAt.set(rr, Vr), this.lastAnyAt = Vr, this … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L436` → after: `L10827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10827) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L436)

```diff
-       enabled: () => Ks() && us.e.get("isTouchScreen") && us.e.get("clientEscMenuOptions").vibration && !(0, ns.c)()
+       enabled: () => dr() && mr.d.get("isTouchScreen") && mr.d.get("clientEscMenuOptions").vibration && !(0, xr.f)()
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L439` → after: `L10830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10830) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L439)

```diff
-   42434: (ss, ws, Gs) => {
+   40055: (rr, Wr, or) => {
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L441` → after: `L10832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10832) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L441)

```diff
-       e: () => cs,
+       d: () => xr,
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L444-L445` → after: `L10835-L10873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10835-L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10835-L10873) · [Before (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L444-L445)

```diff
-     var us = Gs(838),
-       ns = Gs(41624);
+     var mr = or(68);
+     class xr {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(rr) {
+         if (rr !== this.value) {
+           this.value = rr;
+           for (const rr of this.listeners) rr()
+         }
+       }
+       claim(rr) {
+         return this.set(rr), () => {
+           this.value === rr && this.set(null)
+         }
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L459-L460` → after: `L10887-L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10887-L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10887-L10888) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L459-L460)

```diff
-         aj: .5,
-         Qcs: !1
+         nn: .5,
+         Exr: !1
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L473-L474` → after: `L10901-L10902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10901-L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10901-L10902) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L473-L474)

```diff
-         aj: .5,
-         Qcs: !1
+         nn: .5,
+         Exr: !1
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L478-L479` → after: `L10906-L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10906-L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10906-L10907) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L478-L479)

```diff
-           width: us.i.Ik,
-           height: us.i.ek
+           width: mr.c.lE,
+           height: mr.c.QE
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L482-L483` → after: `L10910-L10911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10910-L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10910-L10911) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L482-L483)

```diff
-           width: us.i.Ik + .4,
-           height: us.i.ek + .6
+           width: mr.c.lE + .4,
+           height: mr.c.QE + .6
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L485-L488` → after: `L10913-L10916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10913-L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10913-L10916) · [Before (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L485-L488)

```diff
-         eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
-         rideHeight: us.i.ek - .3,
-         aj: .5,
-         Qcs: !1
+         eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+         rideHeight: mr.c.QE - .3,
+         nn: .5,
+         Exr: !1
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L501-L502` → after: `L10929-L10930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10929-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10929-L10930) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L501-L502)

```diff
-         aj: .5,
-         Qcs: !1
+         nn: .5,
+         Exr: !1
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L515-L516` → after: `L10943-L10944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10943-L10944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10943-L10944) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L515-L516)

```diff
-         aj: .5,
-         Qcs: !1
+         nn: .5,
+         Exr: !1
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L529-L530` → after: `L10957-L10958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10957-L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10957-L10958) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L529-L530)

```diff
-         aj: .5,
-         Qcs: !1
+         nn: .5,
+         Exr: !1
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L543-L544` → after: `L10971-L10972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10971-L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10971-L10972) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L543-L544)

```diff
-         aj: .5,
-         Qcs: !1
+         nn: .5,
+         Exr: !1
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L550-L551` → after: `L10978-L10979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10978-L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10978-L10979) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L550-L551)

```diff
-             width: us.i.Ik,
-             height: us.i.ek
+             width: mr.c.lE,
+             height: mr.c.QE
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L554-L555` → after: `L10982-L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10982-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10982-L10983) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L554-L555)

```diff
-             width: us.i.Ik + .4,
-             height: us.i.ek + .6
+             width: mr.c.lE + .4,
+             height: mr.c.QE + .6
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L557-L560` → after: `L10985-L10988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10985-L10988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10985-L10988) · [Before (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L557-L560)

```diff
-           eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
-           rideHeight: us.i.ek - .1,
-           aj: ns.f.aj,
-           Qcs: !0
+           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+           rideHeight: mr.c.QE - .1,
+           nn: xr.e.nn,
+           Exr: !0
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L576-L577` → after: `L11004-L11005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11004-L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11004-L11005) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L576-L577)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L590-L591` → after: `L11018-L11019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11018-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11018-L11019) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L590-L591)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L604-L605` → after: `L11032-L11033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11032-L11033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11032-L11033) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L604-L605)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L618-L619` → after: `L11046-L11047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11046-L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11046-L11047) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L618-L619)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L624-L625` → after: `L11052-L11053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11052-L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11052-L11053) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L624-L625)

```diff
-             width: .5 * cs,
-             height: 2.1 * cs
+             width: .6,
+             height: 2.52
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L628-L629` → after: `L11056-L11057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11056-L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11056-L11057) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L628-L629)

```diff
-             width: 1.6 * cs,
-             height: 2.3 * cs
+             width: 1.92,
+             height: 2.76
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L631-L634` → after: `L11059-L11062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11059-L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11059-L11062) · [Before (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L631-L634)

```diff
-           eyeHeight: 2.1 * cs,
-           rideHeight: 1.5 * cs,
-           aj: .5,
-           Qcs: !1
+           eyeHeight: 2.52,
+           rideHeight: 1.7999999999999998,
+           nn: .5,
+           Exr: !1
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L647-L648` → after: `L11075-L11076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11075-L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11075-L11076) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L647-L648)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L664-L665` → after: `L11092-L11093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11092-L11093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11092-L11093) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L664-L665)

```diff
-             width: us.i.Ik,
-             height: us.i.ek
+             width: mr.c.lE,
+             height: mr.c.QE
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L668` → after: `L11096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11096) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L668)

```diff
-             width: us.i.Ik + .4,
+             width: mr.c.lE + .4,
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L673-L674` → after: `L11101-L11102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11101-L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11101-L11102) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L673-L674)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L689-L690` → after: `L11117-L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11117-L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11117-L11118) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L689-L690)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L704-L705` → after: `L11132-L11133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11132-L11133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11132-L11133) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L704-L705)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L719-L720` → after: `L11147-L11148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11147-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11147-L11148) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L719-L720)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L740-L741` → after: `L11168-L11169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11168-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11168-L11169) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L740-L741)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L755-L756` → after: `L11183-L11184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11183-L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11183-L11184) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L755-L756)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L769-L770` → after: `L11197-L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11197-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11197-L11198) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L769-L770)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L774-L775` → after: `L11202-L11203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11202-L11203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11202-L11203) · [Before (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L774-L775)

```diff
-             width: us.i.Ik,
-             height: us.i.ek
+             width: mr.c.lE,
+             height: mr.c.QE
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L778-L779` → after: `L11206-L11207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11206-L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11206-L11207) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L778-L779)

```diff
-             width: us.i.Ik + .4,
-             height: us.i.ek + .6
+             width: mr.c.lE + .4,
+             height: mr.c.QE + .6
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L781-L784` → after: `L11209-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11209-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11209-L11212) · [Before (L781-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L781-L784)

```diff
-           eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
-           rideHeight: us.i.ek - .1,
-           aj: .5,
-           Qcs: !1
+           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+           rideHeight: mr.c.QE - .1,
+           nn: .5,
+           Exr: !1
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L797-L798` → after: `L11225-L11226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11225-L11226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11225-L11226) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L797-L798)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L802-L803` → after: `L11230-L11231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11230-L11231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11230-L11231) · [Before (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L802-L803)

```diff
-             width: us.i.Ik,
-             height: us.i.ek
+             width: mr.c.lE,
+             height: mr.c.QE
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L806-L807` → after: `L11234-L11235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11234-L11235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11234-L11235) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L806-L807)

```diff
-             width: us.i.Ik + .4,
-             height: us.i.ek + .6
+             width: mr.c.lE + .4,
+             height: mr.c.QE + .6
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L809-L812` → after: `L11237-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11237-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11237-L11240) · [Before (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L809-L812)

```diff
-           eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
-           rideHeight: us.i.ek - .1,
-           aj: .5,
-           Qcs: !1
+           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+           rideHeight: mr.c.QE - .1,
+           nn: .5,
+           Exr: !1
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L825-L826` → after: `L11253-L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11253-L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11253-L11254) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L825-L826)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L839-L840` → after: `L11267-L11268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11267-L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11267-L11268) · [Before (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L839-L840)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L853-L854` → after: `L11281-L11282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11281-L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11281-L11282) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L853-L854)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L867-L868` → after: `L11295-L11296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11295-L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11295-L11296) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L867-L868)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L881-L882` → after: `L11309-L11310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11309-L11310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11309-L11310) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L881-L882)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L895-L896` → after: `L11323-L11324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11323-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11323-L11324) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L895-L896)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L909-L910` → after: `L11337-L11338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11337-L11338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11337-L11338) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L909-L910)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L923-L924` → after: `L11351-L11352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11351-L11352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11351-L11352) · [Before (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L923-L924)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L946-L947` → after: `L11374-L11375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11374-L11375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11374-L11375) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L946-L947)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L960-L961` → after: `L11388-L11389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11388-L11389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11388-L11389) · [Before (L960-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L960-L961)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L974-L975` → after: `L11402-L11403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11402-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11402-L11403) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L974-L975)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L988-L989` → after: `L11416-L11417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11416-L11417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11416-L11417) · [Before (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L988-L989)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1002-L1003` → after: `L11430-L11431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11430-L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11430-L11431) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1002-L1003)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1017-L1018` → after: `L11445-L11446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11445-L11446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11445-L11446) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1017-L1018)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1040-L1041` → after: `L11468-L11469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11468-L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11468-L11469) · [Before (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1040-L1041)

```diff
-           aj: .5,
-           Qcs: !1
+           nn: .5,
+           Exr: !1
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1049` → after: `L11477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11477) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1049)

```diff
-   41055: (ss, ws, Gs) => {
+   41124: (rr, Wr, or) => {
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1051` → after: `L11479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11479) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1051)

```diff
-       e: () => us
+       c: () => mr
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1213` → after: `L11641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11641) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1213)

```diff
-   41768: (ss, ws, Gs) => {
+   39980: (rr, Wr, or) => {
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1215-L1223` → after: `L11643-L11644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11643-L11644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11643-L11644) · [Before (L1215-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1215-L1223)

```diff
-       A: () => bs,
-       D: () => Ps,
-       d: () => Qs,
-       h: () => ks,
-       j: () => Cs,
-       m: () => xs,
-       q: () => Us,
-       t: () => Ks,
-       w: () => Ms
+       c: () => xr,
+       g: () => mr
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1225-L1309` → after: `L11646-L11647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11646-L11647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11646-L11647) · [Before (L1225-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1225-L1309)

```diff
-     var us = Gs(11966),
-       ns = Gs(11861);
-     const cs = us.l.map((ss => {
-         const ws = (0, us.g)(ss.source, ss.reach).map((ss => ns.i[ss].id)),
-           Gs = "water" === ss.family;
-         return Object.freeze({
-           name: ss.kind,
-           family: ss.family,
-           reach: ss.reach,
-           stepTicks: Gs ? 5 : 10,
-           slopeDistance: Gs ? 4 : 2,
-           sourceId: ns.i[ss.source].id,
-           fallingId: ns.i[(0, us.e)(ss.source)].id,
-           flowingIds: Object.freeze(ws),
-           makesSources: Gs,
-           stillId: ns.i[ss.still].id
- ... (69 more removed lines; see GitHub link above)
+     const mr = "skyblockSkills",
+       xr = "skills_test_gym"
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1311-L1491` → after: `L11649-L11689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R11649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L11649-L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11649-L11689) · [Before (L1311-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1311-L1491)

```diff
-   7128: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => ns,
-       e: () => us,
-       f: () => cs,
-       j: () => bs,
-       m: () => Es
-     });
-     const us = ["sine", "triangle", "square", "sawtooth"],
-       ns = 55,
-       cs = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
- ... (165 more removed lines; see GitHub link above)
+   64563: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/combat_1.72ac23641446e4f80923.png"
+   },
+   64565: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
+   },
+   64574: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
+   },
+   64582: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
+   },
+   64591: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/dungeons.6836b40c30687755a545.png"
+   },
+   64594: (rr, Wr, or) => {
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1-L2)

```diff
- export const id = 34;
- export const ids = [34];
+ export const id = 35;
+ export const ids = [35];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4)

```diff
-   40631: (ss, ws, Gs) => {
+   64303: (rr, Wr, or) => {
+     function mr(rr, Wr, or) {
+       var mr;
+       const {
+         width: xr,
+         height: Vr
+       } = or, Zr = null !== (mr = rr.text) && void 0 !== mr ? mr : rr, dr = (Zr.x / 100 - .5) * xr, Rr = (Zr.y / 100 - .5) * Vr, gr = xr / 2 - Wr.x;
+       if (null !== rr.text && Math.abs(dr) <= gr && Rr >= Wr.top - Vr / 2 && Rr <= Vr / 2 - Wr.bottom) return {
+         x: Zr.x,
+         y: Zr.y
+       };
+       const Xr = Math.min(0 === dr ? 1 / 0 : gr / Math.abs(dr), Rr > 0 ? (Vr / 2 - Wr.bottom) / Rr : Rr < 0 ? (Wr.top - Vr / 2) / Rr : 1 / 0);
+       return !Number.isFinite(Xr) || Xr < 0 ? {
+         x: 50,
+         y: 50
+       } : {
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L6-L12` → after: `L25-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L25-L30) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L6-L12)

```diff
-       d: () => Qs,
-       h: () => ls,
-       k: () => xs,
-       m: () => ms,
-       o: () => Ps,
-       p: () => Cs,
-       r: () => Ms
+       b: () => mr
+     })
+   },
+   63976: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L14-L22` → after: `L32-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L32-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L32-L149) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L14-L22)

```diff
-     var us = Gs(37308),
-       ns = Gs(3925),
-       cs = Gs(3932),
-       Es = Gs(11239),
-       Ks = Gs(1730),
-       bs = Gs(40146),
-       os = Gs(67),
-       Zs = Gs(81),
-       Us = Gs(1481);
+     const mr = 1e3;
+ 
+     function xr(rr, Wr) {
+       const or = performance.now() + rr;
+       return 0 !== Wr && Math.abs(or - Wr) < mr ? Wr : or
+     }
+   },
+   64651: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => uW
+     });
+     let mr = function(rr) {
+       return rr[rr.Info = 0] = "Info", rr[rr.Own = 1] = "Own", rr[rr.Present = 2] = "Present", rr[rr.Urgent = 3] = "Urgent", rr
+     }({});
+     const xr = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
+       Vr = 2.5,
+ ... (102 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L26-L28` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L153) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L26-L28)

```diff
-       return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
-         children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
-       })
+       return null !== (rr = Lr.g.getItem(Ir)) && void 0 !== rr ? rr : []
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L34` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L439) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L34)

```diff
-         show: Gs
+         className: Wr
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L36-L44` → after: `L441-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L441-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L441-L463) · [Before (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L36-L44)

```diff
-       (0, Ks.k)(ns.h, (0, ns.F)());
-       const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
-       return (0, os.useEffect)((() => {
-         var ss;
-         Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
-       }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
-         showing: Gs,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === bs || void 0 === bs ? void 0 : bs.content
+       return (0, Pr.jsx)("svg", {
+         className: Wr,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, Pr.jsx)("g", {
+           stroke: "currentColor",
+           strokeWidth: "2.2",
+           strokeLinecap: "round",
+           fill: "none",
+           children: [0, 60, 120].map((rr => (0, Pr.jsxs)("g", {
+             transform: `rotate(${rr})`,
+             children: [(0, Pr.jsx)("line", {
+               x1: "0",
+               y1: "-10",
+               x2: "0",
+               y2: "10"
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L50-L51` → after: `L468-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L468-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L468-L511) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L50-L51)

```diff
-       let ws = qs.get(ss);
-       return ws || (ws = new bs.e, qs.set(ss, ws)), ws
+       let {
+         className: Wr
+       } = rr;
+       return (0, Pr.jsxs)("svg", {
+         className: Wr,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, Pr.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, Pr.jsx)("circle", {
+           cx: "12",
+           cy: "8.5",
+           r: "5",
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L56` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L516) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L56)

```diff
-         placement: ws = "bottom"
+         className: Wr
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L58-L63` → after: `L518-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L518-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L518-L576) · [Before (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L58-L63)

```diff
-       const Gs = (0, os.useRef)(null);
-       return (0, os.useLayoutEffect)((() => ks(ws).claim(Gs.current)), [ws]), (0, Us.jsx)("div", {
-         ref: Gs,
-         id: `clientGameHud-${ws}`,
-         style: {
-           display: "contents"
+       return (0, Pr.jsxs)("svg", {
+         className: Wr,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, Pr.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, Pr.jsx)("rect", {
+           x: "2",
+           y: "6",
+           width: "20",
+           height: "4.5",
+           fill: "#e63b50"
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L69` → after: `L961-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L961-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L961-L995) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L69)

```diff
-       return (0, bs.i)(ks(ss))
+       var Wr;
+       const or = (0, zr.i)(tr, rr.intro),
+         [mr, xr] = (0, Rr.useState)(null);
+       (0, Rr.useEffect)((() => {
+         var rr;
+         const Wr = performance.now();
+         if (or.until <= Wr) return;
+         const mr = null !== (rr = Lr.g.getItem(XW)) && void 0 !== rr ? rr : 0;
+         Lr.g.setItem(XW, mr + 1);
+         const Vr = mr < 3;
+         xr({
+           view: or,
+           card: Vr,
+           until: Vr ? Wr + 11e3 : or.until,
+           closableAt: Wr + 1e3
+         })
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L74-L75` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1000) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L74-L75)

```diff
-         children: ws,
-         placement: Gs = "bottom"
+         view: Wr
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L77-L78` → after: `L1002-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1002-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1002-L1010) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L77-L78)

```diff
-       const us = Ms(Gs);
-       return us ? (0, Zs.createPortal)(ws, us) : null
+       const {
+         t: or
+       } = (0, Nr.v)();
+       return (0, Pr.jsxs)(Pr.Fragment, {
+         children: [Wr.map, Wr.isNew && (0, Pr.jsx)("span", {
+           className: "FortsNewMap",
+           children: or("clientGameLobby:new")
+         }), Wr.modifier && `${Wr.map?" \xb7 ":""}${or(ur[Wr.modifier].name)}`]
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L82-L85` → after: `L1013-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1013-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1013-L1041) · [Before (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L82-L85)

```diff
-     function ms() {
-       const ss = (0, bs.i)(Cs);
-       return (0, Us.jsx)("div", {
-         className: "ClientGameTopCentre",
+     function EW(rr) {
+       var Wr, or;
+       let {
+         shown: mr,
+         team: xr,
+         close: Vr
+       } = rr;
+       const {
+         t: Zr
+       } = (0, Nr.v)(), {
+         isTouchScreen: dr
+       } = (0, ZW.s)(["isTouchScreen"]), gr = (0, dW.v)(), [Xr, nr] = (0, Rr.useState)(null), {
+         top: Sr
+       } = (0, Ur.G)(Xr), Br = null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.card) && void 0 !== Wr && Wr;
+       Dr("FortsStateIntro", Br);
+       const zr = null !== (or = null === mr || void 0 === mr ? void 0 : mr.closableAt) && void 0 !== or ? or : 0;
+ ... (13 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L87` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1043) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L87)

```diff
-           "--top-hud-floor": `${ss}px`
+           top: `max(${Sr}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L89-L90` → after: `L1045-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1045-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1045-L1255) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L89-L90)

```diff
-         children: (0, Us.jsx)(Qs, {
-           placement: "topCentre"
+         children: [pr && (0, Pr.jsx)("div", {
+           className: "FortsIntroMap",
+           children: (0, Pr.jsx)(SW, {
+             view: mr.view
+           })
+         }), (0, Pr.jsx)("div", {
+           className: "FortsIntroLead",
+           children: Zr("snowballFortsHud:youreOn")
+         }), (0, Pr.jsxs)("div", {
+           className: "FortsIntroTeam",
+           children: ["Ice" === xr ? (0, Pr.jsx)(jr, {
+             className: "FortsIntroCrest"
+           }) : (0, Pr.jsx)(rW, {
+             className: "FortsIntroCrest"
+           }), Zr(qr[xr])]
+         }), (0, Pr.jsx)("div", {
+ ... (195 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L94-L100` → after: `L1313-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1313-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1313-L1443) · [Before (L94-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L94-L100)

```diff
-   },
-   37308: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs
-     });
-     var us = Gs(6339),
-       ns = Gs(6342);
+     const CW = (0, Rr.memo)((function(rr) {
+       let {
+         round: Wr,
+         markers: or,
+         intro: mr
+       } = rr;
+       const {
+         t: xr
+       } = (0, Nr.v)(), [Vr, Zr] = (0, Rr.useState)(null), {
+         top: dr
+       } = (0, Ur.G)(Vr), gr = "round" === Wr.wire[0] ? Wr.wire[5] : null;
+       if ((0, Rr.useLayoutEffect)((() => {
+           if (!Vr) return;
+           const rr = Vr.querySelector(".FortsClock"),
+             Wr = () => {
+               var Wr, mr;
+ ... (115 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L104-L109` → after: `L1447-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1447-L1449) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L104-L109)

```diff
-         children: ws,
-         showing: Gs,
-         globallyUniqueKey: cs,
-         alwaysMountChildren: Es = !1,
-         doGameplayStartStopOnShow: Ks = !0,
-         keepsMovement: bs = !1
+         self: Wr,
+         frozenByName: or,
+         markers: mr
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L111` → after: `L1451-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1451-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1451-L1498) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L111)

```diff
-       return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
+       const {
+         t: xr
+       } = (0, Nr.v)(), Vr = (0, pr.g)(Wr.frozenEndsAt), Zr = 0 !== Wr.frozenEndsAt && Vr > 0, dr = (0, pr.g)(Wr.protectedEndsAt) > 0 && 0 !== Wr.protectedEndsAt;
+       return Dr("FortsStateFrozen", Zr), Zr ? (0, Pr.jsxs)("div", {
+         className: Er()("FortsFrozen", {
+           Thawing: Wr.thawing
+         }),
+         children: [(0, Pr.jsx)("div", {
+           className: "FortsFrost"
+         }), (0, Pr.jsxs)("div", {
+           className: "FortsFrozenCard",
+           children: [(0, Pr.jsxs)("div", {
+             className: "FortsFrozenTitle",
+             children: [(0, Pr.jsx)(jr, {
+               className: "FortsFrozenIcon"
+             }), xr("snowballFortsHud:frozen")]
+ ... (32 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L113-L131` → after: `L1500-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1500-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1500-L1597) · [Before (L113-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L113-L131)

```diff
-   },
-   37527: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => bs,
-       g: () => os,
-       i: () => Zs,
-       l: () => Us,
-       p: () => Ps,
-       q: () => Cs
-     });
-     var us = Gs(67),
-       ns = Gs(4504),
-       cs = Gs(4020),
-       Es = Gs(25),
-       Ks = Gs(5979);
-     const bs = 8,
- ... (3 more removed lines; see GitHub link above)
+     const OW = (0, Rr.memo)((function(rr) {
+       let {
+         wire: Wr,
+         markers: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, Nr.v)();
+       return (0, Pr.jsxs)("div", {
+         ref: or.bindRoot,
+         className: "FortsMarkers",
+         children: [(0, Pr.jsxs)("div", {
+           ref: or.bindThawBar,
+           className: "FortsThawBar",
+           children: [(0, Pr.jsx)("span", {
+             children: mr("snowballFortsHud:thawingFriend")
+ ... (82 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L134-L150` → after: `L1600-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1600-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1600-L1749) · [Before (L134-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L134-L150)

```diff
-       const [ws] = (0, ns.e)(), [Gs, cs] = (0, us.useState)(!1);
-       return (0, us.useLayoutEffect)((() => {
-         if (!ss) return;
-         const ws = document.querySelector(`.${os}`),
-           Gs = document.querySelector(`.${Zs}`),
-           us = () => {
-             const us = ss.getBoundingClientRect(),
-               ns = ws ? ws.getBoundingClientRect().right : 0,
-               Es = Gs ? Gs.getBoundingClientRect().left : window.innerWidth,
-               Ks = us.left < ns + bs,
-               os = us.right > Es - bs;
-             cs(Ks || os)
-           };
-         us();
-         const ns = new ResizeObserver(us);
-         return ns.observe(ss), ws && ns.observe(ws), Gs && ns.observe(Gs), () => {
- ... (1 more removed lines; see GitHub link above)
+       let {
+         toast: Wr,
+         className: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, Nr.v)(), xr = function(rr) {
+         const [, Wr] = (0, Rr.useState)(0);
+         (0, Rr.useEffect)((() => {
+           if (!rr) return;
+           const or = [rr.until, rr.until + Qr].map((rr => window.setTimeout((() => {
+             Wr((rr => rr + 1))
+           }), Math.max(0, rr - performance.now()))));
+           return () => {
+             for (const rr of or) window.clearTimeout(rr)
+           }
+ ... (134 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L152` → after: `L1751-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1751-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1751-L1775) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L152)

```diff
-       }), [ss, ws]), Gs
+       }(mr, Vr), nr = (0, Pr.jsxs)("div", {
+         className: Er()(or, `Tone-${Zr}`, {
+           Leaving: "leaving" === xr,
+           HasIcon: !!dr
+         }),
+         children: [(0, Pr.jsx)(gW, {
+           icon: dr,
+           className: `${or}Badge`
+         }), (0, Pr.jsxs)("div", {
+           className: `${or}Text`,
+           children: [(0, Pr.jsx)("div", {
+             className: `${or}Title`,
+             children: gr
+           }), Xr && (0, Pr.jsx)("div", {
+             className: `${or}Detail`,
+             children: Xr
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L154-L229` → after: `L1777-L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1777-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1777-L1876) · [Before (L154-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L154-L229)

```diff
-     const xs = `.InGameUi .${os}`,
-       qs = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       ks = `.InGameUi .${Zs}`,
-       Qs = `${ks} .${Ks.b}`,
-       Ms = 1e3,
-       ls = {
-         top: null,
-         bottom: null,
-         belowToasts: null
-       };
- 
-     function Cs(ss) {
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
-         Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [Ks, os] = (0, us.useState)(ls), Zs = (0, us.useRef)(null);
- ... (60 more removed lines; see GitHub link above)
+     var hW = or(64064),
+       cW = or(64303);
+     const bW = {
+       frozenFriend: 0,
+       crate: 1,
+       present: 2,
+       streak: 3
+     };
+     class GW {
+       constructor(rr, Wr, or) {
+         this.api = rr, this.localPlayerId = Wr, this.store = or, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = tW(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = rr => {
+           this.bar = rr ? {
+             root: rr,
+ ... (84 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L231` → after: `L1878-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1878-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1878-L1891) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L231)

```diff
-       }), [ss, ws, Gs, ns]), (0, us.useLayoutEffect)((() => {
+         this.showBar(dr), this.turnArrow(rr.cameraHeading)
+       }
+       dispose() {
+         window.removeEventListener("resize", this.Dp), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       }
+       runThaw(rr, Wr, or, mr, xr, Vr) {
+         let dr = this.thaw.get(rr);
+         dr || (dr = {
+           shownPct: 0,
+           enteredAt: 0,
+           inRange: !1,
+           seconds: ""
+         }, this.thaw.set(rr, dr)), or && !dr.inRange && (dr.enteredAt = Vr);
+         let Rr = 0;
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L233-L269` → after: `L1893-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1893-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1893-L1911) · [Before (L233-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L233-L269)

```diff
-         null === (ss = Zs.current) || void 0 === ss || ss.call(Zs)
-       }), [Ks.top, Ks.belowToasts]), Ks
-     }
-   },
-   40655: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Es,
-       g: () => ns,
-       k: () => cs
-     });
-     var us = Gs(67);
- 
-     function ns(ss) {
-       return Ks(ss, bs)
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+         (xr && (Rr = mr + (Vr - this.store.markersAt) / Zr * 100), or && (Rr = Math.max(Rr, (Vr - dr.enteredAt) / Zr * 100)), Rr = or || xr ? Math.min(100, Math.max(Rr, dr.shownPct)) : 0, or !== dr.inRange && (dr.inRange = or, Wr.marker.classList.toggle("InRange", or)), Math.roun … [truncated]
+         dr.shownPct = Rr;
+         const Xr = eW(Rr);
+         return Wr.seconds && Xr !== dr.seconds && (dr.seconds = Xr, Wr.seconds.textContent = Xr), Rr
+       }
+       showFlags(rr, Wr, or, mr) {
+         const xr = (or ? 1 : 0) | (mr ? 2 : 0);
+         this.shownFlags.get(rr) === xr && this.shownMarkerEls.get(rr) === Wr || (this.shownFlags.set(rr, xr), this.shownMarkerEls.set(rr, Wr), Wr.classList.toggle("AtEdge", or), Wr.classList.toggle("NearCentre", mr))
+       }
+       spreadOnScreen(rr) {
+         const {
+           width: Wr,
+           height: or
+         } = this.viewport;
+         for (let mr = 0; mr < 4; mr++) {
+           const mr = this.screenPlaced.find((mr => Math.hypot((mr.x - rr.x) / 100 * Wr, (mr.y - rr.y) / 100 * or) < 52));
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L271-L294` → after: `L1913-L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1913-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1913-L1925) · [Before (L271-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L271-L294)

```diff
-       }), [ss, ws]), ws(ss)
-     }
- 
-     function bs(ss) {
-       return (ss - performance.now()) / 1e3
-     }
- 
-     function os(ss) {
-       return Math.max(0, Math.ceil(bs(ss)))
-     }
-   },
-   11239: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => cs,
-       c: () => ns
-     });
- ... (8 more removed lines; see GitHub link above)
+         this.screenPlaced.push({
+           x: rr.x,
+           y: rr.y
+         })
+       }
+       spreadOnEdge(rr) {
+         const {
+           width: Wr,
+           height: or
+         } = this.viewport, mr = Math.abs(rr.x - 50) / 100 >= Math.abs(rr.y - 50) / 100 - .001 && (rr.x < 10 || rr.x > 90);
+         for (let xr = 0; xr < 6; xr++) {
+           if (!this.edgePlaced.some((mr => Math.hypot((mr.x - rr.x) / 100 * Wr, (mr.y - rr.y) / 100 * or) < 48))) break;
+           mr ? rr.y = Math.min(90, rr.y + 48 / or * 100) : rr.x = Math.min(90, rr.x + 48 / Wr * 100)
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L296-L297` → after: `L1927-L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1927-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1927-L1932) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L296-L297)

```diff
-       },
-       cs = () => {
+         this.edgePlaced.push({
+           x: rr.x,
+           y: rr.y
+         })
+       }
+       showBar(rr) {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L299` → after: `L1934-L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1934-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1934-L1941) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L299)

```diff
-         return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
+         if (!this.bar) return;
+         const or = Math.round(rr);
+         if (or === this.barShownPct) return;
+         const mr = or >= 0;
+         if (mr !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", mr), this.barShownPct = or, or < 0) return;
+         null === (Wr = this.bar.fill) || void 0 === Wr || Wr.style.setProperty("transform", `scaleX(${or/100})`);
+         const xr = eW(rr);
+         this.bar.seconds && xr !== this.barSeconds && (this.barSeconds = xr, this.bar.seconds.textContent = xr)
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L301-L319` → after: `L1943-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1943-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1943-L1970) · [Before (L301-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L301-L319)

```diff
-   },
-   42540: (ss, ws, Gs) => {
-     function us(ss, ws, Gs) {
-       var us;
-       const {
-         width: ns,
-         height: cs
-       } = Gs, Es = null !== (us = ss.text) && void 0 !== us ? us : ss, Ks = (Es.x / 100 - .5) * ns, bs = (Es.y / 100 - .5) * cs, os = ns / 2 - ws.x;
-       if (null !== ss.text && Math.abs(Ks) <= os && bs >= ws.top - cs / 2 && bs <= cs / 2 - ws.bottom) return {
-         x: Es.x,
-         y: Es.y
-       };
-       const Zs = Math.min(0 === Ks ? 1 / 0 : os / Math.abs(Ks), bs > 0 ? (cs / 2 - ws.bottom) / bs : bs < 0 ? (ws.top - cs / 2) / bs : 1 / 0);
-       return !Number.isFinite(Zs) || Zs < 0 ? {
-         x: 50,
-         y: 50
- ... (3 more removed lines; see GitHub link above)
+       keepThawFor(rr) {
+         rr !== this.shownCount && (this.shownCount = rr, this.thaw.clear())
+       }
+       drawRing(rr, Wr, or, mr, xr, Zr) {
+         var dr;
+         const Rr = this.rings.get(rr);
+         if (!Rr) return;
+         const gr = Zr <= Vr;
+         Rr.group.classList.contains("InRange") !== gr && Rr.group.classList.toggle("InRange", gr);
+         let Xr = "";
+         if (Zr <= 24) {
+           let rr = !1;
+           for (let Zr = 0; Zr <= 40; Zr++) {
+             const dr = Zr / 40 * Math.PI * 2;
+             this.target[0] = or + Math.cos(dr) * Vr, this.target[1] = mr + .06, this.target[2] = xr + Math.sin(dr) * Vr;
+             const Rr = Wr.projectWorldPosToViewport(this.target);
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L322-L345` → after: `L1973-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1973-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1973-L1977) · [Before (L322-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L322-L345)

```diff
-     Gs.d(ws, {
-       d: () => us
-     })
-   },
-   43345: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ns
-     });
-     const us = 1e3;
- 
-     function ns(ss, ws) {
-       const Gs = performance.now() + ss;
-       return 0 !== ws && Math.abs(Gs - ws) < us ? ws : Gs
-     }
-   },
-   42532: (ss, ws, Gs) => {
- ... (8 more removed lines; see GitHub link above)
+     const tW = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       eW = rr => `${Math.max(0,(100-rr)/100*1.5).toFixed(1)}s`;
+     var IW = or(43316),
+       vW = or(37320);
+     const MW = "FortsHudActive";
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L348` → after: `L1980-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L1980-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1980-L2003) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L348)

```diff
-         this.style = ss, this.capacity = ws, this.half = Gs, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+         this.api = rr, this.localPlayerId = Wr, this.store = or, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.r … [truncated]
+           x: 0,
+           y: 0,
+           at: Number.NEGATIVE_INFINITY
+         }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = rr => {
+           this.element = rr, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
+         }, this.onBar = rr => {
+           let {
+             duration: Wr
+           } = rr;
+           if (!(Wr >= 300) || !this.holdsLauncher()) return;
+           const or = performance.now();
+           this.firedAt = or, this.readyAt = or + Wr, this.fireMs = Wr
+         }, this.onTouchEnd = rr => {
+           const Wr = rr.changedTouches[0];
+           Wr && rr.target instanceof HTMLCanvasElement && (this.tap = {
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L350-L395` → after: `L2005-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2005-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2005-L2021) · [Before (L350-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L350-L395)

```diff
-       emit(ss, ws, Gs) {
-         var us;
-         let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (Gs === this.lastFrame) return !1;
-         if (this.lastFrame = Gs, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const cs = null !== (us = this.particles) && void 0 !== us ? us : this.make(ss, ws, Gs);
-         return cs && (cs.moveTo(ws, this.half), cs.emit(ns)), !0
-       }
-       make(ss, ws, Gs) {
-         if (Gs - this.failedFrame < this.retryFrames && Gs >= this.failedFrame) return null;
-         const cs = ss.createParticles(function(ss, ws) {
-           var Gs;
-           const [
-             [cs, Es, Ks],
-             [bs, os, Zs]
- ... (30 more removed lines; see GitHub link above)
+       frame() {
+         const rr = this.element;
+         if (!rr) return;
+         const Wr = performance.now(),
+           or = this.store.self.frozenEndsAt > Wr,
+           mr = Math.max(0, this.readyAt - Wr),
+           xr = Math.round(48 * (1 - Math.min(1, mr / this.fireMs))) / 48;
+         xr !== this.shownFill && (this.shownFill = xr, rr.style.setProperty("--fortsReload", String(xr)));
+         const Vr = 0 === mr;
+         Vr !== this.shownReady && (Vr && !1 === this.shownReady && !or && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Vr, rr.classList.toggle("Ready", Vr)), or !== this.shownFrozen && (this.shownFrozen = or, rr.classList.toggle("Frozen", or));
+         const Zr = (0, vW.c)();
+         Zr !== this.shownTapAim && (this.shownTapAim = Zr, rr.classList.toggle("TapAim", Zr)), Vr || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
+         const dr = Zr && this.tapPlaced && Wr < this.tapShownUntil;
+         dr !== this.shownTapVisible && (this.shownTapVisible = dr, rr.classList.toggle("TapShown", dr))
+       }
+       hit() {
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L397-L398` → after: `L2023-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2023-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2023-L2031) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L397-L398)

```diff
-       hide() {
-         this.hidden = !0, this.dispose()
+       clicked() {
+         const rr = performance.now();
+         if (!(this.store.self.frozenEndsAt > rr) && this.holdsLauncher()) {
+           if ((0, vW.c)()) {
+             if (rr - this.tap.at > 150) return;
+             this.placeAtTap()
+           }
+           rr >= this.readyAt - IW.d || rr - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
+         }
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L402` → after: `L2041-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2041-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2041-L2051) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L402)

```diff
-         null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.retryFrames = 0
+         return "Snowball Launcher" === (null === (rr = this.api.iH(this.localPlayerId)) || void 0 === rr ? void 0 : rr.name)
+       }
+       placeAtTap() {
+         const rr = this.element;
+         rr && (this.tapPlaced = !0, rr.style.setProperty("--fortsTapX", `${this.tap.x}px`), rr.style.setProperty("--fortsTapY", `${this.tap.y}px`))
+       }
+       flash(rr, Wr) {
+         const or = this.element;
+         or && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + Wr), or.classList.remove(rr), or.offsetWidth, or.classList.add(rr), window.clearTimeout(this.timers.get(rr)), this.timers.set(rr, window.setTimeout((() => {
+           or.classList.remove(rr)
+         }), Wr)))
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L412-L446` → after: `L2055-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2055-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2055-L2083) · [Before (L412-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L412-L446)

```diff
-       constructor(ss, ws) {
-         this.api = ss, this.style = ws, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, us.isMobile)() ? ws.touch : ws.d … [truncated]
-         const {
-           half: Gs,
-           low: ns,
-           high: cs
-         } = ws.box;
-         this.boxHalfExtents = [Gs, (cs - ns) / 2, Gs]
-       }
-       onAfterRender(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const Gs = performance.now(),
-           us = 0 === this.lastMs ? 0 : Math.min(Gs - this.lastMs, 250) / 1e3;
-         this.lastMs = Gs;
-         const {
-           half: ns,
- ... (19 more removed lines; see GitHub link above)
+       constructor(rr) {
+         this.api = rr, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
+       }
+       add(rr, Wr) {
+         const or = document.createElement("div");
+         or.className = "FortsSplat Froze", or.hidden = !0;
+         for (let xr = 0; xr < 8; xr++) {
+           const rr = document.createElement("i");
+           rr.style.rotate = 45 * xr + "deg", or.append(rr)
+         }
+         const mr = document.createElement("b");
+         mr.textContent = "FROZEN!", or.append(mr), this.root.append(or), this.splats.push({
+           element: or,
+           victimId: rr,
+           feet: Wr,
+           until: performance.now() + 800
+ ... (13 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L449-L450` → after: `L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2086) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L449-L450)

```diff
-         var ss;
-         null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
+         this.root.remove(), this.splats = []
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L452-L459` → after: `L2088-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2088-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2088-L2169) · [Before (L452-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L452-L459)

```diff
-       hasRoof(ss) {
-         let [ws, Gs, us] = ss;
-         const ns = Math.floor(ws),
-           cs = Math.floor(us);
-         let Es = 0;
-         for (let Ks = Math.floor(Gs) + 1; Ks <= Math.floor(Gs) + this.style.box.high; Ks++)
-           if (Es = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ns, Ks, cs)) ? Es + 1 : 0, Es >= this.style.roofThickness) return !0;
-         return !1
+     }
+     const HW = {
+       ...nr.d,
+       desktop: {
+         capacity: 1400,
+         perS: 120
+       },
+       touch: {
+         capacity: 600,
+         perS: 50
+       },
+       roofThickness: 1
+     };
+     const uW = function(rr, Wr, or, mr) {
+       let {
+         localPlayerId: xr
+ ... (66 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L463` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2173) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L463)

```diff
-   43354: (ss, ws, Gs) => {
+   63983: (rr, Wr, or) => {
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L465` → after: `L2175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2175) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L465)

```diff
-       e: () => Es
+       c: () => Zr
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L467-L469` → after: `L2177-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2177-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2177-L2179) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L467-L469)

```diff
-     var us = Gs(2365),
-       ns = Gs(43329),
-       cs = Gs(1481);
+     var mr = or(2376),
+       xr = or(63960),
+       Vr = or(1425);
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L476-L477` → after: `L2186-L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2186-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2186-L2187) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L476-L477)

```diff
-       const Es = (0, us.f)("localPlayerAlive");
-       return (0, ns.n)() ? null : (0, cs.jsxs)(cs.Fragment, {
+       const Zr = (0, mr.j)("localPlayerAlive");
+       return (0, xr.o)() ? null : (0, Vr.jsxs)(Vr.Fragment, {
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L482` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2192) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L482)

```diff
-   43357: (ss, ws, Gs) => {
+   63986: (rr, Wr, or) => {
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L484` → after: `L2194-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2194-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2194-L2195) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L484)

```diff
-       c: () => ks,
+       d: () => Nr,
+       f: () => zr,
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L486-L487` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2197) · [Before (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L486-L487)

```diff
-       j: () => xs,
-       n: () => Qs
+       j: () => Ur
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L489-L490` → after: `L2199-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2199-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2199-L2200) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L489-L490)

```diff
-     var us = Gs(67),
-       ns = Gs(1294),
+     var mr = or(68),
+       xr = or(1247),
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L492-L497` → after: `L2202-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2202-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2202-L2207) · [Before (L492-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L492-L497)

```diff
-       Es = Gs(1656),
-       Ks = Gs(37527),
-       bs = Gs(40655),
-       os = Gs(22),
-       Zs = Gs(1389),
-       Us = Gs(1481);
+       Zr = or(1644),
+       dr = or(37595),
+       Rr = or(40518),
+       gr = or(20),
+       Xr = or(1329),
+       nr = or(1425);
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L510` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2220) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L510)

```diff
-       } = (0, Ks.q)(bs, Zs);
+       } = (0, dr.G)(Rr, Xr);
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L542` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2252) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L542)

```diff
-       } = (0, Zs.B)(), Ks = (0, bs.k)(ws ? 0 : us);
+       } = (0, Xr.v)(), dr = (0, Rr.i)(Wr ? 0 : mr);
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L579` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2289) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L579)

```diff
-       } = (0, Zs.B)();
+       } = (0, Xr.v)();
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L603` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2313) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L603)

```diff
-       } = (0, Zs.B)(), {
+       } = (0, Xr.v)(), {
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L605` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2315) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L605)

```diff
-       } = (0, os.t)(["isTouchScreen"]);
+       } = (0, gr.s)(["isTouchScreen"]);
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L619` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2329) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L619)

```diff
-       } = (0, Zs.B)();
+       } = (0, Xr.v)();
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L631` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2341) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L631)

```diff
-   43329: (ss, ws, Gs) => {
+   63960: (rr, Wr, or) => {
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L633-L635` → after: `L2343-L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2343-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2343-L2344) · [Before (L633-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L633-L635)

```diff
-       c: () => Us,
-       g: () => ks,
-       i: () => qs,
+       e: () => nr,
+       h: () => Nr,
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L637` → after: `L2346-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2346-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2346-L2347) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L637)

```diff
-       n: () => xs,
+       k: () => Sr,
+       o: () => Er,
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L640-L641` → after: `L2350-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2350-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2350-L2351) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L640-L641)

```diff
-     var us = Gs(67),
-       ns = Gs(1294),
+     var mr = or(68),
+       xr = or(1247),
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L643-L646` → after: `L2353-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2353-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2353-L2356) · [Before (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L643-L646)

```diff
-       Es = Gs(2365),
-       Ks = Gs(3841),
-       bs = Gs(1449),
-       os = Gs(1481);
+       Zr = or(2376),
+       dr = or(3880),
+       Rr = or(1392),
+       gr = or(1425);
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L649-L650` → after: `L2359-L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2359-L2360) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L649-L650)

```diff
-       const ss = (0, Es.f)("hiddenPlayerNames");
-       return (0, us.useCallback)((ws => "" === ws ? "" : (0, bs.g)(ws, ss)), [ss])
+       const rr = (0, Zr.j)("hiddenPlayerNames");
+       return (0, mr.useCallback)((Wr => "" === Wr ? "" : (0, Rr.e)(Wr, rr)), [rr])
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L658` → after: `L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2368) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L658)

```diff
-       const us = null === (ws = (0, Es.f)("players").byId[Gs]) || void 0 === ws ? void 0 : ws.cosmetics;
+       const mr = null === (Wr = (0, Zr.j)("players").byId[or]) || void 0 === Wr ? void 0 : Wr.cosmetics;
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L660` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2370) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L660)

```diff
-         cosmetics: null !== us && void 0 !== us ? us : {}
+         cosmetics: null !== mr && void 0 !== mr ? mr : {}
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L665` → after: `L2375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2375) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L665)

```diff
-       return (0, Es.e)("players", (ss => ss.localId))
+       return (0, Zr.h)("players", (rr => rr.localId))
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L669` → after: `L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2379) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L669)

```diff
-       return (0, Es.e)("connectedGame", (ss => ss.replay))
+       return (0, Zr.h)("connectedGame", (rr => rr.replay))
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L703-L834` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2413) · [Before (L703-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L703-L834)

```diff
-   43669: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Us,
-       g: () => bs
-     });
-     var us = Gs(3603),
-       ns = Gs(42532);
- 
-     function cs(ss, ws, Gs, us) {
-       let [ns, cs, Es] = ss;
-       return [{
-         timeFraction: 0,
-         minColor: [ns, cs, Es, 0]
-       }, {
-         timeFraction: Gs,
-         minColor: [ns, cs, Es, ws]
- ... (116 more removed lines; see GitHub link above)
+   64064: (rr, Wr, or) => {
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L836-L837` → after: `L2415-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2415-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2415-L2416) · [Before (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L836-L837)

```diff
-       c: () => Es,
-       e: () => cs
+       d: () => Zr,
+       h: () => Vr
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L857` → after: `L2436-L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2436-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2436-L2515) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L857)

```diff
-       us.x === ws && us.y === Gs || (us.x = ws, us.y = Gs, ss.style.translate = `${ws}vw ${Gs}vh`)
+       mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
+     }
+   },
+   43316: (rr, Wr, or) => {
+     function mr(rr) {
+       return void 0 !== rr && null !== rr && rr > 0 ? rr : void 0
+     }
+ 
+     function xr(rr, Wr) {
+       var or, xr;
+       const Vr = rr.msPerRound,
+         Zr = mr(Wr.fireRate),
+         dr = void 0 === Zr ? void 0 : 60 / Zr * 1e3,
+         Rr = null !== dr && void 0 !== dr ? dr : Vr,
+         gr = mr(Wr.fireRateWithHeldTouch),
+         Xr = void 0 === gr ? Rr : 60 / gr * 1e3,
+ ... (64 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L1-L2)

```diff
- export const id = 35;
- export const ids = [35];
+ export const id = 36;
+ export const ids = [36];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4)

```diff
-   43820: (ss, ws, Gs) => {
+   64654: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8)

```diff
-     var us = Gs(37389);
+     var mr = or(37464);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L12-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14)

```diff
-       if ("parenthetical-seconds" === ws) return ` (${ss}s)`;
-       const us = `${Math.floor(ss/60)}:${(ss%60).toString().padStart(2,"0")}`;
-       return Gs ? `${Gs}${us}` : us
+       if ("parenthetical-seconds" === Wr) return ` (${rr}s)`;
+       const mr = `${Math.floor(rr/60)}:${(rr%60).toString().padStart(2,"0")}`;
+       return or ? `${or}${mr}` : mr
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22)

```diff
-       Ks.content = [...null !== (Es = ns.baseNametag.content) && void 0 !== Es ? Es : [], {
+       dr.content = [...null !== (Zr = xr.baseNametag.content) && void 0 !== Zr ? Zr : [], {
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27)

```diff
-         str: `: ${(0,us.b)(cs)}`
+         str: `: ${(0,mr.c)(Vr)}`
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42)

```diff
-         vo: ss => {
+         yn: rr => {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57)

```diff
-             if ("content" === ns.location) Us.content = [...null !== (Gs = ns.baseNametag.content) && void 0 !== Gs ? Gs : [], Zs];
+             if ("content" === xr.location) nr.content = [...null !== (or = xr.baseNametag.content) && void 0 !== or ? or : [], Xr];
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108)

```diff
-   37389: (ss, ws, Gs) => {
+   37464: (rr, Wr, or) => {
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110-L111)

```diff
-       b: () => ns,
-       e: () => Es
+       c: () => xr,
+       f: () => Zr
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302)

```diff
-           return Gs >= 10 ? `${ws}${Gs.toFixed(1).replace(/\.0$/,"")}` : `${ws}${Gs.toFixed(2).replace(/\.?0+$/,"")}`
+           return or >= 10 ? `${Wr}${or.toFixed(1).replace(/\.0$/,"")}` : `${Wr}${or.toFixed(2).replace(/\.?0+$/,"")}`
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306)

```diff
-       const ns = ws < 0n ? -ws : ws,
+       const xr = Wr < 0n ? -Wr : Wr,
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309)

```diff
-       if (Es.length <= Gs) return `${cs}${Es}`;
+       if (Zr.length <= or) return `${Vr}${Zr}`;
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311)

```diff
-       if (Ks < 3) return `${cs}${Es}`;
+       if (dr < 3) return `${Vr}${Zr}`;
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315)

```diff
-         return `${cs}${ws?`${ss}.${ws}`:ss}e${Es.length-1}`
+         return `${Vr}${Wr?`${rr}.${Wr}`:rr}e${Zr.length-1}`
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322)

```diff
-       return xs = Ps >= 100 ? Math.floor(Ps).toString() : Ps >= 10 ? Ps.toFixed(1).replace(/\.0$/, "") : Ps.toFixed(2).replace(/\.?0+$/, ""), `${cs}${xs}${os}`
+       return Er = Sr >= 100 ? Math.floor(Sr).toString() : Sr >= 10 ? Sr.toFixed(1).replace(/\.0$/, "") : Sr.toFixed(2).replace(/\.?0+$/, ""), `${Vr}${Er}${gr}`
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350)

```diff
-           if (ss >= 1e3) return `${Gs}${ws.toExponential(2).replace("e+","e")}`;
+           if (rr >= 1e3) return `${or}${Wr.toExponential(2).replace("e+","e")}`;
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353)

```diff
-           return cs = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${Gs}${cs}${ns}`
-         } return `${Gs}${ws}`
+           return Vr = rr >= 100 ? Math.floor(rr).toString() : rr >= 10 ? rr.toFixed(1).replace(/\.0$/, "") : rr.toFixed(2).replace(/\.?0+$/, ""), `${or}${Vr}${xr}`
+         } return `${or}${Wr}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844)

#### 1. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1-L2)

```diff
- export const id = 36;
- export const ids = [36];
+ export const id = 37;
+ export const ids = [37];
```

#### 2. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L4)

```diff
-   42035: (ss, ws, Gs) => {
+   43270: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L8-L9) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L10)

```diff
-       i: () => Es,
+       h: () => gr,
+       j: () => xr,
```

#### 4. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L13-L14` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L12) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L13-L14)

```diff
-       r: () => os,
-       t: () => cs
+       r: () => Rr
```

#### 5. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L47` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L41) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L47)

```diff
-   43224: (ss, ws, Gs) => {
+   43450: (rr, Wr, or) => {
```

#### 6. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L75` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L69) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L75)

```diff
-       d: () => ns
+       c: () => xr
```

#### 7. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L78` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L72) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L78)

```diff
-   43218: (ss, ws, Gs) => {
+   43442: (rr, Wr, or) => {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L239` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L233) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L239)

```diff
-   41264: (ss, ws, Gs) => {
+   42612: (rr, Wr, or) => {
```

#### 9. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L241-L244` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L235-L236) · [Before (L241-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L241-L244)

```diff
-       e: () => cs,
-       i: () => os,
-       j: () => bs,
-       l: () => Es
+       d: () => Rr,
+       g: () => dr
```

#### 10. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L246-L248` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L238-L239) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L246-L248)

```diff
-     var us = Gs(129);
-     const ns = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-       cs = "PetRoot";
+     var mr = or(128);
+     const xr = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L255` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L246) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L255)

```diff
-       return null !== (ws = (0, us.b)(Es, ss)) && void 0 !== ws ? ws : null
+       return null !== (Wr = (0, mr.d)(Vr, rr)) && void 0 !== Wr ? Wr : null
```

#### 12. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L260` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L251) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L260)

```diff
-       return null !== (ws = (0, us.b)(Ks, ss)) && void 0 !== ws ? ws : null
+       return null !== (Wr = (0, mr.d)(Zr, rr)) && void 0 !== Wr ? Wr : null
```

#### 13. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L263` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L254) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L263)

```diff
-   43215: (ss, ws, Gs) => {
+   43437: (rr, Wr, or) => {
```

#### 14. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L265-L268` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L256-L259) · [Before (L265-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L265-L268)

```diff
-       c: () => Ks,
-       e: () => os,
-       i: () => bs,
-       j: () => Us
+       d: () => Rr,
+       h: () => Xr,
+       k: () => gr,
+       l: () => Sr
```

#### 15. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L270-L273` → after: `L261-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L261-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L261-L388) · [Before (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L270-L273)

```diff
-     var us = Gs(129),
-       ns = Gs(2930),
-       cs = Gs(43218);
-     const Es = ["hat", "head"];
+     var mr = or(128),
+       xr = or(2950),
+       Vr = or(43442);
+     const Zr = {
+         hat: {
+           hat_0_0: 132,
+           hat_0_1: 132,
+           hat_0_2: 132,
+           hat_0_3: 132,
+           hat_0_4: 132,
+           hat_0_5: 132,
+           hat_0_6: 132,
+           hat_13_0: 147,
+           hat_13_1: 147,
+           hat_13_2: 147,
+           hat_13_3: 147,
+ ... (112 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L284` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L399) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L284)

```diff
-         }, this.Vq = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+         }, this.nU = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
```

#### 17. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L294` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L409) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L294)

```diff
-           Vq: Ks,
+           nU: dr,
```

#### 18. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L319` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L434) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L319)

```diff
-         return this.started ? Es.yaw += ((ls = Ms - Es.yaw) - 2 * Math.PI * Math.round(ls / (2 * Math.PI))) * Math.min(8 * cs, 1) : Es.yaw = Ms, this.started = !0, Es.seated = "perched" === Ps && this.perchLocked, Es.clip = null === (ws = ns.clips) || void 0 === ws ? void 0 : ws[ … [truncated]
+         return this.started ? Zr.yaw += ((Dr = zr - Zr.yaw) - 2 * Math.PI * Math.round(Dr / (2 * Math.PI))) * Math.min(8 * Vr, 1) : Zr.yaw = zr, this.started = !0, Zr.seated = "perched" === nr && this.perchLocked, Zr.clip = null === (Wr = xr.clips) || void 0 === Wr ? void 0 : Wr[ … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L356-L357` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L471-L472) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L356-L357)

```diff
-         const bs = (0, us.b)(cs.c[Ks], Es);
-         void 0 !== bs && bs > Gs && !Zs((0, us.b)(ns.h[Ks], Es), ws) && (Gs = bs)
+         const Rr = (0, mr.d)(Zr[Vr], dr);
+         void 0 !== Rr && Rr > or && !nr((0, mr.d)(xr.g[Vr], dr), Wr) && (or = Rr)
```

#### 20. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L364` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L479) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L364)

```diff
-       const us = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== Gs ? Gs : [];
+       const mr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== or ? or : [];
```

#### 21. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L376` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L491) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L376)

```diff
-   7121: (ss, ws, Gs) => {
+   7063: (rr, Wr, or) => {
```

#### 22. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L381-L564` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L496-L497) · [Before (L381-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L381-L564)

```diff
-     var us = Gs(7128),
-       ns = Gs(405);
-     const cs = 120,
-       Es = 260,
-       Ks = 1.15,
-       bs = 1.2,
-       os = 2,
-       Zs = 1.08,
-       Us = .8,
-       Ps = .95,
-       xs = 8,
-       qs = "[\"')\\]\u300d\u300f\uff09]*",
-       ks = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${qs}$`),
-       Qs = new RegExp(`[?\uff1f]${qs}$`),
-       Ms = new RegExp(`[!\uff01]${qs}$`),
-       ls = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (168 more removed lines; see GitHub link above)
+     var mr = or(7071),
+       xr = or(20);
```

#### 23. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L621` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L554) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L621)

```diff
-       if (!cs || !Es || !ns.e.get("soundOnFromAd")) return () => {};
+       if (!Vr || !Zr || !xr.d.get("soundOnFromAd")) return () => {};
```

#### 24. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L623` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L556) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L623)

```diff
-       return null === (Gs = Ks._autoResume) || void 0 === Gs || Gs.call(Ks), Zs(cs, Es, ss, ws, ns.e.get("soundVolume"), (() => {
+       return null === (or = dr._autoResume) || void 0 === or || or.call(dr), Xr(Vr, Zr, rr, Wr, xr.d.get("soundVolume"), (() => {
```
