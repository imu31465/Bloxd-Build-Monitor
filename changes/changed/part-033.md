# Changed — Bundle Modifications Report (Part 033 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `33 / 76` (**348** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5)

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L837-L842` → after: `L524-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L524-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L524-L526) · [Before (L837-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L837-L842)

```diff
-     function At(tt, pt, ht, At) {
-       const [bt, Ut] = Rt(tt, pt, At), Gt = Lt.g - ht;
-       return {
-         rotation: Gt,
-         transform: `rotate(${Gt}rad) translate(-${bt}%, -${Ut}%)`
-       }
+     function pr(rr) {
+       const Wr = 100 / 3;
+       return [rr % 3 * Wr, Math.floor(rr / 3) * Wr]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L844-L853` → after: `L528-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L528-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L528-L537) · [Before (L844-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L844-L853)

```diff
-   },
-   42776: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Lt,
-       f: () => At
-     });
-     const Lt = 1 / .6,
-       Rt = {
-         kind: "smokePuff"
-       };
+ 
+     function Kr(rr, Wr, or) {
+       return function(rr, Wr, or, mr, xr) {
+         const Vr = or / 3,
+           Zr = rr => Math.min(2, Math.max(0, Math.floor(rr / Vr)));
+         return 3 * Zr(xr - Wr) + 2 - Zr(mr - rr)
+       }(rr.santaMarketMinX, rr.santaMarketMinZ, rr.santaMarketSize, Wr, or)
+     }
+     const Lr = "secretSantaDistrictEntered",
+       lr = "data-here";
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L855-L856` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L539-L540) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L855-L856)

```diff
-       constructor(tt, pt, ht) {
-         this.style = tt, this.capacity = pt, this.half = ht, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       constructor() {
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L858-L903` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L542-L543) · [Before (L858-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L858-L903)

```diff
-       emit(tt, pt, ht) {
-         var Lt;
-         let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (ht === this.lastFrame) return !1;
-         if (this.lastFrame = ht, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const At = null !== (Lt = this.particles) && void 0 !== Lt ? Lt : this.make(tt, pt, ht);
-         return At && (At.moveTo(pt, this.half), At.emit(Rt)), !0
-       }
-       make(tt, pt, ht) {
-         if (ht - this.failedFrame < this.retryFrames && ht >= this.failedFrame) return null;
-         const At = tt.createParticles(function(tt, pt) {
-           var ht;
-           const [
-             [At, bt, Ut],
-             [Gt, et, kt]
- ... (30 more removed lines; see GitHub link above)
+       reset() {
+         this.here = -1, this.bannerAt = [], this.setBanner(null)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L905-L906` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L545-L546) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L905-L906)

```diff
-       hide() {
-         this.hidden = !0, this.dispose()
+       unbind() {
+         this.drawnHere = -1, this.drawnCell = null
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L908-L910` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L548-L549) · [Before (L908-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L908-L910)

```diff
-       dispose() {
-         var tt;
-         null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
+       getBanner() {
+         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L912-L930` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L551) · [Before (L912-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L912-L930)

```diff
-     }
-   },
-   43968: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Rt
-     });
-     var Lt = ht(97);
-     class Rt {
-       constructor(tt, pt) {
-         this.api = tt, this.style = pt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Lt.isMobile)() ? pt.touch : pt.d … [truncated]
-         const {
-           half: ht,
-           low: Rt,
-           high: At
-         } = pt.box;
-         this.boxHalfExtents = [ht, (At - Rt) / 2, ht]
- ... (3 more removed lines; see GitHub link above)
+       update(rr, Wr, or, mr, xr) {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L932-L954` → after: `L553-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L553-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L553-L577) · [Before (L932-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L932-L954)

```diff
-           Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
-         this.lastMs = ht;
-         const {
-           half: Rt,
-           low: At,
-           high: bt
-         } = this.style.box, Ut = Math.hypot(tt[0] - this.last[0], tt[1] - this.last[1], tt[2] - this.last[2]) > Rt;
-         if (this.last[0] = tt[0], this.last[1] = tt[1], this.last[2] = tt[2], Ut && this.dispose(), (Ut || ht >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = ht + 250, this.roofed = this.hasRoof(tt)), !this.api.particlesEnabled()) return void this.dispose();
-         const Gt = this.tier.perS * pt;
-         if (this.roofed || Gt <= 0) return void(this.budget = 0);
-         const et = this.at;
-         let kt;
-         et[0] = tt[0], et[1] = tt[1] + (At + bt) / 2, et[2] = tt[2], this.system ? (this.budget = Math.min(this.budget + Gt * Lt, Gt / 4), kt = Math.floor(this.budget), this.budget -= kt) : (this.system = this.api.createParticles({
-           ...this.style.particles,
-           capacity: this.tier.capacity,
-           emitRate: 0
- ... (7 more removed lines; see GitHub link above)
+           Zr = 100 / rr.santaMarketSize,
+           dr = 4 + .008 * Math.min(1e3, Vr - this.lastAt),
+           Rr = Math.hypot(Wr - this.lastLeft, or - this.lastTop) > dr * Zr;
+         this.lastLeft = Wr, this.lastTop = or, this.lastAt = Vr;
+         const gr = Rr ? -1 : this.here,
+           Xr = function(rr, Wr, or, mr, xr) {
+             if (rr >= 0) {
+               const Wr = 100 / 3,
+                 [Vr, Zr] = pr(rr);
+               if (or >= Vr - xr && or <= Vr + Wr + xr && mr >= Zr - xr && mr <= Zr + Wr + xr) return rr
+             }
+             return Wr
+           }(gr, mr, Wr, or, 1.5 * Zr);
+         if (Xr !== this.here) {
+           var nr, Sr;
+           this.here = Xr;
+ ... (9 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L957-L958` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L580) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L957-L958)

```diff
-         var tt;
-         null === (tt = this.system) || void 0 === tt || tt.dispose(), this.system = null
+         this.unbind(), this.reset()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L960-L967` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L582-L583) · [Before (L960-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L960-L967)

```diff
-       hasRoof(tt) {
-         let [pt, ht, Lt] = tt;
-         const Rt = Math.floor(pt),
-           At = Math.floor(Lt);
-         let bt = 0;
-         for (let Ut = Math.floor(ht) + 1; Ut <= Math.floor(ht) + this.style.box.high; Ut++)
-           if (bt = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Rt, Ut, At)) ? bt + 1 : 0, bt >= this.style.roofThickness) return !0;
-         return !1
+       setBanner(rr) {
+         null === rr && null === this.banner || (this.banner = rr, Br.l.Un(Lr, rr))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L970-L1028` → after: `L586-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L586-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L586-L594) · [Before (L970-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L970-L1028)

```diff
-   },
-   43974: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => mt,
-       h: () => Gt
-     });
-     var Lt = ht(3658),
-       Rt = ht(42776);
- 
-     function At(tt, pt, ht, Lt) {
-       let [Rt, At, bt] = tt;
-       return [{
-         timeFraction: 0,
-         minColor: [Rt, At, bt, 0]
-       }, {
-         timeFraction: ht,
- ... (43 more removed lines; see GitHub link above)
+     const Fr = {
+         blend: "person-walking",
+         clues: "magnifying-glass",
+         bells: "bells",
+         tree: "tree-christmas",
+         coal: "coins",
+         caught: "eyes",
+         coaled: "user-secret",
+         give: "gift"
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1030-L1069` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L596-L598) · [Before (L1030-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1030-L1069)

```diff
-       et = [.9, 1.2],
-       kt = [.04, .1],
-       mt = {
-         box: {
-           half: 16,
-           low: -2,
-           high: 14
-         },
-         desktop: {
-           capacity: 1200,
-           perS: 900
-         },
-         touch: {
-           capacity: 480,
-           perS: 360
-         },
- ... (24 more removed lines; see GitHub link above)
+       ar = ["blend", "clues", "bells", "tree", "coal"],
+       Cr = "secretSantaGiftedTipNext";
+     const Ar = "secretSantaTipChanged";
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1072` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L601) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1072)

```diff
-         this.value = null, this.listeners = new Set
+         this.shown = null, this.count = 0, this.vx = null, this.hideTimer = null
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1074-L1078` → after: `L603-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L603-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L603-L622) · [Before (L1074-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1074-L1078)

```diff
-       set(tt) {
-         if (tt !== this.value) {
-           this.value = tt;
-           for (const tt of this.listeners) tt()
-         }
+       Tn(rr) {
+         this.clearTimers(), this.vx = setTimeout((() => {
+           var Wr;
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
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1080-L1083` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L624-L625) · [Before (L1080-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1080-L1083)

```diff
-       claim(tt) {
-         return this.set(tt), () => {
-           this.value === tt && this.set(null)
-         }
+       show(rr) {
+         this.clearTimers(), this.showNow(rr)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1085-L1086` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L627-L628) · [Before (L1085-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1085-L1086)

```diff
-       get() {
-         return this.value
+       clear() {
+         this.clearTimers(), this.set(null)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1088-L1091` → after: `L630-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L630-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L630-L645) · [Before (L1088-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1088-L1091)

```diff
-       subscribe(tt) {
-         return this.listeners.add(tt), () => {
-           this.listeners.delete(tt)
-         }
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
+       }
+       clearTimers() {
+         this.vx && (clearTimeout(this.vx), this.vx = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1094-L1099` → after: `L648-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L648-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L648-L1816) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1094-L1099)

```diff
- 
-     function At(tt) {
-       const [pt, ht] = (0, Lt.useState)((() => tt.get()));
-       return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
-         ht(tt.get())
-       })))), [tt]), pt
+     class wr {
+       constructor(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.at = rr, this.minSpanMs = Wr, this.element = null, this.animation = null
+       }
+       bind(rr, Wr, or) {
+         this.element = rr, this.run(Wr, or)
+       }
+       run(rr) {
+         var Wr;
+         let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
+         if (null === (Wr = this.animation) || void 0 === Wr || Wr.cancel(), this.animation = null, !this.element || null === rr) return;
+         const mr = Math.max(1, or, this.minSpanMs),
+           xr = mr - or,
+           Vr = rr => Math.max(0, Math.min(1, rr / mr));
+         this.animation = this.element.animate([this.at(Vr(Math.max(0, rr) + xr)), this.at(Vr(xr))], {
+ ... (1153 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1101-L1114` → after: `L1818-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1818-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1818-L1819) · [Before (L1101-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1101-L1114)

```diff
-   },
-   40760: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => kt,
-       d: () => Tt,
-       h: () => it,
-       l: () => et
-     });
-     var Lt = ht(22),
-       Rt = ht(3914),
-       At = ht(3918),
-       bt = ht(3921),
-       Ut = ht(4079),
-       Gt = ht(26);
+     const HW = [],
+       uW = [BW, cW, kW];
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1116-L1117` → after: `L1821-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1821-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1821-L1865) · [Before (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1116-L1117)

```diff
-     function et(tt, pt) {
-       return (!(0, bt.b)() || 0 === tt && 0 === pt) && (0, At.r)(Rt.f.Joystick, 0, tt, pt, 0)
+     function TW(rr) {
+       var Wr, or;
+       let {
+         controller: mr
+       } = rr;
+       const xr = (0, Er.i)(hr, mr.getView());
+       return (0, Mr.jsxs)(Mr.Fragment, {
+         children: [xr.shown && (0, Mr.jsx)(JW, {
+           bells: xr.bells
+         }), (0, Mr.jsx)("div", {
+           ref: mr.bindFlash,
+           className: "SecretSantaFlash",
+           "aria-hidden": "true"
+         }), (0, Mr.jsx)(dW, {
+           controller: mr,
+           naughtyEndsAt: xr.naughtyEndsAt
+ ... (29 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1130` → after: `L1869-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1869-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1869-L1912) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1130)

```diff
-       return tt.classList.contains("TouchKeyHit") && Ot() ? null : tt.firstElementChild
+       let {
+         controller: Wr,
+         market: or,
+         hint: mr,
+         pulse: Vr,
+         treeLightsOn: Zr,
+         rush: Rr,
+         santaDistricts: gr
+       } = rr;
+       const {
+         t: Xr
+       } = (0, nr.v)(), [Sr, Er] = (0, xr.useState)(null);
+       (0, Yr.s)(Sr, sW);
+       const Br = Rr ? gr : HW;
+       return (0, Mr.jsx)("div", {
+         ref: Er,
+ ... (28 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1134-L1139` → after: `L1916-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1916-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1916-L1929) · [Before (L1134-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1134-L1139)

```diff
-       return tt.classList.contains("TouchKeyHit") && !tt.classList.contains("CanvasZone") ? {
-         whole: !Ot(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: rt(mt(tt))
+       const Wr = () => {
+         const Wr = rr.getBoundingClientRect();
+         let or = 0;
+         for (const rr of PW()) rr.left < Wr.right && rr.right > Wr.left && (or = Math.max(or, rr.bottom));
+         const mr = (0, Yr.o)(Wr.left, Wr.right, or);
+         yW(rr, "--ss-map-top", or + 6), yW(rr, "--ss-map-bottom", null === mr ? null : (0, Yr.i)(rr) - mr + 6)
+       };
+       Wr();
+       const or = iW(Wr);
+       return {
+         layout: Wr,
+         clear: () => {
+           or(), rr.style.removeProperty("--ss-map-top"), rr.style.removeProperty("--ss-map-bottom")
+         }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1143-L1144` → after: `L1933-L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1933-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1933-L1935) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1143-L1144)

```diff
-     function Ot() {
-       return document.documentElement.classList.contains(Ut.n)
+     function yW(rr, Wr, or) {
+       const mr = null === or ? "" : `${Math.ceil(or)}px`;
+       rr.style.getPropertyValue(Wr) !== mr && rr.style.setProperty(Wr, mr)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1148-L1150` → after: `L1939-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1939-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1939-L1949) · [Before (L1148-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1148-L1150)

```diff
-       return !(tt instanceof HTMLElement) || tt.offsetWidth <= 0 || tt.offsetHeight <= 0 ? null : {
-         width: tt.offsetWidth,
-         height: tt.offsetHeight
+       const Wr = document.querySelector(`.${xW.r}`),
+         or = new ResizeObserver(rr);
+       for (const Vr of [document.querySelector(`.${xW.q}`), Wr]) Vr && or.observe(Vr);
+       const mr = new MutationObserver(rr),
+         xr = null === Wr || void 0 === Wr ? void 0 : Wr.querySelector(".TopRightElementsRight");
+       return xr && mr.observe(xr, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), () => {
+         or.disconnect(), mr.disconnect()
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1155-L1156` → after: `L2155-L2172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L2155-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2155-L2172) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1155-L1156)

```diff
-       const ht = tt => Math.min(65535, Math.round(4 * tt));
-       return (ht(tt) | ht(pt) << 16) >>> 0
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return [{
+         timeFraction: 0,
+         minColor: [rr[0], rr[1], rr[2], or],
+         maxColor: [Wr[0], Wr[1], Wr[2], or]
+       }, {
+         timeFraction: 1,
+         minColor: [rr[0], rr[1], rr[2], 0],
+         maxColor: [Wr[0], Wr[1], Wr[2], 0]
+       }]
+     }
+ 
+     function So(rr, Wr, or) {
+       let [mr, xr, Vr] = rr;
+       return {
+         pos1: [mr - Wr, xr, Vr - Wr],
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1161-L1163` → after: `L2258-L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L2258-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2258-L2439) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1161-L1163)

```diff
-         x: tt.left + tt.width / 2,
-         y: tt.top + tt.height / 2,
-         radius: Math.min(tt.width, tt.height) / 2
+         texture: "glint",
+         ...So(rr, .9, 1.9),
+         dir1: [-.5, .6, -.5],
+         dir2: [.5, 1.6, .5],
+         minEmitPower: .6,
+         maxEmitPower: 1.2,
+         minLifeTime: .8,
+         maxLifeTime: 1.5,
+         minSize: .05,
+         maxSize: .13,
+         manualEmitCount: Wr,
+         gravity: [0, .4, 0],
+         velocityGradients: [{
+           timeFraction: 0,
+           factor: 1,
+           factor2: 1
+ ... (166 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1166` → after: `L2442-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L2442-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2442-L2488) · [Before (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1166)

```diff
-     const it = new class {
+     class wo {
+       constructor(rr) {
+         this.api = rr, this.wait = null
+       }
+       Tn(rr) {
+         const Wr = performance.now();
+         this.wait = {
+           min: rr.santaFlyoverMin,
+           max: rr.santaFlyoverMax,
+           start: rr.santaFlyoverStart,
+           until: Wr + rr.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: Wr
+         }
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1168-L1180` → after: `L2490-L2520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L2490-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2490-L2520) · [Before (L1168-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1168-L1180)

```diff
-         this.write = tt, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
-       }
-       set(tt, pt) {
-         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         pt ? this.elements.set(tt, {
-           element: pt,
-           hidden: ht
-         }) : this.elements.delete(tt), this.measureOne(tt)
-       }
-       measure() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           left: this.canvasLeft,
-           top: this.canvasTop
+         this.api = rr, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
+           this.Cn()
+         }), 5e3), this.resized = () => {
+           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
+             this.timer = null, this.Cn()
+           }), 400)
+         }, window.addEventListener("resize", this.resized), this.Cn()
+       }
+       resend() {
+         this.sent = null, this.Cn()
+       }
+       dispose() {
+         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
+       }
+       Cn() {
+         var rr, Wr, or;
+ ... (15 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1182-L1202` → after: `L2522-L2618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L2522-L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2522-L2618) · [Before (L1182-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1182-L1202)

```diff
-         this.canvasLeft = tt.left, this.canvasTop = tt.top;
-         for (const pt of this.elements.keys()) this.measureOne(pt)
-       }
-       hitZone(tt, pt) {
-         let ht = null,
-           Lt = 1;
-         for (const Rt of this.elements.keys()) {
-           const At = this.shown(Rt);
-           if (!At) continue;
-           const {
-             rect: bt,
-             element: Ut
-           } = At, Gt = Kt(bt), et = Math.max(0, bt.width / 2 - Gt.radius), kt = Math.max(0, bt.height / 2 - Gt.radius), Tt = Math.max(0, Math.abs(tt - Gt.x) - et), Ot = Math.max(0, Math.abs(pt - Gt.y) - kt), ft = Ut.firstElementChild;
-           let it = Math.hypot(Tt, Ot) / Gt.radius;
-           const qt = rt(mt(Ut));
-           qt && (it = Math.min(it, Math.max(2 * Math.abs(tt - Gt.x) / qt.width, 2 * Math.abs(pt - Gt.y) / qt.height))), it < Lt && (ht = {
- ... (5 more removed lines; see GitHub link above)
+         const Xr = {
+           santaViewAspect: dr,
+           santaTagScale: Rr
+         };
+         this.api.sendMessageToServer("secretSantaView", Xr)
+       }
+     }
+     var ho = or(64402),
+       co = or(64410),
+       bo = or(40341);
+     const Go = [{
+         icon: "user-secret",
+         title: "secretSantaHud:introHideTitle",
+         line: "secretSantaHud:introHide"
+       }, {
+         icon: "gift",
+ ... (81 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1204` → after: `L2620-L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L2620-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2620-L2650) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1204)

```diff
-         return ht
+         if ("intro" === this.stage) {
+           if (this.drawClosable(this.closable(Wr)), this.snowCleared ||= or <= 0, !(Wr >= this.introUntil || this.snowCleared && or > 0)) return void this.draw(mr);
+           this.fadeOut(Wr, this.drawn)
+         }
+         const xr = this.outFrom * (1 - (Wr - this.stageAt) / 200);
+         xr <= 0 && this.setStage("off", Wr), this.draw(Math.max(0, xr))
+       }
+       closable(rr) {
+         return "intro" === this.stage && rr - this.stageAt >= 1e3
+       }
+       setStage(rr, Wr) {
+         this.stage = rr, this.stageAt = Wr, this.drawClosable(!1)
+       }
+       startIntro(rr, Wr) {
+         const or = this.introCount();
+         Xr.g.setItem(eo, or + 1), this.introUntil = rr + (or < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", rr), this.stageAt = rr - 300 * Wr
+ ... (15 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1206-L1208` → after: `L2652-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L2652-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2652-L2663) · [Before (L1206-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1206-L1208)

```diff
-       measureOne(tt) {
-         const pt = this.shown(tt);
-         if (!pt) return void this.write(Rt.f.TouchZone, tt, 0, 0, 0);
+       draw(rr) {
+         const Wr = Math.round(100 * rr) / 100;
+         this.element && Wr !== this.drawn && (this.drawn = Wr, this.element.style.opacity = String(Wr), this.element.style.display = Wr > 0 ? "flex" : "none")
+       }
+       drawClosable(rr) {
+         this.element && rr !== this.drawnClosable && (this.drawnClosable = rr, this.element.classList.toggle("Closable", rr))
+       }
+     }
+     const vo = (0, xr.memo)((function(rr) {
+         let {
+           controller: Wr
+         } = rr;
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1210-L1224` → after: `L2665-L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L2665-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2665-L2821) · [Before (L1210-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1210-L1224)

```diff
-           rect: ht,
-           element: Lt
-         } = pt, At = Kt(ht);
-         this.write(Rt.f.TouchZone, tt, At.x - this.canvasLeft, At.y - this.canvasTop, ft(ht.width, ht.height));
-         const bt = rt(mt(Lt));
-         this.write(Rt.f.TouchZone, 256 | tt, 0, 0, bt ? ft(bt.width, bt.height) : 0)
-       }
-       shown(tt) {
-         const pt = this.elements.get(tt),
-           ht = Lt.b.get("worldPanelHud");
-         if (!pt || pt.hidden || "none" === ht) return null;
-         const Rt = pt.element.getBoundingClientRect();
-         return Rt.width <= 0 || Rt.height <= 0 ? null : {
-           rect: Rt,
-           element: pt.element
+           t: or
+         } = (0, nr.v)(), {
+           isTouchScreen: mr
+         } = (0, Rr.s)(["isTouchScreen"]), Vr = (0, gr.v)();
+         return (0, xr.useEffect)((() => {
+           const rr = () => {
+             Wr.close()
+           };
+           return window.addEventListener("pointerdown", rr, !0), () => {
+             window.removeEventListener("pointerdown", rr, !0)
+           }
+         }), [Wr]), (0, Mr.jsx)("div", {
+           ref: Wr.bind,
+           className: "SecretSantaSnowTitle",
+           "data-camera-keeper": "",
+           "aria-hidden": "true",
+ ... (141 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1227-L1230` → after: `L2824-L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L2824-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2824-L2864) · [Before (L1227-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1227-L1230)

```diff
-     }(At.r);
-     (0, Gt.o)(Ut.f, (() => {
-       it.measure()
-     }))
+     }
+   },
+   64534: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr,
+       d: () => xr
+     });
+     var mr = or(423);
+     const xr = (0, mr.Ib)([0, 0, -1]),
+       Vr = [{
+         name: "S",
+         bearing: (0, mr.Ib)([0, 0, 1])
+       }, {
+         name: "E",
+         bearing: (0, mr.Ib)([-1, 0, 0])
+       }, {
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (127 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1-L2)

```diff
- export const id = 31;
- export const ids = [31];
+ export const id = 32;
+ export const ids = [32];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L4-L518` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4) · [Before (L4-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4-L518)

```diff
-   40774: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Kt,
-       i: () => qt,
-       j: () => Ot,
-       k: () => It,
-       l: () => Tt,
-       m: () => ot,
-       q: () => it
-     });
-     var Lt = ht(37430),
-       Rt = ht(3981),
-       At = ht(3986),
-       bt = ht(11320),
-       Ut = ht(1760),
-       Gt = ht(40267),
- ... (499 more removed lines; see GitHub link above)
+   64549: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L522` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L8) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L522)

```diff
-     var Lt = ht(64);
+     var mr = or(68);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L528-L532` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L14-L18) · [Before (L528-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L528-L532)

```diff
-     var bt = ht(3981),
-       Ut = ht(43914),
-       Gt = ht(43910),
-       et = ht(43637),
-       kt = ht(1330),
+     var Zr = or(3976),
+       dr = or(64293),
+       Rr = or(64287),
+       gr = or(63940),
+       Xr = or(1247),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L534-L539` → after: `L20-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L20-L25) · [Before (L534-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L534-L539)

```diff
-       Tt = ht(1679),
-       Ot = ht(40803),
-       rt = ht(1418),
-       ft = ht(43650),
-       Kt = ht(43656),
-       it = ht(432);
+       Sr = or(1644),
+       Er = or(40518),
+       Br = or(1329),
+       Nr = or(63952),
+       Ur = or(63960),
+       zr = or(423);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L544` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L30) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L544)

```diff
-       return "tdm" === pt && Bt(tt) ? At[tt] : null !== (ht = (0, it.vb)(tt)) && void 0 !== ht ? ht : "#ffffff"
+       return "tdm" === Wr && Qr(rr) ? Vr[rr] : null !== (or = (0, zr.wb)(rr)) && void 0 !== or ? or : "#ffffff"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L553-L554` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L39-L40) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L553-L554)

```diff
-         Red: `${qt}teamRed`,
-         Blue: `${qt}teamBlue`
+         Red: `${Dr}teamRed`,
+         Blue: `${Dr}teamBlue`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L557-L559` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L43-L45) · [Before (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L557-L559)

```diff
-         diamonds: `${qt}mutation_diamonds`,
-         explosives: `${qt}mutation_explosives`,
-         gungame: `${qt}mutation_gungame`
+         diamonds: `${Dr}mutation_diamonds`,
+         explosives: `${Dr}mutation_explosives`,
+         gungame: `${Dr}mutation_gungame`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L575-L576` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L61-L62) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L575-L576)

```diff
-     var Ct = ht(43665),
-       jt = ht(1504);
+     var Cr = or(63969),
+       Ar = or(1425);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L579-L581` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L65-L67) · [Before (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L579-L581)

```diff
-         streak: `${qt}scoreIs_streak`,
-         diamonds: `${qt}scoreIs_diamonds`,
-         kills: `${qt}scoreIs_kills`
+         streak: `${Dr}scoreIs_streak`,
+         diamonds: `${Dr}scoreIs_diamonds`,
+         kills: `${Dr}scoreIs_kills`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L592-L593` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L78-L79) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L592-L593)

```diff
-       } = (0, rt.A)(), At = (0, Ct.g)(ht, "leaderboard"), bt = (0, Ct.g)(ht, "hud"), [, Ut = "lobby", , Gt = "normal", , , et = "", , , kt = null] = null !== (pt = bt.wire) && void 0 !== pt ? pt : [], it = (0, Ot.l)("match" === Ut ? bt.endsAt : 0), ot = (0, Kt.e)(), It = "tdm" == … [truncated]
-       return (0, jt.jsxs)(ft.k, {
+       } = (0, Br.v)(), Vr = (0, Cr.h)(or, "leaderboard"), Zr = (0, Cr.h)(or, "hud"), [, dr = "lobby", , Rr = "normal", , , gr = "", , , Xr = null] = null !== (Wr = Zr.wire) && void 0 !== Wr ? Wr : [], zr = (0, Er.i)("match" === dr ? Zr.endsAt : 0), pr = (0, Ur.k)(), Kr = "tdm" == … [truncated]
+       return (0, Ar.jsxs)(Nr.f, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L595` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L81) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L595)

```diff
-         title: Rt(It ? `${qt}teamDeathmatch` : `${qt}freeForAll`),
+         title: xr(Kr ? `${Dr}teamDeathmatch` : `${Dr}freeForAll`),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L605` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L91) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L605)

```diff
-             }), " ", (0, Ot.e)(it)]
+             }), " ", (0, Er.d)(zr)]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L612` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L98) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L612)

```diff
-             children: Rt(`${qt}kdLegend`)
+             children: xr(`${Dr}kdLegend`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L625` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L111) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L625)

```diff
-           title: Rt(`${qt}players`),
+           title: xr(`${Dr}players`),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L642` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L128) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L642)

```diff
-       } = (0, rt.A)(), bt = (0, Kt.k)(), Ut = [{
+       } = (0, Br.v)(), Zr = (0, Ur.p)(), dr = [{
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L649` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L135) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L649)

```diff
-               children: [" \xb7 ", At(`${qt}you`)]
+               children: [" \xb7 ", Vr(`${Dr}you`)]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L658-L659` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L144-L145) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L658-L659)

```diff
-           title: At(`${qt}kills`),
-           children: At(`${qt}killsShort`)
+           title: Vr(`${Dr}kills`),
+           children: Vr(`${Dr}killsShort`)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L664-L665` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L150-L151) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L664-L665)

```diff
-           title: At(`${qt}deaths`),
-           children: At(`${qt}deathsShort`)
+           title: Vr(`${Dr}deaths`),
+           children: Vr(`${Dr}deathsShort`)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L669` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L155) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L669)

```diff
-         header: At(`${qt}score`)
+         header: Vr(`${Dr}score`)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L671` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L157) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L671)

```diff
-       return (0, jt.jsx)(ft.g, {
+       return (0, Ar.jsx)(Nr.e, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L678` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L164) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L678)

```diff
-           return (0, jt.jsx)(ft.e, {
+           return (0, Ar.jsx)(Nr.d, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L685` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L171) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L685)

```diff
-               className: mt()("ShootingBoardPlace", `Place${Ot}`),
+               className: nr()("ShootingBoardPlace", `Place${Er}`),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L693` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L179) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L693)

```diff
-     var Wt = ht(43669);
+     var hr = or(63976);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L696` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L182) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L696)

```diff
-       return `shooting:${tt}`
+       return `shooting:${rr}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L698` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L184) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L698)

```diff
-     class Pt extends Ct.c {
+     class br extends Cr.e {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L725` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L211) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L725)

```diff
-           case Rt: {
+           case xr: {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L729` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L215) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L729)

```diff
-               startsAt: "lobby" === tt[0] ? (0, Wt.e)(tt[2], this.get("lobby").startsAt) : 0
+               startsAt: "lobby" === rr[0] ? (0, hr.d)(rr[2], this.get("lobby").startsAt) : 0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L755-L756` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L241-L242) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L755-L756)

```diff
-           endsAt: (0, Wt.e)(tt[4], Lt ? ht.endsAt : 0),
-           spawnProtectionEndsAt: 0 === tt[13] ? 0 : (0, Wt.e)(tt[13], ht.spawnProtectionEndsAt)
+           endsAt: (0, hr.d)(rr[4], mr ? or.endsAt : 0),
+           spawnProtectionEndsAt: 0 === rr[13] ? 0 : (0, hr.d)(rr[13], or.spawnProtectionEndsAt)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L772-L774` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L258-L260) · [Before (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L772-L774)

```diff
-     var gt = ht(43674),
-       Ft = ht(43677),
-       nt = ht(43686);
+     var Gr = or(63983),
+       tr = or(63986),
+       er = or(63993);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L785` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L271) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L785)

```diff
-       } = (0, rt.A)(), bt = (0, Ct.g)(ht, "lobby");
+       } = (0, Br.v)(), Zr = (0, Cr.h)(or, "lobby");
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L788` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L274) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L788)

```diff
-       return (0, jt.jsx)(gt.e, {
+       return (0, Ar.jsx)(Gr.c, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L794` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L280) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L794)

```diff
-         cards: Ut[9].length > 0 && (0, jt.jsx)(nt.c, {
+         cards: dr[9].length > 0 && (0, Ar.jsx)(er.d, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L796` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L282) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L796)

```diff
-           myVoteWeight: null !== (pt = Ut[10]) && void 0 !== pt ? pt : 1,
+           myVoteWeight: null !== (Wr = dr[10]) && void 0 !== Wr ? Wr : 1,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L812-L813` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L298-L299) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L812-L813)

```diff
-       } = (0, rt.A)(), [, At, , bt, Ut, Gt, et, kt, mt] = pt;
-       return (0, jt.jsxs)(Ft.j, {
+       } = (0, Br.v)(), [, Vr, , Zr, dr, Rr, gr, Xr, nr] = Wr;
+       return (0, Ar.jsxs)(tr.g, {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L817` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L303) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L817)

```diff
-           children: [(0, jt.jsx)(Ft.e, {
+           children: [(0, Ar.jsx)(tr.d, {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L823` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L309) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L823)

```diff
-           }), (0, jt.jsx)(Ft.m, {
+           }), (0, Ar.jsx)(tr.j, {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L825` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L311) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L825)

```diff
-           }), (0, jt.jsx)(Ft.e, {
+           }), (0, Ar.jsx)(tr.d, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L832` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L318) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L832)

```diff
-         }), "ffa" === Lt && (0, jt.jsx)(Ft.g, {
+         }), "ffa" === mr && (0, Ar.jsx)(tr.f, {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L838-L843` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L324-L329) · [Before (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L838-L843)

```diff
-     var yt = ht(22),
-       Nt = ht(1760),
-       wt = ht(40585),
-       xt = ht(37614),
-       Ht = ht(2509),
-       Vt = ht(43692);
+     var Mr = or(20),
+       Jr = or(1725),
+       qr = or(40308),
+       Hr = or(37595),
+       ur = or(2439),
+       Tr = or(64002);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L852` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L338) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L852)

```diff
-       } = (0, rt.A)(), {
+       } = (0, Br.v)(), {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L854` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L340) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L854)

```diff
-       } = (0, yt.l)(["isTouchScreen"]), [Ut, Gt] = (0, Lt.useState)(null), [et, kt] = (0, Lt.useState)(null), {
+       } = (0, Mr.s)(["isTouchScreen"]), [dr, Rr] = (0, mr.useState)(null), [gr, Xr] = (0, mr.useState)(null), {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L856-L857` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L342-L343) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L856-L857)

```diff
-       } = (0, xt.r)(et, Ut, bt);
-       (0, Vt.d)(Ut, mt);
+       } = (0, Hr.G)(gr, dr, Zr);
+       (0, Tr.b)(dr, nr);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L875` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L361) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L875)

```diff
-             target: "diamonds" === Ot ? ft : 0,
+             target: "diamonds" === Er ? Nr : 0,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L909` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L395) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L909)

```diff
-               children: (0, jt.jsx)(Ht.e, {
+               children: (0, Ar.jsx)(ur.b, {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L920` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L406) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L920)

```diff
-             children: (0, jt.jsx)(Ht.e, {
+             children: (0, Ar.jsx)(ur.b, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L943` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L429) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L943)

```diff
-       const Lt = (0, Ot.l)(pt);
+       const mr = (0, Er.i)(Wr);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L950` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L436) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L950)

```diff
-           children: (0, Ot.e)(Lt)
+           children: (0, Er.d)(mr)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L961` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L447) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L961)

```diff
-       } = (0, rt.A)(), ht = pt => tt.leaderboard.filter((tt => tt[2] === pt)), Lt = {
+       } = (0, Br.v)(), or = Wr => rr.leaderboard.filter((rr => rr[2] === Wr)), mr = {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L972` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L458) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L972)

```diff
-         className: mt()("CubeWarfareSide", Lt, `Team-${ht.team}`, {
+         className: nr()("CubeWarfareSide", mr, `Team-${or.team}`, {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L987` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L473) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L987)

```diff
-               children: (0, jt.jsx)(Kt.b, {
+               children: (0, Ar.jsx)(Ur.e, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1018` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L504) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1018)

```diff
-       } = (0, rt.A)(), Lt = (0, Kt.k)(), Rt = null !== (pt = tt.second) && void 0 !== pt ? pt : tt.spectating || tt.playerCount > 1 ? tt.leader : null;
+       } = (0, Br.v)(), mr = (0, Ur.p)(), xr = null !== (Wr = rr.second) && void 0 !== Wr ? Wr : rr.spectating || rr.playerCount > 1 ? rr.leader : null;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1023` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L509) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1023)

```diff
-             "--team": (0, it.vb)(tt.myTeam)
+             "--team": (0, zr.wb)(rr.myTeam)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1082` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L568) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1082)

```diff
-             transform: `scaleX(${Math.min(1,pt/ht)})`
+             transform: `scaleX(${Math.min(1,Wr/or)})`
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1087` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L573) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1087)

```diff
-     var tp = ht(40774);
+     var jr = or(40486);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1094` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L580) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1094)

```diff
-       } = (0, yt.l)(["isTouchScreen"]);
+       } = (0, Mr.s)(["isTouchScreen"]);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1101` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L587) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1101)

```diff
-       }) : (0, jt.jsx)(tp.i, {
+       }) : (0, Ar.jsx)(jr.d, {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1116` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L602) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1116)

```diff
-       } = (0, rt.A)(), Rt = pt[11], At = pt[12], bt = At.findIndex((tt => {
+       } = (0, Br.v)(), xr = Wr[11], Vr = Wr[12], Zr = Vr.findIndex((rr => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1143` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L629) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1143)

```diff
-                   transform: `scaleY(${Kt})`
+                   transform: `scaleY(${Ur})`
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1169` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L655) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1169)

```diff
-     var Lp = ht(43698);
+     var oW = or(64018);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1176-L1177` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L662-L663) · [Before (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1176-L1177)

```diff
-       const ht = ep((0, Ct.g)(pt, "kill"), 2500),
-         Lt = (0, Kt.k)();
+       const or = RW((0, Cr.h)(Wr, "kill"), 2500),
+         mr = (0, Ur.p)();
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1190` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L676) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1190)

```diff
-       const ht = ep((0, Ct.g)(pt, "tier"), 3500);
+       const or = RW((0, Cr.h)(Wr, "tier"), 3500);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1207` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L693) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1207)

```diff
-       } = (0, rt.A)(), bt = Rp[Math.min(Lt, Rp.length - 1)];
+       } = (0, Br.v)(), Zr = mW[Math.min(mr, mW.length - 1)];
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1226` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L712) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1226)

```diff
-             children: [`+${Rt}`, (0, jt.jsx)(Tt.e, {
+             children: [`+${xr}`, (0, Ar.jsx)(Sr.e, {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1248` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L734) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1248)

```diff
-       } = (0, rt.A)();
+       } = (0, Br.v)();
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1273` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L759) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1273)

```diff
-       return (0, Lp.c)(tt ? tt.at + pt : 0), tt && performance.now() - tt.at < pt ? tt : null
+       return (0, oW.e)(rr ? rr.at + Wr : 0), rr && performance.now() - rr.at < Wr ? rr : null
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1275` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L761) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1275)

```diff
-     var kp = ht(3941);
+     var gW = or(3951);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1279` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L765) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1279)

```diff
-       const ht = null === (tt = (0, kp.j)("currencyAmounts")) || void 0 === tt || null === (pt = tt.gold) || void 0 === pt ? void 0 : pt.amount,
+       const or = null === (rr = (0, gW.n)("currencyAmounts")) || void 0 === rr || null === (Wr = rr.gold) || void 0 === Wr ? void 0 : Wr.amount,
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1284` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L770) · [Before (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1284)

```diff
-       }), [ht]), void 0 === ht ? null : (0, jt.jsx)(tp.i, {
+       }), [or]), void 0 === or ? null : (0, Ar.jsx)(jr.d, {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1311` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L797) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1311)

```diff
-       return (0, Lp.c)(pt), pt <= performance.now() ? null : (0, jt.jsx)("div", {
+       return (0, oW.e)(Wr), Wr <= performance.now() ? null : (0, Ar.jsx)("div", {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1322-L1323` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L808-L809) · [Before (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1322-L1323)

```diff
-       } = (0, rt.A)(), [Rt] = (0, Lt.useState)((() => Math.max(0, pt - performance.now())));
-       return (0, Lp.c)(pt), pt <= performance.now() ? null : (0, jt.jsxs)("div", {
+       } = (0, Br.v)(), [xr] = (0, mr.useState)((() => Math.max(0, Wr - performance.now())));
+       return (0, oW.e)(Wr), Wr <= performance.now() ? null : (0, Ar.jsxs)("div", {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1336` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L822) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1336)

```diff
-             "--cubeWarfareDrainMs": `${Rt}ms`
+             "--cubeWarfareDrainMs": `${xr}ms`
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1341-L1342` → after: `L827-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L827-L828) · [Before (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1341-L1342)

```diff
-     var fp = ht(43694),
-       Kp = ht(2357);
+     var BW = or(64015),
+       NW = or(2289);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1361` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L847) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1361)

```diff
-       } = (0, rt.A)(), bt = function(tt, pt, ht) {
+       } = (0, Br.v)(), Zr = function(rr, Wr, or) {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1388` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L874) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1388)

```diff
-       return (0, jt.jsx)(tp.i, {
+       return (0, Ar.jsx)(jr.d, {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1401` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L887) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1401)

```diff
-               children: `/ ${Rt}`
+               children: `/ ${xr}`
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1408` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L894) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1408)

```diff
-                 "--cubeWarfareReloadMs": `${bt.ms}ms`
+                 "--cubeWarfareReloadMs": `${Zr.ms}ms`
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1413` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L899) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1413)

```diff
-             children: (0, jt.jsx)(Ht.e, {
+             children: (0, Ar.jsx)(ur.b, {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1431-L1433` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L917-L919) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1431-L1433)

```diff
-       const ht = (0, Ct.g)(pt, "hud"),
-         Rt = (0, Ct.g)(pt, "leaderboard"),
-         At = (0, Kt.g)();
+       const or = (0, Cr.h)(Wr, "hud"),
+         xr = (0, Cr.h)(Wr, "leaderboard"),
+         Vr = (0, Ur.o)();
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1436` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L922) · [Before (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1436)

```diff
-           const pt = (0, wt.r)({
+           const Wr = (0, qr.w)({
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1449` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L935) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1449)

```diff
-               streakLabel: tt => `\xd7${tt}`
+               streakLabel: rr => `\xd7${rr}`
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1451` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L937) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1451)

```diff
-             ht = (0, wt.o)(ip);
+             or = (0, qr.s)(UW);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1486` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L972) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1486)

```diff
-       } = (0, yt.l)(["isTouchScreen"]), Rt = (0, Nt.i)("aimingOverlay", "none"), At = (0, jt.jsx)(Tp, {
+       } = (0, Mr.s)(["isTouchScreen"]), xr = (0, Jr.i)("aimingOverlay", "none"), Vr = (0, Ar.jsx)(nW, {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1493` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L979) · [Before (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1493)

```diff
-       if (!Lt) return (0, jt.jsxs)(fp.b, {
+       if (!mr) return (0, Ar.jsxs)(BW.d, {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1499` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L985) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1499)

```diff
-         children: [(0, jt.jsxs)(fp.b, {
+         children: [(0, Ar.jsxs)(BW.d, {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1503` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L989) · [Before (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1503)

```diff
-         }), (0, jt.jsx)(fp.b, {
+         }), (0, Ar.jsx)(BW.d, {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1510-L1514` → after: `L996-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L996-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L996-L1000) · [Before (L1510-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1510-L1514)

```diff
-     var Qp = ht(43714),
-       Yp = ht(424),
-       Bp = ht(1762),
-       Dp = ht(43723),
-       Mp = ht(43706);
+     var KW = or(64033),
+       LW = or(412),
+       lW = or(1733),
+       QW = or(64040),
+       FW = or(64027);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1525` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1011) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1525)

```diff
-       } = (0, rt.A)(), bt = (0, Ct.g)(ht, "death"), Ut = (0, Ct.g)(ht, "leaderboard"), Gt = (0, Kt.k)(), et = (0, Mp.g)(bt, Rt.alive), [, kt, mt, Ot, ft, it, It, Qt, Yt] = null !== et && void 0 !== et ? et : [], Bt = "player" === kt && "" !== mt, Dt = null === (pt = Ut.find((tt = … [truncated]
+       } = (0, Br.v)(), Zr = (0, Cr.h)(or, "death"), dr = (0, Cr.h)(or, "leaderboard"), Rr = (0, Ur.p)(), gr = (0, FW.g)(Zr, xr.alive), [, Xr, nr, Er, Nr, zr, Kr, Lr, lr] = null !== gr && void 0 !== gr ? gr : [], Qr = "player" === Xr && "" !== nr, Fr = null === (Wr = dr.find((rr = … [truncated]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1531-L1534` → after: `L1017-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1017-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1017-L1020) · [Before (L1531-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1531-L1534)

```diff
-         children: [(0, jt.jsx)(Dp.d, {
-           killerId: Bt && null !== mt && void 0 !== mt ? mt : null,
-           eyebrow: Bt && At(`${qt}killedBy`),
-           title: Bt ? Gt(null !== Ot && void 0 !== Ot ? Ot : "") : At(jp(kt)),
+         children: [(0, Ar.jsx)(QW.c, {
+           killerId: Qr && null !== nr && void 0 !== nr ? nr : null,
+           eyebrow: Qr && Vr(`${Dr}killedBy`),
+           title: Qr ? Rr(null !== Er && void 0 !== Er ? Er : "") : Vr(CW(Xr)),
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1538` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1024) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1538)

```diff
-               children: (0, jt.jsx)(Ht.e, {
+               children: (0, Ar.jsx)(ur.b, {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1549` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1035) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1549)

```diff
-               }), " ", At(`${qt}headshot`)]
+               }), " ", Vr(`${Dr}headshot`)]
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1555` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1041) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1555)

```diff
-           children: [(0, jt.jsx)(Kt.d, {
+           children: [(0, Ar.jsx)(Ur.j, {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1557-L1558` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1043-L1044) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1557-L1558)

```diff
-             label: At(`${qt}killsThisLife`)
-           }), (0, jt.jsx)(Kt.d, {
+             label: Vr(`${Dr}killsThisLife`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1563-L1564` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1049-L1050) · [Before (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1563-L1564)

```diff
-             label: At(`${qt}streakPoints`)
-           }), (0, jt.jsx)(Kt.d, {
+             label: Vr(`${Dr}streakPoints`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1568-L1569` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1054-L1055) · [Before (L1568-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1568-L1569)

```diff
-             value: `+${Yt}`,
-             label: At(`${qt}goldEarned`),
+             value: `+${lr}`,
+             label: Vr(`${Dr}goldEarned`),
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1577-L1578` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1063-L1064) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1577-L1578)

```diff
-               yt.b.set({
-                 openEverythingMenuName: Yp.q.SHOP
+               Mr.d.set({
+                 openEverythingMenuName: LW.o.SHOP
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1584` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1070) · [Before (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1584)

```diff
-               children: [At(`${qt}changeLoadout`), (0, jt.jsx)(Kp.e, {
+               children: [Vr(`${Dr}changeLoadout`), (0, Ar.jsx)(NW.e, {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1600` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1086) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1600)

```diff
-           return `${qt}diedSelf`;
+           return `${Dr}diedSelf`;
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1602` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1088) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1602)

```diff
-           return `${qt}diedVoid`;
+           return `${Dr}diedVoid`;
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1607` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1093) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1607)

```diff
-     var lp = ht(2444);
+     var AW = or(2376);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1609-L1610` → after: `L1095-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1095-L1096) · [Before (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1609-L1610)

```diff
-       sp = [`${qt}place1`, `${qt}place2`, `${qt}place3`],
-       dp = [`${qt}place1Short`, `${qt}place2Short`, `${qt}place3Short`],
+       wW = [`${Dr}place1`, `${Dr}place2`, `${Dr}place3`],
+       OW = [`${Dr}place1Short`, `${Dr}place2Short`, `${Dr}place3Short`],
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1612-L1614` → after: `L1098-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1098-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1098-L1100) · [Before (L1612-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1612-L1614)

```diff
-         streak: `${qt}reasonTimeUp_streak`,
-         diamonds: `${qt}reasonTimeUp_diamonds`,
-         kills: `${qt}reasonTimeUp_kills`
+         streak: `${Dr}reasonTimeUp_streak`,
+         diamonds: `${Dr}reasonTimeUp_diamonds`,
+         kills: `${Dr}reasonTimeUp_kills`
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1618-L1619` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1104-L1105) · [Before (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1618-L1619)

```diff
-         diamonds: `${qt}reasonTarget_diamonds`,
-         kills: `${qt}reasonTarget_kills`
+         diamonds: `${Dr}reasonTarget_diamonds`,
+         kills: `${Dr}reasonTarget_kills`
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1626-L1630` → after: `L1112-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1112-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1112-L1116) · [Before (L1626-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1626-L1630)

```diff
-       const ht = (0, Ct.g)(pt, "roundEnd"),
-         Lt = (0, Ct.g)(pt, "hud").wire,
-         Rt = (0, lp.i)("localPlayerAlive"),
-         At = (0, Ot.l)(ht.lobbyAt),
-         bt = (0, Kt.g)();
+       const or = (0, Cr.h)(Wr, "roundEnd"),
+         mr = (0, Cr.h)(Wr, "hud").wire,
+         xr = (0, AW.j)("localPlayerAlive"),
+         Vr = (0, Er.i)(or.lobbyAt),
+         Zr = (0, Ur.o)();
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1647` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1133) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1647)

```diff
-       } = (0, rt.A)(), [Ut] = (0, Lt.useState)((() => Math.max(0, Rt - performance.now()))), Gt = (0, Kt.k)(), [, et, kt, Ot, , ft, it, ot, Yt, Bt, , Dt, Ct, lt, Xt, st, dt, Wt] = pt, [, , ut, Pt, , gt, Ft, nt] = ht, vt = "tdm" === ut, Zt = tt => tt === Ft ? bt(`${qt}teamYours`,  … [truncated]
+       } = (0, Br.v)(), [dr] = (0, mr.useState)((() => Math.max(0, xr - performance.now()))), Rr = (0, Ur.p)(), [, gr, Xr, Er, , Nr, zr, pr, lr, Qr, , Fr, Cr, fr, wr, Or, kr, hr] = Wr, [, , cr, br, , Gr, tr, er] = or, Ir = "tdm" === cr, vr = rr => rr === tr ? Zr(`${Dr}teamYours`,  … [truncated]
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1653-L1654` → after: `L1139-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1139-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1139-L1140) · [Before (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1653-L1654)

```diff
-           "--lobbyMs": `${Wt}ms`,
-           "--lobbyElapsedMs": `${Math.max(0,Wt-Ut)}ms`
+           "--lobbyMs": `${hr}ms`,
+           "--lobbyElapsedMs": `${Math.max(0,hr-dr)}ms`
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1656` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1142) · [Before (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1656)

```diff
-         children: [(0, jt.jsx)(Kt.c, {
+         children: [(0, Ar.jsx)(Ur.h, {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1680` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1166) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1680)

```diff
-               children: "win" === et ? bt(`${qt}youWonWith`) : bt(`${qt}playerWonWith`, {
+               children: "win" === gr ? Zr(`${Dr}youWonWith`) : Zr(`${Dr}playerWonWith`, {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1701` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1187) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1701)

```diff
-           children: [(0, jt.jsx)(Kt.d, {
+           children: [(0, Ar.jsx)(Ur.j, {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1703-L1704` → after: `L1189-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1189-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1189-L1190) · [Before (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1703-L1704)

```diff
-             label: bt(`${qt}kills`)
-           }), (0, jt.jsx)(Kt.d, {
+             label: Zr(`${Dr}kills`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1706-L1707` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1192-L1193) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1706-L1707)

```diff
-             label: bt(`${qt}deaths`)
-           }), (0, jt.jsx)(Kt.d, {
+             label: Zr(`${Dr}deaths`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1712-L1713` → after: `L1198-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1198-L1199) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1712-L1713)

```diff
-             label: bt(`${qt}bestStreak`)
-           }), (0, jt.jsx)(Kt.d, {
+             label: Zr(`${Dr}bestStreak`)
+           }), (0, Ar.jsx)(Ur.j, {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1717-L1718` → after: `L1203-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1203-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1203-L1204) · [Before (L1717-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1717-L1718)

```diff
-             value: `+${dt}`,
-             label: bt(`${qt}goldEarned`),
+             value: `+${kr}`,
+             label: Zr(`${Dr}goldEarned`),
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1724` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1210) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1724)

```diff
-             children: bt(`${qt}backToLobby`, {
+             children: Zr(`${Dr}backToLobby`, {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1737` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1223) · [Before (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1737)

```diff
-       return Lt && ht ? tt(`${qt}teamWins`, {
+       return mr && or ? rr(`${Dr}teamWins`, {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1739` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1225) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1739)

```diff
-       }) : Lt ? "" === Gt ? tt(`${qt}matchOver`) : tt(`${qt}playerWins`, {
+       }) : mr ? "" === Rr ? rr(`${Dr}matchOver`) : rr(`${Dr}playerWins`, {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1741` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1227) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1741)

```diff
-       }) : "win" === At ? tt(`${qt}victory`) : ht || 0 === bt ? tt(`${qt}defeat`) : bt <= sp.length ? tt(sp[bt - 1]) : tt(`${qt}placeNth`, {
+       }) : "win" === Vr ? rr(`${Dr}victory`) : or || 0 === Zr ? rr(`${Dr}defeat`) : Zr <= wW.length ? rr(wW[Zr - 1]) : rr(`${Dr}placeNth`, {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1754` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1240) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1754)

```diff
-           }) : tt(`${qt}reasonTarget`)
+           }) : rr(`${Dr}reasonTarget`)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1757` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1243) · [Before (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1757)

```diff
-           return tt(ht ? `${qt}reasonLastTeam` : `${qt}reasonLastPlayer`)
+           return rr(or ? `${Dr}reasonLastTeam` : `${Dr}reasonLastPlayer`)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1770` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1256) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1770)

```diff
-       } = (0, rt.A)(), bt = (0, Kt.k)(), [Ut, Gt, et, kt, Ot] = pt, ft = (0, Kt.e)();
+       } = (0, Br.v)(), Zr = (0, Ur.p)(), [dr, Rr, gr, Xr, Er] = Wr, Nr = (0, Ur.k)();
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1772` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1258) · [Before (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1772)

```diff
-         className: mt()("ShootingPodiumCard", `Place${ht+1}`, {
+         className: nr()("ShootingPodiumCard", `Place${or+1}`, {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1785` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1271) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1785)

```diff
-           children: (0, jt.jsx)(Kt.b, {
+           children: (0, Ar.jsx)(Ur.e, {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1790` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1276) · [Before (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1790)

```diff
-           children: [At(dp[ht]), Lt && ` \xb7 ${At(`${qt}mvp`)}`]
+           children: [Vr(OW[or]), mr && ` \xb7 ${Vr(`${Dr}mvp`)}`]
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1796` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1282) · [Before (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1796)

```diff
-           children: At(`${qt}podiumStats`, {
+           children: Vr(`${Dr}podiumStats`, {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1810-L1811` → after: `L1296-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1296-L1297) · [Before (L1810-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1810-L1811)

```diff
-       const Ut = "lobby" !== (null !== (pt = null === (ht = (0, Ct.g)(Rt, "hud").wire) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : "lobby");
-       return (0, Qp.e)(Ut), (0, Lt.useEffect)((() => (0, bt.I)((tt => (0, jt.jsx)(Cp, {
+       const dr = "lobby" !== (null !== (Wr = null === (or = (0, Cr.h)(xr, "hud").wire) || void 0 === or ? void 0 : or[1]) && void 0 !== Wr ? Wr : "lobby");
+       return (0, KW.d)(dr), (0, mr.useEffect)((() => (0, Zr.O)((rr => (0, Ar.jsx)(aW, {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1844` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1330) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1844)

```diff
-             document.body.classList.add(wp), document.body.classList.toggle(xp, "ffa" === Tt), rt = new Gt.b(tt, kt), ft = (0, et.h)(tt), Ot = (0, bt.L)((0, Lt.createElement)(Lt.Fragment, null, (0, Lt.createElement)(Ut.b, {
+             document.body.classList.add(MW), document.body.classList.toggle(JW, "ffa" === Sr), Br = new Rr.d(rr, Xr), Nr = (0, gr.e)(rr), Er = (0, Zr.P)((0, mr.createElement)(mr.Fragment, null, (0, mr.createElement)(dr.e, {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1866` → after: `L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1352) · [Before (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1866)

```diff
-             if (mt.dm(tt, pt), tt === Rt) {
+             if (nr.Tn(rr, Wr), rr === xr) {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ec)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ecR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ec) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L1-L2)

```diff
- export const id = 32;
- export const ids = [32];
+ export const id = 33;
+ export const ids = [33];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4)

```diff
-   44123: (tt, pt, ht) => {
+   64551: (rr, Wr, or) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1-L2)

```diff
- export const id = 33;
- export const ids = [33];
+ export const id = 34;
+ export const ids = [34, 67];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4)

```diff
-   7179: (tt, pt, ht) => {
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6-L7` → after: `L40-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L40-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L40-L132) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6-L7)

```diff
-       e: () => Kt,
-       h: () => it
+       c: () => Ur,
+       d: () => Dr,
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
+ ... (77 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L134) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9)

```diff
-     var Lt = ht(1330),
+     var mr = or(1247),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11-L17` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L136-L142) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11-L17)

```diff
-       At = ht(64),
-       bt = ht(1418),
-       Ut = ht(7186),
-       Gt = ht(2353),
-       et = ht(3941),
-       kt = ht(7193),
-       mt = ht(1504);
+       Vr = or(68),
+       Zr = or(1329),
+       dr = or(7052),
+       Rr = or(2286),
+       gr = or(3951),
+       Xr = or(7058),
+       nr = or(1425);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L35` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L160) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L35)

```diff
-           "--word-delay": `${pt.delayMs}ms`
+           "--word-delay": `${Wr.delayMs}ms`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L38` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L163) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L38)

```diff
-           text: "icon" === pt.kind ? `[[${pt.icon}]]` : pt.text
+           text: "icon" === Wr.kind ? `[[${Wr.icon}]]` : Wr.text
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L49` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L174) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L49)

```diff
-       } = (0, bt.A)(), Lt = (0, At.useMemo)((() => (0, kt.b)((0, kt.e)(pt).plan.pieces)), [pt, ht.code]);
+       } = (0, Zr.v)(), mr = (0, Vr.useMemo)((() => (0, Xr.b)((0, Xr.d)(Wr).plan.pieces)), [Wr, or.code]);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L54` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L179) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L54)

```diff
-         children: [pt.speakerName && (0, mt.jsx)(Gt.c, {
+         children: [Wr.speakerName && (0, nr.jsx)(Rr.d, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L69` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L194) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L69)

```diff
-       const tt = (0, et.j)("dialogue");
+       const rr = (0, gr.n)("dialogue");
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L82` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L207) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L82)

```diff
-   7186: (tt, pt, ht) => {
+   7052: (rr, Wr, or) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L86-L89` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L211-L214) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L86-L89)

```diff
-     var Lt = ht(64),
-       Rt = ht(424),
-       At = ht(2509),
-       bt = ht(1504);
+     var mr = or(68),
+       xr = or(412),
+       Vr = or(2439),
+       Zr = or(1425);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L97-L98` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L222-L223) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L97-L98)

```diff
-       return (0, Rt.mc)(pt).forEach(((tt, pt) => {
-         if ("string" === typeof tt || !(0, At.f)(tt.icon)) return void(Ut += "string" === typeof tt ? tt : tt.icon);
+       return (0, xr._b)(Wr).forEach(((rr, Wr) => {
+         if ("string" === typeof rr || !(0, Vr.d)(rr.icon)) return void(dr += "string" === typeof rr ? rr : rr.icon);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L107` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L232) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L107)

```diff
-               children: (0, bt.jsx)(At.e, {
+               children: (0, Zr.jsx)(Vr.b, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L119` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L244) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L119)

```diff
-   37430: (tt, pt, ht) => {
+   37380: (rr, Wr, or) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L121` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L246) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L121)

```diff
-       c: () => At
+       b: () => Vr
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L123-L124` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L248-L249) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L123-L124)

```diff
-     var Lt = ht(6443),
-       Rt = ht(6450);
+     var mr = or(6273),
+       xr = or(6278);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L135` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L260) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L135)

```diff
-       return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L138` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L263) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L138)

```diff
-   7193: (tt, pt, ht) => {
+   11231: (rr, Wr, or) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L140-L141` → after: `L265-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L265-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L265-L286) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L140-L141)

```diff
-       b: () => ut,
-       e: () => Wt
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
+         var rr;
+         return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L143-L167` → after: `L288-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L288-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L288-L291) · [Before (L143-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L143-L167)

```diff
-     var Lt = ht(7195),
-       Rt = ht(424);
-     const At = 120,
-       bt = 260,
-       Ut = 1.15,
-       Gt = 1.2,
-       et = 2,
-       kt = 1.08,
-       mt = .8,
-       Tt = .95,
-       Ot = 8,
-       rt = "[\"')\\]\u300d\u300f\uff09]*",
-       ft = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${rt}$`),
-       Kt = new RegExp(`[?\uff1f]${rt}$`),
-       it = new RegExp(`[!\uff01]${rt}$`),
-       qt = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (9 more removed lines; see GitHub link above)
+     const mr = new WeakMap;
+ 
+     function xr(rr, Wr) {
+       return mr.set(rr, Wr), rr
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L172-L177` → after: `L296-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L296-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L296-L348) · [Before (L172-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L172-L177)

```diff
-       if (It.test(tt)) return 1;
-       const ht = tt.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         Lt = ht.replace(/[^0-9]/g, "");
-       if (Lt.length > 0 && !/\p{L}/u.test(ht)) return Math.min(Lt.length, 4);
-       const Rt = null !== (pt = ht.match(Yt)) && void 0 !== pt ? pt : [];
-       if (0 === Rt.length) {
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

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L179-L180` → after: `L350-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L350-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L350-L967) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L179-L180)

```diff
-         const tt = null !== (At = null === (bt = ht.match(/\p{L}/gu)) || void 0 === bt ? void 0 : bt.length) && void 0 !== At ? At : 0;
-         return 0 === tt ? 0 : Math.min(Math.max(1, Math.round(tt / 2.5)), Ot)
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

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L188` → after: `L973-L9772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L973-L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L973-L9772) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L188)

```diff
-       return tt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       return gW.has(rr)
+     }
+     const nW = new Set(Sr.yb);
+ 
+     function SW(rr) {
+       return nW.has(rr)
+     }
+     new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato  … [truncated]
+     const EW = {
+         "Maple Log": 10,
+         "Pine Log": 10,
+         "Plum Log": 10,
+         "Cedar Log": 10,
+         "Aspen Log": 10,
+         "Jungle Log": 10,
+         "Palm Log": 10,
+ ... (8784 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L192-L193` → after: `L9776-L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9776-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9776-L9817) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L192-L193)

```diff
-       const pt = tt.replace(/[^\p{L}]/gu, "");
-       return pt.length >= 2 && pt === pt.toUpperCase() && pt !== pt.toLowerCase()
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L197-L273` → after: `L9823-L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9823-L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9823-L9919) · [Before (L197-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L197-L273)

```diff
-       var ht;
-       const Ot = pt && (0, Lt.l)(pt),
-         rt = null !== (ht = null === Ot || void 0 === Ot ? void 0 : Ot.syllableMs) && void 0 !== ht ? ht : Lt.d,
-         ot = function(tt) {
-           const pt = [];
-           for (const Lt of (0, Rt.mc)(tt))
-             if ("string" === typeof Lt)
-               for (const tt of Lt.split(/(\s+)/)) {
-                 if ("" === tt) continue;
-                 if (/^\s+$/.test(tt)) {
-                   pt.push({
-                     kind: "space",
-                     text: tt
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

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L275` → after: `L9921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9921) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L275)

```diff
-           Xt += Lt * rt + (ft.test(it.text) ? bt : qt.test(it.text) ? At : 0)
+           return
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L278-L288` → after: `L9929-L9955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9929-L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9929-L9955) · [Before (L278-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L278-L288)

```diff
-       return {
-         pieces: ot.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
-           kind: "icon",
-           icon: tt.text,
-           delayMs: tt.delayMs
-         } : {
-           kind: "word",
-           text: tt.text,
-           delayMs: tt.delayMs
-         })),
-         blips: lt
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

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L291-L298` → after: `L9958-L10051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9958-L10051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9958-L10051) · [Before (L291-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L291-L298)

```diff
-     var lt = ht(1418),
-       Xt = ht(1460),
-       st = ht(2395);
- 
-     function dt(tt) {
-       if ("string" === typeof tt) return tt;
-       const pt = Xt.f.get().getCurrentLanguageCode();
-       return (0, lt.r)(pt, tt.translationKey, (0, lt.q)(tt.params, st.e.shown))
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

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L300-L306` → after: `L10053-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10053-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10053-L10100) · [Before (L300-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L300-L306)

```diff
- 
-     function Wt(tt) {
-       const pt = void 0 === tt.voice ? null : (0, Lt.n)(tt.voice),
-         ht = pt && (0, Lt.l)(pt);
-       return {
-         plan: jt(dt(tt.line), ht),
-         synth: ht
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

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L309-L313` → after: `L10103-L10155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10103-L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10103-L10155) · [Before (L309-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L309-L313)

```diff
- 
-     function ut(tt) {
-       const pt = [];
-       let ht = [];
-       for (const [Rt, At] of tt.entries()) {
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L315` → after: `L10157-L10164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10157-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10157-L10164) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L315)

```diff
-         "space" === At.kind && (" " !== At.text || "icon" !== (null === (Lt = tt[Rt + 1]) || void 0 === Lt ? void 0 : Lt.kind)) ? (ht.length > 0 && pt.push(ht), pt.push([At]), ht = []) : ht.push(At)
+         const Wr = this.unlocked ? this.portal.unlockedBlock : null !== (rr = this.portal.lockedBlock) && void 0 !== rr ? rr : "Light Gray Portal",
+           {
+             min: or,
+             max: mr
+           } = this.portal;
+         for (let xr = or[0]; xr <= mr[0]; xr++)
+           for (let rr = or[1]; rr <= mr[1]; rr++)
+             for (let Vr = or[2]; Vr <= mr[2]; Vr++) this.presentation.hasChunk(xr, rr, Vr) && this.presentation.bD(xr, rr, Vr) !== Wr && this.presentation.LS(xr, rr, Vr, Wr)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L320` → after: `L10692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10692) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L320)

```diff
-   42734: (tt, pt, ht) => {
+   64077: (rr, Wr, or) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L356` → after: `L10728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10728) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L356)

```diff
-       e: () => Lt
+       b: () => mr
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L359` → after: `L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10731) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L359)

```diff
-   11528: (tt, pt, ht) => {
+   64542: (rr, Wr, or) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L361-L362` → after: `L10733-L10753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10733-L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10733-L10753) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L361-L362)

```diff
-       e: () => Ut,
-       g: () => Gt
+       b: () => xr,
+       e: () => Vr
+     });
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
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L364-L366` → after: `L10755-L10757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10755-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10755-L10757) · [Before (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L364-L366)

```diff
-     var Lt = ht(22),
-       Rt = ht(1613),
-       At = ht(97);
+     var mr = or(20),
+       xr = or(1587),
+       Vr = or(103);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L426` → after: `L10817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10817) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L426)

```diff
-           Rt = null !== pt && void 0 !== pt ? pt : Lt.pattern;
+           xr = null !== Wr && void 0 !== Wr ? Wr : mr.pattern;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L429` → after: `L10820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10820) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L429)

```diff
-         At - this.lastAnyAt < 40 && Lt.priority < this.playingPriority || At - (null !== (ht = this.lastAt.get(tt)) && void 0 !== ht ? ht : -1 / 0) < Lt.minGapMs || At < this.playingUntil && Lt.priority < this.playingPriority || (this.lastAt.set(tt, At), this.lastAnyAt = At, this … [truncated]
+         Vr - this.lastAnyAt < 40 && mr.priority < this.playingPriority || Vr - (null !== (or = this.lastAt.get(rr)) && void 0 !== or ? or : -1 / 0) < mr.minGapMs || Vr < this.playingUntil && mr.priority < this.playingPriority || (this.lastAt.set(rr, Vr), this.lastAnyAt = Vr, this … [truncated]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L436` → after: `L10827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10827) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L436)

```diff
-       enabled: () => Ut() && Lt.b.get("isTouchScreen") && Lt.b.get("clientEscMenuOptions").vibration && !(0, Rt.e)()
+       enabled: () => dr() && mr.d.get("isTouchScreen") && mr.d.get("clientEscMenuOptions").vibration && !(0, xr.f)()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L439` → after: `L10830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10830) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L439)

```diff
-   42676: (tt, pt, ht) => {
+   40055: (rr, Wr, or) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L441` → after: `L10832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10832) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L441)

```diff
-       e: () => At,
+       d: () => xr,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L444-L445` → after: `L10835-L10873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10835-L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10835-L10873) · [Before (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L444-L445)

```diff
-     var Lt = ht(864),
-       Rt = ht(41846);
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

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L459-L460` → after: `L10887-L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10887-L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10887-L10888) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L459-L460)

```diff
-         He: .5,
-         JRt: !1
+         nn: .5,
+         Exr: !1
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L473-L474` → after: `L10901-L10902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10901-L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10901-L10902) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L473-L474)

```diff
-         He: .5,
-         JRt: !1
+         nn: .5,
+         Exr: !1
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L478-L479` → after: `L10906-L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10906-L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10906-L10907) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L478-L479)

```diff
-           width: Lt.e.Bi,
-           height: Lt.e.Di
+           width: mr.c.lE,
+           height: mr.c.QE
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L482-L483` → after: `L10910-L10911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10910-L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10910-L10911) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L482-L483)

```diff
-           width: Lt.e.Bi + .4,
-           height: Lt.e.Di + .6
+           width: mr.c.lE + .4,
+           height: mr.c.QE + .6
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L485-L488` → after: `L10913-L10916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10913-L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10913-L10916) · [Before (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L485-L488)

```diff
-         eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
-         rideHeight: Lt.e.Di - .3,
-         He: .5,
-         JRt: !1
+         eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+         rideHeight: mr.c.QE - .3,
+         nn: .5,
+         Exr: !1
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L501-L502` → after: `L10929-L10930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10929-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10929-L10930) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L501-L502)

```diff
-         He: .5,
-         JRt: !1
+         nn: .5,
+         Exr: !1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L515-L516` → after: `L10943-L10944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10943-L10944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10943-L10944) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L515-L516)

```diff
-         He: .5,
-         JRt: !1
+         nn: .5,
+         Exr: !1
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L529-L530` → after: `L10957-L10958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10957-L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10957-L10958) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L529-L530)

```diff
-         He: .5,
-         JRt: !1
+         nn: .5,
+         Exr: !1
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L543-L544` → after: `L10971-L10972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10971-L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10971-L10972) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L543-L544)

```diff
-         He: .5,
-         JRt: !1
+         nn: .5,
+         Exr: !1
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L550-L551` → after: `L10978-L10979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10978-L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10978-L10979) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L550-L551)

```diff
-             width: Lt.e.Bi,
-             height: Lt.e.Di
+             width: mr.c.lE,
+             height: mr.c.QE
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L554-L555` → after: `L10982-L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10982-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10982-L10983) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L554-L555)

```diff
-             width: Lt.e.Bi + .4,
-             height: Lt.e.Di + .6
+             width: mr.c.lE + .4,
+             height: mr.c.QE + .6
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L557-L560` → after: `L10985-L10988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10985-L10988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10985-L10988) · [Before (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L557-L560)

```diff
-           eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
-           rideHeight: Lt.e.Di - .1,
-           He: Rt.f.He,
-           JRt: !0
+           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+           rideHeight: mr.c.QE - .1,
+           nn: xr.e.nn,
+           Exr: !0
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L576-L577` → after: `L11004-L11005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11004-L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11004-L11005) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L576-L577)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L590-L591` → after: `L11018-L11019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11018-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11018-L11019) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L590-L591)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L604-L605` → after: `L11032-L11033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11032-L11033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11032-L11033) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L604-L605)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L618-L619` → after: `L11046-L11047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11046-L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11046-L11047) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L618-L619)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L624-L625` → after: `L11052-L11053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11052-L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11052-L11053) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L624-L625)

```diff
-             width: .5 * At,
-             height: 2.1 * At
+             width: .6,
+             height: 2.52
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L628-L629` → after: `L11056-L11057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11056-L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11056-L11057) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L628-L629)

```diff
-             width: 1.6 * At,
-             height: 2.3 * At
+             width: 1.92,
+             height: 2.76
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L631-L634` → after: `L11059-L11062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11059-L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11059-L11062) · [Before (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L631-L634)

```diff
-           eyeHeight: 2.1 * At,
-           rideHeight: 1.5 * At,
-           He: .5,
-           JRt: !1
+           eyeHeight: 2.52,
+           rideHeight: 1.7999999999999998,
+           nn: .5,
+           Exr: !1
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L647-L648` → after: `L11075-L11076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11075-L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11075-L11076) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L647-L648)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L664-L665` → after: `L11092-L11093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11092-L11093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11092-L11093) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L664-L665)

```diff
-             width: Lt.e.Bi,
-             height: Lt.e.Di
+             width: mr.c.lE,
+             height: mr.c.QE
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L668` → after: `L11096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11096) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L668)

```diff
-             width: Lt.e.Bi + .4,
+             width: mr.c.lE + .4,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L673-L674` → after: `L11101-L11102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11101-L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11101-L11102) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L673-L674)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L689-L690` → after: `L11117-L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11117-L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11117-L11118) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L689-L690)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L704-L705` → after: `L11132-L11133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11132-L11133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11132-L11133) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L704-L705)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L719-L720` → after: `L11147-L11148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11147-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11147-L11148) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L719-L720)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L740-L741` → after: `L11168-L11169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11168-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11168-L11169) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L740-L741)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L755-L756` → after: `L11183-L11184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11183-L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11183-L11184) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L755-L756)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L769-L770` → after: `L11197-L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11197-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11197-L11198) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L769-L770)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L774-L775` → after: `L11202-L11203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11202-L11203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11202-L11203) · [Before (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L774-L775)

```diff
-             width: Lt.e.Bi,
-             height: Lt.e.Di
+             width: mr.c.lE,
+             height: mr.c.QE
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L778-L779` → after: `L11206-L11207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11206-L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11206-L11207) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L778-L779)

```diff
-             width: Lt.e.Bi + .4,
-             height: Lt.e.Di + .6
+             width: mr.c.lE + .4,
+             height: mr.c.QE + .6
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L781-L784` → after: `L11209-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11209-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11209-L11212) · [Before (L781-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L781-L784)

```diff
-           eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
-           rideHeight: Lt.e.Di - .1,
-           He: .5,
-           JRt: !1
+           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+           rideHeight: mr.c.QE - .1,
+           nn: .5,
+           Exr: !1
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L797-L798` → after: `L11225-L11226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11225-L11226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11225-L11226) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L797-L798)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L802-L803` → after: `L11230-L11231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11230-L11231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11230-L11231) · [Before (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L802-L803)

```diff
-             width: Lt.e.Bi,
-             height: Lt.e.Di
+             width: mr.c.lE,
+             height: mr.c.QE
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L806-L807` → after: `L11234-L11235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11234-L11235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11234-L11235) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L806-L807)

```diff
-             width: Lt.e.Bi + .4,
-             height: Lt.e.Di + .6
+             width: mr.c.lE + .4,
+             height: mr.c.QE + .6
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L809-L812` → after: `L11237-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11237-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11237-L11240) · [Before (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L809-L812)

```diff
-           eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
-           rideHeight: Lt.e.Di - .1,
-           He: .5,
-           JRt: !1
+           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+           rideHeight: mr.c.QE - .1,
+           nn: .5,
+           Exr: !1
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L825-L826` → after: `L11253-L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11253-L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11253-L11254) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L825-L826)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L839-L840` → after: `L11267-L11268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11267-L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11267-L11268) · [Before (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L839-L840)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L853-L854` → after: `L11281-L11282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11281-L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11281-L11282) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L853-L854)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L867-L868` → after: `L11295-L11296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11295-L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11295-L11296) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L867-L868)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L881-L882` → after: `L11309-L11310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11309-L11310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11309-L11310) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L881-L882)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L895-L896` → after: `L11323-L11324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11323-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11323-L11324) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L895-L896)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L909-L910` → after: `L11337-L11338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11337-L11338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11337-L11338) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L909-L910)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L923-L924` → after: `L11351-L11352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11351-L11352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11351-L11352) · [Before (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L923-L924)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L946-L947` → after: `L11374-L11375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11374-L11375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11374-L11375) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L946-L947)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L960-L961` → after: `L11388-L11389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11388-L11389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11388-L11389) · [Before (L960-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L960-L961)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L974-L975` → after: `L11402-L11403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11402-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11402-L11403) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L974-L975)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L988-L989` → after: `L11416-L11417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11416-L11417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11416-L11417) · [Before (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L988-L989)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1002-L1003` → after: `L11430-L11431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11430-L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11430-L11431) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1002-L1003)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1017-L1018` → after: `L11445-L11446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11445-L11446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11445-L11446) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1017-L1018)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1040-L1041` → after: `L11468-L11469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11468-L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11468-L11469) · [Before (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1040-L1041)

```diff
-           He: .5,
-           JRt: !1
+           nn: .5,
+           Exr: !1
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1049` → after: `L11477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11477) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1049)

```diff
-   41186: (tt, pt, ht) => {
+   41124: (rr, Wr, or) => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1213` → after: `L11641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11641) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1213)

```diff
-   41982: (tt, pt, ht) => {
+   39980: (rr, Wr, or) => {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1216-L1223` → after: `L11644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11644) · [Before (L1216-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1216-L1223)

```diff
-       g: () => ft,
-       h: () => ot,
-       i: () => Ot,
-       j: () => mt,
-       m: () => Ut,
-       q: () => it,
-       s: () => Gt,
-       v: () => Tt
+       g: () => mr
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1225-L1309` → after: `L11646-L11647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11646-L11647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11646-L11647) · [Before (L1225-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1225-L1309)

```diff
-     var Lt = ht(12029),
-       Rt = ht(11932);
-     const At = Lt.p.map((tt => {
-         const pt = (0, Lt.k)(tt.source, tt.reach).map((tt => Rt.g[tt].id)),
-           ht = "water" === tt.family;
-         return Object.freeze({
-           name: tt.kind,
-           family: tt.family,
-           reach: tt.reach,
-           stepTicks: ht ? 5 : 10,
-           slopeDistance: ht ? 4 : 2,
-           sourceId: Rt.g[tt.source].id,
-           fallingId: Rt.g[(0, Lt.h)(tt.source)].id,
-           flowingIds: Object.freeze(pt),
-           makesSources: ht,
-           stillId: Rt.g[tt.still].id
- ... (69 more removed lines; see GitHub link above)
+     const mr = "skyblockSkills",
+       xr = "skills_test_gym"
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1311-L1491` → after: `L11649-L11689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11649-L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11649-L11689) · [Before (L1311-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1311-L1491)

```diff
-   7195: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt,
-       g: () => Lt,
-       k: () => At,
-       l: () => Gt,
-       n: () => bt
-     });
-     const Lt = ["sine", "triangle", "square", "sawtooth"],
-       Rt = 55,
-       At = {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1-L2)

```diff
- export const id = 34;
- export const ids = [34];
+ export const id = 35;
+ export const ids = [35];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4)

```diff
-   40774: (tt, pt, ht) => {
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L6-L12` → after: `L25-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L25-L30) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L6-L12)

```diff
-       e: () => Kt,
-       i: () => qt,
-       j: () => Ot,
-       k: () => It,
-       l: () => Tt,
-       m: () => ot,
-       q: () => it
+       b: () => mr
+     })
+   },
+   63976: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L14-L22` → after: `L32-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L32-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L32-L149) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L14-L22)

```diff
-     var Lt = ht(37430),
-       Rt = ht(3981),
-       At = ht(3986),
-       bt = ht(11320),
-       Ut = ht(1760),
-       Gt = ht(40267),
-       et = ht(64),
-       kt = ht(77),
-       mt = ht(1504);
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L26-L28` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L153) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L26-L28)

```diff
-       return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
-         children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
-       })
+       return null !== (rr = Lr.g.getItem(Ir)) && void 0 !== rr ? rr : []
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L34` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L439) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L34)

```diff
-         show: ht
+         className: Wr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L36-L44` → after: `L441-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L441-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L441-L463) · [Before (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L36-L44)

```diff
-       (0, Ut.i)(Rt.e, (0, Rt.v)());
-       const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
-       return (0, et.useEffect)((() => {
-         var tt;
-         ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
-       }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
-         showing: ht,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === Gt || void 0 === Gt ? void 0 : Gt.content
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L50-L51` → after: `L468-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L468-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L468-L511) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L50-L51)

```diff
-       let pt = rt.get(tt);
-       return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L56` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L516) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L56)

```diff
-         placement: pt = "bottom"
+         className: Wr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L58-L63` → after: `L518-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L518-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L518-L576) · [Before (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L58-L63)

```diff
-       const ht = (0, et.useRef)(null);
-       return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
-         ref: ht,
-         id: `clientGameHud-${pt}`,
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L69` → after: `L961-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L961-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L961-L995) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L69)

```diff
-       return (0, Gt.h)(ft(tt))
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L74-L75` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1000) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L74-L75)

```diff
-         children: pt,
-         placement: ht = "bottom"
+         view: Wr
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L77-L78` → after: `L1002-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1002-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1002-L1010) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L77-L78)

```diff
-       const Lt = it(ht);
-       return Lt ? (0, kt.createPortal)(pt, Lt) : null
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L82-L85` → after: `L1013-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1013-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1013-L1041) · [Before (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L82-L85)

```diff
-     function It() {
-       const tt = (0, Gt.h)(ot);
-       return (0, mt.jsx)("div", {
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

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L87` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1043) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L87)

```diff
-           "--top-hud-floor": `${tt}px`
+           top: `max(${Sr}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L89-L92` → after: `L1045-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1045-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1045-L1079) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L89-L92)

```diff
-         children: (0, mt.jsx)(Kt, {
-           placement: "topCentre"
-         })
-       })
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
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L104-L109` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1084-L1085) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L104-L109)

```diff
-         children: pt,
-         showing: ht,
-         globallyUniqueKey: At,
-         alwaysMountChildren: bt = !1,
-         doGameplayStartStopOnShow: Ut = !0,
-         keepsMovement: Gt = !1
+         shown: Wr,
+         team: or
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L111` → after: `L1087-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1087-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1087-L1105) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L111)

```diff
-       return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
+       const {
+         t: mr
+       } = (0, Nr.v)();
+       if (!Wr || Wr.card) return null;
+       const xr = Boolean(Wr.view.map || Wr.view.modifier);
+       return (0, Pr.jsxs)("div", {
+         className: Er()("FortsTeamChip", `Team-${or}`),
+         children: ["Ice" === or ? (0, Pr.jsx)(jr, {
+           className: "FortsTeamChipCrest"
+         }) : (0, Pr.jsx)(rW, {
+           className: "FortsTeamChipCrest"
+         }), (0, Pr.jsx)("b", {
+           children: mr(qr[or])
+         }), xr && (0, Pr.jsx)("span", {
+           children: (0, Pr.jsx)(SW, {
+             view: Wr.view
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L134-L152` → after: `L1109-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1109-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1109-L1121) · [Before (L134-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L134-L152)

```diff
-       const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
-       return (0, Lt.useLayoutEffect)((() => {
-         if (!tt) return;
-         const pt = document.querySelector(`.${et}`),
-           ht = document.querySelector(`.${kt}`),
-           Lt = () => {
-             const Lt = tt.getBoundingClientRect(),
-               Rt = pt ? pt.getBoundingClientRect().right : 0,
-               bt = ht ? ht.getBoundingClientRect().left : window.innerWidth,
-               Ut = Lt.left < Rt + Gt,
-               et = Lt.right > bt - Gt;
-             At(Ut || et)
-           };
-         Lt();
-         const Rt = new ResizeObserver(Lt);
-         return Rt.observe(tt), pt && Rt.observe(pt), ht && Rt.observe(ht), () => {
- ... (3 more removed lines; see GitHub link above)
+       let {
+         icon: Wr,
+         text: or
+       } = rr;
+       return (0, Pr.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, Pr.jsx)(gW, {
+           icon: Wr,
+           className: "FortsStepBadge"
+         }), (0, Pr.jsx)("span", {
+           children: or
+         })]
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L154-L163` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1123-L1124) · [Before (L154-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L154-L163)

```diff
-     const Ot = `.InGameUi .${et}`,
-       rt = [Ot, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       ft = `.InGameUi .${kt}`,
-       Kt = `${ft} .${Ut.c}`,
-       it = 1e3,
-       qt = {
-         top: null,
-         bottom: null,
-         belowToasts: null
-       };
+     var UW = or(63983),
+       zW = or(63986);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L166-L185` → after: `L1127-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1127-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1127-L1151) · [Before (L166-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L166-L185)

```diff
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
-         ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [Ut, et] = (0, Lt.useState)(qt), kt = (0, Lt.useRef)(null);
-       return (0, Lt.useLayoutEffect)((() => {
-         if (!tt) return;
-         const Lt = new ResizeObserver((() => {
-           It()
-         }));
-         Lt.observe(tt), pt && pt !== tt && Lt.observe(pt);
-         let Ut = [],
-           Tt = null;
- 
-         function qt(tt, pt, ht) {
-           et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
-             top: tt,
- ... (4 more removed lines; see GitHub link above)
+       let {
+         store: Wr,
+         roundOver: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, Nr.v)(), {
+         wire: xr,
+         startsAt: Vr
+       } = (0, zr.i)(Gr, Wr.board), [Zr, dr, , Rr] = xr, gr = Rr > 0;
+       return !Zr || or && !gr ? null : (0, Pr.jsx)(UW.c, {
+         status: (0, Pr.jsx)(zW.g, {
+           waiting: gr,
+           waitingFor: Rr,
+           startsAt: Vr,
+           lead: (0, Pr.jsxs)(Pr.Fragment, {
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L187-L191` → after: `L1153-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1153-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1153-L1190) · [Before (L187-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L187-L191)

```diff
-         function ot(tt) {
-           var ht, Lt;
-           const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
-           return Math.ceil(tt + Gt / 2) - Math.round(Rt)
-         }
+     function pW(rr) {
+       let {
+         store: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, Nr.v)(), mr = (0, zr.i)(Gr, Wr.board).wire[4];
+       return 0 === mr.length ? null : (0, Pr.jsxs)("div", {
+         className: "FortsStarBoard",
+         children: [(0, Pr.jsxs)("div", {
+           className: "FortsStarBoardTitle",
+           children: [(0, Pr.jsx)(oW, {
+             className: "FortsStarBoardIcon"
+           }), or("snowballFortsHud:starBoard")]
+         }), mr.map(((rr, Wr) => {
+           let [or, mr] = rr;
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L193-L234` → after: `L1192-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1192-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1192-L1233) · [Before (L193-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L193-L234)

```diff
-         function It() {
-           var pt;
-           const At = tt.getBoundingClientRect(),
-             bt = Math.ceil(At.bottom),
-             et = function() {
-               var tt, pt;
-               const ht = rt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
-               Tt = Rt ? document.querySelector(Kt) : null;
-               const At = null === (tt = Tt) || void 0 === tt ? void 0 : tt.closest(ft),
-                 bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
-                 Gt = Tt && At && bt ? [...ht, Tt, At, bt] : ht;
-               for (const Rt of Gt) Ut.includes(Rt) || Lt.observe(Rt);
-               for (const Rt of Ut) Gt.includes(Rt) || Lt.unobserve(Rt);
-               return Ut = Gt, ht
-             }(),
-             kt = function(tt) {
- ... (26 more removed lines; see GitHub link above)
+     function LW(rr) {
+       let {
+         store: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, Nr.v)(), mr = (0, zr.i)(br, Wr.item), xr = (0, pr.g)(mr.endsAt);
+       if (!mr.item || xr <= 0) return null;
+       const Vr = dr[mr.item];
+       return (0, Pr.jsxs)("div", {
+         className: Er()("FortsItemChip", `Item-${mr.item}`),
+         children: [(0, Pr.jsx)(gW, {
+           icon: mr.item,
+           className: "FortsItemBadge"
+         }), (0, Pr.jsxs)("div", {
+           className: "FortsItemBody",
+ ... (26 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L236-L243` → after: `L1235-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1235-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1235-L1259) · [Before (L236-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L236-L243)

```diff
-   },
-   40803: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => bt,
-       i: () => Rt,
-       l: () => At
-     });
-     var Lt = ht(64);
+     const lW = (0, Rr.forwardRef)((function(rr, Wr) {
+         let {
+           item: or
+         } = rr;
+         const {
+           t: mr
+         } = (0, Nr.v)(), {
+           Icon: xr,
+           fill: Vr
+         } = RW[or && or in RW ? or : "crate"];
+         return (0, Pr.jsxs)("div", {
+           ref: Wr,
+           className: "FortsMarker Kind-crate",
+           children: [(0, Pr.jsx)("div", {
+             className: `FortsCrateBadge Fill-${Vr}`,
+             children: (0, Pr.jsx)(xr, {
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L246` → after: `L1262-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1262-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1262-L1311) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L246)

```diff
-       return Ut(tt, Gt)
+       let {
+         store: Wr,
+         reticle: or,
+         markers: mr
+       } = rr;
+       const xr = (0, zr.i)(fr, Wr.round),
+         Vr = (0, zr.i)(wr, Wr.self),
+         Zr = (0, zr.i)(Or, Wr.toasts),
+         dr = (0, zr.i)(kr, Wr.markers),
+         Rr = (0, zr.i)(cr, Wr.frozenBy),
+         gr = "roundEnd" === (0, zr.i)(hr, Wr.roundEnd).wire[0],
+         Xr = "round" === xr.wire[0] ? xr.wire[1] : null,
+         nr = nW(Wr);
+       return (0, Pr.jsxs)(Pr.Fragment, {
+         children: [(0, Pr.jsx)(OW, {
+           wire: dr,
+ ... (34 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L250` → after: `L1388-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1388-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1388-L1412) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L250)

```diff
-       return Ut(tt, et)
+       let {
+         round: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, Nr.v)(), mr = Math.max(0, Math.ceil((0, pr.g)(Wr.endsAt)));
+       if ("round" !== Wr.wire[0]) return null;
+       const xr = Wr.wire[5],
+         Vr = "starting" === xr ? Math.ceil(Wr.wire[4] / 1e3) : mr,
+         Zr = "starting" !== xr && mr <= 10;
+       return (0, Pr.jsxs)("div", {
+         className: Er()("FortsClock", {
+           Urgent: Zr
+         }),
+         children: ["blizzard" === xr && (0, Pr.jsx)("span", {
+           className: "FortsClockTag",
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L254` → after: `L1446-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1446-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1446-L1498) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L254)

```diff
-       return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
+       let {
+         self: Wr,
+         frozenByName: or,
+         markers: mr
+       } = rr;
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
+ ... (37 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L256-L265` → after: `L1500-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1500-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1500-L1539) · [Before (L256-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L256-L265)

```diff
- 
-     function Ut(tt, pt) {
-       const [, ht] = (0, Lt.useState)(null);
-       return (0, Lt.useEffect)((() => {
-         if (0 === tt) return;
-         const Lt = window.setInterval((() => {
-           const Lt = pt(tt);
-           ht((pt => (null === pt || void 0 === pt ? void 0 : pt.endsAt) === tt && pt.value === Lt ? pt : {
-             endsAt: tt,
-             value: Lt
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
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L267-L276` → after: `L1541-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1541-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1541-L1597) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L267-L276)

```diff
-         }), 250);
-         return () => {
-           window.clearInterval(Lt)
-         }
-       }), [tt, pt]), pt(tt)
-     }
- 
-     function Gt(tt) {
-       return (tt - performance.now()) / 1e3
-     }
+         }), Wr.map(((rr, Wr) => {
+           let [xr, , , , Vr, , Zr] = rr;
+           return "streak" === xr ? (0, Pr.jsxs)("div", {
+             ref: or.bindMarker(Wr),
+             className: "FortsMarker Kind-streak",
+             children: [(0, Pr.jsx)(oW, {
+               className: "FortsMarkerIcon"
+             }), (0, Pr.jsx)("span", {
+               children: mr("snowballFortsHud:streak", {
+                 count: Vr
+               })
+             })]
+           }, `${xr}${Wr}`) : "crate" === xr ? (0, Pr.jsx)(lW, {
+             ref: or.bindMarker(Wr),
+             item: null !== Zr && void 0 !== Zr ? Zr : ""
+           }, `${xr}${Wr}`) : "present" === xr ? (0, Pr.jsxs)("div", {
+ ... (41 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L279` → after: `L1600-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1600-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1600-L1775) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L279)

```diff
-       return Math.max(0, Math.ceil(Gt(tt)))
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
+ ... (160 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L281-L294` → after: `L1777-L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1777-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1777-L1876) · [Before (L281-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L281-L294)

```diff
-   },
-   11320: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => At,
-       d: () => Rt
-     });
-     let Lt = null;
-     const Rt = function(tt) {
-         const pt = {
-           cycle: tt,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return Lt = pt, () => {
-           Lt === pt && (Lt = null)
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L296-L297` → after: `L1878-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1878-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1878-L1891) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L296-L297)

```diff
-       },
-       At = () => {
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

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L299` → after: `L1893-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1893-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1893-L1896) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L299)

```diff
-         return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
+         (xr && (Rr = mr + (Vr - this.store.markersAt) / Zr * 100), or && (Rr = Math.max(Rr, (Vr - dr.enteredAt) / Zr * 100)), Rr = or || xr ? Math.min(100, Math.max(Rr, dr.shownPct)) : 0, or !== dr.inRange && (dr.inRange = or, Wr.marker.classList.toggle("InRange", or)), Math.roun … [truncated]
+         dr.shownPct = Rr;
+         const Xr = eW(Rr);
+         return Wr.seconds && Xr !== dr.seconds && (dr.seconds = Xr, Wr.seconds.textContent = Xr), Rr
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L301-L319` → after: `L1898-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1898-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1898-L1970) · [Before (L301-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L301-L319)

```diff
-   },
-   42778: (tt, pt, ht) => {
-     function Lt(tt, pt, ht) {
-       var Lt;
-       const {
-         width: Rt,
-         height: At
-       } = ht, bt = null !== (Lt = tt.text) && void 0 !== Lt ? Lt : tt, Ut = (bt.x / 100 - .5) * Rt, Gt = (bt.y / 100 - .5) * At, et = Rt / 2 - pt.x;
-       if (null !== tt.text && Math.abs(Ut) <= et && Gt >= pt.top - At / 2 && Gt <= At / 2 - pt.bottom) return {
-         x: bt.x,
-         y: bt.y
-       };
-       const kt = Math.min(0 === Ut ? 1 / 0 : et / Math.abs(Ut), Gt > 0 ? (At / 2 - pt.bottom) / Gt : Gt < 0 ? (pt.top - At / 2) / Gt : 1 / 0);
-       return !Number.isFinite(kt) || kt < 0 ? {
-         x: 50,
-         y: 50
- ... (3 more removed lines; see GitHub link above)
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
+           if (!mr) break;
+           const xr = rr.x >= mr.x ? 1 : -1;
+           rr.x = Math.max(2, Math.min(98, mr.x + xr * (60 / Wr) * 100))
+         }
+         this.screenPlaced.push({
+ ... (57 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L322-L345` → after: `L1973-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1973-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1973-L1977) · [Before (L322-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L322-L345)

```diff
-     ht.d(pt, {
-       c: () => Lt
-     })
-   },
-   43669: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Rt
-     });
-     const Lt = 1e3;
- 
-     function Rt(tt, pt) {
-       const ht = performance.now() + tt;
-       return 0 !== pt && Math.abs(ht - pt) < Lt ? pt : ht
-     }
-   },
-   42776: (tt, pt, ht) => {
- ... (8 more removed lines; see GitHub link above)
+     const tW = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       eW = rr => `${Math.max(0,(100-rr)/100*1.5).toFixed(1)}s`;
+     var IW = or(43316),
+       vW = or(37320);
+     const MW = "FortsHudActive";
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L348` → after: `L1980-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1980-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1980-L2003) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L348)

```diff
-         this.style = tt, this.capacity = pt, this.half = ht, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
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

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L350-L395` → after: `L2005-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2005-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2005-L2021) · [Before (L350-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L350-L395)

```diff
-       emit(tt, pt, ht) {
-         var Lt;
-         let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (ht === this.lastFrame) return !1;
-         if (this.lastFrame = ht, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const At = null !== (Lt = this.particles) && void 0 !== Lt ? Lt : this.make(tt, pt, ht);
-         return At && (At.moveTo(pt, this.half), At.emit(Rt)), !0
-       }
-       make(tt, pt, ht) {
-         if (ht - this.failedFrame < this.retryFrames && ht >= this.failedFrame) return null;
-         const At = tt.createParticles(function(tt, pt) {
-           var ht;
-           const [
-             [At, bt, Ut],
-             [Gt, et, kt]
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

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L397-L398` → after: `L2023-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2023-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2023-L2031) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L397-L398)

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

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L402` → after: `L2041-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2041-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2041-L2051) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L402)

```diff
-         null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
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

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L412-L446` → after: `L2055-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2055-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2055-L2083) · [Before (L412-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L412-L446)

```diff
-       constructor(tt, pt) {
-         this.api = tt, this.style = pt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Lt.isMobile)() ? pt.touch : pt.d … [truncated]
-         const {
-           half: ht,
-           low: Rt,
-           high: At
-         } = pt.box;
-         this.boxHalfExtents = [ht, (At - Rt) / 2, ht]
-       }
-       onAfterRender(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const ht = performance.now(),
-           Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
-         this.lastMs = ht;
-         const {
-           half: Rt,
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

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L449-L450` → after: `L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2086) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L449-L450)

```diff
-         var tt;
-         null === (tt = this.system) || void 0 === tt || tt.dispose(), this.system = null
+         this.root.remove(), this.splats = []
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L452-L459` → after: `L2088-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2088-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2088-L2169) · [Before (L452-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L452-L459)

```diff
-       hasRoof(tt) {
-         let [pt, ht, Lt] = tt;
-         const Rt = Math.floor(pt),
-           At = Math.floor(Lt);
-         let bt = 0;
-         for (let Ut = Math.floor(ht) + 1; Ut <= Math.floor(ht) + this.style.box.high; Ut++)
-           if (bt = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Rt, Ut, At)) ? bt + 1 : 0, bt >= this.style.roofThickness) return !0;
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

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L463` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2173) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L463)

```diff
-   43674: (tt, pt, ht) => {
+   63983: (rr, Wr, or) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L465` → after: `L2175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2175) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L465)

```diff
-       e: () => bt
+       c: () => Zr
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L467-L469` → after: `L2177-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2177-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2177-L2179) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L467-L469)

```diff
-     var Lt = ht(2444),
-       Rt = ht(43656),
-       At = ht(1504);
+     var mr = or(2376),
+       xr = or(63960),
+       Vr = or(1425);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L476-L477` → after: `L2186-L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2186-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2186-L2187) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L476-L477)

```diff
-       const bt = (0, Lt.i)("localPlayerAlive");
-       return (0, Rt.g)() ? null : (0, At.jsxs)(At.Fragment, {
+       const Zr = (0, mr.j)("localPlayerAlive");
+       return (0, xr.o)() ? null : (0, Vr.jsxs)(Vr.Fragment, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L482` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2192) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L482)

```diff
-   43677: (tt, pt, ht) => {
+   63986: (rr, Wr, or) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L484` → after: `L2194-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2194-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2194-L2195) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L484)

```diff
-       e: () => ft,
+       d: () => Nr,
+       f: () => zr,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L486-L487` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2197) · [Before (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L486-L487)

```diff
-       j: () => Ot,
-       m: () => Kt
+       j: () => Ur
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L489-L490` → after: `L2199-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2199-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2199-L2200) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L489-L490)

```diff
-     var Lt = ht(64),
-       Rt = ht(1330),
+     var mr = or(68),
+       xr = or(1247),
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L492-L497` → after: `L2202-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2202-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2202-L2207) · [Before (L492-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L492-L497)

```diff
-       bt = ht(1679),
-       Ut = ht(37614),
-       Gt = ht(40803),
-       et = ht(22),
-       kt = ht(1418),
-       mt = ht(1504);
+       Zr = or(1644),
+       dr = or(37595),
+       Rr = or(40518),
+       gr = or(20),
+       Xr = or(1329),
+       nr = or(1425);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L510` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2220) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L510)

```diff
-       } = (0, Ut.r)(Gt, kt);
+       } = (0, dr.G)(Rr, Xr);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L542` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2252) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L542)

```diff
-       } = (0, kt.A)(), Ut = (0, Gt.l)(pt ? 0 : Lt);
+       } = (0, Xr.v)(), dr = (0, Rr.i)(Wr ? 0 : mr);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L561` → after: `L2271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2271) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L561)

```diff
-             children: (0, Gt.e)(Ut)
+             children: (0, Rr.d)(dr)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L579` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2289) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L579)

```diff
-       } = (0, kt.A)();
+       } = (0, Xr.v)();
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L603` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2313) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L603)

```diff
-       } = (0, kt.A)(), {
+       } = (0, Xr.v)(), {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L605` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2315) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L605)

```diff
-       } = (0, et.l)(["isTouchScreen"]);
+       } = (0, gr.s)(["isTouchScreen"]);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L619` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2329) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L619)

```diff
-       } = (0, kt.A)();
+       } = (0, Xr.v)();
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L631` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2341) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L631)

```diff
-   43656: (tt, pt, ht) => {
+   63960: (rr, Wr, or) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L637-L638` → after: `L2344-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2344-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2344-L2348) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L637-L638)

```diff
-       g: () => Ot,
-       k: () => kt
+       h: () => Nr,
+       j: () => Br,
+       k: () => Sr,
+       o: () => Er,
+       p: () => Xr
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L640-L641` → after: `L2350-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2350-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2350-L2351) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L640-L641)

```diff
-     var Lt = ht(64),
-       Rt = ht(1330),
+     var mr = or(68),
+       xr = or(1247),
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L643-L646` → after: `L2353-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2353-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2353-L2356) · [Before (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L643-L646)

```diff
-       bt = ht(2444),
-       Ut = ht(3896),
-       Gt = ht(1472),
-       et = ht(1504);
+       Zr = or(2376),
+       dr = or(3880),
+       Rr = or(1392),
+       gr = or(1425);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L649-L650` → after: `L2359-L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2359-L2360) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L649-L650)

```diff
-       const tt = (0, bt.i)("hiddenPlayerNames");
-       return (0, Lt.useCallback)((pt => "" === pt ? "" : (0, Gt.g)(pt, tt)), [tt])
+       const rr = (0, Zr.j)("hiddenPlayerNames");
+       return (0, mr.useCallback)((Wr => "" === Wr ? "" : (0, Rr.e)(Wr, rr)), [rr])
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L658-L660` → after: `L2368-L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2368-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2368-L2370) · [Before (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L658-L660)

```diff
-       const Lt = null === (pt = (0, bt.i)("players").byId[ht]) || void 0 === pt ? void 0 : pt.cosmetics;
-       return (0, et.jsx)(Ut.d, {
-         cosmetics: null !== Lt && void 0 !== Lt ? Lt : {}
+       const mr = null === (Wr = (0, Zr.j)("players").byId[or]) || void 0 === Wr ? void 0 : Wr.cosmetics;
+       return (0, gr.jsx)(dr.e, {
+         cosmetics: null !== mr && void 0 !== mr ? mr : {}
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L703-L796` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2413) · [Before (L703-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L703-L796)

```diff
-   43974: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => mt,
-       h: () => Gt
-     });
-     var Lt = ht(3658),
-       Rt = ht(42776);
- 
-     function At(tt, pt, ht, Lt) {
-       let [Rt, At, bt] = tt;
-       return [{
-         timeFraction: 0,
-         minColor: [Rt, At, bt, 0]
-       }, {
-         timeFraction: ht,
-         minColor: [Rt, At, bt, pt]
- ... (78 more removed lines; see GitHub link above)
+   64064: (rr, Wr, or) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L857` → after: `L2436-L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2436-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2436-L2515) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L857)

```diff
-       Lt.x === pt && Lt.y === ht || (Lt.x = pt, Lt.y = ht, tt.style.translate = `${pt}vw ${ht}vh`)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L1-L2)

```diff
- export const id = 35;
- export const ids = [35];
+ export const id = 36;
+ export const ids = [36];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4)

```diff
-   44131: (tt, pt, ht) => {
+   64654: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8)

```diff
-     var Lt = ht(37490);
+     var mr = or(37464);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L12-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14)

```diff
-       if ("parenthetical-seconds" === pt) return ` (${tt}s)`;
-       const Lt = `${Math.floor(tt/60)}:${(tt%60).toString().padStart(2,"0")}`;
-       return ht ? `${ht}${Lt}` : Lt
+       if ("parenthetical-seconds" === Wr) return ` (${rr}s)`;
+       const mr = `${Math.floor(rr/60)}:${(rr%60).toString().padStart(2,"0")}`;
+       return or ? `${or}${mr}` : mr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22)

```diff
-       Ut.content = [...null !== (bt = Rt.baseNametag.content) && void 0 !== bt ? bt : [], {
+       dr.content = [...null !== (Zr = xr.baseNametag.content) && void 0 !== Zr ? Zr : [], {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27)

```diff
-         str: `: ${(0,Lt.b)(At)}`
+         str: `: ${(0,mr.c)(Vr)}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42)

```diff
-         Pm: tt => {
+         yn: rr => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57)

```diff
-             if ("content" === Rt.location) mt.content = [...null !== (ht = Rt.baseNametag.content) && void 0 !== ht ? ht : [], kt];
+             if ("content" === xr.location) nr.content = [...null !== (or = xr.baseNametag.content) && void 0 !== or ? or : [], Xr];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108)

```diff
-   37490: (tt, pt, ht) => {
+   37464: (rr, Wr, or) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110-L111)

```diff
-       b: () => Rt,
-       e: () => bt
+       c: () => xr,
+       f: () => Zr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302)

```diff
-           return ht >= 10 ? `${pt}${ht.toFixed(1).replace(/\.0$/,"")}` : `${pt}${ht.toFixed(2).replace(/\.?0+$/,"")}`
+           return or >= 10 ? `${Wr}${or.toFixed(1).replace(/\.0$/,"")}` : `${Wr}${or.toFixed(2).replace(/\.?0+$/,"")}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306)

```diff
-       const Rt = pt < 0n ? -pt : pt,
+       const xr = Wr < 0n ? -Wr : Wr,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309)

```diff
-       if (bt.length <= ht) return `${At}${bt}`;
+       if (Zr.length <= or) return `${Vr}${Zr}`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311)

```diff
-       if (Ut < 3) return `${At}${bt}`;
+       if (dr < 3) return `${Vr}${Zr}`;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315)

```diff
-         return `${At}${pt?`${tt}.${pt}`:tt}e${bt.length-1}`
+         return `${Vr}${Wr?`${rr}.${Wr}`:rr}e${Zr.length-1}`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322)

```diff
-       return Ot = Tt >= 100 ? Math.floor(Tt).toString() : Tt >= 10 ? Tt.toFixed(1).replace(/\.0$/, "") : Tt.toFixed(2).replace(/\.?0+$/, ""), `${At}${Ot}${et}`
+       return Er = Sr >= 100 ? Math.floor(Sr).toString() : Sr >= 10 ? Sr.toFixed(1).replace(/\.0$/, "") : Sr.toFixed(2).replace(/\.?0+$/, ""), `${Vr}${Er}${gr}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350)

```diff
-           if (tt >= 1e3) return `${ht}${pt.toExponential(2).replace("e+","e")}`;
+           if (rr >= 1e3) return `${or}${Wr.toExponential(2).replace("e+","e")}`;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353)

```diff
-           return At = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${ht}${At}${Rt}`
-         } return `${ht}${pt}`
+           return Vr = rr >= 100 ? Math.floor(rr).toString() : rr >= 10 ? rr.toFixed(1).replace(/\.0$/, "") : rr.toFixed(2).replace(/\.?0+$/, ""), `${or}${Vr}${xr}`
+         } return `${or}${Wr}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1-L2)

```diff
- export const id = 36;
- export const ids = [36];
+ export const id = 37;
+ export const ids = [37];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L4)

```diff
-   42263: (tt, pt, ht) => {
+   43270: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L13-L14` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L10-L12) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L13-L14)

```diff
-       n: () => et,
-       p: () => At
+       m: () => Zr,
+       p: () => dr,
+       r: () => Rr
```
