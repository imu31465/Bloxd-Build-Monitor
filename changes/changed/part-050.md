# Changed — Bundle Modifications Report (Part 050 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `50 / 118` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 049](part-049.md) · [Part 051 →](part-051.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (867 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 128. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3195-L3206` → after: `L3288-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3288-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3288-L3438) · [Before (L3195-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3195-L3206)

```diff
- 
-       function qo(rr, Wr, or) {
-         const mr = Math.max(2, Math.floor(.34 * rr.length));
-         let xr, Vr = Math.floor(.4 * rr.length) + 1;
-         for (const Zr of Wr) {
-           const Wr = or(Zr);
-           if (void 0 !== Wr && Math.abs(Wr.length - rr.length) <= mr) {
-             if (Wr === rr) continue;
-             if (Wr.length < 3 && Wr.toLowerCase() !== rr.toLowerCase()) continue;
-             const or = Ho(rr, Wr, Vr - .1);
-             if (void 0 === or) continue;
-             pm.assert(or < Vr), Vr = or, xr = Zr
+       findRegions(xx) {
+         let Ex = xx.facet(Qx);
+         if ((null === Ex || void 0 === Ex ? void 0 : Ex.data) == this.data) return [{
+           from: 0,
+           to: xx.doc.length
+         }];
+         if (!Ex || !Ex.allowsNesting) return [];
+         let Hx = [],
+           Kx = (xx, Ex) => {
+             if (xx.prop(cx) == this.data) return void Hx.push({
+               from: Ex,
+               to: Ex + xx.length
+             });
+             let vx = xx.prop(rx.i.mounted);
+             if (vx) {
+               if (vx.tree.prop(cx) == this.data) {
+ ... (135 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3211-L3227` → after: `L3461-L3488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3461-L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3461-L3488) · [Before (L3211-L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3211-L3227)

```diff
- 
-       function Ho(rr, Wr, or) {
-         let mr = new Array(Wr.length + 1),
-           xr = new Array(Wr.length + 1);
-         const Vr = or + .01;
-         for (let dr = 0; dr <= Wr.length; dr++) mr[dr] = dr;
-         for (let dr = 1; dr <= rr.length; dr++) {
-           const Zr = rr.charCodeAt(dr - 1),
-             Rr = Math.ceil(dr > or ? dr - or : 1),
-             gr = Math.floor(Wr.length > or + dr ? or + dr : Wr.length);
-           xr[0] = dr;
-           let Xr = dr;
-           for (let rr = 1; rr < Rr; rr++) xr[rr] = Vr;
-           for (let or = Rr; or <= gr; or++) {
-             const Vr = rr[dr - 1].toLowerCase() === Wr[or - 1].toLowerCase() ? mr[or - 1] + .1 : mr[or - 1] + 2,
-               Rr = Zr === Wr.charCodeAt(or - 1) ? mr[or - 1] : Math.min(mr[or] + 1, xr[or - 1] + 1, Vr);
- ... (1 more removed lines; see GitHub link above)
+       changes(xx, Ex) {
+         let {
+           fragments: Hx,
+           tree: Kx,
+           treeLen: vx,
+           viewport: Bx,
+           skipped: ox
+         } = this;
+         if (this.takeTree(), !xx.empty) {
+           let Ex = [];
+           if (xx.iterChangedRanges(((xx, Hx, Kx, rx) => Ex.push({
+               fromA: xx,
+               toA: Hx,
+               fromB: Kx,
+               toB: rx
+             }))), Hx = rx.v.applyChanges(Hx, Ex), Kx = rx.y.empty, vx = 0, Bx = {
+ ... (12 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3234-L3235` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3491) · [Before (L3234-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3234-L3235)

```diff
-         const Zr = mr[Wr.length];
-         return Zr > or ? void 0 : Zr
+         return new ux(this.parser, Ex, Hx, Kx, vx, Bx, ox, this.scheduleOn)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3237-L3240` → after: `L3493-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3493-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3493-L3504) · [Before (L3237-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3237-L3240)

```diff
- 
-       function uo(rr, Wr, or) {
-         const mr = rr.length - Wr.length;
-         return mr >= 0 && (or ? Qo(rr.slice(mr), Wr) : rr.indexOf(Wr, mr) === mr)
+       updateViewport(xx) {
+         if (this.viewport.from == xx.from && this.viewport.to == xx.to) return !1;
+         this.viewport = xx;
+         let Ex = this.skipped.length;
+         for (let Hx = 0; Hx < this.skipped.length; Hx++) {
+           let {
+             from: Ex,
+             to: Kx
+           } = this.skipped[Hx];
+           Ex < xx.to && Kx > xx.from && (this.fragments = ax(this.fragments, Ex, Kx), this.skipped.splice(Hx--, 1))
+         }
+         return !(this.skipped.length >= Ex) && (this.reset(), !0)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3242-L3244` → after: `L3506-L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3506-L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3506-L3507) · [Before (L3242-L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3242-L3244)

```diff
- 
-       function To(rr, Wr) {
-         return uo(rr, Wr) ? rr.slice(0, rr.length - Wr.length) : rr
+       reset() {
+         this.parse && (this.takeTree(), this.parse = null)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3246-L3248` → after: `L3509-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3509-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3509-L3513) · [Before (L3246-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3246-L3248)

```diff
- 
-       function Yo(rr, Wr) {
-         return uo(rr, Wr) ? rr.slice(0, rr.length - Wr.length) : void 0
+       skipUntilInView(xx, Ex) {
+         this.skipped.push({
+           from: xx,
+           to: Ex
+         })
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3250-L3263` → after: `L3515-L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3515-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3515-L3532) · [Before (L3250-L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3250-L3263)

```diff
- 
-       function so(rr) {
-         let Wr = rr.length;
-         for (let or = Wr - 1; or > 0; or--) {
-           let mr = rr.charCodeAt(or);
-           if (mr >= 48 && mr <= 57)
-             do {
-               --or, mr = rr.charCodeAt(or)
-             } while (or > 0 && mr >= 48 && mr <= 57);
-           else {
-             if (!(or > 4) || 110 !== mr && 78 !== mr) break;
-             if (--or, mr = rr.charCodeAt(or), 105 !== mr && 73 !== mr) break;
-             if (--or, mr = rr.charCodeAt(or), 109 !== mr && 77 !== mr) break;
-             --or, mr = rr.charCodeAt(or)
+       static getSkippingParser(xx) {
+         return new class extends rx.r {
+           createParse(Ex, Hx, Kx) {
+             let vx = Kx[0].from,
+               Bx = Kx[Kx.length - 1].to;
+             return {
+               parsedPos: vx,
+               advance() {
+                 let Ex = Gx;
+                 if (Ex) {
+                   for (let xx of Kx) Ex.tempSkipped.push(xx);
+                   xx && (Ex.scheduleOn = Ex.scheduleOn ? Promise.all([Ex.scheduleOn, xx]) : xx)
+                 }
+                 return this.parsedPos = Bx, new rx.y(rx.n.none, [], [], Bx - vx)
+               },
+               stoppedAt: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3270-L3274` → after: `L3536-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3536-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3536-L3539) · [Before (L3270-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3270-L3274)

```diff
- 
-       function yo(rr, Wr) {
-         for (let or = 0; or < rr.length; or++)
-           if (rr[or] === Wr) return io(rr, or), !0;
-         return !1
+       isDone(xx) {
+         xx = Math.min(xx, this.state.doc.length);
+         let Ex = this.fragments;
+         return this.treeLen >= xx && Ex.length && 0 == Ex[0].from && Ex[0].to >= xx
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3276-L3279` → after: `L3541-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3541-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3541-L3542) · [Before (L3276-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3276-L3279)

```diff
- 
-       function io(rr, Wr) {
-         for (let or = Wr; or < rr.length - 1; or++) rr[or] = rr[or + 1];
-         rr.pop()
+       static get() {
+         return Gx
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3282-L3283` → after: `L3669-L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3669-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3669-L3690) · [Before (L3282-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3282-L3283)

```diff
-       function Po(rr, Wr) {
-         rr[Wr] = rr[rr.length - 1], rr.pop()
+     function Fx(xx) {
+       let Ex = xx.facet(Dx);
+       return 9 == Ex.charCodeAt(0) ? xx.tabSize * Ex.length : Ex.length
+     }
+ 
+     function Xx(xx, Ex) {
+       let Hx = "",
+         Kx = xx.tabSize,
+         rx = xx.facet(Dx)[0];
+       if ("\t" == rx) {
+         for (; Ex >= Kx;) Hx += "\t", Ex -= Kx;
+         rx = " "
+       }
+       for (let vx = 0; vx < Ex; vx++) Hx += rx;
+       return Hx
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3285-L3291` → after: `L3692-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3692-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3692-L3710) · [Before (L3285-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3285-L3291)

```diff
- 
-       function jo(rr, Wr) {
-         return function(rr, Wr) {
-           for (let or = 0; or < rr.length; or++)
-             if (Wr(rr[or])) return Po(rr, or), !0;
-           return !1
-         }(rr, (rr => rr === Wr))
+       let Hx = jx(xx.state);
+       return Hx.length >= Ex ? function(xx, Ex, Hx) {
+         let Kx = Ex.resolveStack(Hx),
+           rx = Ex.resolveInner(Hx, -1).resolve(Hx, 0).enterUnfinishedNodesBefore(Hx);
+         if (rx != Kx.node) {
+           let xx = [];
+           for (let Ex = rx; Ex && !(Ex.from < Kx.node.from || Ex.to > Kx.node.to || Ex.from == Kx.node.from && Ex.type == Kx.node.type); Ex = Ex.parent) xx.push(Ex);
+           for (let Ex = xx.length - 1; Ex >= 0; Ex--) Kx = {
+             node: xx[Ex],
+             next: Kx
+           }
+         }
+         return Ix(Kx, xx, Hx)
+       }(xx, Hx, Ex) : null
+     }
+     class gx {
+ ... (3 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3293-L3295` → after: `L3712-L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3712-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3712-L3728) · [Before (L3293-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3293-L3295)

```diff
- 
-       function rm(rr) {
-         return rr ? Eo : Uo
+       lineAt(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Hx = this.state.doc.lineAt(xx),
+           {
+             simulateBreak: Kx,
+             simulateDoubleBreak: rx
+           } = this.options;
+         return null != Kx && Kx >= Hx.from && Kx <= Hx.to ? rx && Kx == xx ? {
+           text: "",
+           from: xx
+         } : (Ex < 0 ? Kx < xx : Kx <= xx) ? {
+           text: Hx.text.slice(Kx - Hx.from),
+           from: Kx
+         } : {
+           text: Hx.text.slice(0, Kx - Hx.from),
+           from: Hx.from
+ ... (1 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3297-L3298` → after: `L3730-L3732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3730-L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3730-L3732) · [Before (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3297-L3298)

```diff
- 
-       function Wm(rr) {
+       textAfterPos(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         if (this.options.simulateDoubleBreak && xx == this.options.simulateBreak) return "";
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3300-L3307` → after: `L3734-L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3734-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3734-L3737) · [Before (L3300-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3300-L3307)

```diff
-           prefix: Wr,
-           suffix: or
-         } = rr;
-         return `${Wr}*${or}`
-       }
- 
-       function om(rr, Wr) {
-         return pm.assert(dm(rr, Wr)), Wr.substring(rr.prefix.length, Wr.length - rr.suffix.length)
+           text: Hx,
+           from: Kx
+         } = this.lineAt(xx, Ex);
+         return Hx.slice(xx - Kx, Math.min(Hx.length, xx + 100 - Kx))
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3309-L3315` → after: `L3739-L3762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3739-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3739-L3762) · [Before (L3309-L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3309-L3315)

```diff
- 
-       function mm(rr, Wr, or) {
-         let mr, xr = -1;
-         for (let Vr = 0; Vr < rr.length; Vr++) {
-           const Zr = rr[Vr],
-             dr = Wr(Zr);
-           dr.prefix.length > xr && dm(dr, or) && (xr = dr.prefix.length, mr = Zr)
+       column(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           {
+             text: Hx,
+             from: Kx
+           } = this.lineAt(xx, Ex),
+           rx = this.countColumn(Hx, xx - Kx),
+           vx = this.options.overrideIndentation ? this.options.overrideIndentation(Kx) : -1;
+         return vx > -1 && (rx += vx - this.countColumn(Hx, Hx.search(/\S|$/))), rx
+       }
+       countColumn(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.length;
+         return (0, vx.fb)(xx, this.state.tabSize, Ex)
+       }
+       lineIndent(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+ ... (8 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3317` → after: `L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3764) · [Before (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3317)

```diff
-         return mr
+         return this.countColumn(Hx, Hx.search(/\S|$/))
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3319-L3321` → after: `L3766-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3766-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3766-L3767) · [Before (L3319-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3319-L3321)

```diff
- 
-       function xm(rr, Wr, or) {
-         return or ? Qo(rr.slice(0, Wr.length), Wr) : 0 === rr.lastIndexOf(Wr, 0)
+       get simulatedBreak() {
+         return this.options.simulateBreak || null
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3324-L3325` → after: `L3772-L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3772-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3772-L3775) · [Before (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3324-L3325)

```diff
-       function Vm(rr, Wr) {
-         return xm(rr, Wr) ? rr.substr(Wr.length) : rr
+     function Ix(xx, Ex, Hx) {
+       for (let Kx = xx; Kx; Kx = Kx.next) {
+         let xx = lx(Kx.node);
+         if (xx) return xx(Ux.create(Ex, Hx, Kx))
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3328-L3330` → after: `L3780-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3780-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3780-L3789) · [Before (L3328-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3328-L3330)

```diff
-       function Zm(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Eo;
-         return xm(or(rr), or(Wr)) ? rr.substring(Wr.length) : void 0
+     function lx(xx) {
+       let Ex = xx.type.prop(Vx);
+       if (Ex) return Ex;
+       let Hx, Kx = xx.firstChild;
+       if (Kx && (Hx = Kx.type.prop(rx.i.closedBy))) {
+         let Ex = xx.lastChild,
+           Kx = Ex && Hx.indexOf(Ex.name) > -1;
+         return xx => Jx(xx, !0, 1, void 0, Kx && ! function(xx) {
+           return xx.pos == xx.options.simulateBreak && xx.options.simulateDoubleBreak
+         }(xx) ? Ex.from : void 0)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3333-L3338` → after: `L3794-L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3794-L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3794-L3799) · [Before (L3333-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3333-L3338)

```diff
-       function dm(rr, Wr) {
-         let {
-           prefix: or,
-           suffix: mr
-         } = rr;
-         return Wr.length >= or.length + mr.length && xm(Wr, or) && uo(Wr, mr)
+     function yx() {
+       return 0
+     }
+     class Ux extends gx {
+       constructor(xx, Ex, Hx) {
+         super(xx.state, xx.options), this.base = xx, this.pos = Ex, this.context = Hx
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3340-L3342` → after: `L3801-L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3801-L3802) · [Before (L3340-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3340-L3342)

```diff
- 
-       function Rm(rr, Wr) {
-         return or => rr(or) && Wr(or)
+       get node() {
+         return this.context.node
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3344-L3352` → after: `L3804-L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3804-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3804-L3805) · [Before (L3344-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3344-L3352)

```diff
- 
-       function gm() {
-         for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
-         return function() {
-           let rr;
-           for (const or of Wr)
-             if (rr = or(...arguments), rr) return rr;
-           return rr
-         }
+       static create(xx, Ex, Hx) {
+         return new Ux(xx, Ex, Hx)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3354-L3358` → after: `L3807-L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3807-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3807-L3808) · [Before (L3354-L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3354-L3358)

```diff
- 
-       function Xm(rr) {
-         return function() {
-           return !rr(...arguments)
-         }
+       get textAfter() {
+         return this.textAfterPos(this.pos)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3360-L3364` → after: `L3810-L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3810-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3810-L3811) · [Before (L3360-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3360-L3364)

```diff
- 
-       function nm(rr) {}
- 
-       function Sm(rr) {
-         return void 0 === rr ? void 0 : [rr]
+       get baseIndent() {
+         return this.baseIndentFor(this.node)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3367-L3381` → after: `L3873-L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3873-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3873-L3880) · [Before (L3367-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3367-L3381)

```diff
-       function Em(rr, Wr, or, mr, xr, Vr) {
-         Vr ?? (Vr = go);
-         let Zr = 0,
-           dr = 0;
-         const Rr = rr.length,
-           gr = Wr.length;
-         let Xr = !1;
-         for (; Zr < Rr && dr < gr;) {
-           const Rr = rr[Zr],
-             gr = Wr[dr],
-             nr = or(Rr, gr); - 1 === nr ? (mr(Rr), Zr++, Xr = !0) : 1 === nr ? (xr(gr), dr++, Xr = !0) : (Vr(gr, Rr), Zr++, dr++)
-         }
-         for (; Zr < Rr;) mr(rr[Zr++]), Xr = !0;
-         for (; dr < gr;) xr(Wr[dr++]), Xr = !0;
-         return Xr
+     function mx() {
+       let {
+         except: xx,
+         units: Ex = 1
+       } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return Hx => {
+         let Kx = xx && xx.test(Hx.textAfter);
+         return Hx.baseIndent + (Kx ? 0 : Ex * Hx.unit)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3384-L3392` → after: `L3885-L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3885-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3885-L3916) · [Before (L3384-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3384-L3392)

```diff
-       function Bm(rr) {
-         const Wr = [];
-         return Nm(rr, Wr, void 0, 0), Wr
-       }
- 
-       function Nm(rr, Wr, or, mr) {
-         for (const xr of rr[mr]) {
-           let Vr;
-           or ? (Vr = or.slice(), Vr.push(xr)) : Vr = [xr], mr === rr.length - 1 ? Wr.push(Vr) : Nm(rr, Wr, Vr, mr + 1)
+     function Ox() {
+       return vx.p.transactionFilter.of((xx => {
+         if (!xx.docChanged || !xx.isUserEvent("input.type") && !xx.isUserEvent("input.complete")) return xx;
+         let Ex = xx.startState.languageDataAt("indentOnInput", xx.startState.selection.main.head);
+         if (!Ex.length) return xx;
+         let Hx = xx.newDoc,
+           {
+             head: Kx
+           } = xx.newSelection.main,
+           rx = Hx.lineAt(Kx);
+         if (Kx > rx.from + Lx) return xx;
+         let vx = Hx.sliceString(rx.from, Kx);
+         if (!Ex.some((xx => xx.test(vx)))) return xx;
+         let {
+           state: Bx
+         } = xx, ox = -1, fx = [];
+ ... (16 more added lines; see GitHub link above)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3395-L3401` → after: `L3946-L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3946-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3946-L3958) · [Before (L3395-L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3395-L3401)

```diff
- 
-       function Um(rr, Wr) {
-         if (void 0 !== rr) {
-           const or = rr.length;
-           let mr = 0;
-           for (; mr < or && Wr(rr[mr]);) mr++;
-           return rr.slice(0, mr)
+       return function(xx, Ex, Hx) {
+         let Kx = jx(xx);
+         if (Kx.length < Hx) return null;
+         let rx = null;
+         for (let vx = Kx.resolveStack(Hx, 1); vx; vx = vx.next) {
+           let Bx = vx.node;
+           if (Bx.to <= Hx || Bx.from > Hx) continue;
+           if (rx && Bx.from < Ex) break;
+           let ox = Bx.type.prop(ix);
+           if (ox && (Bx.to < Kx.length - 50 || Kx.length == xx.doc.length || !Nx(Bx))) {
+             let Kx = ox(Bx, xx);
+             Kx && Kx.from <= Hx && Kx.from >= Ex && Kx.to > Hx && (rx = Kx)
+           }
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3403` → after: `L3960-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3960-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3960-L3977) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3403)

```diff
-       }
+         return rx
+       }(xx, Ex, Hx)
+     }
+ 
+     function sx(xx, Ex) {
+       let Hx = Ex.mapPos(xx.from, 1),
+         Kx = Ex.mapPos(xx.to, -1);
+       return Hx >= Kx ? void 0 : {
+         from: Hx,
+         to: Kx
+       }
+     }
+     const xE = vx.L.define({
+         map: sx
+       }),
+       EE = vx.L.define({
+ ... (2 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3405-L3410` → after: `L3979-L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L3979-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L3979-L4078) · [Before (L3405-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3405-L3410)

```diff
-       function zm(rr, Wr) {
-         if (void 0 !== rr) {
-           const or = rr.length;
-           let mr = 0;
-           for (; mr < or && Wr(rr[mr]);) mr++;
-           return rr.slice(mr)
+     function HE(xx) {
+       let Ex = [];
+       for (let {
+           head: Hx
+         }
+         of xx.state.selection.Ph) Ex.some((xx => xx.from <= Hx && xx.to >= Hx)) || Ex.push(xx.lineBlockAt(Hx));
+       return Ex
+     }
+     const KE = vx.P.define({
+       create: () => Bx.c.none,
+       update(xx, Ex) {
+         Ex.isUserEvent("delete") && Ex.changes.iterChangedRanges(((Ex, Hx) => xx = rE(xx, Ex, Hx))), xx = xx.map(Ex.changes);
+         for (let Hx of Ex.effects)
+           if (Hx.is(xE) && !BE(xx, Hx.value.from, Hx.value.to)) {
+             let {
+               preparePlaceholder: Kx
+ ... (84 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3412-L3422` → after: `L4080-L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4080-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4080-L4092) · [Before (L3412-L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3412-L3422)

```diff
-       }
- 
-       function Dm() {
-         return "undefined" !== typeof process && !!process.nextTick && !process.browser && !0
-       }
-       var pm, Km = (rr => (rr[rr.Off = 0] = "Off", rr[rr.Error = 1] = "Error", rr[rr.Warning = 2] = "Warning", rr[rr.Info = 3] = "Info", rr[rr.Verbose = 4] = "Verbose", rr))(Km || {});
-       (rr => {
-         let Wr = 0;
- 
-         function or(Wr) {
-           return rr.currentLogLevel <= Wr
+       }, {
+         key: "Ctrl-Shift-]",
+         mac: "Cmd-Alt-]",
+         run: xx => {
+           if (!xx.state.field(KE, !1)) return !1;
+           let Ex = [];
+           for (let Hx of HE(xx)) {
+             let Kx = vE(xx.state, Hx.from, Hx.to);
+             Kx && Ex.push(EE.of(Kx), fE(xx, Kx, !1))
+           }
+           return Ex.length && xx.dispatch({
+             effects: Ex
+           }), Ex.length > 0
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3424-L3426` → after: `L4094-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4094-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4094-L4122) · [Before (L3424-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3424-L3426)

```diff
- 
-         function mr(Wr, mr) {
-           rr.loggingHost && or(Wr) && rr.loggingHost.log(Wr, mr)
+       }, {
+         key: "Ctrl-Alt-[",
+         run: xx => {
+           let {
+             state: Ex
+           } = xx, Hx = [];
+           for (let Kx = 0; Kx < Ex.doc.length;) {
+             let rx = xx.lineBlockAt(Kx),
+               vx = Cx(Ex, rx.from, rx.to);
+             vx && Hx.push(xE.of(vx)), Kx = (vx ? xx.lineBlockAt(vx.to) : rx).to + 1
+           }
+           return Hx.length && xx.dispatch({
+             effects: oE(xx.state, Hx)
+           }), !!Hx.length
+         }
+       }, {
+ ... (13 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3429-L3442` → after: `L4134-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4134-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4134-L4258) · [Before (L3429-L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3429-L3442)

```diff
-         function xr(rr) {
-           mr(3, rr)
-         }
-         var Vr;
-         rr.currentLogLevel = 2, rr.isDebugging = !1, rr.shouldLog = or, rr.log = xr, (Vr = xr = rr.log || (rr.log = {})).error = function(rr) {
-           mr(1, rr)
-         }, Vr.warn = function(rr) {
-           mr(2, rr)
-         }, Vr.log = function(rr) {
-           mr(3, rr)
-         }, Vr.trace = function(rr) {
-           mr(4, rr)
-         };
-         const Zr = {};
+     function hE(xx) {
+       let Ex = [KE, GE];
+       return xx && Ex.push(pE.of(xx)), Ex
+     }
+ 
+     function PE(xx, Ex) {
+       let {
+         state: Hx
+       } = xx, Kx = Hx.facet(pE), rx = Ex => {
+         let Hx = xx.lineBlockAt(xx.posAtDOM(Ex.target)),
+           Kx = vE(xx.state, Hx.from, Hx.to);
+         Kx && xx.dispatch({
+           effects: EE.of(Kx)
+         }), Ex.preventDefault()
+       };
+       if (Kx.placeholderDOM) return Kx.placeholderDOM(xx, rx, Ex);
+ ... (109 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3445-L3465` → after: `L4261-L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4261-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4261-L4262) · [Before (L3445-L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3445-L3465)

```diff
-           return Wr >= rr
-         }
- 
-         function Rr(Wr, or) {
-           return !!dr(Wr) || (Zr[or] = {
-             level: Wr,
-             assertion: rr[or]
-           }, rr[or] = go, !1)
-         }
- 
-         function gr(rr, Wr) {
-           const or = new Error(rr ? `Debug Failure. ${rr}` : "Debug Failure.");
-           throw Error.captureStackTrace && Error.captureStackTrace(or, Wr || gr), or
-         }
- 
-         function Xr(rr, Wr, or, mr) {
- ... (5 more removed lines; see GitHub link above)
+           let Ex = fx.b.newName();
+           return (Hx || (Hx = Object.create(null)))["." + Ex] = xx, Ex
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3468-L3470` → after: `L4285-L4408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4285-L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4285-L4408) · [Before (L3468-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3468-L3470)

```diff
-         function Sr(rr, Wr, or) {
-           for (const mr of rr) nr(mr, Wr, or || Sr)
-         }
+     function tE(xx) {
+       let Ex = xx.facet(aE);
+       return Ex.length ? Ex : xx.facet(RE)
+     }
+ 
+     function AE(xx, Ex) {
+       let Hx, Kx = [QE];
+       return xx instanceof uE && (xx.module && Kx.push(Bx.h.styleModule.of(xx.module)), Hx = xx.themeType), (null === Ex || void 0 === Ex ? void 0 : Ex.fallback) ? Kx.push(RE.of(xx)) : Hx ? Kx.push(aE.computeN([Bx.h.darkTheme], (Ex => Ex.facet(Bx.h.darkTheme) == ("dark" == Hx) ?  … [truncated]
+     }
+     class bE {
+       constructor(xx) {
+         this.markCache = Object.create(null), this.tree = jx(xx.state), this.mK = this.buildDeco(xx, tE(xx.state)), this.decoratedTo = xx.viewport.to
+       }
+       update(xx) {
+         let Ex = jx(xx.state),
+           Hx = tE(xx.state),
+ ... (108 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3472-L3474` → after: `L4410-L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4410-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4410-L4468) · [Before (L3472-L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3472-L3474)

```diff
-         function Er(rr) {
-           let Wr = arguments.length > 2 ? arguments[2] : void 0;
-           return gr(`${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Illegal value:"} ${"object"===typeof rr&&kW(rr,"kind")&&kW(rr,"pos")?"SyntaxKind: "+Kr(rr.kind):JSON.stringify(rr)}`, Wr || Er)
+     function VE(xx) {
+       let Ex = [],
+         Hx = xx.matched ? qE : gE;
+       return Ex.push(Hx.range(xx.start.from, xx.start.to)), xx.end && Ex.push(Hx.range(xx.end.from, xx.end.to)), Ex
+     }
+ 
+     function IE(xx) {
+       let Ex = [],
+         Hx = xx.facet(XE);
+       for (let Kx of xx.selection.Ph) {
+         if (!Kx.empty) continue;
+         let rx = JE(xx, Kx.head, -1, Hx) || Kx.head > 0 && JE(xx, Kx.head - 1, 1, Hx) || Hx.afterCursor && (JE(xx, Kx.head, 1, Hx) || Kx.head < xx.doc.length && JE(xx, Kx.head + 1, -1, Hx));
+         rx && (Ex = Ex.concat(Hx.renderMatch(rx, xx)))
+       }
+       return Bx.c.set(Ex, !0)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3476-L3485` → after: `L4470-L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4470-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4470-L4500) · [Before (L3476-L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3476-L3485)

```diff
- 
-         function Br(rr) {}
- 
-         function Nr(rr) {
-           if ("function" !== typeof rr) return "";
-           if (kW(rr, "name")) return rr.name;
-           {
-             const Wr = Function.prototype.toString.call(rr),
-               or = /^function\s+([\w$]+)\s*\(/.exec(Wr);
-             return or ? or[1] : ""
+       }
+       return function(xx, Ex, Hx, Kx, rx, vx, Bx) {
+         if (Hx < 0 ? !Ex : Ex == xx.doc.length) return null;
+         let ox = Hx < 0 ? xx.sliceDoc(Ex - 1, Ex) : xx.sliceDoc(Ex, Ex + 1),
+           fx = Bx.indexOf(ox);
+         if (fx < 0 || fx % 2 == 0 != Hx > 0) return null;
+         let cx = {
+             from: Hx < 0 ? Ex - 1 : Ex,
+             to: Hx > 0 ? Ex + 1 : Ex
+           },
+           Tx = xx.doc.iterRange(Ex, Hx > 0 ? xx.doc.length : 0),
+           px = 0;
+         for (let hx = 0; !Tx.next().done && hx <= vx;) {
+           let xx = Tx.value;
+           Hx < 0 && (hx += xx.length);
+           let vx = Ex + hx * Hx;
+ ... (15 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3489-L3498` → after: `L4511-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4511-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4511-L4531) · [Before (L3489-L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3489-L3498)

```diff
-         function Ur() {
-           let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             Wr = arguments.length > 2 ? arguments[2] : void 0;
-           const or = function(rr) {
-             const Wr = Dr.get(rr);
-             if (Wr) return Wr;
-             const or = [];
-             for (const xr in rr) {
-               const Wr = rr[xr];
-               "number" === typeof Wr && or.push([Wr, xr])
+     function eE(xx, Ex, Hx, Kx, rx, vx, Bx) {
+       let ox = Kx.parent,
+         fx = {
+           from: rx.from,
+           to: rx.to
+         },
+         cx = 0,
+         Tx = null === ox || void 0 === ox ? void 0 : ox.cursor();
+       if (Tx && (Hx < 0 ? Tx.childBefore(Kx.from) : Tx.childAfter(Kx.to)))
+         do {
+           if (Hx < 0 ? Tx.to <= Kx.from : Tx.from >= Kx.to) {
+             if (0 == cx && vx.indexOf(Tx.type.name) > -1 && Tx.from < Tx.to) {
+               let xx = ME(Tx);
+               return {
+                 start: fx,
+                 end: xx ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3500-L3509` → after: `L4533-L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4533-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4533-L4546) · [Before (L3500-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3500-L3509)

```diff
-             const mr = EW(or, ((rr, Wr) => Co(rr[0], Wr[0])));
-             return Dr.set(rr, mr), mr
-           }(arguments.length > 1 ? arguments[1] : void 0);
-           if (0 === rr) return or.length > 0 && 0 === or[0][0] ? or[0][1] : "0";
-           if (Wr) {
-             const Wr = [];
-             let mr = rr;
-             for (const [xr, Vr] of or) {
-               if (xr > rr) break;
-               0 !== xr && xr & rr && (Wr.push(Vr), mr &= ~xr)
+             if (kE(Tx.type, Hx, Bx)) cx++;
+             else if (kE(Tx.type, -Hx, Bx)) {
+               if (0 == cx) {
+                 let xx = ME(Tx);
+                 return {
+                   start: fx,
+                   end: xx && xx.from < xx.to ? {
+                     from: xx.from,
+                     to: xx.to
+                   } : void 0,
+                   matched: !1
+                 }
+               }
+               cx--
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3511-L3524` → after: `L4548-L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4548-L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4548-L4644) · [Before (L3511-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3511-L3524)

```diff
-             if (0 === mr) return Wr.join("|")
-           } else
-             for (const [mr, xr] of or)
-               if (mr === rr) return xr;
-           return rr.toString()
-         }
-         rr.getAssertionLevel = function() {
-           return Wr
-         }, rr.setAssertionLevel = function(or) {
-           const mr = Wr;
-           if (Wr = or, or > mr)
-             for (const Wr of cW(Zr)) {
-               const mr = Zr[Wr];
-               void 0 !== mr && rr[Wr] !== mr.assertion && or >= mr.level && (rr[Wr] = mr, Zr[Wr] = void 0)
+           }
+         } while (Hx < 0 ? Tx.prevSibling() : Tx.nextSibling());
+       return {
+         start: fx,
+         matched: !1
+       }
+     }
+     const mE = Object.create(null),
+       LE = [rx.n.none],
+       OE = [],
+       WE = Object.create(null),
+       iE = Object.create(null);
+     for (let [CE, sE] of [
+         ["variable", "variableName"],
+         ["variable-2", "variableName.special"],
+         ["string-2", "string.special"],
+ ... (81 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3526-L3530` → after: `L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4646) · [Before (L3526-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3526-L3530)

```diff
-         }, rr.shouldAssert = dr, rr.fail = gr, rr.failBadSyntaxKind = function rr(Wr, or, mr) {
-           return gr(`${or||"Unexpected node."}\r\nNode ${Kr(Wr.kind)} was unexpected.`, mr || rr)
-         }, rr.assert = Xr, rr.assertEqual = function rr(Wr, or, mr, xr, Vr) {
-           if (Wr !== or) {
-             gr(`Expected ${Wr} === ${or}. ${mr?xr?`${mr} ${xr}`:mr:""}`, Vr || rr)
+             Tx.push(Hx), rx++, Ex = Math.min(Hx.to, Ex)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3532-L3564` → after: `L4648-L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4648-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4648-L4676) · [Before (L3532-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3532-L3564)

```diff
-         }, rr.assertLessThan = function rr(Wr, or, mr, xr) {
-           Wr >= or && gr(`Expected ${Wr} < ${or}. ${mr||""}`, xr || rr)
-         }, rr.assertLessThanOrEqual = function rr(Wr, or, mr) {
-           Wr > or && gr(`Expected ${Wr} <= ${or}`, mr || rr)
-         }, rr.assertGreaterThanOrEqual = function rr(Wr, or, mr) {
-           Wr < or && gr(`Expected ${Wr} >= ${or}`, mr || rr)
-         }, rr.assertIsDefined = nr, rr.checkDefined = function rr(Wr, or, mr) {
-           return nr(Wr, or, mr || rr), Wr
-         }, rr.assertEachIsDefined = Sr, rr.checkEachDefined = function rr(Wr, or, mr) {
-           return Sr(Wr, or, mr || rr), Wr
-         }, rr.assertNever = Er, rr.assertEachNode = function rr(Wr, or, mr, xr) {
-           Rr(1, "assertEachNode") && Xr(void 0 === or || pr(Wr, or), mr || "Unexpected node.", (() => `Node array did not pass test '${Nr(or)}'.`), xr || rr)
-         }, rr.assertNode = function rr(Wr, or, mr, xr) {
-           Rr(1, "assertNode") && Xr(void 0 !== Wr && (void 0 === or || or(Wr)), mr || "Unexpected node.", (() => `Node ${Kr(null==Wr?void 0:Wr.kind)} did not pass test '${Nr(or)}'.`), xr || rr)
-         }, rr.assertNotNode = function rr(Wr, or, mr, xr) {
-           Rr(1, "assertNotNode") && Xr(void 0 === Wr || void 0 === or || !or(Wr), mr || "Unexpected node.", (() => `Node ${Kr(Wr.kind)} should not have passed test '${Nr(or)}'.`), xr || rr)
- ... (17 more removed lines; see GitHub link above)
+           Ex = Math.min(Ex, Zx);
+           let vx = !1;
+           if (Tx.some((Hx => Hx.from == xx && (Hx.to == Ex || Ex == Zx))) && (vx = xx == Ex, !vx && Ex - xx < 10)) {
+             let Hx = xx - (Px + hx.value.length);
+             Hx > 0 && (hx.next(Hx), Px = xx);
+             for (let Kx = xx;;) {
+               if (Kx >= Ex) {
+                 vx = !0;
+                 break
+               }
+               if (!hx.lineBreak && Px + hx.value.length > Kx) break;
+               Kx = Px + hx.value.length, Px += hx.value.length, hx.next()
+             }
+           }
+           let ox = gx(Tx);
+           if (vx) cx.add(xx, xx, Kx.c.widget({
+ ... (13 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3567-L3569` → after: `L4683-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4683-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4683-L4737) · [Before (L3567-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3567-L3569)

```diff
-         function lr(rr) {
-           return Ur(rr, Ax, !0)
-         }
+     function fx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         Kx = null;
+       return xx.between(Hx, 1e9, ((xx, Hx, rx) => {
+         let {
+           spec: vx
+         } = rx;
+         if (!(Ex && vx.diagnostics.indexOf(Ex) < 0))
+           if (Kx) {
+             if (vx.diagnostics.indexOf(Kx.diagnostic) < 0) return !1;
+             Kx = new Bx(Kx.from, Hx, Kx.diagnostic)
+           } else Kx = new Bx(xx, Hx, Ex || vx.diagnostics[0])
+       })), Kx
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3571-L3572` → after: `L4739-L4797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4739-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4739-L4797) · [Before (L3571-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3571-L3572)

```diff
-         function Qr(rr) {
-           return Ur(rr, eV, !0)
+     function Yx(xx, Ex, Hx) {
+       let Kx, {
+           diagnostics: rx
+         } = xx.state.field(Zx),
+         vx = -1,
+         Bx = -1;
+       rx.between(Ex - (Hx < 0 ? 1 : 0), Ex + (Hx > 0 ? 1 : 0), ((xx, rx, ox) => {
+         let {
+           spec: fx
+         } = ox;
+         if (Ex >= xx && Ex <= rx && (xx == rx || (Ex > xx || Hx > 0) && (Ex < rx || Hx < 0))) return Kx = fx.diagnostics, vx = xx, Bx = rx, !1
+       }));
+       let ox = xx.state.facet(ax).tooltipFilter;
+       return Kx && ox && (Kx = ox(Kx, xx.state)), Kx ? {
+         pos: vx,
+         end: Bx,
+ ... (43 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3574-L3576` → after: `L4799-L4834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4799-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4799-L4834) · [Before (L3574-L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3574-L3576)

```diff
- 
-         function Fr(rr) {
-           return Ur(rr, vV, !0)
+       }],
+       ux = Kx.m.fromClass(class {
+         constructor(xx) {
+           this.view = xx, this.timeout = -1, this.set = !0;
+           let {
+             delay: Ex
+           } = xx.state.facet(ax);
+           this.lintTime = Date.now() + Ex, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Ex)
+         }
+         run() {
+           clearTimeout(this.timeout);
+           let xx = Date.now();
+           if (xx < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - xx);
+           else {
+             this.set = !1;
+             let {
+ ... (20 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3578-L3580` → after: `L4836-L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4836-L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4836-L4838) · [Before (L3578-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3578-L3580)

```diff
- 
-         function ar(rr) {
-           return Ur(rr, WV, !0)
+         update(xx) {
+           let Ex = xx.state.facet(ax);
+           (xx.docChanged || Ex != xx.startState.facet(ax) || Ex.needsRefresh && Ex.needsRefresh(xx)) && (this.lintTime = Date.now() + Ex.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Ex.delay)))
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3582-L3584` → after: `L4840-L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4840-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4840-L4841) · [Before (L3582-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3582-L3584)

```diff
- 
-         function Cr(rr) {
-           return Ur(rr, VV, !0)
+         force() {
+           this.set && (this.lintTime = Date.now(), this.run())
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3586-L3588` → after: `L4843-L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4843-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4843-L4844) · [Before (L3586-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3586-L3588)

```diff
- 
-         function Ar(rr) {
-           return Ur(rr, EV, !0)
+         destroy() {
+           clearTimeout(this.timeout)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3590-L3592` → after: `L4846-L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4846-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4846-L4882) · [Before (L3590-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3590-L3592)

```diff
- 
-         function fr(rr) {
-           return Ur(rr, ZV, !0)
+       });
+     const ax = rx.s.define({
+       combine: xx => ({
+         sources: xx.map((xx => xx.source)).filter((xx => null != xx)),
+         ...(0, rx.bb)(xx.map((xx => xx.config)), {
+           delay: 750,
+           markerFilter: null,
+           tooltipFilter: null,
+           needsRefresh: null,
+           hideOn: () => null
+         }, {
+           delay: Math.max,
+           markerFilter: Rx,
+           tooltipFilter: Rx,
+           needsRefresh: (xx, Ex) => xx ? Ex ? Hx => xx(Hx) || Ex(Hx) : xx : Ex,
+           hideOn: (xx, Ex) => xx ? Ex ? (Hx, Kx, rx) => xx(Hx, Kx, rx) || Ex(Hx, Kx, rx) : xx : Ex,
+ ... (21 more added lines; see GitHub link above)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3594-L3596` → after: `L4884-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4884-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4884-L4890) · [Before (L3594-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3594-L3596)

```diff
- 
-         function wr(rr) {
-           return Ur(rr, bx, !0)
+         of xx) {
+         for (let xx = 0; xx < Hx.length; xx++) {
+           let Kx = Hx[xx];
+           if (/[a-zA-Z]/.test(Kx) && !Ex.some((xx => xx.toLowerCase() == Kx.toLowerCase()))) {
+             Ex.push(Kx);
+             continue xx
+           }
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3598-L3613` → after: `L4892-L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4892-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4892-L4895) · [Before (L3598-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3598-L3613)

```diff
-         rr.formatSyntaxKind = Kr, rr.formatSnippetKind = function(rr) {
-           return Ur(rr, IV, !1)
-         }, rr.formatScriptKind = function(rr) {
-           return Ur(rr, kV, !1)
-         }, rr.formatNodeFlags = Lr, rr.formatNodeCheckFlags = function(rr) {
-           return Ur(rr, xV, !0)
-         }, rr.formatModifierFlags = lr, rr.formatTransformFlags = Qr, rr.formatEmitFlags = Fr, rr.formatSymbolFlags = ar, rr.formatTypeFlags = Cr, rr.formatSignatureFlags = Ar, rr.formatObjectFlags = fr, rr.formatFlowFlags = wr, rr.formatRelationComparisonResult = function(rr) {
-           return Ur(rr, wx, !0)
-         }, rr.formatCheckMode = function(rr) {
-           return Ur(rr, uq, !0)
-         }, rr.formatSignatureCheckMode = function(rr) {
-           return Ur(rr, Tq, !0)
-         }, rr.formatTypeFacts = function(rr) {
-           return Ur(rr, qq, !0)
-         };
-         let kr, hr, cr = !1;
+         Ex.push("")
+       }
+       return Ex
+     }
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3615-L3631` → after: `L4897-L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4897-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4897-L4973) · [Before (L3615-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3615-L3631)

```diff
-         function br(rr) {
-           "__debugFlowFlags" in rr || Object.defineProperties(rr, {
-             __tsDebuggerDisplay: {
-               value() {
-                 const rr = 2 & this.flags ? "FlowStart" : 4 & this.flags ? "FlowBranchLabel" : 8 & this.flags ? "FlowLoopLabel" : 16 & this.flags ? "FlowAssignment" : 32 & this.flags ? "FlowTrueCondition" : 64 & this.flags ? "FlowFalseCondition" : 128 & this.flags ? "FlowSwitchCl … [truncated]
-                   Wr = -2048 & this.flags;
-                 return `${rr}${Wr?` (${wr(Wr)})`:""}`
-               }
-             },
-             __debugFlowFlags: {
-               get() {
-                 return Ur(this.flags, bx, !0)
-               }
-             },
-             __debugToString: {
-               value() {
- ... (1 more removed lines; see GitHub link above)
+     function bx(xx, Ex, Hx) {
+       var Kx;
+       let rx = Hx ? Ax(Ex.actions) : [];
+       return (0, vx.e)("li", {
+         class: "cm-diagnostic cm-diagnostic-" + Ex.severity
+       }, (0, vx.e)("span", {
+         class: "cm-diagnosticText"
+       }, Ex.renderMessage ? Ex.renderMessage(xx) : Ex.message), null === (Kx = Ex.actions) || void 0 === Kx ? void 0 : Kx.map(((Hx, Kx) => {
+         let Bx = !1,
+           ox = Kx => {
+             if (Kx.preventDefault(), Bx) return;
+             Bx = !0;
+             let rx = fx(xx.state.field(Zx).diagnostics, Ex);
+             rx && Hx.apply(xx, rx.from, rx.to)
+           },
+           {
+ ... (61 more added lines; see GitHub link above)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L3634-L4077` → after: `L4977-L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4977-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4977-L4979) · [Before (L3634-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L3634-L4077)

```diff
-           })
-         }
- 
-         function Gr(rr) {
-           "__tsDebuggerDisplay" in rr || Object.defineProperties(rr, {
-             __tsDebuggerDisplay: {
-               value: rr => `NodeArray ${rr=String(rr).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
-             }
-           })
-         }
-         rr.attachFlowNodeDebugInfo = function(rr) {
-           return cr && ("function" === typeof Object.setPrototypeOf ? (kr || (kr = Object.create(Object.prototype), br(kr)), Object.setPrototypeOf(rr, kr)) : br(rr)), rr
-         }, rr.attachNodeArrayDebugInfo = function(rr) {
-           cr && ("function" === typeof Object.setPrototypeOf ? (hr || (hr = Object.create(Array.prototype), Gr(hr)), Object.setPrototypeOf(rr, hr)) : Gr(rr))
-         }, rr.enableDebugInfo = function() {
-           if (cr) return;
- ... (428 more removed lines; see GitHub link above)
+           },
+           onclick: xx => {
+             for (let Ex = 0; Ex < this.items.length; Ex++) this.items[Ex].dom.contains(xx.target) && this.moveSelection(Ex)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4079-L4085` → after: `L4981-L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4981-L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L4981-L5004) · [Before (L4079-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4079-L4085)

```diff
-           with(Wr) {
-             const {
-               major: or = this.major,
-               minor: mr = this.minor,
-               patch: xr = this.patch,
-               prerelease: Vr = this.prerelease,
-               build: Zr = this.build
+         }), this.dom = (0, vx.e)("div", {
+           class: "cm-panel-lint"
+         }, this.list, (0, vx.e)("button", {
+           type: "button",
+           name: "close",
+           "aria-label": this.view.state.phrase("close"),
+           onclick: () => dx(this.view)
+         }, "\xd7")), this.update()
+       }
+       get selectedIndex() {
+         let xx = this.view.state.field(Zx).selected;
+         if (!xx) return -1;
+         for (let Ex = 0; Ex < this.items.length; Ex++)
+           if (this.items[Ex].diagnostic == xx.diagnostic) return Ex;
+         return -1
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4087-L4091` → after: `L5006-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5006-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5006-L5033) · [Before (L4087-L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4087-L4091)

```diff
-             return new rr(or, mr, xr, Vr, Zr)
-           }
-           toString() {
-             let rr = `${this.major}.${this.minor}.${this.patch}`;
-             return Yr(this.prerelease) && (rr += `-${this.prerelease.join(".")}`), Yr(this.build) && (rr += `+${this.build.join(".")}`), rr
+             for (let cx of fx.diagnostics) {
+               if (vx.has(cx)) continue;
+               vx.add(cx);
+               let xx, Bx = -1;
+               for (let Ex = Hx; Ex < this.items.length; Ex++)
+                 if (this.items[Ex].diagnostic == cx) {
+                   Bx = Ex;
+                   break
+                 } Bx < 0 ? (xx = new nx(this.view, cx), this.items.splice(Hx, 0, xx), Kx = !0) : (xx = this.items[Bx], Bx > Hx && (this.items.splice(Hx, Bx - Hx), Kx = !0)), Ex && xx.diagnostic == Ex.diagnostic ? xx.dom.hasAttribute("aria-selected") || (xx.dom.setAttribute("aria- … [truncated]
+             }
+           })); Hx < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Kx = !0, this.items.pop();
+         0 == this.items.length && (this.items.push(new nx(this.view, {
+           from: -1,
+           to: -1,
+           severity: "info",
+           message: this.view.state.phrase("No diagnostics")
+ ... (12 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4093-L4107` → after: `L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5035) · [Before (L4093-L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4093-L4107)

```diff
-         };
-       Am.zero = new Am(0, 0, 0, ["0"]);
-       var fm = Am;
- 
-       function wm(rr) {
-         const Wr = Lm.exec(rr);
-         if (!Wr) return;
-         const [, or, mr = "0", xr = "0", Vr = "", Zr = ""] = Wr;
-         return Vr && !lm.test(Vr) || Zr && !Fm.test(Zr) ? void 0 : {
-           major: parseInt(or, 10),
-           minor: parseInt(mr, 10),
-           patch: parseInt(xr, 10),
-           prerelease: Vr,
-           build: Zr
-         }
+         })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Kx && this.sync()
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4109-L4137` → after: `L5037-L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5037-L5038) · [Before (L4109-L4137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4109-L4137)

```diff
-       var Om = class rr {
-           constructor(rr) {
-             this._alternatives = rr ? pm.checkDefined(tm(rr), "Invalid range spec.") : gr
-           }
-           static tryParse(Wr) {
-             const or = tm(Wr);
-             if (or) {
-               const Wr = new rr("");
-               return Wr._alternatives = or, Wr
-             }
-           }
-           test(rr) {
-             return "string" === typeof rr && (rr = new fm(rr)),
-               function(rr, Wr) {
-                 if (0 === Wr.length) return !0;
-                 for (const or of Wr)
- ... (13 more removed lines; see GitHub link above)
+       sync() {
+         let xx = this.list.firstChild;
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4139-L4155` → after: `L5040-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5040-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5040-L5061) · [Before (L4139-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4139-L4155)

```diff
-       function tm(rr) {
-         const Wr = [];
-         for (let or of rr.trim().split(km)) {
-           if (!or) continue;
-           const rr = [];
-           or = or.trim();
-           const mr = bm.exec(or);
-           if (mr) {
-             if (!Im(mr[1], mr[2], rr)) return
-           } else
-             for (const Wr of or.split(hm)) {
-               const or = Gm.exec(Wr.trim());
-               if (!or || !Mm(or[1], or[2], rr)) return
-             }
-           Wr.push(rr)
-         }
- ... (1 more removed lines; see GitHub link above)
+         function Ex() {
+           let Ex = xx;
+           xx = Ex.nextSibling, Ex.remove()
+         }
+         for (let Hx of this.items)
+           if (Hx.dom.parentNode == this.list) {
+             for (; xx != Hx.dom;) Ex();
+             xx = Hx.dom.nextSibling
+           } else this.list.insertBefore(Hx.dom, xx);
+         for (; xx;) Ex()
+       }
+       moveSelection(xx) {
+         if (this.selectedIndex < 0) return;
+         let Ex = fx(this.view.state.field(Zx).diagnostics, this.items[xx].diagnostic);
+         Ex && this.view.dispatch({
+           selection: {
+ ... (6 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4157-L4167` → after: `L5063-L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5063-L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5063-L5064) · [Before (L4157-L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4157-L4167)

```diff
- 
-       function em(rr) {
-         const Wr = cm.exec(rr);
-         if (!Wr) return;
-         const [, or, mr = "*", xr = "*", Vr, Zr] = Wr;
-         return {
-           version: new fm(Jm(or) ? 0 : parseInt(or, 10), Jm(or) || Jm(mr) ? 0 : parseInt(mr, 10), Jm(or) || Jm(mr) || Jm(xr) ? 0 : parseInt(xr, 10), Vr, Zr),
-           major: or,
-           minor: mr,
-           patch: xr
-         }
+       static open(xx) {
+         return new wx(xx)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4170-L4175` → after: `L5068-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5068-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5068-L5070) · [Before (L4170-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4170-L4175)

```diff
-       function Im(rr, Wr, or) {
-         const mr = em(rr);
-         if (!mr) return !1;
-         const xr = em(Wr);
-         return !!xr && (Jm(mr.major) || or.push(qm(">=", mr.version)), Jm(xr.major) || or.push(Jm(xr.minor) ? qm("<", xr.version.increment("major")) : Jm(xr.patch) ? qm("<", xr.version.increment("minor")) : qm("<=", xr.version)), !0)
-       }
+     function Dx(xx) {
+       return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(xx)}</svg>')`
+     }
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4177-L4217` → after: `L5072-L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5072-L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5072-L5141) · [Before (L4177-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4177-L4217)

```diff
-       function Mm(rr, Wr, or) {
-         const mr = em(Wr);
-         if (!mr) return !1;
-         const {
-           version: xr,
-           major: Vr,
-           minor: Zr,
-           patch: dr
-         } = mr;
-         if (Jm(Vr)) "<" !== rr && ">" !== rr || or.push(qm("<", fm.zero));
-         else switch (rr) {
-           case "~":
-             or.push(qm(">=", xr)), or.push(qm("<", xr.increment(Jm(Zr) ? "major" : "minor")));
-             break;
-           case "^":
-             or.push(qm(">=", xr)), or.push(qm("<", xr.increment(xr.major > 0 || Jm(Zr) ? "major" : xr.minor > 0 || Jm(dr) ? "minor" : "patch")));
- ... (25 more removed lines; see GitHub link above)
+     function Fx(xx) {
+       return Dx(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${xx}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
+     }
+     const Xx = Kx.h.baseTheme({
+       ".cm-diagnostic": {
+         padding: "3px 6px 3px 8px",
+         marginLeft: "-1px",
+         display: "block",
+         whiteSpace: "pre-wrap"
+       },
+       ".cm-diagnostic-error": {
+         borderLeft: "5px solid #d11"
+       },
+       ".cm-diagnostic-warning": {
+         borderLeft: "5px solid orange"
+       },
+ ... (54 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4219-L4229` → after: `L5143-L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5143-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5143-L5198) · [Before (L4219-L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4219-L4229)

```diff
-         return !0
-       }
- 
-       function Jm(rr) {
-         return "*" === rr || "x" === rr || "X" === rr
-       }
- 
-       function qm(rr, Wr) {
-         return {
-           operator: rr,
-           operand: Wr
+       },
+       ".cm-lintPoint-warning": {
+         "&:after": {
+           borderBottomColor: "orange"
+         }
+       },
+       ".cm-lintPoint-info": {
+         "&:after": {
+           borderBottomColor: "#999"
+         }
+       },
+       ".cm-lintPoint-hint": {
+         "&:after": {
+           borderBottomColor: "#66d"
+         }
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4233-L4237` → after: `L5203-L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5203-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5203-L5205) · [Before (L4233-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4233-L4237)

```diff
-       function Hm(rr, Wr) {
-         for (const or of Wr)
-           if (!um(rr, or.operator, or.operand)) return !1;
-         return !0
-       }
+     function qx(xx) {
+       return "error" == xx ? 4 : "warning" == xx ? 3 : "info" == xx ? 2 : 1
+     }
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4239-L4253` → after: `L5207-L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5207-L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5207-L5251) · [Before (L4239-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4239-L4253)

```diff
-       function um(rr, Wr, or) {
-         const mr = rr.compareTo(or);
-         switch (Wr) {
-           case "<":
-             return mr < 0;
-           case "<=":
-             return mr <= 0;
-           case ">":
-             return mr > 0;
-           case ">=":
-             return mr >= 0;
-           case "=":
-             return 0 === mr;
-           default:
-             return pm.assertNever(Wr)
+     function gx(xx) {
+       let Ex = "hint",
+         Hx = 1;
+       for (let Kx of xx) {
+         let xx = qx(Kx.severity);
+         xx > Hx && (Hx = xx, Ex = Kx.severity)
+       }
+       return Ex
+     }
+     Kx.k;
+     const Vx = [Zx, Kx.h.mK.compute([Zx], (xx => {
+       let {
+         selected: Ex,
+         panel: Hx
+       } = xx.field(Zx);
+       return Ex && Hx && Ex.from != Ex.to ? Kx.c.set([jx.range(Ex.from, Ex.to)]) : Kx.c.none
+ ... (29 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4256-L4258` → after: `L5255-L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5255-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5255-L5257) · [Before (L4256-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4256-L4258)

```diff
- 
-       function Tm(rr) {
-         return Or(rr, Ym).join(" ")
+       next() {
+         for (; this.matches.length;) this.matches.pop();
+         return this.nextOverlapping()
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4260-L4272` → after: `L5259-L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5259-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5259-L5273) · [Before (L4260-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4260-L4272)

```diff
- 
-       function Ym(rr) {
-         return `${rr.operator}${rr.operand}`
-       }
-       var sm = function() {
-           const rr = function() {
-             if (Dm()) try {
-               const {
-                 performance: rr
-               } = or(53328);
-               if (rr) return {
-                 shouldWriteNativeEvents: !1,
-                 performance: rr
+       nextOverlapping() {
+         for (;;) {
+           let xx = this.peek();
+           if (xx < 0) return this.done = !0, this;
+           let Ex = (0, rx.nb)(xx),
+             Hx = this.bufferStart + this.bufferPos;
+           this.bufferPos += (0, rx.ab)(xx);
+           let Kx = this.normalize(Ex);
+           if (Kx.length)
+             for (let rx = 0, vx = Hx;; rx++) {
+               let xx = Kx.charCodeAt(rx),
+                 Bx = this.match(xx, vx, this.bufferPos + this.bufferStart);
+               if (rx == Kx.length - 1) {
+                 if (Bx) return this.value = Bx, this;
+                 break
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4274-L4277` → after: `L5275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5275) · [Before (L4274-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4274-L4277)

```diff
-             } catch {}
-             if ("object" === typeof performance) return {
-               shouldWriteNativeEvents: !0,
-               performance: performance
+               vx == Hx && rx < Ex.length && Ex.charCodeAt(rx) == xx && vx++
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4279-L4300` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5277) · [Before (L4279-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4279-L4300)

```diff
-           }();
-           if (!rr) return;
-           const {
-             shouldWriteNativeEvents: Wr,
-             performance: mr
-           } = rr, xr = {
-             shouldWriteNativeEvents: Wr,
-             performance: void 0,
-             performanceTime: void 0
-           };
-           return "number" === typeof mr.timeOrigin && "function" === typeof mr.now && (xr.performanceTime = mr), xr.performanceTime && "function" === typeof mr.mark && "function" === typeof mr.measure && "function" === typeof mr.clearMarks && "function" === typeof mr.clearMeasure … [truncated]
-         }(),
-         ym = null == sm ? void 0 : sm.performanceTime;
- 
-       function im() {
-         return sm
- ... (6 more removed lines; see GitHub link above)
+         }
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4302-L4310` → after: `L5279-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5279-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5279-L5334) · [Before (L4302-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4302-L4310)

```diff
- 
-       function mx(rr, Wr, or) {
-         let mr = 0;
-         return {
-           enter: function() {
-             1 === ++mr && Sx(Wr)
-           },
-           exit: function() {
-             0 === --mr ? (Sx(or), Ex(rr, Wr, or)) : mr < 0 && pm.fail("enter/exit count does not match.")
+       match(xx, Ex, Hx) {
+         let Kx = null;
+         for (let rx = 0; rx < this.matches.length; rx += 2) {
+           let Ex = this.matches[rx],
+             vx = !1;
+           this.query.charCodeAt(Ex) == xx && (Ex == this.query.length - 1 ? Kx = {
+             from: this.matches[rx + 1],
+             to: Hx
+           } : (this.matches[rx]++, vx = !0)), vx || (this.matches.splice(rx, 2), rx -= 2)
+         }
+         return this.query.charCodeAt(0) == xx && (1 == this.query.length ? Kx = {
+           from: Ex,
+           to: Hx
+         } : this.matches.push(1, Ex)), Kx && this.test && !this.test(Kx.from, Kx.to, this.buffer, this.bufferStart) && (Kx = null), Kx
+       }
+     }
+ ... (40 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4314-L4344` → after: `L5338-L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5338-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5338-L5342) · [Before (L4314-L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4314-L4344)

```diff
-       xr(Wx, {
-         clearMarks: () => px,
-         clearMeasures: () => Dx,
-         createTimer: () => mx,
-         createTimerIf: () => ox,
-         disable: () => lx,
-         enable: () => Lx,
-         forEachMark: () => zx,
-         forEachMeasure: () => Ux,
-         getCount: () => Bx,
-         getDuration: () => Nx,
-         isEnabled: () => Kx,
-         mark: () => Sx,
-         measure: () => Ex,
-         nullTimer: () => Zx
-       });
- ... (15 more removed lines; see GitHub link above)
+     }
+     const px = new WeakMap;
+     class hx {
+       constructor(xx, Ex) {
+         this.from = xx, this.text = Ex
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4346-L4352` → after: `L5344-L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5344-L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5344-L5351) · [Before (L4346-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4346-L4352)

```diff
- 
-       function Ex(rr, Wr, or) {
-         if (dx) {
-           const mr = (void 0 !== or ? gx.get(or) : void 0) ?? rx(),
-             xr = (void 0 !== Wr ? gx.get(Wr) : void 0) ?? Rx,
-             Vr = nx.get(rr) || 0;
-           nx.set(rr, Vr + (mr - xr)), null == jm || jm.measure(rr, Wr, or)
+       get to() {
+         return this.from + this.text.length
+       }
+       static get(xx, Ex, Hx) {
+         let Kx = px.get(xx);
+         if (!Kx || Kx.from >= Hx || Kx.to <= Ex) {
+           let Kx = new hx(Ex, xx.sliceString(Ex, Hx));
+           return px.set(xx, Kx), Kx
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4355-L4357` → after: `L5360-L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5360-L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5360-L5363) · [Before (L4355-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4355-L4357)

```diff
- 
-       function Bx(rr) {
-         return Xx.get(rr) || 0
+     }
+     class Px {
+       constructor(xx, Ex, Hx, Kx, rx) {
+         this.text = xx, this.to = rx, this.done = !1, this.value = fx, this.matchPos = Zx(xx, Kx), this.re = new RegExp(Ex, cx + ((null === Hx || void 0 === Hx ? void 0 : Hx.ignoreCase) ? "i" : "")), this.test = null === Hx || void 0 === Hx ? void 0 : Hx.test, this.flat = hx.get( … [truncated]
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4359-L4387` → after: `L5365-L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5365-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5365-L5366) · [Before (L4359-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4359-L4387)

```diff
- 
-       function Nx(rr) {
-         return nx.get(rr) || 0
-       }
- 
-       function Ux(rr) {
-         nx.forEach(((Wr, or) => rr(or, Wr)))
-       }
- 
-       function zx(rr) {
-         gx.forEach(((Wr, or) => rr(or)))
-       }
- 
-       function Dx(rr) {
-         void 0 !== rr ? nx.delete(rr) : nx.clear(), null == jm || jm.clearMeasures(rr)
-       }
- ... (13 more removed lines; see GitHub link above)
+       chunkEnd(xx) {
+         return xx >= this.to ? this.to : this.text.lineAt(xx).to
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4390-L4561` → after: `L5410-L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5410-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5410-L5419) · [Before (L4390-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4390-L4561)

```diff
-       function lx() {
-         dx && (gx.clear(), Xx.clear(), nx.clear(), jm = void 0, dx = !1)
-       }(rr => {
-         let Wr, mr, xr = 0,
-           Vr = 0;
-         const Zr = [];
-         let dr;
-         const Rr = [];
-         let gr;
-         var Xr;
-         rr.startTracing = function(gr, Xr, nr) {
-           if (pm.assert(!xx, "Tracing already started"), void 0 === Wr) try {
-             Wr = or(53336)
-           } catch (Ur) {
-             throw new Error(`tracing requires having fs\n(original error: ${Ur.message||Ur})`)
-           }
- ... (156 more removed lines; see GitHub link above)
+     function Sx(xx) {
+       let Ex = [Rx, ax];
+       return xx && Ex.push(Yx.of(xx)), Ex
+     }
+     const dx = Kx.c.mark({
+         class: "cm-selectionMatch"
+       }),
+       Gx = Kx.c.mark({
+         class: "cm-selectionMatch cm-selectionMatch-main"
+       });
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4563-L4574` → after: `L5421-L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5421-L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5421-L5426) · [Before (L4563-L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4563-L4574)

```diff
-         function Er(rr, Wr, or) {
-           const {
-             phase: mr,
-             name: xr,
-             args: Vr,
-             time: Zr,
-             separateBeginAndEnd: dr
-           } = nr[rr];
-           dr ? (pm.assert(!or, "`results` are not supported for events with `separateBeginAndEnd`"), Br("E", mr, xr, Vr, void 0, Wr)) : Sr - Zr % Sr <= Wr - Zr && Br("X", mr, xr, {
-             ...Vr,
-             results: or
-           }, '"dur":' + (Wr - Zr), Zr)
+     function ux(xx, Ex, Hx, Kx) {
+       return (0 == Hx || xx(Ex.sliceDoc(Hx - 1, Hx)) != rx.k.Word) && (Kx == Ex.doc.length || xx(Ex.sliceDoc(Kx, Kx + 1)) != rx.k.Word)
+     }
+     const ax = Kx.m.fromClass(class {
+         constructor(xx) {
+           this.mK = this.getDeco(xx)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4576-L4579` → after: `L5428-L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5428-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5428-L5429) · [Before (L4576-L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4576-L4579)

```diff
- 
-         function Br(rr, or, xr, Zr, dr) {
-           let Rr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1e3 * rx();
-           "server" === mr && "checkTypes" === or || (Sx("beginTracing"), Wr.writeSync(Vr, `,\n{"pid":1,"tid":1,"ph":"${rr}","cat":"${or}","ts":${Rr},"name":"${xr}"`), dr && Wr.writeSync(Vr, `,${dr}`), Zr && Wr.writeSync(Vr, `,"args":${JSON.stringify(Zr)}`), Wr.writeSync(Vr, "}"), … [truncated]
+         update(xx) {
+           (xx.selectionSet || xx.docChanged || xx.viewportChanged) && (this.mK = this.getDeco(xx.view))
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4581-L4593` → after: `L5431-L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5431-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5431-L5462) · [Before (L4581-L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4581-L4593)

```diff
- 
-         function Nr(rr) {
-           const Wr = oB(rr);
-           return Wr ? {
-             path: Wr.path,
-             start: or(gR(Wr, rr.pos)),
-             end: or(gR(Wr, rr.end))
-           } : void 0;
- 
-           function or(rr) {
-             return {
-               line: rr.line + 1,
-               character: rr.character + 1
+         getDeco(xx) {
+           let Ex = xx.state.facet(Yx),
+             {
+               state: Hx
+             } = xx,
+             vx = Hx.selection;
+           if (vx.Ph.length > 1) return Kx.c.none;
+           let Bx, fx = vx.main,
+             cx = null;
+           if (fx.empty) {
+             if (!Ex.highlightWordAroundCursor) return Kx.c.none;
+             let xx = Hx.wordAt(fx.head);
+             if (!xx) return Kx.c.none;
+             cx = Hx.charCategorizer(fx.head), Bx = Hx.sliceDoc(xx.from, xx.to)
+           } else {
+             let xx = fx.to - fx.from;
+ ... (16 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4597-L4710` → after: `L5467-L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5467-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5467-L5472) · [Before (L4597-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4597-L4710)

```diff
-         rr.dumpLegend = function() {
-           dr && Wr.writeFileSync(dr, JSON.stringify(Rr))
-         }
-       })(Vx || (Vx = {}));
-       var Qx = Vx.startTracing,
-         Fx = Vx.dumpLegend,
-         ax = (rr => (rr[rr.Unknown = 0] = "Unknown", rr[rr.EndOfFileToken = 1] = "EndOfFileToken", rr[rr.SingleLineCommentTrivia = 2] = "SingleLineCommentTrivia", rr[rr.MultiLineCommentTrivia = 3] = "MultiLineCommentTrivia", rr[rr.NewLineTrivia = 4] = "NewLineTrivia", rr[rr.White … [truncated]
-         Cx = (rr => (rr[rr.None = 0] = "None", rr[rr.Let = 1] = "Let", rr[rr.Const = 2] = "Const", rr[rr.Using = 4] = "Using", rr[rr.AwaitUsing = 6] = "AwaitUsing", rr[rr.NestedNamespace = 8] = "NestedNamespace", rr[rr.Synthesized = 16] = "Synthesized", rr[rr.Namespace = 32] = "N … [truncated]
-         Ax = (rr => (rr[rr.None = 0] = "None", rr[rr.Public = 1] = "Public", rr[rr.Private = 2] = "Private", rr[rr.Protected = 4] = "Protected", rr[rr.Readonly = 8] = "Readonly", rr[rr.Override = 16] = "Override", rr[rr.Export = 32] = "Export", rr[rr.Abstract = 64] = "Abstract",  … [truncated]
-         fx = (rr => (rr[rr.None = 0] = "None", rr[rr.IntrinsicNamedElement = 1] = "IntrinsicNamedElement", rr[rr.IntrinsicIndexedElement = 2] = "IntrinsicIndexedElement", rr[rr.IntrinsicElement = 3] = "IntrinsicElement", rr))(fx || {}),
-         wx = (rr => (rr[rr.None = 0] = "None", rr[rr.Succeeded = 1] = "Succeeded", rr[rr.Failed = 2] = "Failed", rr[rr.ReportsUnmeasurable = 8] = "ReportsUnmeasurable", rr[rr.ReportsUnreliable = 16] = "ReportsUnreliable", rr[rr.ReportsMask = 24] = "ReportsMask", rr[rr.ComplexityO … [truncated]
-         Ox = (rr => (rr[rr.None = 0] = "None", rr[rr.Always = 1] = "Always", rr[rr.Never = 2] = "Never", rr[rr.Sometimes = 3] = "Sometimes", rr))(Ox || {}),
-         kx = (rr => (rr[rr.None = 0] = "None", rr[rr.Auto = 1] = "Auto", rr[rr.Loop = 2] = "Loop", rr[rr.Unique = 3] = "Unique", rr[rr.Node = 4] = "Node", rr[rr.KindMask = 7] = "KindMask", rr[rr.ReservedInNestedScopes = 8] = "ReservedInNestedScopes", rr[rr.Optimistic = 16] = "Opt … [truncated]
-         hx = (rr => (rr[rr.None = 0] = "None", rr[rr.HasIndices = 1] = "HasIndices", rr[rr.Global = 2] = "Global", rr[rr.IgnoreCase = 4] = "IgnoreCase", rr[rr.Multiline = 8] = "Multiline", rr[rr.DotAll = 16] = "DotAll", rr[rr.Unicode = 32] = "Unicode", rr[rr.UnicodeSets = 64] = " … [truncated]
-         cx = (rr => (rr[rr.None = 0] = "None", rr[rr.PrecedingLineBreak = 1] = "PrecedingLineBreak", rr[rr.PrecedingJSDocComment = 2] = "PrecedingJSDocComment", rr[rr.Unterminated = 4] = "Unterminated", rr[rr.ExtendedUnicodeEscape = 8] = "ExtendedUnicodeEscape", rr[rr.Scientific  … [truncated]
-         bx = (rr => (rr[rr.Unreachable = 1] = "Unreachable", rr[rr.Start = 2] = "Start", rr[rr.BranchLabel = 4] = "BranchLabel", rr[rr.LoopLabel = 8] = "LoopLabel", rr[rr.Assignment = 16] = "Assignment", rr[rr.TrueCondition = 32] = "TrueCondition", rr[rr.FalseCondition = 64] = "F … [truncated]
- ... (98 more removed lines; see GitHub link above)
+       }, {
+         mK: xx => xx.mK
+       }),
+       Rx = Kx.h.baseTheme({
+         ".cm-selectionMatch": {
+           backgroundColor: "#99ff7780"
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4712-L4787` → after: `L5474-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5474-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5474-L5495) · [Before (L4712-L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4712-L4787)

```diff
-         qV = (rr => (rr[rr.Extends = 1] = "Extends", rr[rr.Assign = 2] = "Assign", rr[rr.Rest = 4] = "Rest", rr[rr.Decorate = 8] = "Decorate", rr[rr.ESDecorateAndRunInitializers = 8] = "ESDecorateAndRunInitializers", rr[rr.Metadata = 16] = "Metadata", rr[rr.Param = 32] = "Param", … [truncated]
-         HV = (rr => (rr[rr.SourceFile = 0] = "SourceFile", rr[rr.Expression = 1] = "Expression", rr[rr.IdentifierName = 2] = "IdentifierName", rr[rr.MappedTypeParameter = 3] = "MappedTypeParameter", rr[rr.Unspecified = 4] = "Unspecified", rr[rr.EmbeddedStatement = 5] = "EmbeddedS … [truncated]
-         uV = (rr => (rr[rr.Parentheses = 1] = "Parentheses", rr[rr.TypeAssertions = 2] = "TypeAssertions", rr[rr.NonNullAssertions = 4] = "NonNullAssertions", rr[rr.PartiallyEmittedExpressions = 8] = "PartiallyEmittedExpressions", rr[rr.ExpressionsWithTypeArguments = 16] = "Expre … [truncated]
-         TV = (rr => (rr[rr.None = 0] = "None", rr[rr.InParameters = 1] = "InParameters", rr[rr.VariablesHoistedInParameters = 2] = "VariablesHoistedInParameters", rr))(TV || {}),
-         YV = (rr => (rr[rr.None = 0] = "None", rr[rr.SingleLine = 0] = "SingleLine", rr[rr.MultiLine = 1] = "MultiLine", rr[rr.PreserveLines = 2] = "PreserveLines", rr[rr.LinesMask = 3] = "LinesMask", rr[rr.NotDelimited = 0] = "NotDelimited", rr[rr.BarDelimited = 4] = "BarDelimit … [truncated]
-         sV = (rr => (rr[rr.None = 0] = "None", rr[rr.TripleSlashXML = 1] = "TripleSlashXML", rr[rr.SingleLine = 2] = "SingleLine", rr[rr.MultiLine = 4] = "MultiLine", rr[rr.All = 7] = "All", rr[rr.Default = 7] = "Default", rr))(sV || {}),
-         yV = {
-           reference: {
-             args: [{
-               name: "types",
-               optional: !0,
-               captureSpan: !0
-             }, {
-               name: "lib",
-               optional: !0,
-               captureSpan: !0
- ... (60 more removed lines; see GitHub link above)
+         ".cm-searchMatch .cm-selectionMatch": {
+           backgroundColor: "transparent"
+         }
+       });
+     const tx = rx.s.define({
+       combine: xx => (0, rx.bb)(xx, {
+         top: !1,
+         caseSensitive: !1,
+         literal: !1,
+         regexp: !1,
+         wholeWord: !1,
+         createPanel: xx => new xE(xx),
+         scrollToMatch: xx => Kx.h.scrollIntoView(xx)
+       })
+     });
+     class Ax {
+ ... (6 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4789-L4795` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5497) · [Before (L4789-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4789-L4795)

```diff
-         },
-         iV = (rr => (rr[rr.ParseAll = 0] = "ParseAll", rr[rr.ParseNone = 1] = "ParseNone", rr[rr.ParseForTypeErrors = 2] = "ParseForTypeErrors", rr[rr.ParseForTypeInfo = 3] = "ParseForTypeInfo", rr))(iV || {});
- 
-       function PV(rr) {
-         let Wr = 5381;
-         for (let or = 0; or < rr.length; or++) Wr = (Wr << 5) + Wr + rr.charCodeAt(or);
-         return Wr.toString()
+         }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!xx.wholeWord, this.test = xx.test
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4797-L4799` → after: `L5499-L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5499-L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5499-L5500) · [Before (L4797-L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4797-L4799)

```diff
- 
-       function jV() {
-         Error.stackTraceLimit < 100 && (Error.stackTraceLimit = 100)
+       unquote(xx) {
+         return this.literal ? xx : xx.replace(/\\([nrt\\])/g, ((xx, Ex) => "n" == Ex ? "\n" : "r" == Ex ? "\r" : "t" == Ex ? "\t" : "\\"))
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4801-L4806` → after: `L5502-L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5502-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5502-L5503) · [Before (L4801-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4801-L4806)

```diff
-       var rZ = (rr => (rr[rr.Created = 0] = "Created", rr[rr.Changed = 1] = "Changed", rr[rr.Deleted = 2] = "Deleted", rr))(rZ || {}),
-         WZ = (rr => (rr[rr.High = 2e3] = "High", rr[rr.Medium = 500] = "Medium", rr[rr.Low = 250] = "Low", rr))(WZ || {}),
-         oZ = new Date(0);
- 
-       function mZ(rr, Wr) {
-         return rr.getModifiedTime(Wr) || oZ
+       eq(xx) {
+         return this.search == xx.search && this.replace == xx.replace && this.caseSensitive == xx.caseSensitive && this.regexp == xx.regexp && this.wholeWord == xx.wholeWord && this.test == xx.test
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4808-L4814` → after: `L5505-L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5505-L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5505-L5506) · [Before (L4808-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4808-L4814)

```diff
- 
-       function xZ(rr) {
-         return {
-           250: rr.Low,
-           500: rr.Medium,
-           2e3: rr.High
-         }
+       create() {
+         return this.regexp ? new Xx(this) : new nx(this)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4816-L4822` → after: `L5508-L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5508-L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5508-L5521) · [Before (L4816-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4816-L4822)

```diff
-       var VZ = {
-           Low: 32,
-           Medium: 64,
-           High: 256
-         },
-         ZZ = xZ(VZ),
-         dZ = xZ(VZ);
+       getCursor(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = arguments.length > 2 ? arguments[2] : void 0,
+           Kx = xx.doc ? xx : rx.p.create({
+             doc: xx
+           });
+         return null == Hx && (Hx = Kx.doc.length), this.regexp ? wx(this, Kx, Ex, Hx) : Qx(this, Kx, Ex, Hx)
+       }
+     }
+     class bx {
+       constructor(xx) {
+         this.spec = xx
+       }
+     }
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4824-L4835` → after: `L5523-L5530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5523-L5530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5523-L5530) · [Before (L4824-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4824-L4835)

```diff
-       function RZ(rr, Wr, or, mr, xr) {
-         let Vr = or;
-         for (let dr = Wr.length; mr && dr; Zr(), dr--) {
-           const Zr = Wr[or];
-           if (!Zr) continue;
-           if (Zr.isClosed) {
-             Wr[or] = void 0;
-             continue
-           }
-           mr--;
-           const dr = SZ(Zr, mZ(rr, Zr.fileName));
-           Zr.isClosed ? Wr[or] = void 0 : (null == xr || xr(Zr, or, dr), Wr[or] && (Vr < or && (Wr[Vr] = Zr, Wr[or] = void 0), Vr++))
+     function Qx(xx, Ex, Hx, Kx) {
+       let vx;
+       var Bx, fx;
+       return xx.wholeWord && (Bx = Ex.doc, fx = Ex.charCategorizer(Ex.selection.main.head), vx = (xx, Ex, Hx, Kx) => ((Kx > xx || Kx + Hx.length < Ex) && (Kx = Math.max(0, xx - 2), Hx = Bx.sliceString(Kx, Math.min(Bx.length, Ex + 2))), (fx(Dx(Hx, xx - Kx)) != rx.k.Word || fx(Fx(H … [truncated]
+         return (Kx, rx, vx, Bx) => {
+           if (Hx && !Hx(Kx, rx, vx, Bx)) return !1;
+           let ox = Kx >= Bx && rx <= Bx + vx.length ? vx.slice(Kx - Bx, rx - Bx) : Ex.doc.sliceString(Kx, rx);
+           return xx(ox, Ex, Kx, rx)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4837-L4840` → after: `L5532-L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5532-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5532-L5554) · [Before (L4837-L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4837-L4840)

```diff
-         return or;
- 
-         function Zr() {
-           ++or === Wr.length && (Vr < or && (Wr.length = Vr), or = 0, Vr = 0)
+       }(xx.test, Ex, vx)), new ox(Ex.doc, xx.unquoted, Hx, Kx, xx.caseSensitive ? void 0 : xx => xx.toLowerCase(), vx)
+     }
+     class nx extends bx {
+       constructor(xx) {
+         super(xx)
+       }
+       nextMatch(xx, Ex, Hx) {
+         let Kx = Qx(this.spec, xx, Hx, xx.doc.length).nextOverlapping();
+         if (Kx.done) {
+           let Hx = Math.min(xx.doc.length, Ex + this.spec.unquoted.length);
+           Kx = Qx(this.spec, xx, 0, Hx).nextOverlapping()
+         }
+         return Kx.done || Kx.value.from == Ex && Kx.value.to == Hx ? null : Kx.value
+       }
+       prevMatchInRange(xx, Ex, Hx) {
+         for (let Kx = Hx;;) {
+ ... (7 more added lines; see GitHub link above)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4843-L4866` → after: `L5557-L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5557-L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5557-L5569) · [Before (L4843-L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4843-L4866)

```diff
- 
-       function gZ(rr) {
-         const Wr = [],
-           or = [],
-           mr = Zr(250),
-           xr = Zr(500),
-           Vr = Zr(2e3);
-         return function(or, mr, xr) {
-           const Vr = {
-             fileName: or,
-             callback: mr,
-             unchangedPolls: 0,
-             mtime: mZ(rr, or)
-           };
-           return Wr.push(Vr), nr(Vr, xr), {
-             close: () => {
- ... (8 more removed lines; see GitHub link above)
+       prevMatch(xx, Ex, Hx) {
+         let Kx = this.prevMatchInRange(xx, 0, Ex);
+         return Kx || (Kx = this.prevMatchInRange(xx, Math.max(0, Hx - this.spec.unquoted.length), xx.doc.length)), !Kx || Kx.from == Ex && Kx.to == Hx ? null : Kx
+       }
+       getReplacement(xx) {
+         return this.spec.unquote(this.spec.replace)
+       }
+       matchAll(xx, Ex) {
+         let Hx = Qx(this.spec, xx, 0, xx.doc.length),
+           Kx = [];
+         for (; !Hx.next().done;) {
+           if (Kx.length >= Ex) return null;
+           Kx.push(Hx.value)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4868-L4870` → after: `L5571-L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5571-L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5571-L5631) · [Before (L4868-L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4868-L4870)

```diff
- 
-         function dr(rr, Wr) {
-           Wr.pollIndex = gr(Wr, Wr.pollingInterval, Wr.pollIndex, ZZ[Wr.pollingInterval]), Wr.length ? Er(Wr.pollingInterval) : (pm.assert(0 === Wr.pollIndex), Wr.pollScheduled = !1)
+         return Kx
+       }
+       highlight(xx, Ex, Hx, Kx) {
+         let rx = Qx(this.spec, xx, Math.max(0, Ex - this.spec.unquoted.length), Math.min(Hx + this.spec.unquoted.length, xx.doc.length));
+         for (; !rx.next().done;) Kx(rx.value.from, rx.value.to)
+       }
+     }
+ 
+     function wx(xx, Ex, Hx, Kx) {
+       let vx;
+       var Bx;
+       return xx.wholeWord && (Bx = Ex.charCategorizer(Ex.selection.main.head), vx = (xx, Ex, Hx) => !Hx[0].length || (Bx(Dx(Hx.input, Hx.index)) != rx.k.Word || Bx(Fx(Hx.input, Hx.index)) != rx.k.Word) && (Bx(Fx(Hx.input, Hx.index + Hx[0].length)) != rx.k.Word || Bx(Dx(Hx.input,  … [truncated]
+         return (Kx, rx, vx) => (!Hx || Hx(Kx, rx, vx)) && xx(vx[0], Ex, Kx, rx)
+       }(xx.test, Ex, vx)), new Tx(Ex.doc, xx.search, {
+         ignoreCase: !xx.caseSensitive,
+         test: vx
+ ... (45 more added lines; see GitHub link above)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4872-L4874` → after: `L5633-L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5633-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5633-L5663) · [Before (L4872-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4872-L4874)

```diff
- 
-         function Rr(rr, Wr) {
-           gr(or, 250, 0, or.length), dr(0, Wr), !Wr.pollScheduled && or.length && Er(250)
+         return Kx
+       }
+       highlight(xx, Ex, Hx, Kx) {
+         let rx = wx(this.spec, xx, Math.max(0, Ex - 250), Math.min(Hx + 250, xx.doc.length));
+         for (; !rx.next().done;) Kx(rx.value.from, rx.value.to)
+       }
+     }
+     const qx = rx.L.define(),
+       gx = rx.L.define(),
+       Vx = rx.P.define({
+         create: xx => new Ix(Wx(xx).create(), null),
+         update(xx, Ex) {
+           for (let Hx of Ex.effects) Hx.is(qx) ? xx = new Ix(Hx.value.create(), xx.panel) : Hx.is(gx) && (xx = new Ix(xx.query, Hx.value ? Ox : null));
+           return xx
+         },
+         provide: xx => Kx.ab.from(xx, (xx => xx.panel))
+ ... (15 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4876-L4881` → after: `L5665-L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5665-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5665-L5667) · [Before (L4876-L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4876-L4881)

```diff
- 
-         function gr(Wr, mr, xr, Vr) {
-           return RZ(rr, Wr, xr, Vr, (function(rr, xr, Vr) {
-             Vr ? (rr.unchangedPolls = 0, Wr !== or && (Wr[xr] = void 0, Zr = rr, or.push(Zr), Sr(250))) : rr.unchangedPolls !== dZ[mr] ? rr.unchangedPolls++ : Wr === or ? (rr.unchangedPolls = 1, Wr[xr] = void 0, nr(rr, 250)) : 2e3 !== mr && (rr.unchangedPolls++, Wr[xr] = void 0,  … [truncated]
-             var Zr
-           }))
+         update(xx) {
+           let Ex = xx.state.field(Vx);
+           (Ex != xx.startState.field(Vx) || xx.docChanged || xx.selectionSet || xx.viewportChanged) && (this.mK = this.highlight(Ex))
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4883-L4891` → after: `L5669-L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5669-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5669-L5687) · [Before (L4883-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4883-L4891)

```diff
- 
-         function Xr(rr) {
-           switch (rr) {
-             case 250:
-               return mr;
-             case 500:
-               return xr;
-             case 2e3:
-               return Vr
+         highlight(xx) {
+           let {
+             query: Ex,
+             panel: Hx
+           } = xx;
+           if (!Hx || !Ex.spec.valid) return Kx.c.none;
+           let {
+             view: vx
+           } = this, Bx = new rx.A;
+           for (let Kx = 0, rx = vx.crx, ox = rx.length; Kx < ox; Kx++) {
+             let {
+               from: xx,
+               to: Hx
+             } = rx[Kx];
+             for (; Kx < ox - 1 && Hx > rx[Kx + 1].from - 500;) Hx = rx[++Kx].to;
+             Ex.highlight(vx.state, xx, Hx, ((xx, Ex) => {
+ ... (3 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4895-L4905` → after: `L5695-L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5695-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5695-L5698) · [Before (L4895-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4895-L4905)

```diff
-         function nr(rr, Wr) {
-           Xr(Wr).push(rr), Sr(Wr)
-         }
- 
-         function Sr(rr) {
-           Xr(rr).pollScheduled || Er(rr)
-         }
- 
-         function Er(Wr) {
-           Xr(Wr).pollScheduled = rr.setTimeout(250 === Wr ? Rr : dr, Wr, 250 === Wr ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", Xr(Wr))
-         }
+     function kx(xx) {
+       return Ex => {
+         let Hx = Ex.state.field(Vx, !1);
+         return Hx && Hx.query.spec.valid ? xx(Ex, Hx) : Nx(Ex)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4908-L4922` → after: `L5795-L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5795-L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5795-L5960) · [Before (L4908-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4908-L4922)

```diff
-       function XZ(rr, Wr, or, mr) {
-         const xr = iW(),
-           Vr = mr ? new Map : void 0,
-           Zr = new Map,
-           dr = rm(Wr);
-         return function(Wr, mr, Rr, gr) {
-           const Xr = dr(Wr);
-           1 === xr.add(Xr, mr).length && Vr && Vr.set(Xr, or(Wr) || oZ);
-           const nr = uZ(Xr) || ".",
-             Sr = Zr.get(nr) || function(Wr, mr, Rr) {
-               const gr = rr(Wr, 1, ((rr, mr) => {
-                 if (!xo(mr)) return;
-                 const Zr = md(mr, Wr),
-                   Rr = dr(Zr),
-                   gr = Zr && xr.get(Rr);
+     function Ox(xx) {
+       return xx.state.facet(tx).createPanel(xx)
+     }
+ 
+     function Wx(xx, Ex) {
+       var Hx, Kx, rx, vx, Bx;
+       let ox = xx.selection.main,
+         fx = ox.empty || ox.to > ox.from + 100 ? "" : xx.sliceDoc(ox.from, ox.to);
+       if (Ex && !fx) return Ex;
+       let cx = xx.facet(tx);
+       return new Ax({
+         search: (null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.literal) && void 0 !== Hx ? Hx : cx.literal) ? fx : fx.replace(/\n/g, "\\n"),
+         caseSensitive: null !== (Kx = null === Ex || void 0 === Ex ? void 0 : Ex.caseSensitive) && void 0 !== Kx ? Kx : cx.caseSensitive,
+         literal: null !== (rx = null === Ex || void 0 === Ex ? void 0 : Ex.literal) && void 0 !== rx ? rx : cx.literal,
+         regexp: null !== (vx = null === Ex || void 0 === Ex ? void 0 : Ex.regexp) && void 0 !== vx ? vx : cx.regexp,
+         wholeWord: null !== (Bx = null === Ex || void 0 === Ex ? void 0 : Ex.wholeWord) && void 0 !== Bx ? Bx : cx.wholeWord
+ ... (150 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4924-L4930` → after: `L5962-L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5962-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5962-L5963) · [Before (L4924-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4924-L4930)

```diff
-                   let Wr, mr = 1;
-                   if (Vr) {
-                     const xr = Vr.get(Rr);
-                     if ("change" === rr && (Wr = or(Zr) || oZ, Wr.getTime() === xr.getTime())) return;
-                     Wr || (Wr = or(Zr) || oZ), Vr.set(Rr, Wr), xr === oZ ? mr = 0 : Wr === oZ && (mr = 2)
-                   }
-                   for (const rr of gr) rr(Zr, mr, Wr)
+                   let Ex = xx.wordAt(fx.value.from);
+                   if (!Ex || Ex.from != fx.value.from || Ex.to != fx.value.to) continue
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4932-L4937` → after: `L5965-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5965-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5965-L5968) · [Before (L4932-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4932-L4937)

```diff
-               }), !1, 500, Rr);
-               return gr.referenceCount = 0, Zr.set(mr, gr), gr
-             }(uZ(Wr) || ".", nr, gr);
-           return Sr.referenceCount++, {
-             close: () => {
-               1 === Sr.referenceCount ? (Sr.close(), Zr.delete(nr)) : Sr.referenceCount--, xr.remove(Xr, mr)
+                 return fx.value
+               }
+               if (Bx) return null;
+               fx = new ox(xx.doc, Ex, 0, Math.max(0, Kx[Kx.length - 1].from - 1)), Bx = !0
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4939-L4941` → after: `L5970-L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5970-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5970-L5981) · [Before (L4939-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4939-L4941)

```diff
-           }
-         }
-       }
+           }(Ex, Bx);
+           return !!fx && (Hx(Ex.update({
+             selection: Ex.selection.addRange(rx.o.range(fx.from, fx.to), !1),
+             effects: Kx.h.scrollIntoView(fx.to)
+           })), !0)
+         },
+         preventDefault: !0
+       }];
+     class xE {
+       constructor(xx) {
+         this.view = xx;
+         let Ex = this.query = xx.state.field(Vx).query.spec;
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4943-L4956` → after: `L5983-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L5983-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L5983-L5989) · [Before (L4943-L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4943-L4956)

```diff
-       function nZ(rr, Wr, or, mr, xr) {
-         const Vr = rm(Wr)(or),
-           Zr = rr.get(Vr);
-         return Zr ? Zr.callbacks.push(mr) : rr.set(Vr, {
-           watcher: xr(((Wr, or, mr) => {
-             var xr;
-             return null == (xr = rr.get(Vr)) ? void 0 : xr.callbacks.slice().forEach((rr => rr(Wr, or, mr)))
-           })),
-           callbacks: [mr]
-         }), {
-           close: () => {
-             const Wr = rr.get(Vr);
-             Wr && yo(Wr.callbacks, mr) && !Wr.callbacks.length && (rr.delete(Vr), JY(Wr))
-           }
+         function Hx(xx, Ex, Hx) {
+           return (0, vx.e)("button", {
+             class: "cm-button",
+             name: xx,
+             onclick: Ex,
+             type: "button"
+           }, Hx)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4959-L4963` → after: `L6050-L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6050-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6050-L6051) · [Before (L4959-L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4959-L4963)

```diff
- 
-       function SZ(rr, Wr) {
-         const or = rr.mtime.getTime(),
-           mr = Wr.getTime();
-         return or !== mr && (rr.mtime = Wr, rr.callback(rr.fileName, EZ(or, mr), Wr), !0)
+       keydown(xx) {
+         (0, Kx.X)(this.view, xx, "search-panel") ? xx.preventDefault(): 13 == xx.keyCode && xx.target == this.searchField ? (xx.preventDefault(), (xx.shiftKey ? Jx : Mx)(this.view)) : 13 == xx.keyCode && xx.target == this.replaceField && (xx.preventDefault(), mx(this.view))
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4965-L4967` → after: `L6053-L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6053-L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6053-L6055) · [Before (L4965-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4965-L4967)

```diff
- 
-       function EZ(rr, Wr) {
-         return 0 === rr ? 0 : 0 === Wr ? 2 : 1
+       update(xx) {
+         for (let Ex of xx.transactions)
+           for (let xx of Ex.effects) xx.is(qx) && !xx.value.eq(this.query) && this.setQuery(xx.value)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4969-L4973` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6057-L6058) · [Before (L4969-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4969-L4973)

```diff
-       var BZ = ["/node_modules/.", "/.git", "/.#"],
-         NZ = go;
- 
-       function UZ(rr) {
-         return NZ(rr)
+       setQuery(xx) {
+         this.query = xx, this.searchField.value = xx.search, this.replaceField.value = xx.replace, this.caseField.checked = xx.caseSensitive, this.reField.checked = xx.regexp, this.wordField.checked = xx.wholeWord
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4975-L4977` → after: `L6060-L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6060-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6060-L6067) · [Before (L4975-L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4975-L4977)

```diff
- 
-       function zZ(rr) {
-         NZ = rr
+       mount() {
+         this.searchField.select()
+       }
+       get pos() {
+         return 80
+       }
+       get top() {
+         return this.view.state.facet(tx).top
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4980-L4997` → after: `L6071-L6075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6071-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6071-L6075) · [Before (L4980-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4980-L4997)

```diff
-       function DZ(rr) {
-         let {
-           watchDirectory: Wr,
-           useCaseSensitiveFileNames: or,
-           getCurrentDirectory: mr,
-           getAccessibleSortedChildDirectories: xr,
-           fileSystemEntryExists: Vr,
-           realpath: Zr,
-           setTimeout: dr,
-           clearTimeout: Rr
-         } = rr;
-         const Xr = new Map,
-           nr = iW(),
-           Sr = new Map;
-         let Er;
-         const Br = co(!or),
- ... (2 more removed lines; see GitHub link above)
+     function EE(xx, Ex) {
+       return xx.state.phrase(Ex)
+     }
+     const HE = 30,
+       KE = /[\s\.,:;?!]/;
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4999-L5037` → after: `L6077-L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6077-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6077-L6252) · [Before (L4999-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L4999-L5037)

```diff
-         function Ur(rr, or, mr, xr) {
-           const Zr = Nr(rr);
-           let Br = Xr.get(Zr);
-           Br ? Br.refCount++ : (Br = {
-             watcher: Wr(rr, (Wr => {
-               var mr;
-               lr(Wr, or) || ((null == or ? void 0 : or.synchronousWatchDirectory) ? ((null == (mr = Xr.get(Zr)) ? void 0 : mr.targetWatcher) || zr(rr, Zr, Wr), Lr(rr, Zr, or)) : function(rr, Wr, or, mr) {
-                 const xr = Xr.get(Wr);
-                 if (xr && Vr(rr, 1)) return void
-                 function(rr, Wr, or, mr) {
-                   const xr = Sr.get(Wr);
-                   xr ? xr.fileNames.push(or) : Sr.set(Wr, {
-                     dirName: rr,
-                     options: mr,
-                     fileNames: [or]
-                   });
- ... (23 more removed lines; see GitHub link above)
+     function rE(xx, Ex) {
+       let {
+         from: Hx,
+         to: rx
+       } = Ex, vx = xx.state.doc.lineAt(Hx), Bx = xx.state.doc.lineAt(rx).to, ox = Math.max(vx.from, Hx - HE), fx = Math.min(Bx, rx + HE), cx = xx.state.sliceDoc(ox, fx);
+       if (ox != vx.from)
+         for (let Kx = 0; Kx < HE; Kx++)
+           if (!KE.test(cx[Kx + 1]) && KE.test(cx[Kx])) {
+             cx = cx.slice(Kx);
+             break
+           } if (fx != Bx)
+         for (let Kx = cx.length - 1; Kx > cx.length - HE; Kx--)
+           if (!KE.test(cx[Kx - 1]) && KE.test(cx[Kx])) {
+             cx = cx.slice(0, Kx);
+             break
+           } return Kx.h.announce.of(`${xx.state.phrase("current match")}. ${cx} ${xx.state.phrase("on line")} ${vx.number}.`)
+ ... (160 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5039-L5059` → after: `L6254-L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6254-L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6254-L6373) · [Before (L5039-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5039-L5059)

```diff
- 
-         function zr(rr, Wr, or, mr) {
-           var xr, Vr;
-           let Zr, dr;
-           xo(or) ? Zr = or : dr = or, nr.forEach(((rr, or) => {
-             if ((!dr || !0 !== dr.get(or)) && (or === Wr || xm(Wr, or) && Wr[or.length] === CZ))
-               if (dr)
-                 if (mr) {
-                   const rr = dr.get(or);
-                   rr ? rr.push(...mr) : dr.set(or, mr.slice())
-                 } else dr.set(or, !0);
-             else rr.forEach((rr => {
-               let {
-                 callback: Wr
-               } = rr;
-               return Wr(Zr)
- ... (5 more removed lines; see GitHub link above)
+       };
+     const Zx = /Edge\/(\d+)/.exec(hx.userAgent),
+       jx = /MSIE \d/.test(hx.userAgent),
+       Yx = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(hx.userAgent),
+       Sx = !!(jx || Yx || Zx),
+       dx = !Sx && /gecko\/(\d+)/i.test(hx.userAgent),
+       Gx = !Sx && /Chrome\/(\d+)/.exec(hx.userAgent),
+       ux = "webkitFontSmoothing" in Px.documentElement.style,
+       ax = !Sx && /Apple Computer/.test(hx.vendor),
+       Rx = ax && (/Mobile\/\w+/.test(hx.userAgent) || hx.maxTouchPoints > 2);
+     var tx = {
+       mac: Rx || /Mac/.test(hx.platform),
+       windows: /Win/.test(hx.platform),
+       linux: /Linux|X11/.test(hx.platform),
+       ie: Sx,
+       ie_version: jx ? Px.documentMode || 6 : Yx ? +Yx[1] : Zx ? +Zx[1] : 0,
+ ... (104 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5062-L5092` → after: `L6447-L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6447-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6447-L6457) · [Before (L5062-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5062-L5092)

```diff
-         function Dr() {
-           var rr;
-           Er = void 0, UZ(`sysLog:: onTimerToUpdateChildWatches:: ${Sr.size}`);
-           const Wr = rx(),
-             or = new Map;
-           for (; !Er && Sr.size;) {
-             const Wr = Sr.entries().next();
-             pm.assert(!Wr.done);
-             const {
-               value: [mr, {
-                 dirName: xr,
-                 options: Vr,
-                 fileNames: Zr
-               }]
-             } = Wr;
-             Sr.delete(mr);
- ... (15 more removed lines; see GitHub link above)
+     function Ix(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         {
+           inclusiveStart: Hx,
+           inclusiveEnd: Kx
+         } = xx;
+       return null == Hx && (Hx = xx.inclusive), null == Kx && (Kx = xx.inclusive), {
+         start: null !== Hx && void 0 !== Hx ? Hx : Ex,
+         end: null !== Kx && void 0 !== Kx ? Kx : Ex
+       }
+     }
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5094-L5099` → after: `L6459-L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6459-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6459-L6479) · [Before (L5094-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5094-L5099)

```diff
-         function pr(rr) {
-           if (!rr) return;
-           const Wr = rr.childWatches;
-           rr.childWatches = gr;
-           for (const or of Wr) or.close(), pr(Xr.get(Nr(or.dirName)))
-         }
+     function lx(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         rx = Hx.length - 1;
+       rx >= 0 && Hx[rx] + Kx >= xx ? Hx[rx] = Math.max(Hx[rx], Ex) : Hx.push(xx, Ex)
+     }
+     Vx.prototype.point = !0;
+     class yx extends Kx.H {
+       constructor(xx, Ex) {
+         super(), this.tagName = xx, this.attributes = Ex
+       }
+       eq(xx) {
+         return xx == this || xx instanceof yx && this.tagName == xx.tagName && Qx(this.attributes, xx.attributes)
+       }
+       static create(xx) {
+         return new yx(xx.tagName, xx.attributes || bx)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5101-L5103` → after: `L6481-L6484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6481-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6481-L6484) · [Before (L5101-L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5101-L5103)

```diff
-         function Kr(rr) {
-           (null == rr ? void 0 : rr.targetWatcher) && (rr.targetWatcher.close(), rr.targetWatcher = void 0)
-         }
+     function Ux(xx) {
+       let Ex;
+       return Ex = 11 == xx.nodeType ? xx.getSelection ? xx : xx.ownerDocument : xx, Ex.getSelection()
+     }
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5105-L5115` → after: `L6486-L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6486-L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6486-L6488) · [Before (L5105-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5105-L5115)

```diff
-         function Lr(rr, Wr, or) {
-           const mr = Xr.get(Wr);
-           if (!mr) return !1;
-           const dr = xd(Zr(rr));
-           let Rr, nr;
-           return 0 === Br(dr, rr) ? Rr = Em(Vr(rr, 1) ? vr(xr(rr), (Wr => {
-             const mr = md(Wr, rr);
-             return lr(mr, or) || 0 !== Br(mr, xd(Zr(mr))) ? void 0 : mr
-           })) : gr, mr.childWatches, ((rr, Wr) => Br(rr, Wr.dirName)), (function(rr) {
-             Sr(Ur(rr, or))
-           }), xQ, Sr) : mr.targetWatcher && 0 === Br(dr, mr.targetWatcher.dirName) ? (Rr = !1, pm.assert(mr.childWatches === gr)) : (Kr(mr), mr.targetWatcher = Ur(dr, or, void 0, rr), mr.childWatches.forEach(xQ), Rr = !0), mr.childWatches = nr || gr, Rr;
+     function kx(xx, Ex) {
+       return !!Ex && (xx == Ex || xx.contains(1 != Ex.nodeType ? Ex.parentNode : Ex))
+     }
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5117-L5120` → after: `L6490-L6604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6490-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6490-L6604) · [Before (L5117-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5117-L5120)

```diff
-           function Sr(rr) {
-             (nr || (nr = [])).push(rr)
-           }
-         }
+     function Mx(xx, Ex) {
+       if (!Ex.anchorNode) return !1;
+       try {
+         return kx(xx, Ex.anchorNode)
+       } catch (Hx) {
+         return !1
+       }
+     }
+ 
+     function Jx(xx) {
+       return 3 == xx.nodeType ? KE(xx, 0, xx.nodeValue.length).getClientRects() : 1 == xx.nodeType ? xx.getClientRects() : []
+     }
+ 
+     function ex(xx, Ex, Hx, Kx) {
+       return !!Hx && (Ox(xx, Ex, Hx, Kx, -1) || Ox(xx, Ex, Hx, Kx, 1))
+     }
+ ... (99 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5122-L5125` → after: `L6606-L6669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6606-L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6606-L6669) · [Before (L5122-L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5122-L5125)

```diff
-         function lr(rr, Wr) {
-           return Yr(BZ, (Wr => function(rr, Wr) {
-             return !!rr.includes(Wr) || !or && Nr(rr).includes(Wr)
-           }(rr, Wr))) || KZ(rr, Wr, or, mr)
+     function HE(xx) {
+       if (xx.setActive) return xx.setActive();
+       if (EE) return xx.focus(EE);
+       let Ex = [];
+       for (let Hx = xx; Hx && (Ex.push(Hx, Hx.scrollTop, Hx.scrollLeft), Hx != Hx.ownerDocument); Hx = Hx.parentNode);
+       if (xx.focus(null == EE ? {
+           get preventScroll() {
+             return EE = {
+               preventScroll: !0
+             }, !0
+           }
+         } : void 0), !EE) {
+         EE = !1;
+         for (let xx = 0; xx < Ex.length;) {
+           let Hx = Ex[xx++],
+             Kx = Ex[xx++],
+ ... (48 more added lines; see GitHub link above)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5128` → after: `L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6672) · [Before (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5128)

```diff
-       var pZ = (rr => (rr[rr.File = 0] = "File", rr[rr.Directory = 1] = "Directory", rr))(pZ || {});
+     }
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5130-L5131` → after: `L6674-L6686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6674-L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6674-L6686) · [Before (L5130-L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5130-L5131)

```diff
-       function KZ(rr, Wr, or, mr) {
-         return ((null == Wr ? void 0 : Wr.excludeDirectories) || (null == Wr ? void 0 : Wr.excludeFiles)) && (Av(rr, null == Wr ? void 0 : Wr.excludeFiles, or, mr()) || Av(rr, null == Wr ? void 0 : Wr.excludeDirectories, or, mr()))
+     function oE(xx, Ex) {
+       for (let Hx = xx, Kx = Ex;;) {
+         if (3 == Hx.nodeType && Kx < Hx.nodeValue.length) return {
+           node: Hx,
+           offset: Kx
+         };
+         if (1 == Hx.nodeType && Kx < Hx.childNodes.length) {
+           if ("false" == Hx.contentEditable) return null;
+           Hx = Hx.childNodes[Kx], Kx = 0
+         } else {
+           if (!Hx.parentNode || Lx(Hx)) return null;
+           Kx = mx(Hx) + 1, Hx = Hx.parentNode
+         }
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5133-L5138` → after: `L6688-L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6688-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6688-L6746) · [Before (L5133-L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5133-L5138)

```diff
- 
-       function LZ(rr, Wr, or, mr, xr) {
-         return (Vr, Zr) => {
-           if ("rename" === Vr) {
-             const Vr = Zr ? xd(rd(rr, Zr)) : rr;
-             Zr && KZ(Vr, or, mr, xr) || Wr(Vr)
+     }
+     tx.safari && tx.safari_version >= 26 && (EE = !1);
+     class fE {
+       constructor(xx, Ex) {
+         let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this.node = xx, this.offset = Ex, this.precise = Hx
+       }
+       static before(xx, Ex) {
+         return new fE(xx.parentNode, mx(xx), Ex)
+       }
+       static after(xx, Ex) {
+         return new fE(xx.parentNode, mx(xx) + 1, Ex)
+       }
+     }
+     var cE = function(xx) {
+       return xx[xx.LTR = 0] = "LTR", xx[xx.RTL = 1] = "RTL", xx
+ ... (43 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5143-L5183` → after: `L6754-L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6754-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6754-L6763) · [Before (L5143-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5143-L5183)

```diff
-       function lZ(rr) {
-         let {
-           pollingWatchFileWorker: Wr,
-           getModifiedTime: or,
-           setTimeout: mr,
-           clearTimeout: xr,
-           fsWatchWorker: Vr,
-           fileSystemEntryExists: Zr,
-           useCaseSensitiveFileNames: dr,
-           getCurrentDirectory: Rr,
-           fsSupportsRecursiveFsWatch: gr,
-           getAccessibleSortedChildDirectories: Xr,
-           realpath: nr,
-           tscWatchFile: Sr,
-           useNonPollingWatchers: Er,
-           tscWatchDirectory: Br,
- ... (25 more removed lines; see GitHub link above)
+     function uE(xx, Ex) {
+       if (xx.length != Ex.length) return !1;
+       for (let Hx = 0; Hx < xx.length; Hx++) {
+         let Kx = xx[Hx],
+           rx = Ex[Hx];
+         if (Kx.from != rx.from || Kx.to != rx.to || Kx.direction != rx.direction || !uE(Kx.inner, rx.inner)) return !1
+       }
+       return !0
+     }
+     const aE = [];
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5185-L5205` → after: `L6765-L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6765-L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6765-L6789) · [Before (L5185-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5185-L5205)

```diff
-         function Cr(rr, Wr, mr, xr) {
-           xr = function(rr, Wr) {
-             if (rr && void 0 !== rr.watchFile) return rr;
-             switch (Sr) {
-               case "PriorityPollingInterval":
-                 return {
-                   watchFile: 1
-                 };
-               case "DynamicPriorityPolling":
-                 return {
-                   watchFile: 2
-                 };
-               case "UseFsEvents":
-                 return wr(4, 1, rr);
-               case "UseFsEventsWithFallbackDynamicPolling":
-                 return wr(4, 2, rr);
- ... (5 more removed lines; see GitHub link above)
+     function RE(xx, Ex, Hx, Kx, rx, vx, Bx) {
+       let ox = Kx % 2 ? 2 : 1;
+       if (Kx % 2 == rx % 2)
+         for (let fx = Ex, cx = 0; fx < Hx;) {
+           let Ex = !0,
+             Tx = !1;
+           if (cx == vx.length || fx < vx[cx].from) {
+             let xx = aE[fx];
+             xx != ox && (Ex = !1, Tx = 16 == xx)
+           }
+           let px = Ex || 1 != ox ? null : [],
+             hx = Ex ? Kx : Kx + 1,
+             Px = fx;
+           xx: for (;;)
+             if (cx < vx.length && Px == vx[cx].from) {
+               if (Tx) break xx;
+ ... (9 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5208-L5222` → after: `L6808-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6808-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6808-L6826) · [Before (L5208-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5208-L5222)

```diff
-           }(xr, Er);
-           const Vr = pm.checkDefined(xr.watchFile);
-           switch (Vr) {
-             case 0:
-               return kr(rr, Wr, 250, void 0);
-             case 1:
-               return kr(rr, Wr, mr, void 0);
-             case 2:
-               return Ar()(rr, Wr, mr, void 0);
-             case 3:
-               return fr()(rr, Wr, void 0, void 0);
-             case 4:
-               return hr(rr, 0, function(rr, Wr, or) {
-                 return (mr, xr, Vr) => {
-                   "rename" === mr ? (Vr || (Vr = or(rr) || oZ), Wr(rr, Vr !== oZ ? 0 : 2, Vr)) : Wr(rr, 1, Vr)
+             let px = Hx || 1 != ox ? null : [],
+               hx = Hx ? Kx : Kx + 1,
+               Px = fx;
+             xx: for (;;)
+               if (cx && Px == vx[cx - 1].to) {
+                 if (Tx) break xx;
+                 let Zx = vx[--cx];
+                 if (!Hx)
+                   for (let xx = Zx.from, Hx = cx;;) {
+                     if (xx == Ex) break xx;
+                     if (!Hx || vx[Hx - 1].to != xx) {
+                       if (aE[xx - 1] == ox) break xx;
+                       break
+                     }
+                     xx = vx[--Hx].from
+                   }
+ ... (3 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5224-L5228` → after: `L6828-L6891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6828-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6828-L6891) · [Before (L5224-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5224-L5228)

```diff
-               }(rr, Wr, or), !1, mr, MY(xr));
-             case 5:
-               return Qr || (Qr = XZ(hr, dr, or, Ur)), Qr(rr, Wr, mr, MY(xr));
-             default:
-               pm.assertNever(Vr)
+                 Px = Zx.from
+               } else {
+                 if (Px == Ex || (Hx ? aE[Px - 1] != ox : aE[Px - 1] == ox)) break;
+                 Px--
+               } px ? RE(xx, Px, fx, Kx + 1, rx, px, Bx) : Px < fx && Bx.push(new GE(Px, fx, hx)), fx = Px
+           }
+     }
+ 
+     function tE(xx, Ex, Hx, Kx, rx, vx, Bx) {
+       let ox = Ex % 2 ? 2 : 1;
+       ! function(xx, Ex, Hx, Kx, rx) {
+         for (let vx = 0; vx <= Kx.length; vx++) {
+           let Bx = vx ? Kx[vx - 1].to : Ex,
+             ox = vx < Kx.length ? Kx[vx].from : Hx,
+             fx = vx ? 256 : rx;
+           for (let Ex = Bx, Hx = fx, Kx = fx; Ex < ox; Ex++) {
+ ... (48 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5231-L5236` → after: `L6894-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6894-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L6894-L7072) · [Before (L5231-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5231-L5236)

```diff
- 
-         function Ar() {
-           return Lr || (Lr = gZ({
-             getModifiedTime: or,
-             setTimeout: mr
-           }))
+       }(xx, rx, vx, Kx, ox),
+       function(xx, Ex, Hx, Kx) {
+         for (let rx = 0, vx = Kx; rx <= Hx.length; rx++) {
+           let Bx = rx ? Hx[rx - 1].to : xx,
+             ox = rx < Hx.length ? Hx[rx].from : Ex;
+           for (let fx = Bx; fx < ox;) {
+             let Bx = aE[fx];
+             if (256 == Bx) {
+               let Bx = fx + 1;
+               for (;;)
+                 if (Bx == ox) {
+                   if (rx == Hx.length) break;
+                   Bx = Hx[rx++].to, ox = rx < Hx.length ? Hx[rx].from : Ex
+                 } else {
+                   if (256 != aE[Bx]) break;
+                   Bx++
+ ... (163 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5239-L5247` → after: `L7087-L7106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7087-L7106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7087-L7106) · [Before (L5239-L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5239-L5247)

```diff
-         function fr() {
-           return lr || (lr = function(rr) {
-             const Wr = [];
-             let or, mr = 0;
-             return function(or, mr) {
-               const xr = {
-                 fileName: or,
-                 callback: mr,
-                 mtime: mZ(rr, or)
+     function vH(xx, Ex) {
+       let Hx = xx.state.facet(rH);
+       if (!Hx.length) return Hx;
+       let rx = Hx.map((Ex => Ex instanceof Function ? Ex(xx) : Ex)),
+         vx = [];
+       return Kx.D.spans(rx, Ex.from, Ex.to, {
+         point() {},
+         span(xx, Hx, Kx, rx) {
+           let Bx = xx - Ex.from,
+             ox = Hx - Ex.from,
+             fx = vx;
+           for (let vx = Kx.length - 1; vx >= 0; vx--, rx--) {
+             let xx, Hx = Kx[vx].spec.bidiIsolate;
+             if (null == Hx && (Hx = wE(Ex.text, Bx, ox)), rx > 0 && fx.length && (xx = fx[fx.length - 1]).to == Bx && xx.direction == Hx) xx.to = ox, fx = xx.inner;
+             else {
+               let xx = {
+ ... (4 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5249-L5261` → after: `L7108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7108) · [Before (L5249-L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5249-L5261)

```diff
-               return Wr.push(xr), Vr(), {
-                 close: () => {
-                   xr.isClosed = !0, jo(Wr, xr)
-                 }
-               }
-             };
- 
-             function xr() {
-               or = void 0, mr = RZ(rr, Wr, mr, ZZ[250]), Vr()
-             }
- 
-             function Vr() {
-               Wr.length && !or && (or = rr.setTimeout(xr, 2e3, "pollQueue"))
+               fx.push(xx), fx = xx.inner
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5277-L5308` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7116-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7116-L7147) · [Before (L5277-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5277-L5308)

```diff
-         function Or(rr, Wr, or, mr) {
-           pm.assert(!or);
-           const xr = function(rr) {
-               if (rr && void 0 !== rr.watchDirectory) return rr;
-               switch (Br) {
-                 case "RecursiveDirectoryUsingFsWatchFile":
-                   return {
-                     watchDirectory: 1
-                   };
-                 case "RecursiveDirectoryUsingDynamicPriorityPolling":
-                   return {
-                     watchDirectory: 2
-                   };
-                 default:
-                   const Wr = null == rr ? void 0 : rr.fallbackPolling;
-                   return {
- ... (16 more removed lines; see GitHub link above)
+     function oH(xx) {
+       let Ex = 0,
+         Hx = 0,
+         Kx = 0,
+         rx = 0;
+       for (let vx of xx.state.facet(BH)) {
+         let Bx = vx(xx);
+         Bx && (null != Bx.left && (Ex = Math.max(Ex, Bx.left)), null != Bx.right && (Hx = Math.max(Hx, Bx.right)), null != Bx.top && (Kx = Math.max(Kx, Bx.top)), null != Bx.bottom && (rx = Math.max(rx, Bx.bottom)))
+       }
+       return {
+         left: Ex,
+         right: Hx,
+         top: Kx,
+         bottom: rx
+       }
+     }
+ ... (16 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5311-L5339` → after: `L7150-L7173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7150-L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7150-L7173) · [Before (L5311-L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5311-L5339)

```diff
- 
-         function kr(rr, or, mr, xr) {
-           return nZ(Dr, dr, rr, or, (or => Wr(rr, or, mr, xr)))
-         }
- 
-         function hr(rr, Wr, mr, xr, Rr, gr) {
-           return nZ(xr ? Kr : pr, dr, rr, mr, (mr => function(rr, Wr, mr, xr, dr, Rr) {
-             let gr, Xr;
-             Nr && (gr = rr.substring(rr.lastIndexOf(CZ)), Xr = gr.slice(CZ.length));
-             let nr = Zr(rr, Wr) ? Er() : pr();
-             return {
-               close: () => {
-                 nr && (nr.close(), nr = void 0)
-               }
-             };
- 
- ... (13 more removed lines; see GitHub link above)
+         return xx.splice(Ex, 0, Hx), xx
+       }
+       static extendWithRanges(xx, Ex) {
+         if (0 == Ex.length) return xx;
+         let Hx = [];
+         for (let Kx = 0, rx = 0, vx = 0;;) {
+           let Bx = Kx < xx.length ? xx[Kx].fromB : 1e9,
+             ox = rx < Ex.length ? Ex[rx] : 1e9,
+             fx = Math.min(Bx, ox);
+           if (1e9 == fx) break;
+           let cx = fx + vx,
+             Tx = fx,
+             px = cx;
+           for (;;)
+             if (rx < Ex.length && Ex[rx] <= Tx) {
+               let Hx = Ex[rx + 1];
+ ... (8 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5341-L5370` → after: `L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7175) · [Before (L5341-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5341-L5370)

```diff
-             }
- 
-             function Br(Wr, xr) {
-               let Vr;
-               if (xr && uo(xr, "~") && (Vr = xr, xr = xr.slice(0, xr.length - 1)), "rename" !== Wr || xr && xr !== Xr && !uo(xr, gr)) Vr && mr(Wr, Vr), mr(Wr, xr);
-               else {
-                 const Zr = or(rr) || oZ;
-                 Vr && mr(Wr, Vr, Zr), mr(Wr, xr, Zr), Nr ? Sr(Zr === oZ ? pr : Er) : Zr === oZ && Sr(pr)
-               }
-             }
- 
-             function Dr() {
-               return Cr(rr, function(rr) {
-                 return (Wr, or, mr) => rr(1 === or ? "change" : "rename", "", mr)
-               }(mr), dr, Rr)
-             }
- ... (14 more removed lines; see GitHub link above)
+             } Hx.push(new cH(cx, px, fx, Tx))
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5373-L5376` → after: `L7179-L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7179-L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7179-L7185) · [Before (L5373-L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5373-L5376)

```diff
- 
-       function QZ(rr) {
-         const Wr = rr.writeFile;
-         rr.writeFile = (or, mr, xr) => PK(or, mr, !!xr, ((or, mr, xr) => Wr.call(rr, or, mr, xr)), (Wr => rr.createDirectory(Wr)), (Wr => rr.directoryExists(Wr)))
+     }
+     class TH {
+       constructor(xx, Ex, Hx) {
+         this.view = xx, this.state = Ex, this.transactions = Hx, this.flags = 0, this.startState = xx.state, this.changes = Kx.ChangeSet.empty(this.startState.doc.length);
+         for (let Kx of Hx) this.changes = this.changes.compose(Kx.changes);
+         let rx = [];
+         this.changes.iterChangedRanges(((xx, Ex, Hx, Kx) => rx.push(new cH(xx, Ex, Hx, Kx)))), this.changedRanges = rx
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5378-L5750` → after: `L7187-L7188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7187-L7188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7187-L7188) · [Before (L5378-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5378-L5750)

```diff
-       var FZ = (() => {
-         let rr;
-         return Dm() && (rr = function() {
-           const rr = /^native |^\([^)]+\)$|^(?:internal[\\/]|[\w\s]+(?:\.js)?$)/,
-             Wr = or(53336),
-             xr = or(53343),
-             Vr = or(53348);
-           let Zr, dr;
-           try {
-             Zr = or(53351)
-           } catch {
-             Zr = void 0
-           }
-           let Rr = "./profile.cpuprofile";
-           const gr = "darwin" === process.platform,
-             Xr = "linux" === process.platform || gr,
- ... (357 more removed lines; see GitHub link above)
+       static create(xx, Ex, Hx) {
+         return new TH(xx, Ex, Hx)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5752-L5790` → after: `L7190-L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7190-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7190-L7191) · [Before (L5752-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5752-L5790)

```diff
-       FZ && FZ.getEnvironmentVariable && (! function(rr) {
-         if (!rr.getEnvironmentVariable) return;
-         const Wr = function(rr, Wr) {
-           const mr = or("TSC_WATCH_POLLINGINTERVAL");
-           return !!mr && (xr("Low"), xr("Medium"), xr("High"), !0);
- 
-           function xr(rr) {
-             Wr[rr] = mr[rr] || Wr[rr]
-           }
-         }(0, WZ);
- 
-         function or(Wr) {
-           let or;
-           return mr("Low"), mr("Medium"), mr("High"), or;
- 
-           function mr(mr) {
- ... (23 more removed lines; see GitHub link above)
+       get viewportChanged() {
+         return (4 & this.flags) > 0
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5792-L5794` → after: `L7193-L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7193-L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7193-L7194) · [Before (L5792-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5792-L5794)

```diff
- 
-       function kZ(rr) {
-         return qZ(rr) < 0
+       get viewportMoved() {
+         return (8 & this.flags) > 0
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5796-L5798` → after: `L7196-L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7196-L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7196-L7197) · [Before (L5796-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5796-L5798)

```diff
- 
-       function hZ(rr) {
-         return qZ(rr) > 0
+       get heightChanged() {
+         return (2 & this.flags) > 0
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5800-L5803` → after: `L7199-L7200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7199-L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7199-L7200) · [Before (L5800-L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5800-L5803)

```diff
- 
-       function cZ(rr) {
-         const Wr = qZ(rr);
-         return Wr > 0 && Wr === rr.length
+       get geometryChanged() {
+         return this.docChanged || (18 & this.flags) > 0
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5805-L5807` → after: `L7202-L7203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7202-L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7202-L7203) · [Before (L5805-L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5805-L5807)

```diff
- 
-       function bZ(rr) {
-         return 0 !== qZ(rr)
+       get focusChanged() {
+         return (1 & this.flags) > 0
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5809-L5811` → after: `L7205-L7206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7205-L7206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7205-L7206) · [Before (L5809-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5809-L5811)

```diff
- 
-       function GZ(rr) {
-         return /^\.\.?(?:$|[\\/])/.test(rr)
+       get docChanged() {
+         return !this.changes.empty
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5813-L5815` → after: `L7208-L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7208-L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7208-L7209) · [Before (L5813-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5813-L5815)

```diff
- 
-       function tZ(rr) {
-         return !bZ(rr) && !GZ(rr)
+       get selectionSet() {
+         return this.transactions.some((xx => xx.selection))
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5817-L5819` → after: `L7211-L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7211-L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7211-L7212) · [Before (L5817-L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5817-L5819)

```diff
- 
-       function eZ(rr) {
-         return TZ(rr).includes(".")
+       get empty() {
+         return 0 == this.flags && 0 == this.transactions.length
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5821-L5823` → after: `L7214-L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7214-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7214-L7219) · [Before (L5821-L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5821-L5823)

```diff
- 
-       function IZ(rr, Wr) {
-         return rr.length > Wr.length && uo(rr, Wr)
+     }
+     const pH = [];
+     class hH {
+       constructor(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.dom = xx, this.length = Ex, this.flags = Hx, this.parent = null, xx.cmTile = this
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5825-L5828` → after: `L7221-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7221-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7221-L7227) · [Before (L5825-L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5825-L5828)

```diff
- 
-       function vZ(rr, Wr) {
-         for (const or of Wr)
-           if (IZ(rr, or)) return !0;
+       get breakAfter() {
+         return 1 & this.flags
+       }
+       get children() {
+         return pH
+       }
+       isWidget() {
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5831-L5833` → after: `L7230-L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7230-L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7230-L7231) · [Before (L5831-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5831-L5833)

```diff
- 
-       function MZ(rr) {
-         return rr.length > 0 && OZ(rr.charCodeAt(rr.length - 1))
+       get isHidden() {
+         return !1
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5835-L5837` → after: `L7233-L7234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7233-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7233-L7234) · [Before (L5835-L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5835-L5837)

```diff
- 
-       function JZ(rr) {
-         return rr >= 97 && rr <= 122 || rr >= 65 && rr <= 90
+       isComposite() {
+         return !1
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5839-L5879` → after: `L7236-L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7236-L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7236-L7237) · [Before (L5839-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5839-L5879)

```diff
- 
-       function qZ(rr) {
-         if (!rr) return 0;
-         const Wr = rr.charCodeAt(0);
-         if (47 === Wr || 92 === Wr) {
-           if (rr.charCodeAt(1) !== Wr) return 1;
-           const or = rr.indexOf(47 === Wr ? CZ : AZ, 2);
-           return or < 0 ? rr.length : or + 1
-         }
-         if (JZ(Wr) && 58 === rr.charCodeAt(1)) {
-           const Wr = rr.charCodeAt(2);
-           if (47 === Wr || 92 === Wr) return 3;
-           if (2 === rr.length) return 2
-         }
-         const or = rr.indexOf(fZ);
-         if (-1 !== or) {
- ... (25 more removed lines; see GitHub link above)
+       isLine() {
+         return !1
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5881-L5884` → after: `L7239-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7239-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7239-L7240) · [Before (L5881-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5881-L5884)

```diff
- 
-       function HZ(rr) {
-         const Wr = qZ(rr);
-         return Wr < 0 ? ~Wr : Wr
+       isText() {
+         return !1
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5886-L5889` → after: `L7242-L7243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7242-L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7242-L7243) · [Before (L5886-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5886-L5889)

```diff
- 
-       function uZ(rr) {
-         const Wr = HZ(rr = PZ(rr));
-         return Wr === rr.length ? rr : (rr = Rd(rr)).slice(0, Math.max(Wr, rr.lastIndexOf(CZ)))
+       isBlock() {
+         return !1
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5891-L5896` → after: `L7245-L7246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7245-L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7245-L7246) · [Before (L5891-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5891-L5896)

```diff
- 
-       function TZ(rr, Wr, or) {
-         if (HZ(rr = PZ(rr)) === rr.length) return "";
-         const mr = (rr = Rd(rr)).slice(Math.max(HZ(rr), rr.lastIndexOf(CZ) + 1)),
-           xr = void 0 !== Wr && void 0 !== or ? sZ(mr, Wr, or) : void 0;
-         return xr ? mr.slice(0, mr.length - xr.length) : mr
+       get domAttrs() {
+         return null
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5898-L5902` → after: `L7248-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7248-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7248-L7261) · [Before (L5898-L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5898-L5902)

```diff
- 
-       function YZ(rr, Wr, or) {
-         if (xm(Wr, ".") || (Wr = "." + Wr), rr.length >= Wr.length && 46 === rr.charCodeAt(rr.length - Wr.length)) {
-           const mr = rr.slice(rr.length - Wr.length);
-           if (or(mr, Wr)) return mr
+       sync(xx) {
+         if (this.flags |= 2, 4 & this.flags) {
+           this.flags &= -5;
+           let xx = this.domAttrs;
+           xx && function(xx, Ex) {
+             for (let Hx = xx.attributes.length - 1; Hx >= 0; Hx--) {
+               let Kx = xx.attributes[Hx].name;
+               null == Ex[Kx] && xx.removeAttribute(Kx)
+             }
+             for (let Hx in Ex) {
+               let Kx = Ex[Hx];
+               "style" == Hx ? xx.style.cssText = Kx : xx.getAttribute(Hx) != Kx && xx.setAttribute(Hx, Kx)
+             }
+           }(this.dom, xx)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5905-L5925` → after: `L7264-L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7264-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7264-L7265) · [Before (L5905-L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5905-L5925)

```diff
- 
-       function sZ(rr, Wr, or) {
-         if (Wr) return function(rr, Wr, or) {
-           if ("string" === typeof Wr) return YZ(rr, Wr, or) || "";
-           for (const mr of Wr) {
-             const Wr = YZ(rr, mr, or);
-             if (Wr) return Wr
-           }
-           return ""
-         }(Rd(rr), Wr, or ? Qo : Fo);
-         const mr = TZ(rr),
-           xr = mr.lastIndexOf(".");
-         return xr >= 0 ? mr.substring(xr) : ""
-       }
- 
-       function yZ(rr) {
- ... (5 more removed lines; see GitHub link above)
+       toString() {
+         return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5927-L5930` → after: `L7267-L7268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7267-L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7267-L7268) · [Before (L5927-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5927-L5930)

```diff
- 
-       function iZ(rr, Wr) {
-         if (0 === rr.length) return "";
-         return (rr[0] && gd(rr[0])) + rr.slice(1, Wr).join(CZ)
+       destroy() {
+         this.parent = null
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5932-L5934` → after: `L7270-L7271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7270-L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7270-L7271) · [Before (L5932-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5932-L5934)

```diff
- 
-       function PZ(rr) {
-         return rr.includes("\\") ? rr.replace(wZ, CZ) : rr
+       setDOM(xx) {
+         this.dom = xx, xx.cmTile = this
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5936-L5953` → after: `L7273-L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7273-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7273-L7274) · [Before (L5936-L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5936-L5953)

```diff
- 
-       function jZ(rr) {
-         if (!Yr(rr)) return [];
-         const Wr = [rr[0]];
-         for (let or = 1; or < rr.length; or++) {
-           const mr = rr[or];
-           if (mr && "." !== mr) {
-             if (".." === mr)
-               if (Wr.length > 1) {
-                 if (".." !== Wr[Wr.length - 1]) {
-                   Wr.pop();
-                   continue
-                 }
-               } else if (Wr[0]) continue;
-             Wr.push(mr)
-           }
- ... (2 more removed lines; see GitHub link above)
+       get posAtStart() {
+         return this.parent ? this.parent.posBefore(this) : 0
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5955-L5960` → after: `L7276-L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7276-L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7276-L7277) · [Before (L5955-L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5955-L5960)

```diff
- 
-       function rd(rr) {
-         rr && (rr = PZ(rr));
-         for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
-         for (let xr of or) xr && (xr = PZ(xr), rr = rr && 0 === HZ(xr) ? gd(rr) + xr : xr);
-         return rr
+       get posAtEnd() {
+         return this.posAtStart + this.length
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5962-L5965` → after: `L7279-L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7279-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7279-L7285) · [Before (L5962-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5962-L5965)

```diff
- 
-       function Wd(rr) {
-         for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
-         return xd(Yr(or) ? rd(rr, ...or) : PZ(rr))
+       posBefore(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
+         for (let Hx of this.children) {
+           if (Hx == xx) return Ex;
+           Ex += Hx.length + Hx.breakAfter
+         }
+         throw new RangeError("Invalid child in posBefore")
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5967-L5969` → after: `L7287-L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7287-L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7287-L7288) · [Before (L5967-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5967-L5969)

```diff
- 
-       function od(rr, Wr) {
-         return jZ(yZ(rr, Wr))
+       posAfter(xx) {
+         return this.posBefore(xx) + xx.length
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5971-L6002` → after: `L7290-L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7290-L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7290-L7291) · [Before (L5971-L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L5971-L6002)

```diff
- 
-       function md(rr, Wr) {
-         let or = HZ(rr);
-         0 === or && Wr ? or = HZ(rr = rd(Wr, rr)) : rr = PZ(rr);
-         const mr = Vd(rr);
-         if (void 0 !== mr) return mr.length > or ? Rd(mr) : mr;
-         const xr = rr.length,
-           Vr = rr.substring(0, or);
-         let Zr, dr = or,
-           Rr = dr,
-           gr = dr,
-           Xr = 0 !== or;
-         for (; dr < xr;) {
-           Rr = dr;
-           let Wr = rr.charCodeAt(dr);
-           for (; 47 === Wr && dr + 1 < xr;) dr++, Wr = rr.charCodeAt(dr);
- ... (16 more removed lines; see GitHub link above)
+       covers(xx) {
+         return !0
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6004-L6007` → after: `L7293-L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7293-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7293-L7294) · [Before (L6004-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6004-L6007)

```diff
- 
-       function xd(rr) {
-         let Wr = Vd(rr = PZ(rr));
-         return void 0 !== Wr ? Wr : (Wr = md(rr, ""), Wr && MZ(rr) ? gd(Wr) : Wr)
+       coordsIn(xx, Ex) {
+         return null
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6009-L6013` → after: `L7296-L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7296-L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7296-L7299) · [Before (L6009-L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6009-L6013)

```diff
- 
-       function Vd(rr) {
-         if (!Ed.test(rr)) return rr;
-         let Wr = rr.replace(/\/\.\//g, "/");
-         return Wr.startsWith("./") && (Wr = Wr.slice(2)), Wr === rr || (rr = Wr, Ed.test(rr)) ? void 0 : rr
+       domPosFor(xx, Ex) {
+         let Hx = mx(this.dom),
+           Kx = this.length ? xx > 0 : Ex > 0;
+         return new fE(this.parent.dom, Hx + (Kx ? 1 : 0), 0 == xx || xx == this.length)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6015-L6018` → after: `L7301-L7302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7301-L7302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7301-L7302) · [Before (L6015-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6015-L6018)

```diff
- 
-       function Zd(rr, Wr) {
-         return 0 === (or = od(rr, Wr)).length ? "" : or.slice(1).join(CZ);
-         var or
+       markDirty(xx) {
+         this.flags &= -3, xx && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6020-L6022` → after: `L7304-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7304-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7304-L7305) · [Before (L6020-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6020-L6022)

```diff
- 
-       function dd(rr, Wr, or) {
-         return or(hZ(rr) ? xd(rr) : md(rr, Wr))
+       get overrideDOMText() {
+         return null
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6024-L6026` → after: `L7307-L7310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7307-L7310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7307-L7310) · [Before (L6024-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6024-L6026)

```diff
- 
-       function Rd(rr) {
-         return MZ(rr) ? rr.substr(0, rr.length - 1) : rr
+       get root() {
+         for (let xx = this; xx; xx = xx.parent)
+           if (xx instanceof jH) return xx;
+         return null
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6028-L6030` → after: `L7312-L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7312-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7312-L7313) · [Before (L6028-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6028-L6030)

```diff
- 
-       function gd(rr) {
-         return MZ(rr) ? rr : rr + CZ
+       static get(xx) {
+         return xx.cmTile
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6032-L6034` → after: `L7315-L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7315-L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7315-L7318) · [Before (L6032-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6032-L6034)

```diff
- 
-       function Xd(rr) {
-         return bZ(rr) || GZ(rr) ? rr : "./" + rr
+     }
+     class PH extends hH {
+       constructor(xx) {
+         super(xx, 0), this._children = []
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6036-L6039` → after: `L7320-L7321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7320-L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7320-L7321) · [Before (L6036-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6036-L6039)

```diff
- 
-       function nd(rr, Wr, or, mr) {
-         const xr = void 0 !== or && void 0 !== mr ? sZ(rr, or, mr) : sZ(rr);
-         return xr ? rr.slice(0, rr.length - xr.length) + (xm(Wr, ".") ? Wr : "." + Wr) : rr
+       isComposite() {
+         return !0
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6041-L6044` → after: `L7323-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7323-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7323-L7324) · [Before (L6041-L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6041-L6044)

```diff
- 
-       function Sd(rr, Wr) {
-         const or = yt(rr);
-         return or ? rr.slice(0, rr.length - or.length) + (xm(Wr, ".") ? Wr : "." + Wr) : nd(rr, Wr)
+       get children() {
+         return this._children
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6046-L6066` → after: `L7326-L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7326-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7326-L7327) · [Before (L6046-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6046-L6066)

```diff
-       var Ed = /\/\/|(?:^|\/)\.\.?(?:$|\/)/;
- 
-       function Bd(rr, Wr, or) {
-         if (rr === Wr) return 0;
-         if (void 0 === rr) return -1;
-         if (void 0 === Wr) return 1;
-         const mr = rr.substring(0, HZ(rr)),
-           xr = Wr.substring(0, HZ(Wr)),
-           Vr = Oo(mr, xr);
-         if (0 !== Vr) return Vr;
-         const Zr = rr.substring(mr.length),
-           dr = Wr.substring(xr.length);
-         if (!Ed.test(Zr) && !Ed.test(dr)) return or(Zr, dr);
-         const Rr = jZ(yZ(rr)),
-           gr = jZ(yZ(Wr)),
-           Xr = Math.min(Rr.length, gr.length);
- ... (5 more removed lines; see GitHub link above)
+       get lastChild() {
+         return this.children.length ? this.children[this.children.length - 1] : null
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6068-L6070` → after: `L7329-L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7329-L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7329-L7330) · [Before (L6068-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6068-L6070)

```diff
- 
-       function Nd(rr, Wr) {
-         return Bd(rr, Wr, ho)
+       append(xx) {
+         this.children.push(xx), xx.parent = this
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6072-L6074` → after: `L7332-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7332-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7332-L7361) · [Before (L6072-L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6072-L6074)

```diff
- 
-       function Ud(rr, Wr) {
-         return Bd(rr, Wr, Oo)
+       sync(xx) {
+         if (2 & this.flags) return;
+         super.sync(xx);
+         let Ex, Hx = this.dom,
+           Kx = null,
+           rx = (null === xx || void 0 === xx ? void 0 : xx.node) == Hx ? xx : null,
+           vx = 0;
+         for (let Bx of this.children) {
+           if (Bx.sync(xx), vx += Bx.length + Bx.breakAfter, Ex = Kx ? Kx.nextSibling : Hx.firstChild, rx && Ex != Bx.dom && (rx.written = !0), Bx.dom.parentNode == Hx)
+             for (; Ex && Ex != Bx.dom;) Ex = ZH(Ex);
+           else Hx.insertBefore(Bx.dom, Ex);
+           Kx = Bx.dom
+         }
+         for (Ex = Kx ? Kx.nextSibling : Hx.firstChild, rx && Ex && (rx.written = !0); Ex;) Ex = ZH(Ex);
+         this.length = vx
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6076-L6078` → after: `L7363-L7364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7363-L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7363-L7364) · [Before (L6076-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6076-L6078)

```diff
- 
-       function zd(rr, Wr, or, mr) {
-         return "string" === typeof or ? (rr = rd(or, rr), Wr = rd(or, Wr)) : "boolean" === typeof or && (mr = or), Bd(rr, Wr, co(mr))
+       isBlock() {
+         return !0
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6080-L6089` → after: `L7366-L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7366-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7366-L7371) · [Before (L6080-L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6080-L6089)

```diff
- 
-       function Dd(rr, Wr, or, mr) {
-         if ("string" === typeof or ? (rr = rd(or, rr), Wr = rd(or, Wr)) : "boolean" === typeof or && (mr = or), void 0 === rr || void 0 === Wr) return !1;
-         if (rr === Wr) return !0;
-         const xr = jZ(yZ(rr)),
-           Vr = jZ(yZ(Wr));
-         if (Vr.length < xr.length) return !1;
-         const Zr = mr ? Qo : Fo;
-         for (let dr = 0; dr < xr.length; dr++) {
-           if (!(0 === dr ? Qo : Zr)(xr[dr], Vr[dr])) return !1
+       nearest(xx) {
+         for (;;) {
+           if (!xx) return null;
+           let Ex = hH.get(xx);
+           if (Ex && this.owns(Ex)) return Ex;
+           xx = xx.parentNode
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6093-L6097` → after: `L7374-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7374-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7374-L7388) · [Before (L6093-L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6093-L6097)

```diff
- 
-       function pd(rr, Wr, or) {
-         const mr = or(rr),
-           xr = or(Wr);
-         return xm(mr, xr + "/") || xm(mr, xr + "\\")
+       blockTiles(xx) {
+         for (let Ex = [], Hx = this, Kx = 0, rx = 0;;)
+           if (Kx == Hx.children.length) {
+             if (!Ex.length) return;
+             Hx = Hx.parent, Hx.breakAfter && rx++, Kx = Ex.pop()
+           } else {
+             let vx = Hx.children[Kx++];
+             if (vx instanceof YH) Ex.push(Kx), Hx = vx, Kx = 0;
+             else {
+               let Ex = rx + vx.length,
+                 Hx = xx(vx, rx);
+               if (void 0 !== Hx) return Hx;
+               rx = Ex + vx.breakAfter
+             }
+           }
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6099-L6105` → after: `L7390-L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7390-L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7390-L7407) · [Before (L6099-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6099-L6105)

```diff
- 
-       function Kd(rr, Wr, or, mr) {
-         const xr = jZ(yZ(rr)),
-           Vr = jZ(yZ(Wr));
-         let Zr;
-         for (Zr = 0; Zr < xr.length && Zr < Vr.length; Zr++) {
-           if (!(0 === Zr ? Qo : or)(mr(xr[Zr]), mr(Vr[Zr]))) break
+       resolveBlock(xx, Ex) {
+         let Hx, Kx, rx = -1,
+           vx = -1;
+         if (this.blockTiles(((Bx, ox) => {
+             let fx = ox + Bx.length;
+             if (xx >= ox && xx <= fx) {
+               if (Bx.isWidget() && Ex >= -1 && Ex <= 1) {
+                 if (32 & Bx.flags) return !0;
+                 16 & Bx.flags && (Hx = void 0)
+               }(ox < xx || xx == fx && (Ex < -1 ? Bx.length : Bx.covers(1))) && (!Hx || !Bx.isWidget() && Hx.isWidget()) && (Hx = Bx, rx = xx - ox), (fx > xx || xx == ox && (Ex > 1 ? Bx.length : Bx.covers(-1))) && (!Kx || !Bx.isWidget() && Kx.isWidget()) && (Kx = Bx, vx = xx - ox … [truncated]
+             }
+           })), !Hx && !Kx) throw new Error("No tile at position " + xx);
+         return Hx && Ex < 0 || !Kx ? {
+           tile: Hx,
+           offset: rx
+         } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6113-L6116` → after: `L7410-L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7410-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7410-L7413) · [Before (L6113-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6113-L6116)

```diff
- 
-       function Ld(rr, Wr, or) {
-         pm.assert(HZ(rr) > 0 === HZ(Wr) > 0, "Paths must either both be absolute or both be relative");
-         return iZ(Kd(rr, Wr, "boolean" === typeof or && or ? Qo : Fo, "function" === typeof or ? or : Eo))
+     }
+     class YH extends PH {
+       constructor(xx, Ex) {
+         super(xx), this.wrapper = Ex
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6118-L6120` → after: `L7415-L7416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7415-L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7415-L7416) · [Before (L6118-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6118-L6120)

```diff
- 
-       function ld(rr, Wr, or) {
-         return hZ(rr) ? Fd(Wr, rr, Wr, or, !1) : rr
+       isBlock() {
+         return !0
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6122-L6124` → after: `L7418-L7419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7418-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7418-L7419) · [Before (L6122-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6122-L6124)

```diff
- 
-       function Qd(rr, Wr, or) {
-         return Xd(Ld(uZ(rr), Wr, or))
+       covers(xx) {
+         return !!this.children.length && (xx < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6126-L6134` → after: `L7421-L7422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7421-L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7421-L7422) · [Before (L6126-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6126-L6134)

```diff
- 
-       function Fd(rr, Wr, or, mr, xr) {
-         const Vr = Kd(Wd(or, rr), Wd(or, Wr), Fo, mr),
-           Zr = Vr[0];
-         if (xr && hZ(Zr)) {
-           const rr = Zr.charAt(0) === CZ ? "file://" : "file:///";
-           Vr[0] = rr + Zr
-         }
-         return iZ(Vr)
+       get domAttrs() {
+         return this.wrapper.attributes
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6136-L6144` → after: `L7424-L7426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7424-L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7424-L7426) · [Before (L6136-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6136-L6144)

```diff
- 
-       function Cd(rr, Wr) {
-         for (;;) {
-           const or = Wr(rr);
-           if (void 0 !== or) return or;
-           const mr = uZ(rr);
-           if (mr === rr) return;
-           rr = mr
-         }
+       static of (xx, Ex) {
+         let Hx = new YH(Ex || document.createElement(xx.tagName), xx);
+         return Ex || (Hx.flags |= 4), Hx
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6146-L6148` → after: `L7428-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7428-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7428-L7431) · [Before (L6146-L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6146-L6148)

```diff
- 
-       function Ad(rr) {
-         return uo(rr, "/node_modules")
+     }
+     class SH extends PH {
+       constructor(xx, Ex) {
+         super(xx), this.attrs = Ex
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6150-L6160` → after: `L7433-L7434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7433-L7434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7433-L7434) · [Before (L6150-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6150-L6160)

```diff
- 
-       function fd(rr, Wr, or, mr, xr, Vr, Zr) {
-         return {
-           code: rr,
-           category: Wr,
-           key: or,
-           message: mr,
-           reportsUnnecessary: xr,
-           elidedInCompatabilityPyramid: Vr,
-           reportsDeprecated: Zr
-         }
+       isLine() {
+         return !0
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6162-L8287` → after: `L7436-L7438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7436-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7436-L7438) · [Before (L6162-L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L6162-L8287)

```diff
-       var wd = {
-         Unterminated_string_literal: fd(1002, 1, "Unterminated_string_literal_1002", "Unterminated string literal."),
-         Identifier_expected: fd(1003, 1, "Identifier_expected_1003", "Identifier expected."),
-         _0_expected: fd(1005, 1, "_0_expected_1005", "'{0}' expected."),
-         A_file_cannot_have_a_reference_to_itself: fd(1006, 1, "A_file_cannot_have_a_reference_to_itself_1006", "A file cannot have a reference to itself."),
-         The_parser_expected_to_find_a_1_to_match_the_0_token_here: fd(1007, 1, "The_parser_expected_to_find_a_1_to_match_the_0_token_here_1007", "The parser expected to find a '{1}' to match the '{0}' token here."),
-         Trailing_comma_not_allowed: fd(1009, 1, "Trailing_comma_not_allowed_1009", "Trailing comma not allowed."),
-         Asterisk_Slash_expected: fd(1010, 1, "Asterisk_Slash_expected_1010", "'*/' expected."),
-         An_element_access_expression_should_take_an_argument: fd(1011, 1, "An_element_access_expression_should_take_an_argument_1011", "An element access expression should take an argument."),
-         Unexpected_token: fd(1012, 1, "Unexpected_token_1012", "Unexpected token."),
-         A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma: fd(1013, 1, "A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma_1013", "A rest parameter or binding pattern may not have a trailing comma."),
-         A_rest_parameter_must_be_last_in_a_parameter_list: fd(1014, 1, "A_rest_parameter_must_be_last_in_a_parameter_list_1014", "A rest parameter must be last in a parameter list."),
-         Parameter_cannot_have_question_mark_and_initializer: fd(1015, 1, "Parameter_cannot_have_question_mark_and_initializer_1015", "Parameter cannot have question mark and initializer."),
-         A_required_parameter_cannot_follow_an_optional_parameter: fd(1016, 1, "A_required_parameter_cannot_follow_an_optional_parameter_1016", "A required parameter cannot follow an optional parameter."),
-         An_index_signature_cannot_have_a_rest_parameter: fd(1017, 1, "An_index_signature_cannot_have_a_rest_parameter_1017", "An index signature cannot have a rest parameter."),
-         An_index_signature_parameter_cannot_have_an_accessibility_modifier: fd(1018, 1, "An_index_signature_parameter_cannot_have_an_accessibility_modifier_1018", "An index signature parameter cannot have an accessibility modifier."),
- ... (2110 more removed lines; see GitHub link above)
+       static start(xx, Ex, Hx) {
+         let Kx = new SH(Ex || document.createElement("div"), xx);
+         return Ex && Hx || (Kx.flags |= 4), Kx
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8289-L8475` → after: `L7440-L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7440-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7440-L7483) · [Before (L8289-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8289-L8475)

```diff
- 
-       function kd(rr) {
-         return 32 === rr || Od(rr)
-       }
-       var hd = {
-           abstract: 128,
-           accessor: 129,
-           any: 133,
-           as: 130,
-           asserts: 131,
-           assert: 132,
-           bigint: 163,
-           boolean: 136,
-           break: 83,
-           case: 84,
-           catch: 85,
- ... (171 more removed lines; see GitHub link above)
+       get domAttrs() {
+         return this.attrs
+       }
+       resolveInline(xx, Ex, Hx) {
+         let Kx = null,
+           rx = -1,
+           vx = null,
+           Bx = -1;
+         ! function xx(ox, fx) {
+           for (let cx = 0, Tx = 0; cx < ox.children.length && Tx <= fx; cx++) {
+             let px = ox.children[cx],
+               hx = Tx + px.length;
+             hx >= fx && (px.isComposite() ? xx(px, fx - Tx) : (!vx || vx.isHidden && (Ex > 0 || Hx && dH(vx, px))) && (hx > fx || 32 & px.flags) ? (vx = px, Bx = fx - Tx) : (Tx < fx || 16 & px.flags && !px.isHidden) && (Kx = px, rx = fx - Tx)), Tx = hx
+           }
+         }(this, xx);
+         let ox = (Ex < 0 ? Kx : vx) || Kx || vx;
+ ... (28 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8477` → after: `L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7485) · [Before (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8477)

```diff
-         return !1
+         return new fE(this.dom, 0)
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8480-L8481` → after: `L7489-L7496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7489-L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7489-L7496) · [Before (L8480-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8480-L8481)

```diff
-       function Td(rr, Wr) {
-         return ud(rr, Wr >= 2 ? vd : ed)
+     function dH(xx, Ex) {
+       let Hx = xx.coordsIn(0, 1),
+         Kx = Ex.coordsIn(0, 1);
+       return Hx && Kx && Kx.top < Hx.bottom
+     }
+     class GH extends PH {
+       constructor(xx, Ex) {
+         super(xx), this.mark = Ex
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8483-L8488` → after: `L7498-L7499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7498-L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7498-L7499) · [Before (L8483-L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8483-L8488)

```diff
- 
-       function Yd(rr) {
-         const Wr = [];
-         return rr.forEach(((rr, or) => {
-           Wr[rr] = or
-         })), Wr
+       get domAttrs() {
+         return this.mark.attrs
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8490-L8493` → after: `L7501-L7503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7501-L7503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7501-L7503) · [Before (L8490-L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8490-L8493)

```diff
-       var sd = Yd(bd);
- 
-       function yd(rr) {
-         return sd[rr]
+       static of (xx, Ex) {
+         let Hx = new GH(Ex || document.createElement(xx.tagName), xx);
+         return Ex || (Hx.flags |= 4), Hx
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8495-L8497` → after: `L7505-L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7505-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7505-L7508) · [Before (L8495-L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8495-L8497)

```diff
- 
-       function Pd(rr) {
-         return bd.get(rr)
+     }
+     class uH extends hH {
+       constructor(xx, Ex) {
+         super(xx, Ex.length), this.text = Ex
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8499-L8502` → after: `L7510-L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7510-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7510-L7511) · [Before (L8499-L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8499-L8502)

```diff
-       var jd = Yd(Gd);
- 
-       function rR(rr) {
-         return jd[rr]
+       sync(xx) {
+         2 & this.flags || (super.sync(xx), this.dom.nodeValue != this.text && (xx && xx.node == this.dom && (xx.written = !0), this.dom.nodeValue = this.text))
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8504-L8506` → after: `L7513-L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7513-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7513-L7514) · [Before (L8504-L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8504-L8506)

```diff
- 
-       function WR(rr) {
-         return Gd.get(rr)
+       isText() {
+         return !0
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8508-L8511` → after: `L7516-L7523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7516-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7516-L7523) · [Before (L8508-L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8508-L8511)

```diff
- 
-       function oR(rr) {
-         const Wr = [];
-         let or = 0,
+       toString() {
+         return JSON.stringify(this.text)
+       }
+       coordsIn(xx, Ex) {
+         let Hx = this.dom.nodeValue.length;
+         xx > Hx && (xx = Hx);
+         let Kx = xx,
+           rx = xx,
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8513-L8525` → after: `L7525-L7541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7525-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7525-L7541) · [Before (L8513-L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8513-L8525)

```diff
-         for (; or < rr.length;) {
-           const xr = rr.charCodeAt(or);
-           switch (or++, xr) {
-             case 13:
-               10 === rr.charCodeAt(or) && or++;
-             case 10:
-               Wr.push(mr), mr = or;
-               break;
-             default:
-               xr > 127 && SR(xr) && (Wr.push(mr), mr = or)
-           }
-         }
-         return Wr.push(mr), Wr
+         0 == xx && Ex < 0 || xx == Hx && Ex >= 0 ? tx.chrome || tx.gecko || (xx ? (Kx--, vx = 1) : rx < Hx && (rx++, vx = -1)) : Ex < 0 ? Kx-- : rx < Hx && rx++;
+         let Bx = KE(this.dom, Kx, rx).getClientRects();
+         if (!Bx.length) return null;
+         let ox = Bx[(vx ? vx < 0 : Ex >= 0) ? 0 : Bx.length - 1];
+         return tx.safari && !vx && 0 == ox.width && (ox = Array.prototype.find.call(Bx, (xx => xx.width)) || ox), vx ? ix(ox, vx < 0) : ox || null
+       }
+       static of (xx, Ex) {
+         let Hx = new uH(Ex || document.createTextNode(xx), xx);
+         return Ex || (Hx.flags |= 2), Hx
+       }
+     }
+     class aH extends hH {
+       constructor(xx, Ex, Hx, Kx) {
+         super(xx, Ex, Kx), this.widget = Hx
+       }
+       isWidget() {
+ ... (1 more added lines; see GitHub link above)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8527-L8529` → after: `L7543-L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7543-L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7543-L7544) · [Before (L8527-L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8527-L8529)

```diff
- 
-       function mR(rr, Wr, or, mr) {
-         return rr.getPositionOfLineAndCharacter ? rr.getPositionOfLineAndCharacter(Wr, or, mr) : xR(VR(rr), Wr, or, rr.text, mr)
+       get isHidden() {
+         return this.widget.isHidden
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8531-L8535` → after: `L7546-L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7546-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7546-L7547) · [Before (L8531-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8531-L8535)

```diff
- 
-       function xR(rr, Wr, or, mr, xr) {
-         (Wr < 0 || Wr >= rr.length) && (xr ? Wr = Wr < 0 ? 0 : Wr >= rr.length ? rr.length - 1 : Wr : pm.fail(`Bad line number. Line: ${Wr}, lineStarts.length: ${rr.length} , line map is correct? ${void 0!==mr?xW(rr,oR(mr)):"unknown"}`));
-         const Vr = rr[Wr] + or;
-         return xr ? Vr > rr[Wr + 1] ? rr[Wr + 1] : "string" === typeof mr && Vr > mr.length ? mr.length : Vr : (Wr < rr.length - 1 ? pm.assert(Vr < rr[Wr + 1]) : void 0 !== mr && pm.assert(Vr <= mr.length), Vr)
+       covers(xx) {
+         return !(48 & this.flags) && (this.flags & (xx < 0 ? 64 : 128)) > 0
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8537-L8539` → after: `L7549-L7550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7549-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7549-L7550) · [Before (L8537-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8537-L8539)

```diff
- 
-       function VR(rr) {
-         return rr.lineMap || (rr.lineMap = oR(rr.text))
+       coordsIn(xx, Ex) {
+         return this.coordsInWidget(xx, Ex, !1)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8541-L8546` → after: `L7552-L7562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7552-L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7552-L7562) · [Before (L8541-L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8541-L8546)

```diff
- 
-       function ZR(rr, Wr) {
-         const or = dR(rr, Wr);
-         return {
-           line: or,
-           character: Wr - rr[or]
+       coordsInWidget(xx, Ex, Hx) {
+         let Kx = this.widget.coordsAt(this.dom, xx, Ex);
+         if (Kx) return Kx;
+         if (Hx) return ix(this.dom.getBoundingClientRect(), this.length ? 0 == xx : Ex <= 0);
+         {
+           let Ex = this.dom.getClientRects(),
+             Hx = null;
+           if (!Ex.length) return null;
+           let Kx = !!(16 & this.flags) || !(32 & this.flags) && xx > 0;
+           for (let rx = Kx ? Ex.length - 1 : 0; Hx = Ex[rx], !(xx > 0 ? 0 == rx : rx == Ex.length - 1 || Hx.top < Hx.bottom); rx += Kx ? -1 : 1);
+           return ix(Hx, !Kx)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8549-L8552` → after: `L7565-L7572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7565-L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7565-L7572) · [Before (L8549-L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8549-L8552)

```diff
- 
-       function dR(rr, Wr, or) {
-         let mr = AW(rr, Wr, Eo, Co, or);
-         return mr < 0 && (mr = ~mr - 1, pm.assert(-1 !== mr, "position cannot precede the beginning of the file")), mr
+       get overrideDOMText() {
+         if (!this.length) return Kx.R.empty;
+         let {
+           root: xx
+         } = this;
+         if (!xx) return Kx.R.empty;
+         let Ex = this.posAtStart;
+         return xx.view.state.doc.slice(Ex, Ex + this.length)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8554-L8563` → after: `L7574-L7575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7574-L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7574-L7575) · [Before (L8554-L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8554-L8563)

```diff
- 
-       function RR(rr, Wr, or) {
-         if (Wr === or) return 0;
-         const mr = VR(rr),
-           xr = Math.min(Wr, or),
-           Vr = xr === or,
-           Zr = Vr ? Wr : or,
-           dr = dR(mr, xr),
-           Rr = dR(mr, Zr, dr);
-         return Vr ? dr - Rr : Rr - dr
+       destroy() {
+         super.destroy(), this.widget.destroy(this.dom)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8565-L8567` → after: `L7577-L7578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7577-L7578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7577-L7578) · [Before (L8565-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8565-L8567)

```diff
- 
-       function gR(rr, Wr) {
-         return ZR(VR(rr), Wr)
+       static of (xx, Ex, Hx, Kx, rx) {
+         return rx || (rx = xx.toDOM(Ex), xx.editable || (rx.contentEditable = "false")), new aH(rx, Hx, xx, Kx)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8569-L8571` → after: `L7580-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7580-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7580-L7584) · [Before (L8569-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8569-L8571)

```diff
- 
-       function XR(rr) {
-         return nR(rr) || SR(rr)
+     }
+     class RH extends hH {
+       constructor(xx) {
+         let Ex = document.createElement("img");
+         Ex.className = "cm-widgetBuffer", Ex.setAttribute("aria-hidden", "true"), super(Ex, 0, xx)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8573-L8575` → after: `L7586-L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7586-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7586-L7587) · [Before (L8573-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8573-L8575)

```diff
- 
-       function nR(rr) {
-         return 32 === rr || 9 === rr || 11 === rr || 12 === rr || 160 === rr || 133 === rr || 5760 === rr || rr >= 8192 && rr <= 8203 || 8239 === rr || 8287 === rr || 12288 === rr || 65279 === rr
+       get isHidden() {
+         return !0
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8577-L8579` → after: `L7589-L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7589-L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7589-L7590) · [Before (L8577-L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8577-L8579)

```diff
- 
-       function SR(rr) {
-         return 10 === rr || 13 === rr || 8232 === rr || 8233 === rr
+       get overrideDOMText() {
+         return Kx.R.empty
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8581-L8583` → after: `L7592-L7593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7592-L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7592-L7593) · [Before (L8581-L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8581-L8583)

```diff
- 
-       function ER(rr) {
-         return rr >= 48 && rr <= 57
+       coordsIn(xx) {
+         return this.dom.getBoundingClientRect()
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8585-L8587` → after: `L7595-L7598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7595-L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7595-L7598) · [Before (L8585-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8585-L8587)

```diff
- 
-       function BR(rr) {
-         return ER(rr) || rr >= 65 && rr <= 70 || rr >= 97 && rr <= 102
+     }
+     class tH {
+       constructor(xx) {
+         this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = xx
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8589-L8591` → after: `L7600-L7636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7600-L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7600-L7636) · [Before (L8589-L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8589-L8591)

```diff
- 
-       function NR(rr) {
-         return rr >= 65 && rr <= 90 || rr >= 97 && rr <= 122
+       advance(xx, Ex, Hx) {
+         let {
+           tile: Kx,
+           index: rx,
+           beforeBreak: vx,
+           parents: Bx
+         } = this;
+         for (; xx || Ex > 0;)
+           if (Kx.isComposite())
+             if (vx) {
+               if (!xx) break;
+               Hx && Hx.break(), xx--, vx = !1
+             } else if (rx == Kx.children.length) {
+           if (!xx && !Bx.length) break;
+           Hx && Hx.leave(Kx), vx = !!Kx.breakAfter, ({
+             tile: Kx,
+ ... (21 more added lines; see GitHub link above)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8593-L8595` → after: `L7638-L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7638-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7638-L7639) · [Before (L8593-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8593-L8595)

```diff
- 
-       function UR(rr) {
-         return NR(rr) || ER(rr) || 95 === rr
+       get root() {
+         return this.parents.length ? this.parents[0].tile : this.tile
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8597-L8599` → after: `L7641-L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7641-L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7641-L7644) · [Before (L8597-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8597-L8599)

```diff
- 
-       function zR(rr) {
-         return rr >= 48 && rr <= 55
+     }
+     class AH {
+       constructor(xx, Ex, Hx, Kx) {
+         this.from = xx, this.to = Ex, this.wrapper = Hx, this.rank = Kx
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8601-L8621` → after: `L7646-L7649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7646-L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7646-L7649) · [Before (L8601-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8601-L8621)

```diff
- 
-       function DR(rr, Wr) {
-         const or = rr.charCodeAt(Wr);
-         switch (or) {
-           case 13:
-           case 10:
-           case 9:
-           case 11:
-           case 12:
-           case 32:
-           case 47:
-           case 60:
-           case 124:
-           case 61:
-           case 62:
-             return !0;
- ... (5 more removed lines; see GitHub link above)
+     }
+     class bH {
+       constructor(xx, Ex, Hx) {
+         this.cache = xx, this.root = Ex, this.blockWrappers = Hx, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8623-L8686` → after: `L7651-L7675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7651-L7675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7651-L7675) · [Before (L8623-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8623-L8686)

```diff
- 
-       function pR(rr, Wr, or, mr, xr) {
-         if (xC(Wr)) return Wr;
-         let Vr = !1;
-         for (;;) {
-           const Zr = rr.charCodeAt(Wr);
-           switch (Zr) {
-             case 13:
-               10 === rr.charCodeAt(Wr + 1) && Wr++;
-             case 10:
-               if (Wr++, or) return Wr;
-               Vr = !!xr;
-               continue;
-             case 9:
-             case 11:
-             case 12:
- ... (48 more removed lines; see GitHub link above)
+       addText(xx, Ex, Hx, Kx) {
+         var rx;
+         this.flushBuffer();
+         let vx = this.ensureMarks(Ex, Hx),
+           Bx = vx.lastChild;
+         if (Bx && Bx.isText() && !(8 & Bx.flags) && Bx.length + xx.length < 512) {
+           this.cache.reused.set(Bx, 2), (vx.children[vx.children.length - 1] = new uH(Bx.dom, Bx.text + xx)).parent = vx
+         } else vx.append(Kx || uH.of(xx, null === (rx = this.cache.find(uH)) || void 0 === rx ? void 0 : rx.dom));
+         this.pos += xx.length, this.afterWidget = null
+       }
+       addComposition(xx, Ex) {
+         let Hx = this.curLine;
+         Hx.dom != Ex.line.dom && (Hx.setDOM(this.cache.reused.has(Ex.line) ? qH(Ex.line.dom) : Ex.line.dom), this.cache.reused.set(Ex.line, 2));
+         let Kx = Hx;
+         for (let Bx = Ex.marks.length - 1; Bx >= 0; Bx--) {
+           let xx = Ex.marks[Bx],
+ ... (9 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8688` → after: `L7677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7677) · [Before (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8688)

```diff
-           return Wr
+           this.cache.reused.set(xx, 2)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8691-L8702` → after: `L7684-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7684-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7684-L7688) · [Before (L8691-L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8691-L8702)

```diff
-       var KR = 7;
- 
-       function LR(rr, Wr) {
-         if (pm.assert(Wr >= 0), 0 === Wr || SR(rr.charCodeAt(Wr - 1))) {
-           const or = rr.charCodeAt(Wr);
-           if (Wr + KR < rr.length) {
-             for (let mr = 0; mr < KR; mr++)
-               if (rr.charCodeAt(Wr + mr) !== or) return !1;
-             return 61 === or || 32 === rr.charCodeAt(Wr + KR)
-           }
-         }
-         return !1
+       addInlineWidget(xx, Ex, Hx) {
+         let Kx = this.afterWidget && 48 & xx.flags && (48 & this.afterWidget.flags) == (48 & xx.flags);
+         Kx || this.flushBuffer();
+         let rx = this.ensureMarks(Ex, Hx);
+         Kx || 16 & xx.flags || rx.append(this.getBuffer(1)), rx.append(xx), this.pos += xx.length, this.afterWidget = xx
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8704-L8717` → after: `L7690-L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7690-L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7690-L7691) · [Before (L8704-L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8704-L8717)

```diff
- 
-       function lR(rr, Wr, or) {
-         or && or(wd.Merge_conflict_marker_encountered, Wr, KR);
-         const mr = rr.charCodeAt(Wr),
-           xr = rr.length;
-         if (60 === mr || 62 === mr)
-           for (; Wr < xr && !SR(rr.charCodeAt(Wr));) Wr++;
-         else
-           for (pm.assert(124 === mr || 61 === mr); Wr < xr;) {
-             const or = rr.charCodeAt(Wr);
-             if ((61 === or || 62 === or) && or !== mr && LR(rr, Wr)) break;
-             Wr++
-           }
-         return Wr
+       addMark(xx, Ex, Hx) {
+         this.flushBuffer(), this.ensureMarks(Ex, Hx).append(xx), this.pos += xx.length, this.afterWidget = null
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8719-L8722` → after: `L7693-L7694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7693-L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7693-L7694) · [Before (L8719-L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8719-L8722)

```diff
-       var QR = /^#!.*/;
- 
-       function FR(rr, Wr) {
-         return pm.assert(0 === Wr), QR.test(rr)
+       addBlockWidget(xx) {
+         this.getBlockPos().append(xx), this.pos += xx.length, this.lastBlock = xx, this.endLine()
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8724-L8726` → after: `L7696-L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7696-L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7696-L7697) · [Before (L8724-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8724-L8726)

```diff
- 
-       function aR(rr, Wr) {
-         return Wr += QR.exec(rr)[0].length
+       continueWidget(xx) {
+         (this.afterWidget || this.lastBlock).length += xx, this.pos += xx
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8728-L8736` → after: `L7699-L7726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7699-L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7699-L7726) · [Before (L8728-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8728-L8736)

```diff
- 
-       function CR(rr, Wr, or, mr, xr, Vr, Zr) {
-         let dr, Rr, gr, Xr, nr = !1,
-           Sr = mr,
-           Er = Zr;
-         if (0 === or) {
-           Sr = !0;
-           const rr = bR(Wr);
-           rr && (or = rr.length)
+       addLineStart(xx, Ex) {
+         var Hx;
+         xx || (xx = XH);
+         let Kx = SH.start(xx, Ex || (null === (Hx = this.cache.find(SH)) || void 0 === Hx ? void 0 : Hx.dom), !!Ex);
+         this.getBlockPos().append(this.lastBlock = this.curLine = Kx)
+       }
+       addLine(xx) {
+         this.getBlockPos().append(xx), this.pos += xx.length, this.lastBlock = xx, this.endLine()
+       }
+       addBreak() {
+         this.lastBlock.flags |= 1, this.endLine(), this.pos++
+       }
+       addLineStartIfNotCovered(xx) {
+         this.blockPosCovered() || this.addLineStart(xx)
+       }
+       ensureLine(xx) {
+ ... (12 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8738-L8786` → after: `L7728-L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7728-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7728-L7757) · [Before (L8738-L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8738-L8786)

```diff
-         rr: for (; or >= 0 && or < Wr.length;) {
-           const Zr = Wr.charCodeAt(or);
-           switch (Zr) {
-             case 13:
-               10 === Wr.charCodeAt(or + 1) && or++;
-             case 10:
-               if (or++, mr) break rr;
-               Sr = !0, nr && (Xr = !0);
-               continue;
-             case 9:
-             case 11:
-             case 12:
-             case 32:
-               or++;
-               continue;
-             case 47:
- ... (33 more removed lines; see GitHub link above)
+         return Kx
+       }
+       endLine() {
+         if (this.curLine) {
+           this.flushBuffer();
+           let xx = this.curLine.lastChild;
+           xx && FH(this.curLine, !1) && ("BR" == xx.dom.nodeName || !xx.isWidget() || tx.ios && FH(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(VH, 0, 32) || new aH(VH.toDOM(), 0, VH, 32)), this.curLine = this.afterWidget = null
+         }
+       }
+       updateBlockWrappers() {
+         this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
+         for (let xx = this.wrappers.length - 1; xx >= 0; xx--) this.wrappers[xx].to < this.pos && this.wrappers.splice(xx, 1);
+         for (let xx = this.blockWrappers; xx.value && xx.from <= this.pos; xx.next())
+           if (xx.to >= this.pos) {
+             let Ex = new AH(xx.from, xx.to, xx.value, xx.rank),
+               Hx = this.wrappers.length;
+ ... (14 more added lines; see GitHub link above)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8789` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7760) · [Before (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8789)

```diff
-         return nr && (Er = xr(dr, Rr, gr, Xr, Vr, Er)), Er
+         return Ex
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8791-L8793` → after: `L7762-L7764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7762-L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7762-L7764) · [Before (L8791-L8793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8791-L8793)

```diff
- 
-       function AR(rr, Wr, or, mr) {
-         return CR(!1, rr, Wr, !1, or, mr)
+       blockPosCovered() {
+         let xx = this.lastBlock;
+         return null != xx && !xx.breakAfter && (!xx.isWidget() || (160 & xx.flags) > 0)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8795-L8797` → after: `L7766-L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7766-L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7766-L7769) · [Before (L8795-L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8795-L8797)

```diff
- 
-       function fR(rr, Wr, or, mr) {
-         return CR(!1, rr, Wr, !0, or, mr)
+       getBuffer(xx) {
+         let Ex = 2 | (xx < 0 ? 16 : 32),
+           Hx = this.cache.find(RH, void 0, 1);
+         return Hx && (Hx.flags = Ex), Hx || new RH(Ex)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8799-L8801` → after: `L7771-L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7771-L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7771-L7772) · [Before (L8799-L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8799-L8801)

```diff
- 
-       function wR(rr, Wr, or, mr, xr) {
-         return CR(!0, rr, Wr, !1, or, mr, xr)
+       flushBuffer() {
+         !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8803-L8805` → after: `L7774-L7777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7774-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7774-L7777) · [Before (L8803-L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8803-L8805)

```diff
- 
-       function OR(rr, Wr, or, mr, xr) {
-         return CR(!0, rr, Wr, !0, or, mr, xr)
+     }
+     class QH {
+       constructor(xx) {
+         this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = xx.iter()
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8807-L8815` → after: `L7779-L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7779-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7779-L7780) · [Before (L8807-L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8807-L8815)

```diff
- 
-       function kR(rr, Wr, or, mr, xr) {
-         let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : [];
-         return Vr.push({
-           kind: or,
-           pos: rr,
-           end: Wr,
-           hasTrailingNewLine: mr
-         }), Vr
+       skip(xx) {
+         this.textOff + xx <= this.text.length ? this.textOff += xx : (this.skipCount += xx - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8817-L8819` → after: `L7782-L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7782-L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7782-L7820) · [Before (L8817-L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8817-L8819)

```diff
- 
-       function hR(rr, Wr) {
-         return wR(rr, Wr, kR, void 0, void 0)
+       next(xx) {
+         if (this.textOff == this.text.length) {
+           let {
+             value: Ex,
+             lineBreak: Hx,
+             done: Kx
+           } = this.cursor.next(this.skipCount);
+           if (this.skipCount = 0, Kx) throw new Error("Ran out of text content when drawing inline views");
+           this.text = Ex;
+           let rx = this.textOff = Math.min(xx, Ex.length);
+           return Hx ? null : Ex.slice(0, rx)
+         }
+         let Ex = Math.min(this.text.length, this.textOff + xx),
+           Hx = this.text.slice(this.textOff, Ex);
+         return this.textOff = Ex, Hx
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8821-L8823` → after: `L7822-L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7822-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7822-L7832) · [Before (L8821-L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8821-L8823)

```diff
- 
-       function cR(rr, Wr) {
-         return OR(rr, Wr, kR, void 0, void 0)
+       findWidget(xx, Ex, Hx) {
+         let Kx = this.buckets[0];
+         if (Kx.length)
+           for (let rx = 0, vx = 0;; rx++) {
+             if (rx == Kx.length) {
+               if (vx) return null;
+               vx = 1, rx = 0
+             }
+             let Bx = Kx[rx];
+             if (!this.reused.has(Bx) && (0 == vx ? Bx.widget.compare(xx) : Bx.widget.constructor == xx.constructor && xx.updateDOM(Bx.dom, this.view, Bx.widget))) return Kx.splice(rx, 1), rx < this.index[0] && this.index[0]--, Bx.widget == xx && Bx.length == Ex && (497 & Bx.flags … [truncated]
+           }
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8825-L8828` → after: `L7834-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7834-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7834-L7835) · [Before (L8825-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8825-L8828)

```diff
- 
-       function bR(rr) {
-         const Wr = QR.exec(rr);
-         if (Wr) return Wr[0]
+       reuse(xx) {
+         return this.reused.set(xx, 1), xx
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8830-L8832` → after: `L7837-L7839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7837-L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7837-L7839) · [Before (L8830-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8830-L8832)

```diff
- 
-       function GR(rr, Wr) {
-         return NR(rr) || 36 === rr || 95 === rr || rr > 127 && Td(rr, Wr)
+       maybeReuse(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         if (!this.reused.has(xx)) return this.reused.set(xx, Ex), xx.dom
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8834-L8838` → after: `L7841-L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7841-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7841-L7842) · [Before (L8834-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8834-L8838)

```diff
- 
-       function tR(rr, Wr, or) {
-         return UR(rr) || 36 === rr || 1 === or && (45 === rr || 58 === rr) || rr > 127 && function(rr, Wr) {
-           return ud(rr, Wr >= 2 ? Md : Id)
-         }(rr, Wr)
+       clear() {
+         for (let xx = 0; xx < this.buckets.length; xx++) this.buckets[xx].length = this.index[xx] = 0
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8840-L8846` → after: `L7844-L7854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7844-L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7844-L7854) · [Before (L8840-L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8840-L8846)

```diff
- 
-       function eR(rr, Wr, or) {
-         let mr = vR(rr, 0);
-         if (!GR(mr, Wr)) return !1;
-         for (let xr = MR(mr); xr < rr.length; xr += MR(mr))
-           if (!tR(mr = vR(rr, xr), Wr, or)) return !1;
-         return !0
+     }
+     class DH {
+       constructor(xx, Ex, Hx, rx, vx) {
+         this.view = xx, this.mK = rx, this.disallowBlockEffectsFor = vx, this.openWidget = !1, this.openMarks = 0, this.cache = new wH(xx), this.text = new QH(xx.state.doc), this.builder = new bH(this.cache, new jH(xx, xx.contentDOM), Kx.D.iter(Hx)), this.cache.reused.set(Ex, 2), … [truncated]
+           skip: (xx, Ex, Hx) => {
+             if (this.cache.add(xx), xx.isComposite()) return !1
+           },
+           enter: xx => this.cache.add(xx),
+           leave: () => {},
+           break: () => {}
+         }
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8848-L8882` → after: `L7856-L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7856-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7856-L7875) · [Before (L8848-L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8848-L8882)

```diff
- 
-       function IR(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           mr = arguments.length > 4 ? arguments[4] : void 0,
-           xr = arguments.length > 5 ? arguments[5] : void 0;
-         var Vr, Zr, dr, Rr, gr, Xr, nr, Er, Br = arguments.length > 3 ? arguments[3] : void 0,
-           Nr = 0,
-           Ur = 0,
-           zr = 0;
-         Pr(Br, xr, arguments.length > 6 ? arguments[6] : void 0);
-         var Dr = {
-           getTokenFullStart: () => dr,
-           getStartPos: () => dr,
-           getTokenEnd: () => Vr,
-           getTextPos: () => Vr,
-           getToken: () => gr,
- ... (19 more removed lines; see GitHub link above)
+       run(xx, Ex) {
+         let Hx = Ex && this.getCompositionContext(Ex.text);
+         for (let Kx = 0, rx = 0, vx = 0;;) {
+           let Bx = vx < xx.length ? xx[vx++] : null,
+             ox = Bx ? Bx.fromA : this.old.root.length;
+           if (ox > Kx) {
+             let xx = ox - Kx;
+             this.preserve(xx, !vx, !Bx), Kx = ox, rx += xx
+           }
+           if (!Bx) break;
+           Ex && Bx.fromA <= Ex.range.fromA && Bx.toA >= Ex.range.toA ? (this.forward(Bx.fromA, Ex.range.fromA, Ex.range.fromA < Ex.range.toA ? 1 : -1), this.emit(rx, Ex.range.fromB), this.cache.clear(), this.builder.addComposition(Ex, Hx), this.text.skip(Ex.range.toB - Ex.range.f … [truncated]
+         }
+         return this.builder.curLine && this.builder.endLine(), this.builder.root
+       }
+       preserve(xx, Ex, Hx) {
+         let Kx = function(xx) {
+ ... (4 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8886-L8887` → after: `L7897-L7898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7897-L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7897-L7898) · [Before (L8886-L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8886-L8887)

```diff
-           reScanAsteriskEqualsToken: function() {
-             return pm.assert(67 === gr, "'reScanAsteriskEqualsToken' should only be called on a '*='"), Vr = Rr + 1, gr = 64
+           enter: xx => {
+             xx.isLine() ? this.builder.addLineStart(xx.attrs, this.cache.maybeReuse(xx)) : (this.cache.add(xx), xx instanceof GH && Kx.unshift(xx.mark)), this.openWidget = !1
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8889-L8902` → after: `L7900-L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7900-L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7900-L7919) · [Before (L8889-L8902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8889-L8902)

```diff
-           reScanSlashToken: function(Wr) {
-             if (44 === gr || 69 === gr) {
-               const or = Rr + 1;
-               Vr = or;
-               let mr = !1,
-                 dr = !1,
-                 Er = !1;
-               for (;;) {
-                 const rr = lr(Vr);
-                 if (-1 === rr || SR(rr)) {
-                   nr |= 4;
-                   break
-                 }
-                 if (mr) mr = !1;
+           leave: xx => {
+             xx.isLine() ? Kx.length && (Kx.length = rx = 0) : xx instanceof GH && (Kx.shift(), rx = Math.min(rx, Kx.length))
+           },
+           break: () => {
+             this.builder.addBreak(), this.openWidget = !1
+           }
+         }), this.text.skip(xx)
+       }
+       emit(xx, Ex) {
+         let Hx = null,
+           rx = this.builder,
+           vx = 0,
+           Bx = Kx.D.spans(this.mK, xx, Ex, {
+             point: (xx, Ex, Kx, Bx, ox, fx) => {
+               if (Kx instanceof Vx) {
+                 if (this.disallowBlockEffectsFor[fx]) {
+ ... (4 more added lines; see GitHub link above)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8904-L8907` → after: `L7921-L7947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7921-L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7921-L7947) · [Before (L8904-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L8904-L8907)

```diff
-                   if (47 === rr && !Er) break;
-                   91 === rr ? Er = !0 : 92 === rr ? mr = !0 : 93 === rr ? Er = !1 : Er || 40 !== rr || 63 !== lr(Vr + 1) || 60 !== lr(Vr + 2) || 61 === lr(Vr + 3) || 33 === lr(Vr + 3) || (dr = !0)
-                 }
-                 Vr++
+                   let vx = Kx.widget || (Kx.block ? gH.block : gH.inline),
+                     fx = function(xx) {
+                       let Ex = xx.isReplace ? (xx.startSide < 0 ? 64 : 0) | (xx.endSide > 0 ? 128 : 0) : xx.startSide > 0 ? 32 : 16;
+                       xx.block && (Ex |= 256);
+                       return Ex
+                     }(Kx),
+                     cx = this.cache.findWidget(vx, Ex - xx, fx) || aH.of(vx, this.view, Ex - xx, fx);
+                   Kx.block ? (Kx.startSide > 0 && rx.addLineStartIfNotCovered(Hx), rx.addBlockWidget(cx)) : (rx.ensureLine(Hx), rx.addInlineWidget(cx, Bx, ox))
+                 }
+                 Hx = null
+               } else Hx = function(xx, Ex) {
+                 let Hx = Ex.spec.attributes,
+                   Kx = Ex.spec.class;
+                 if (!Hx && !Kx) return xx;
+                 xx || (xx = {
+                   class: "cm-line"
+ ... (11 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9456-L9571` → after: `L7950-L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7950-L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7950-L7966) · [Before (L9456-L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9456-L9571)

```diff
-             return gr
-           },
-           reScanTemplateToken: function(rr) {
-             return Vr = Rr, gr = kr(!rr)
-           },
-           reScanTemplateHeadOrNoSubstitutionTemplate: function() {
-             return Vr = Rr, gr = kr(!0)
-           },
-           scanJsxIdentifier: function() {
-             if (Od(gr)) {
-               for (; Vr < Zr;) {
-                 if (45 === Lr(Vr)) {
-                   Xr += "-", Vr++;
-                   continue
-                 }
-                 const rr = Vr;
- ... (100 more removed lines; see GitHub link above)
+           });
+         rx.addLineStartIfNotCovered(Hx), this.openWidget = Bx > vx, this.openMarks = Bx
+       }
+       forward(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         Ex - xx <= 10 ? this.old.advance(Ex - xx, Hx, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Ex - xx - 10, -1), this.old.advance(5, Hx, this.reuseWalker))
+       }
+       getCompositionContext(xx) {
+         let Ex = [],
+           Hx = null;
+         for (let Kx = xx.parentNode;; Kx = Kx.parentNode) {
+           let xx = hH.get(Kx);
+           if (Kx == this.view.contentDOM) break;
+           xx instanceof GH ? Ex.push(xx) : (null === xx || void 0 === xx ? void 0 : xx.isLine()) ? Hx = xx : xx instanceof YH || ("DIV" != Kx.nodeName || Hx || Kx == this.view.contentDOM ? Hx || Ex.push(GH.of(new qx({
+             tagName: Kx.nodeName.toLowerCase(),
+             attributes: wx(Kx)
+ ... (1 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9573-L9578` → after: `L7968-L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7968-L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7968-L7970) · [Before (L9573-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9573-L9578)

```diff
- 
-         function Qr(rr) {
-           if (mr) {
-             const Wr = Vr;
-             Vr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr, mr(rr, (arguments.length > 2 ? arguments[2] : void 0) || 0, arguments.length > 3 ? arguments[3] : void 0), Vr = Wr
-           }
+         return {
+           line: Hx,
+           marks: Ex
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9581-L9591` → after: `L7975-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L7975-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L7975-L8055) · [Before (L9581-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9581-L9591)

```diff
-         function Fr() {
-           let rr = Vr,
-             Wr = !1,
-             or = !1,
-             mr = "";
-           for (;;) {
-             const xr = Lr(Vr);
-             if (95 !== xr) {
-               if (!ER(xr)) break;
-               Wr = !0, or = !1, Vr++
-             } else nr |= 512, Wr ? (Wr = !1, or = !0, mr += Br.substring(rr, Vr)) : (nr |= 16384, Qr(or ? wd.Multiple_consecutive_numeric_separators_are_not_permitted : wd.Numeric_separators_are_not_allowed_here, Vr, 1)), rr = ++Vr
+     function FH(xx, Ex) {
+       let Hx = xx => {
+         for (let Kx of xx.children)
+           if ((Ex ? Kx.isText() : Kx.length) || Hx(Kx)) return !0;
+         return !1
+       };
+       return Hx(xx)
+     }
+     const XH = {
+       class: "cm-line"
+     };
+ 
+     function qH(xx) {
+       let Ex = hH.get(xx);
+       return Ex && Ex.setDOM(xx.cloneNode()), xx
+     }
+ ... (65 more added lines; see GitHub link above)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9593` → after: `L8057-L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8057-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8057-L8123) · [Before (L9593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9593)

```diff
-           return 95 === Lr(Vr - 1) && (nr |= 16384, Qr(wd.Numeric_separators_are_not_allowed_here, Vr - 1, 1)), mr + Br.substring(rr, Vr)
+         }(this.view, xx.changes, rx) : null;
+         if (this.domChanged = null, this.hasComposition) {
+           let {
+             from: Ex,
+             to: Kx
+           } = this.hasComposition;
+           Hx = new cH(Ex, Kx, xx.changes.mapPos(Ex, -1), xx.changes.mapPos(Kx, 1)).addToSet(Hx.slice())
+         }
+         this.hasComposition = vx ? {
+           from: vx.range.fromB,
+           to: vx.range.toB
+         } : null, (tx.ie || tx.chrome) && !vx && xx && xx.state.doc.lines != xx.startState.doc.lines && (this.forceSelection = !0);
+         let Bx = this.mK,
+           ox = this.blockWrappers;
+         this.updateDeco();
+         let fx = function(xx, Ex, Hx) {
+ ... (51 more added lines; see GitHub link above)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9595-L9605` → after: `L8125-L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8125-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8125-L8196) · [Before (L9595-L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9595-L9605)

```diff
- 
-         function ar() {
-           let rr, Wr, or, mr = Vr;
-           if (48 === Lr(Vr))
-             if (95 === Lr(++Vr)) nr |= 16896, Qr(wd.Numeric_separators_are_not_allowed_here, Vr, 1), Vr--, rr = Fr();
-             else if (Ar()) {
-             if (Xr) {
-               Xr = "" + parseInt(Xr, 8), nr |= 32;
-               const rr = 41 === gr,
-                 Wr = (rr ? "-" : "") + "0o" + (+Xr).toString(8);
-               return rr && mr--, Qr(wd.Octal_literals_are_not_allowed_Use_the_syntax_0, mr, Vr - mr, Wr), 9
+         var cx;
+         let Tx = this.view.observer.selectionRange;
+         !vx && Tx.focusNode && (ex(Bx.node, Bx.offset, Tx.anchorNode, Tx.anchorOffset) && ex(ox.node, ox.offset, Tx.focusNode, Tx.focusOffset) || this.suppressWidgetCursorChange(Tx, fx)) || (this.view.observer.ignore((() => {
+           tx.android && tx.chrome && Ex.contains(Tx.focusNode) && function(xx, Ex) {
+             for (let Hx = xx; Hx && Hx != Ex; Hx = Hx.assignedSlot || Hx.parentNode)
+               if (1 == Hx.nodeType && "false" == Hx.contentEditable) return !0;
+             return !1
+           }(Tx.focusNode, Ex) && (Ex.blur(), Ex.focus({
+             preventScroll: !0
+           }));
+           let xx = Ux(this.view.root);
+           if (xx)
+             if (fx.empty) {
+               if (tx.gecko) {
+                 let xx = (Kx = Bx.node, vx = Bx.offset, 1 != Kx.nodeType ? 0 : (vx && "false" == Kx.childNodes[vx - 1].contentEditable ? 1 : 0) | (vx < Kx.childNodes.length && "false" == Kx.childNodes[vx].contentEditable ? 2 : 0));
+                 if (xx && 3 != xx) {
+ ... (56 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9607-L9616` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8198) · [Before (L9607-L9616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9607-L9616)

```diff
-             rr = "0"
-           } else nr |= 8192, rr = "" + +Xr;
-           else rr = Fr();
-           46 === Lr(Vr) && (Vr++, Wr = Fr());
-           let xr, Zr = Vr;
-           if (69 === Lr(Vr) || 101 === Lr(Vr)) {
-             Vr++, nr |= 16, 43 !== Lr(Vr) && 45 !== Lr(Vr) || Vr++;
-             const rr = Vr,
-               Wr = Fr();
-             Wr ? (or = Br.substring(Zr, rr) + Wr, Zr = Vr) : Qr(wd.Digit_expected)
+             rx = Kx < 0 ? xx : xx.nextSibling
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9618-L9623` → after: `L8200-L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8200-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8200-L8206) · [Before (L9618-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9618-L9623)

```diff
-           if (512 & nr ? (xr = rr, Wr && (xr += "." + Wr), or && (xr += or)) : xr = Br.substring(mr, Zr), 8192 & nr) return Qr(wd.Decimals_with_leading_zeros_are_not_allowed, mr, Zr - mr), Xr = "" + +xr, 9;
-           if (void 0 !== Wr || 16 & nr) return Cr(mr, void 0 === Wr && !!(16 & nr)), Xr = "" + +xr, 9;
-           {
-             Xr = xr;
-             const rr = vr();
-             return Cr(mr), rr
+           if (rx == Hx.dom.firstChild) return Kx;
+           for (; rx && !hH.get(rx);) rx = rx.nextSibling;
+           if (!rx) return Kx + Hx.length;
+           for (let xx = 0, Ex = Kx;; xx++) {
+             let Kx = Hx.children[xx];
+             if (Kx.dom == rx) return Ex;
+             Ex += Kx.length + Kx.breakAfter
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9626-L9658` → after: `L8209-L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8209-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8209-L8228) · [Before (L9626-L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9626-L9658)

```diff
- 
-         function Cr(Wr, or) {
-           if (!GR(pr(Vr), rr)) return;
-           const mr = Vr,
-             {
-               length: xr
-             } = tr();
-           1 === xr && "n" === Br[mr] ? Qr(or ? wd.A_bigint_literal_cannot_use_exponential_notation : wd.A_bigint_literal_must_be_an_integer, Wr, mr - Wr + 1) : (Qr(wd.An_identifier_or_keyword_cannot_immediately_follow_a_numeric_literal, mr, xr), Vr = mr)
-         }
- 
-         function Ar() {
-           const rr = Vr;
-           let Wr = !0;
-           for (; ER(lr(Vr));) zR(Lr(Vr)) || (Wr = !1), Vr++;
-           return Xr = Br.substring(rr, Vr), Wr
-         }
- ... (17 more removed lines; see GitHub link above)
+       }
+       domAtPos(xx, Ex) {
+         let {
+           tile: Hx,
+           offset: Kx
+         } = this.tile.resolveBlock(xx, Ex);
+         return Hx.isWidget() ? Hx.domPosFor(xx, Ex) : Hx.domIn(Kx, Ex)
+       }
+       inlineDOMNearPos(xx, Ex) {
+         let Hx, Kx, rx = -1,
+           vx = !1,
+           Bx = -1,
+           ox = !1;
+         return this.tile.blockTiles(((Ex, fx) => {
+           if (Ex.isWidget()) {
+             if (32 & Ex.flags && fx >= xx) return !0;
+ ... (4 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9660-L9681` → after: `L8230-L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8230-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8230-L8256) · [Before (L9660-L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9660-L9681)

```diff
-           return mr.length < rr && (mr = []), 95 === Lr(Vr - 1) && Qr(wd.Numeric_separators_are_not_allowed_here, Vr - 1, 1), String.fromCharCode(...mr)
-         }
- 
-         function Or() {
-           let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const Wr = Lr(Vr);
-           let or = "",
-             mr = ++Vr;
-           for (;;) {
-             if (Vr >= Zr) {
-               or += Br.substring(mr, Vr), nr |= 4, Qr(wd.Unterminated_string_literal);
-               break
-             }
-             const xr = Lr(Vr);
-             if (xr === Wr) {
-               or += Br.substring(mr, Vr), Vr++;
- ... (6 more removed lines; see GitHub link above)
+         })), Hx || Kx ? (vx && Kx ? Hx = null : ox && Hx && (Kx = null), Hx && Ex < 0 || !Kx ? Hx.domIn(rx, Ex) : Kx.domIn(Bx, Ex)) : this.domAtPos(xx, Ex)
+       }
+       coordsAt(xx, Ex) {
+         let {
+           tile: Hx,
+           offset: Kx
+         } = this.tile.resolveBlock(xx, Ex);
+         return Hx.isWidget() ? Hx.widget instanceof MH ? null : Hx.coordsInWidget(Kx, Ex, !0) : Hx.coordsIn(Kx, Ex)
+       }
+       lineAt(xx, Ex) {
+         let {
+           tile: Hx
+         } = this.tile.resolveBlock(xx, Ex);
+         return Hx.isLine() ? Hx : null
+       }
+       coordsForChar(xx) {
+ ... (11 more added lines; see GitHub link above)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9683-L9696` → after: `L8258-L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8258-L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8258-L8299) · [Before (L9683-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9683-L9696)

```diff
-               Vr++
-             } else or += Br.substring(mr, Vr), or += hr(3), mr = Vr
-           }
-           return or
-         }
- 
-         function kr(rr) {
-           const Wr = 96 === Lr(Vr);
-           let or, mr = ++Vr,
-             xr = "";
-           for (;;) {
-             if (Vr >= Zr) {
-               xr += Br.substring(mr, Vr), nr |= 4, Qr(wd.Unterminated_template_literal), or = Wr ? 15 : 18;
-               break
+               if ((Hx -= Kx.length) < 0) break
+             } else if (Ex.isText() && Hx < Ex.length) {
+               let xx = (0, Kx.ib)(Ex.text, Hx);
+               if (xx == Hx) return null;
+               let rx = KE(Ex.dom, Hx, xx).getClientRects();
+               for (let Ex = 0; Ex < rx.length; Ex++) {
+                 let xx = rx[Ex];
+                 if (Ex == rx.length - 1 || xx.top < xx.bottom && xx.left < xx.right) return xx
+               }
+             } return null
+         }(Ex, Hx)
+       }
+       measureVisibleLineHeights(xx) {
+         let Ex = [],
+           {
+             from: Hx,
+ ... (26 more added lines; see GitHub link above)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9698-L9701` → after: `L8301-L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8301-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8301-L8318) · [Before (L9698-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9698-L9701)

```diff
-             const dr = Lr(Vr);
-             if (96 === dr) {
-               xr += Br.substring(mr, Vr), Vr++, or = Wr ? 15 : 18;
-               break
+           };
+         return cx(this.tile, 0, null), Ex
+       }
+       textDirectionAt(xx) {
+         let {
+           tile: Ex
+         } = this.tile.resolveBlock(xx, 1);
+         return "rtl" == getComputedStyle(Ex.dom).direction ? cE.RTL : cE.LTR
+       }
+       measureTextSize() {
+         let xx = this.tile.blockTiles((xx => {
+           if (xx.isLine() && xx.children.length && xx.length <= 20) {
+             let Ex, Hx = 0;
+             for (let Kx of xx.children) {
+               if (!Kx.isText() || /[^ -~]/.test(Kx.text)) return;
+               let xx = Jx(Kx.dom);
+ ... (2 more added lines; see GitHub link above)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9703-L9705` → after: `L8320-L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8320-L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8320-L8323) · [Before (L9703-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9703-L9705)

```diff
-             if (36 === dr && Vr + 1 < Zr && 123 === Lr(Vr + 1)) {
-               xr += Br.substring(mr, Vr), Vr += 2, or = Wr ? 16 : 17;
-               break
+             if (Hx) return {
+               lineHeight: xx.dom.getBoundingClientRect().height,
+               charWidth: Hx / xx.length,
+               textHeight: Ex
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9709` → after: `L8326-L8336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8326-L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8326-L8336) · [Before (L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9709)

```diff
-           return pm.assert(void 0 !== or), Xr = xr, or
+         }));
+         if (xx) return xx;
+         let Ex, Hx, Kx, rx = document.createElement("div");
+         return rx.className = "cm-line", rx.style.width = "99999px", rx.style.position = "absolute", rx.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
+           this.tile.dom.appendChild(rx);
+           let xx = Jx(rx.firstChild)[0];
+           Ex = rx.getBoundingClientRect().height, Hx = xx && xx.width ? xx.width / 27 : 7, Kx = xx && xx.height ? xx.height : Ex, rx.remove()
+         })), {
+           lineHeight: Ex,
+           charWidth: Hx,
+           textHeight: Kx
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9711-L9782` → after: `L8338-L8352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8338-L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8338-L8352) · [Before (L9711-L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9711-L9782)

```diff
- 
-         function hr(Wr) {
-           const or = Vr;
-           if (++Vr >= Zr) return Qr(wd.Unexpected_end_of_text), "";
-           const mr = Lr(Vr);
-           switch (Vr++, mr) {
-             case 48:
-               if (Vr >= Zr || !ER(Lr(Vr))) return "\0";
-             case 49:
-             case 50:
-             case 51:
-               Vr < Zr && zR(Lr(Vr)) && Vr++;
-             case 52:
-             case 53:
-             case 54:
-             case 55:
- ... (56 more removed lines; see GitHub link above)
+       }
+       computeBlockGapDeco() {
+         let xx = [],
+           Ex = this.view.viewState;
+         for (let Hx = 0, Kx = 0;; Kx++) {
+           let rx = Kx == Ex.viewports.length ? null : Ex.viewports[Kx],
+             vx = rx ? rx.from - 1 : this.view.state.doc.length;
+           if (vx > Hx) {
+             let Kx = (Ex.lineBlockAt(vx).bottom - Ex.lineBlockAt(Hx).top) / this.view.scaleY;
+             xx.push(Xx.replace({
+               widget: new MH(Kx),
+               block: !0,
+               inclusive: !0,
+               isBlockGap: !0
+             }).range(Hx, vx))
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9785-L9792` → after: `L8357-L8374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8357-L8374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8357-L8374) · [Before (L9785-L9792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9785-L9792)

```diff
- 
-         function cr(rr) {
-           const Wr = Vr,
-             or = Vr += 3,
-             mr = fr(1, !1),
-             xr = mr ? parseInt(mr, 16) : -1;
-           let dr = !1;
-           return xr < 0 ? (rr && Qr(wd.Hexadecimal_digit_expected), dr = !0) : xr > 1114111 && (rr && Qr(wd.An_extended_Unicode_escape_value_must_be_between_0x0_and_0x10FFFF_inclusive, or, Vr - or), dr = !0), Vr >= Zr ? (rr && Qr(wd.Unexpected_end_of_text), dr = !0) : 125 === Lr( … [truncated]
+         return Xx.set(xx)
+       }
+       updateDeco() {
+         let xx = 1,
+           Ex = this.view.state.facet(xH).map((Ex => (this.dynamicDecorationMap[xx++] = "function" == typeof Ex) ? Ex(this.view) : Ex)),
+           Hx = !1,
+           rx = this.view.state.facet(HH).map(((xx, Ex) => {
+             let Kx = "function" == typeof xx;
+             return Kx && (Hx = !0), Kx ? xx(this.view) : xx
+           }));
+         for (rx.length && (this.dynamicDecorationMap[xx++] = Hx, Ex.push(Kx.D.join(rx))), this.mK = [this.editContextFormatting, ...Ex, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; xx < this.mK.length;) this.dynamicDecorationMap[xx++] = !1;
+         this.blockWrappers = this.view.state.facet(EH).map((xx => "function" == typeof xx ? xx(this.view) : xx))
+       }
+       scrollIntoView(xx) {
+         var Ex;
+         if (xx.isSnapshot) {
+ ... (2 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9794-L9861` → after: `L8376-L8379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8376-L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8376-L8379) · [Before (L9794-L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9794-L9861)

```diff
- 
-         function br() {
-           if (Vr + 5 < Zr && 117 === Lr(Vr + 1)) {
-             const rr = Vr;
-             Vr += 2;
-             const Wr = function(rr, Wr) {
-               const or = wr(rr, !1, Wr);
-               return or ? parseInt(or, 16) : -1
-             }(4, !1);
-             return Vr = rr, Wr
-           }
-           return -1
-         }
- 
-         function Gr() {
-           if (117 === pr(Vr + 1) && 123 === pr(Vr + 2)) {
- ... (52 more removed lines; see GitHub link above)
+         for (let Tx of this.view.state.facet(ME)) try {
+           if (Tx(this.view, xx.range, xx)) return !0
+         } catch (cx) {
+           LE(this.view.state, cx, "scroll handler")
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9863-L9865` → after: `L8381-L8398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8381-L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8381-L8398) · [Before (L9863-L9865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9863-L9865)

```diff
- 
-         function vr() {
-           if (110 === Lr(Vr)) return Xr += "n", 384 & nr && (Xr = QC(Xr) + "n"), Vr++, 10;
+         let Hx, {
+             range: Kx
+           } = xx,
+           rx = this.coordsAt(Kx.head, null !== (Ex = Kx.assoc) && void 0 !== Ex ? Ex : Kx.empty ? 0 : Kx.head > Kx.anchor ? -1 : 1);
+         if (!rx) return;
+         !Kx.empty && (Hx = this.coordsAt(Kx.anchor, Kx.anchor > Kx.head ? -1 : 1)) && (rx = {
+           left: Math.min(rx.left, Hx.left),
+           top: Math.min(rx.top, Hx.top),
+           right: Math.max(rx.right, Hx.right),
+           bottom: Math.max(rx.bottom, Hx.bottom)
+         });
+         let vx = oH(this.view),
+           Bx = {
+             left: rx.left - vx.left,
+             top: rx.top - vx.top,
+             right: rx.right + vx.right,
+ ... (2 more added lines; see GitHub link above)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9867-L9963` → after: `L8400-L8425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8400-L8425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8400-L8425) · [Before (L9867-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L9867-L9963)

```diff
-             const rr = 128 & nr ? parseInt(Xr.slice(2), 2) : 256 & nr ? parseInt(Xr.slice(2), 8) : +Xr;
-             return Xr = "" + rr, 9
-           }
-         }
- 
-         function Mr() {
-           for (dr = Vr, nr = 0;;) {
-             if (Rr = Vr, Vr >= Zr) return gr = 1;
-             const mr = pr(Vr);
-             if (0 === Vr && 35 === mr && FR(Br, Vr)) {
-               if (Vr = aR(Br, Vr), Wr) continue;
-               return gr = 6
-             }
-             switch (mr) {
-               case 10:
-               case 13:
- ... (81 more removed lines; see GitHub link above)
+             offsetWidth: ox,
+             offsetHeight: fx
+           } = this.view.scrollDOM;
+         if (function(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
+             let fx = xx.ownerDocument,
+               cx = fx.defaultView || window;
+             for (let Tx = xx, px = !1; Tx && !px;)
+               if (1 == Tx.nodeType) {
+                 let xx, hx = Tx == fx.body,
+                   Px = 1,
+                   Zx = 1;
+                 if (hx) xx = zx(cx);
+                 else {
+                   if (/^(fixed|sticky)$/.test(getComputedStyle(Tx).position) && (px = !0), Tx.scrollHeight <= Tx.clientHeight && Tx.scrollWidth <= Tx.clientWidth) {
+                     Tx = Tx.assignedSlot || Tx.parentNode;
+                     continue
+ ... (10 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10053-L10055` → after: `L8428-L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8428-L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8428-L8434) · [Before (L10053-L10055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10053-L10055)

```diff
-                 if (SR(mr)) {
-                   nr |= 1, Vr += MR(mr);
-                   continue
+                 let jx = 0,
+                   Yx = 0;
+                 if ("nearest" == rx) Ex.top < xx.top + Bx ? (Yx = Ex.top - (xx.top + Bx), Hx > 0 && Ex.bottom > xx.bottom + Yx && (Yx = Ex.bottom - xx.bottom + Bx)) : Ex.bottom > xx.bottom - Bx && (Yx = Ex.bottom - xx.bottom + Bx, Hx < 0 && Ex.top - Yx < xx.top && (Yx = Ex.top -  … [truncated]
+                 else {
+                   let Kx = Ex.bottom - Ex.top,
+                     vx = xx.bottom - xx.top;
+                   Yx = ("center" == rx && Kx <= vx ? Ex.top + Kx / 2 - vx / 2 : "start" == rx || "center" == rx && Hx < 0 ? Ex.top - Bx : Ex.bottom - vx + Bx) - xx.top
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10057-L10103` → after: `L8436-L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8436-L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8436-L8469) · [Before (L10057-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10057-L10103)

```diff
-                 const zr = MR(mr);
-                 return Qr(wd.Invalid_character, Vr, zr), Vr += zr, gr = 0
-             }
-           }
-         }
- 
-         function Jr() {
-           switch (zr) {
-             case 0:
-               return !0;
-             case 1:
-               return !1
-           }
-           return 3 !== Ur && 4 !== Ur || 3 !== zr && Hd.test(Br.slice(dr, Vr))
-         }
- 
- ... (31 more removed lines; see GitHub link above)
+                 if ("nearest" == Kx ? Ex.left < xx.left + vx ? (jx = Ex.left - (xx.left + vx), Hx > 0 && Ex.right > xx.right + jx && (jx = Ex.right - xx.right + vx)) : Ex.right > xx.right - vx && (jx = Ex.right - xx.right + vx, Hx < 0 && Ex.left < xx.left + jx && (jx = Ex.left -  … [truncated]
+                   if (hx) cx.scrollBy(jx, Yx);
+                   else {
+                     let xx = 0,
+                       Hx = 0;
+                     if (Yx) {
+                       let xx = Tx.scrollTop;
+                       Tx.scrollTop += Yx / Zx, Hx = (Tx.scrollTop - xx) * Zx
+                     }
+                     if (jx) {
+                       let Ex = Tx.scrollLeft;
+                       Tx.scrollLeft += jx / Px, xx = (Tx.scrollLeft - Ex) * Px
+                     }
+                     Ex = {
+                       left: Ex.left - xx,
+                       top: Ex.top - Hx,
+ ... (18 more added lines; see GitHub link above)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10231-L10247` → after: `L8473-L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8473-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8473-L8475) · [Before (L10231-L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10231-L10247)

```diff
- 
-       function vR(rr, Wr) {
-         return rr.codePointAt(Wr)
-       }
- 
-       function MR(rr) {
-         return rr >= 65536 ? 2 : -1 === rr ? 0 : 1
-       }
-       var JR = String.fromCodePoint ? rr => String.fromCodePoint(rr) : function(rr) {
-         if (pm.assert(0 <= rr && rr <= 1114111), rr <= 65535) return String.fromCharCode(rr);
-         const Wr = Math.floor((rr - 65536) / 1024) + 55296,
-           or = (rr - 65536) % 1024 + 56320;
-         return String.fromCharCode(Wr, or)
-       };
- 
-       function qR(rr) {
- ... (1 more removed lines; see GitHub link above)
+       lineHasWidget(xx) {
+         let Ex = xx => xx.isWidget() || xx.children.some(Ex);
+         return Ex(this.tile.resolveBlock(xx, 1).tile)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10249-L10266` → after: `L8477-L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8477-L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8477-L8478) · [Before (L10249-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10249-L10266)

```diff
-       var HR = new Map(Object.entries({
-           General_Category: "General_Category",
-           gc: "General_Category",
-           Script: "Script",
-           sc: "Script",
-           Script_Extensions: "Script_Extensions",
-           scx: "Script_Extensions"
-         })),
-         uR = new Set(["ASCII", "ASCII_Hex_Digit", "AHex", "Alphabetic", "Alpha", "Any", "Assigned", "Bidi_Control", "Bidi_C", "Bidi_Mirrored", "Bidi_M", "Case_Ignorable", "CI", "Cased", "Changes_When_Casefolded", "CWCF", "Changes_When_Casemapped", "CWCM", "Changes_When_Lowercased … [truncated]
-         TR = new Set(["Basic_Emoji", "Emoji_Keycap_Sequence", "RGI_Emoji_Modifier_Sequence", "RGI_Emoji_Flag_Sequence", "RGI_Emoji_Tag_Sequence", "RGI_Emoji_ZWJ_Sequence", "RGI_Emoji"]),
-         YR = {
-           General_Category: new Set(["C", "Other", "Cc", "Control", "cntrl", "Cf", "Format", "Cn", "Unassigned", "Co", "Private_Use", "Cs", "Surrogate", "L", "Letter", "LC", "Cased_Letter", "Ll", "Lowercase_Letter", "Lm", "Modifier_Letter", "Lo", "Other_Letter", "Lt", "Titlecase_ … [truncated]
-           Script: new Set(["Adlm", "Adlam", "Aghb", "Caucasian_Albanian", "Ahom", "Arab", "Arabic", "Armi", "Imperial_Aramaic", "Armn", "Armenian", "Avst", "Avestan", "Bali", "Balinese", "Bamu", "Bamum", "Bass", "Bassa_Vah", "Batk", "Batak", "Beng", "Bengali", "Bhks", "Bhaiksuki" … [truncated]
-           Script_Extensions: void 0
-         };
- 
- ... (2 more removed lines; see GitHub link above)
+       destroy() {
+         lH(this.tile)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10269-L10270` → after: `L8482-L8486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8482-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8482-L8486) · [Before (L10269-L10270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10269-L10270)

```diff
-       function yR(rr) {
-         return mW(rr, ZF, XF)
+     function lH(xx, Ex) {
+       let Hx = null === Ex || void 0 === Ex ? void 0 : Ex.get(xx);
+       if (1 != Hx) {
+         null == Hx && xx.destroy();
+         for (let Hx of xx.children) lH(Hx, Ex)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10272-L10285` → after: `L8488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8488) · [Before (L10272-L10285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10272-L10285)

```diff
-       YR.Script_Extensions = YR.Script;
-       var iR = new Map([
-         [99, "lib.esnext.full.d.ts"],
-         [11, "lib.es2024.full.d.ts"],
-         [10, "lib.es2023.full.d.ts"],
-         [9, "lib.es2022.full.d.ts"],
-         [8, "lib.es2021.full.d.ts"],
-         [7, "lib.es2020.full.d.ts"],
-         [6, "lib.es2019.full.d.ts"],
-         [5, "lib.es2018.full.d.ts"],
-         [4, "lib.es2017.full.d.ts"],
-         [3, "lib.es2016.full.d.ts"],
-         [2, "lib.es6.d.ts"]
-       ]);
+     }
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10287-L10303` → after: `L8490-L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8490-L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8490-L8501) · [Before (L10287-L10303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10287-L10303)

```diff
-       function PR(rr) {
-         const Wr = lF(rr);
-         switch (Wr) {
-           case 99:
-           case 11:
-           case 10:
-           case 9:
-           case 8:
-           case 7:
-           case 6:
-           case 5:
-           case 4:
-           case 3:
-           case 2:
-             return iR.get(Wr);
-           default:
- ... (1 more removed lines; see GitHub link above)
+     function yH(xx, Ex) {
+       let Hx = xx.observer.selectionRange;
+       if (!Hx.focusNode) return null;
+       let Kx = BE(Hx.focusNode, Hx.focusOffset),
+         rx = oE(Hx.focusNode, Hx.focusOffset),
+         vx = Kx || rx;
+       if (rx && Kx && rx.node != Kx.node) {
+         let Ex = hH.get(rx.node);
+         if (!Ex || Ex.isText() && Ex.text != rx.node.nodeValue) vx = rx;
+         else if (xx.docView.lastCompositionAfterCursor) {
+           let xx = hH.get(Kx.node);
+           !xx || xx.isText() && xx.text != Kx.node.nodeValue || (vx = rx)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10306-L10308` → after: `L8504-L8509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8504-L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8504-L8509) · [Before (L10306-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10306-L10308)

```diff
- 
-       function jR(rr) {
-         return rr.start + rr.length
+       if (xx.docView.lastCompositionAfterCursor = vx != Kx, !vx) return null;
+       let Bx = Ex - vx.offset;
+       return {
+         from: Bx,
+         to: Bx + vx.node.nodeValue.length,
+         node: vx.node
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10310-L10312` → after: `L8511-L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8511-L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8511-L8514) · [Before (L10310-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10310-L10312)

```diff
- 
-       function rg(rr) {
-         return 0 === rr.length
+     }
+     let UH = class {
+       constructor() {
+         this.changes = []
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10314-L10316` → after: `L8516-L8517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8516-L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8516-L8517) · [Before (L10314-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10314-L10316)

```diff
- 
-       function Wg(rr, Wr) {
-         return Wr >= rr.start && Wr < jR(rr)
+       compareRange(xx, Ex) {
+         lx(xx, Ex, this.changes)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10318-L10320` → after: `L8519-L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8519-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8519-L8520) · [Before (L10318-L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10318-L10320)

```diff
- 
-       function og(rr, Wr) {
-         return Wr >= rr.pos && Wr <= rr.end
+       comparePoint(xx, Ex) {
+         lx(xx, Ex, this.changes)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10322-L10324` → after: `L8522-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8522-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8522-L8523) · [Before (L10322-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10322-L10324)

```diff
- 
-       function mg(rr, Wr) {
-         return Wr.start >= rr.start && jR(Wr) <= jR(rr)
+       boundChange(xx) {
+         lx(xx, xx, this.changes)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10326-L10328` → after: `L8525-L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8525-L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8525-L8528) · [Before (L10326-L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10326-L10328)

```diff
- 
-       function xg(rr, Wr) {
-         return Wr.pos >= rr.start && Wr.end <= jR(rr)
+     };
+     class kH {
+       constructor() {
+         this.changes = []
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10330-L10332` → after: `L8530-L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8530-L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8530-L8531) · [Before (L10330-L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10330-L10332)

```diff
- 
-       function Vg(rr, Wr) {
-         return Wr.start >= rr.pos && jR(Wr) <= rr.end
+       compareRange(xx, Ex) {
+         lx(xx, Ex, this.changes)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10334-L10336` → after: `L8533-L8535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8533-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8533-L8535) · [Before (L10334-L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10334-L10336)

```diff
- 
-       function Zg(rr, Wr) {
-         return void 0 !== dg(rr, Wr)
+       comparePoint() {}
+       boundChange(xx) {
+         lx(xx, xx, this.changes)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10338-L10341` → after: `L8537-L8540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8537-L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8537-L8540) · [Before (L10338-L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10338-L10341)

```diff
- 
-       function dg(rr, Wr) {
-         const or = Eg(rr, Wr);
-         return or && 0 === or.length ? void 0 : or
+     }
+     class MH extends Dx {
+       constructor(xx) {
+         super(), this.height = xx
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10343-L10345` → after: `L8542-L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8542-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8542-L8544) · [Before (L10343-L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10343-L10345)

```diff
- 
-       function Rg(rr, Wr) {
-         return Xg(rr.start, rr.length, Wr.start, Wr.length)
+       toDOM() {
+         let xx = document.createElement("div");
+         return xx.className = "cm-gap", this.updateDOM(xx), xx
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10347-L10349` → after: `L8546-L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8546-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8546-L8547) · [Before (L10347-L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10347-L10349)

```diff
- 
-       function gg(rr, Wr, or) {
-         return Xg(rr.start, rr.length, Wr, or)
+       eq(xx) {
+         return xx.height == this.height
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10351-L10353` → after: `L8549-L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8549-L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8549-L8550) · [Before (L10351-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10351-L10353)

```diff
- 
-       function Xg(rr, Wr, or, mr) {
-         return or <= rr + Wr && or + mr >= rr
+       updateDOM(xx) {
+         return xx.style.height = this.height + "px", !0
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10355-L10357` → after: `L8552-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8552-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8552-L8553) · [Before (L10355-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10355-L10357)

```diff
- 
-       function ng(rr, Wr) {
-         return Wr <= jR(rr) && Wr >= rr.start
+       get editable() {
+         return !0
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10359-L10361` → after: `L8555-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8555-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8555-L8556) · [Before (L10359-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10359-L10361)

```diff
- 
-       function Sg(rr, Wr) {
-         return gg(Wr, rr.pos, rr.end - rr.pos)
+       get estimatedHeight() {
+         return this.height
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10363-L10367` → after: `L8558-L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8558-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8558-L8559) · [Before (L10363-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10363-L10367)

```diff
- 
-       function Eg(rr, Wr) {
-         const or = Math.max(rr.start, Wr.start),
-           mr = Math.min(jR(rr), jR(Wr));
-         return or <= mr ? Ug(or, mr) : void 0
+       ignoreEvent() {
+         return !1
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10370-L10378` → after: `L8563-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8563-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8563-L8571) · [Before (L10370-L10378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10370-L10378)

```diff
-       function Bg(rr) {
-         rr = rr.filter((rr => rr.length > 0)).sort(((rr, Wr) => rr.start !== Wr.start ? rr.start - Wr.start : rr.length - Wr.length));
-         const Wr = [];
-         let or = 0;
-         for (; or < rr.length;) {
-           let mr = rr[or],
-             xr = or + 1;
-           for (; xr < rr.length && Rg(mr, rr[xr]);) {
-             mr = Ug(Math.min(mr.start, rr[xr].start), Math.max(jR(mr), jR(rr[xr]))), xr++
+     function JH(xx, Ex, Hx) {
+       let Kx = xx.lineBlockAt(Ex);
+       if (Array.isArray(Kx.type)) {
+         let xx;
+         for (let rx of Kx.type) {
+           if (rx.from > Ex) break;
+           if (!(rx.to < Ex)) {
+             if (rx.from < Ex && rx.to > Ex) return rx;
+             xx && (rx.type != Fx.Text || xx.type == rx.type && !(Hx < 0 ? rx.from < Ex : rx.to > Ex)) || (xx = rx)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10382` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8574) · [Before (L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10382)

```diff
-         return Wr
+         return xx || Kx
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10385-L10390` → after: `L8579-L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8579-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8579-L8588) · [Before (L10385-L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10385-L10390)

```diff
-       function Ng(rr, Wr) {
-         if (rr < 0) throw new Error("start < 0");
-         if (Wr < 0) throw new Error("length < 0");
-         return {
-           start: rr,
-           length: Wr
+     function eH(xx, Ex, Hx, Kx) {
+       let rx = xx.state.doc.lineAt(Ex.head),
+         vx = xx.bidiSpans(rx),
+         Bx = xx.textDirectionAt(rx.from);
+       for (let ox = Ex, fx = null;;) {
+         let Ex = nE(rx, vx, Bx, ox, Hx),
+           cx = QE;
+         if (!Ex) {
+           if (rx.number == (Hx ? xx.state.doc.lines : 1)) return ox;
+           cx = "\n", rx = xx.state.doc.line(rx.number + (Hx ? 1 : -1)), vx = xx.bidiSpans(rx), Ex = xx.visualLineSide(rx, !Hx)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10392-L10410` → after: `L8590-L8594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8590-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8590-L8594) · [Before (L10392-L10410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10392-L10410)

```diff
-       }
- 
-       function Ug(rr, Wr) {
-         return Ng(rr, Wr - rr)
-       }
- 
-       function zg(rr) {
-         return Ng(rr.span.start, rr.newLength)
-       }
- 
-       function Dg(rr) {
-         return rg(rr.span) && 0 === rr.newLength
-       }
- 
-       function pg(rr, Wr) {
-         if (Wr < 0) throw new Error("newLength < 0");
- ... (3 more removed lines; see GitHub link above)
+         if (fx) {
+           if (!fx(cx)) return ox
+         } else {
+           if (!Kx) return Ex;
+           fx = Kx(cx)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10413` → after: `L8598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8598) · [Before (L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10413)

```diff
-       var Kg = pg(Ng(0, 0), 0);
+     }
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10415-L10430` → after: `L8600-L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8600-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8600-L8624) · [Before (L10415-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10415-L10430)

```diff
-       function Lg(rr) {
-         if (0 === rr.length) return Kg;
-         if (1 === rr.length) return rr[0];
-         const Wr = rr[0];
-         let or = Wr.span.start,
-           mr = jR(Wr.span),
-           xr = or + Wr.newLength;
-         for (let Vr = 1; Vr < rr.length; Vr++) {
-           const Wr = rr[Vr],
-             Zr = or,
-             dr = mr,
-             Rr = xr,
-             gr = Wr.span.start,
-             Xr = jR(Wr.span),
-             nr = gr + Wr.newLength;
-           or = Math.min(Zr, gr), mr = Math.max(dr, dr + (Xr - Rr)), xr = Math.max(nr, nr + (Rr - Xr))
+     function mH(xx, Ex, Hx) {
+       for (;;) {
+         let Kx = 0;
+         for (let rx of xx) rx.between(Ex - 1, Ex + 1, ((xx, rx, vx) => {
+           if (Ex > xx && Ex < rx) {
+             let vx = Kx || Hx || (Ex - xx < rx - Ex ? -1 : 1);
+             Ex = vx < 0 ? xx : rx, Kx = vx
+           }
+         }));
+         if (!Kx) return Ex
+       }
+     }
+ 
+     function LH(xx, Ex) {
+       let Hx = null;
+       for (let rx = 0; rx < Ex.Ph.length; rx++) {
+ ... (9 more added lines; see GitHub link above)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10432-L10438` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8626) · [Before (L10432-L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10432-L10438)

```diff
-         return pg(Ug(or, mr), xr - or)
-       }
- 
-       function lg(rr) {
-         if (rr && 169 === rr.kind)
-           for (let Wr = rr; Wr; Wr = Wr.parent)
-             if (cn(Wr) || Jn(Wr) || 265 === Wr.kind) return Wr
+         Bx && (Hx || (Hx = Ex.Ph.slice()), Hx[rx] = Bx)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10441-L10446` → after: `L8631-L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8631-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8631-L8637) · [Before (L10441-L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10441-L10446)

```diff
-       function Qg(rr, Wr) {
-         return HO(rr) && aL(rr, 31) && 177 === Wr.kind
-       }
- 
-       function Fg(rr) {
-         return !!WS(rr) && pr(rr.elements, ag)
+     function OH(xx, Ex, Hx) {
+       let rx = mH(xx.state.facet(KH).map((Ex => Ex(xx))), Hx.from, Ex.head > Hx.from ? -1 : 1);
+       return rx == Hx.from ? Hx : Kx.o.cursor(rx, rx < Hx.from ? 1 : -1)
+     }
+     class WH {
+       constructor(xx, Ex) {
+         this.pos = xx, this.assoc = Ex
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10449-L10450` → after: `L8641-L8674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8641-L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8641-L8674) · [Before (L10449-L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10449-L10450)

```diff
-       function ag(rr) {
-         return !!mh(rr) || Fg(rr.name)
+     function iH(xx, Ex, Hx, rx) {
+       let vx, Bx = xx.contentDOM.getBoundingClientRect(),
+         ox = Bx.top + xx.viewState.paddingTop,
+         {
+           x: fx,
+           y: cx
+         } = Ex,
+         Tx = cx - ox;
+       for (;;) {
+         if (Tx < 0) return new WH(0, 1);
+         if (Tx > xx.viewState.docHeight) return new WH(xx.state.doc.length, -1);
+         if (vx = xx.elementAtHeight(Tx), null == rx) break;
+         if (vx.type == Fx.Text) {
+           if (rx < 0 ? vx.to < xx.viewport.from : vx.from > xx.viewport.to) break;
+           let Ex = xx.docView.coordsAt(rx < 0 ? vx.from : vx.to, rx > 0 ? -1 : 1);
+           if (Ex && (rx < 0 ? Ex.top <= Tx + ox : Ex.bottom >= Tx + ox)) break
+ ... (18 more added lines; see GitHub link above)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10452-L10456` → after: `L8676-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8676-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8676-L8682) · [Before (L10452-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10452-L10456)

```diff
- 
-       function Cg(rr) {
-         let Wr = rr.parent;
-         for (; kk(Wr.parent);) Wr = Wr.parent.parent;
-         return Wr.parent
+       if (vx.type != Fx.Text) return Tx < (vx.top + vx.bottom) / 2 ? new WH(vx.from, 1) : new WH(vx.to, -1);
+       let px = xx.docView.lineAt(vx.from, 2);
+       return px && px.length == vx.length || (px = xx.docView.lineAt(vx.from, -2)), new zH(xx, fx, cx, xx.textDirectionAt(vx.from)).scanTile(px, vx.from)
+     }
+     class zH {
+       constructor(xx, Ex, Hx, Kx) {
+         this.view = xx, this.x = Ex, this.y = Hx, this.baseDir = Kx, this.line = null, this.spans = null
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10458-L10462` → after: `L8684-L8685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8684-L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8684-L8685) · [Before (L10458-L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10458-L10462)

```diff
- 
-       function Ag(rr, Wr) {
-         kk(rr) && (rr = Cg(rr));
-         let or = Wr(rr);
-         return 261 === rr.kind && (rr = rr.parent), rr && 262 === rr.kind && (or |= Wr(rr), rr = rr.parent), rr && 244 === rr.kind && (or |= Wr(rr)), or
+       bidiSpansAt(xx) {
+         return (!this.line || this.line.from > xx || this.line.to < xx) && (this.line = this.view.state.doc.lineAt(xx), this.spans = this.view.bidiSpans(this.line)), this
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10464-L10466` → after: `L8687-L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8687-L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8687-L8692) · [Before (L10464-L10466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10464-L10466)

```diff
- 
-       function fg(rr) {
-         return Ag(rr, eL)
+       baseDirAt(xx, Ex) {
+         let {
+           line: Hx,
+           spans: Kx
+         } = this.bidiSpansAt(xx);
+         return Kx[GE.find(Kx, xx - Hx.from, -1, Ex)].level == this.baseDir
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10468-L10470` → after: `L8694-L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8694-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8694-L8699) · [Before (L10468-L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10468-L10470)

```diff
- 
-       function wg(rr) {
-         return Ag(rr, IL)
+       dirAt(xx, Ex) {
+         let {
+           line: Hx,
+           spans: Kx
+         } = this.bidiSpansAt(xx);
+         return Kx[GE.find(Kx, xx - Hx.from, -1, Ex)].dir
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10472-L10474` → after: `L8701-L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8701-L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8701-L8706) · [Before (L10472-L10474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10472-L10474)

```diff
- 
-       function Og(rr) {
-         return Ag(rr, kg)
+       bidiIn(xx, Ex) {
+         let {
+           spans: Hx,
+           line: Kx
+         } = this.bidiSpansAt(xx);
+         return Hx.length > 1 || Hx.length && (Hx[0].level != this.baseDir || Hx[0].to + Kx.from < Ex)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10476-L10478` → after: `L8708-L8757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8708-L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8708-L8757) · [Before (L10476-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10476-L10478)

```diff
- 
-       function kg(rr) {
-         return rr.flags
+       scan(xx, Ex) {
+         let Hx, Kx, rx, vx = 0,
+           Bx = xx.length - 1,
+           ox = new Set,
+           fx = this.bidiIn(xx[0], xx[Bx]),
+           cx = -1,
+           Tx = 1e9;
+         xx: for (; vx < Bx;) {
+           let px = Bx - vx,
+             hx = vx + Bx >> 1;
+           Ex: if (ox.has(hx)) {
+             let xx = vx + Math.floor(Math.random() * px);
+             for (let Ex = 0; Ex < px; Ex++) {
+               if (!ox.has(xx)) {
+                 hx = xx;
+                 break Ex
+ ... (34 more added lines; see GitHub link above)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10480-L10501` → after: `L8759-L8810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8759-L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8759-L8810) · [Before (L10480-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10480-L10501)

```diff
-       var hg = ["cs", "de", "es", "fr", "it", "ja", "ko", "pl", "pt-br", "ru", "tr", "zh-cn", "zh-tw"];
- 
-       function cg(rr, Wr, or) {
-         const mr = rr.toLowerCase(),
-           xr = /^([a-z]+)(?:[_-]([a-z]+))?$/.exec(mr);
-         if (!xr) return void(or && or.push(WF(wd.Locale_must_be_of_the_form_language_or_language_territory_For_example_0_or_1, "en", "ja-jp")));
-         const Vr = xr[1],
-           Zr = xr[2];
- 
-         function dr(rr, or, mr) {
-           let xr = rd(uZ(xd(Wr.getExecutingFilePath())), rr);
-           if (or && (xr = xr + "-" + or), xr = Wr.resolvePath(rd(xr, "diagnosticMessages.generated.json")), !Wr.fileExists(xr)) return !1;
-           let Vr = "";
-           try {
-             Vr = Wr.readFile(xr)
-           } catch {
- ... (6 more removed lines; see GitHub link above)
+       scanText(xx, Ex) {
+         let Hx = [];
+         for (let vx = 0; vx < xx.length; vx = (0, Kx.ib)(xx.text, vx)) Hx.push(Ex + vx);
+         Hx.push(Ex + xx.length);
+         let rx = this.scan(Hx, (Kx => {
+           let rx = Hx[Kx] - Ex,
+             vx = Hx[Kx + 1] - Ex;
+           return KE(xx.dom, rx, vx).getClientRects()
+         }));
+         return rx.after ? new WH(Hx[rx.i + 1], -1) : new WH(Hx[rx.i], 1)
+       }
+       scanTile(xx, Ex) {
+         if (!xx.length) return new WH(Ex, 1);
+         if (1 == xx.children.length) {
+           let Hx = xx.children[0];
+           if (Hx.isText()) return this.scanText(Hx, Ex);
+ ... (36 more added lines; see GitHub link above)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10503` → after: `L8812-L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8812-L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8812-L8813) · [Before (L10503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10503)

```diff
-           return !0
+           let Bx = hH.get(vx);
+           (rx && Bx ? rx.breakAfter : (rx ? rx.breakAfter : Lx(Kx)) || Lx(vx) && ("BR" != Kx.nodeName || (null === rx || void 0 === rx ? void 0 : rx.isWidget())) && this.text.length > xx) && !xK(vx, Ex) && this.lineBreak(), Kx = vx
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10505-L10511` → after: `L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8815) · [Before (L10505-L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10505-L10511)

```diff
-         Fr(hg, mr) && !dr(Vr, Zr, or) && dr(Vr, void 0, or), Io(rr)
-       }
- 
-       function bg(rr, Wr) {
-         if (rr)
-           for (; void 0 !== rr.original;) rr = rr.original;
-         return rr && Wr ? Wr(rr) ? rr : void 0 : rr
+         return this.findPointBefore(Hx, Ex), this
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10513-L10519` → after: `L8817-L8826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8817-L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8817-L8826) · [Before (L10513-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10513-L10519)

```diff
- 
-       function Gg(rr, Wr) {
-         for (; rr;) {
-           const or = Wr(rr);
-           if ("quit" === or) return;
-           if (or) return rr;
-           rr = rr.parent
+       readTextNode(xx) {
+         let Ex = xx.nodeValue;
+         for (let Hx of this.points) Hx.node == xx && (Hx.pos = this.text.length + Math.min(Hx.offset, Ex.length));
+         for (let Hx = 0, Kx = this.lineSeparator ? null : /\r\n?|\n/g;;) {
+           let rx, vx = -1,
+             Bx = 1;
+           if (this.lineSeparator ? (vx = Ex.indexOf(this.lineSeparator, Hx), Bx = this.lineSeparator.length) : (rx = Kx.exec(Ex)) && (vx = rx.index, Bx = rx[0].length), this.append(Ex.slice(Hx, vx < 0 ? Ex.length : vx)), vx < 0) break;
+           if (this.lineBreak(), Bx > 1)
+             for (let Ex of this.points) Ex.node == xx && Ex.pos > this.text.length && (Ex.pos -= Bx - 1);
+           Hx = vx + Bx
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10522-L10524` → after: `L8829-L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8829-L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8829-L8835) · [Before (L10522-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10522-L10524)

```diff
- 
-       function tg(rr) {
-         return 0 === (16 & rr.flags)
+       readNode(xx) {
+         let Ex = hH.get(xx),
+           Hx = Ex && Ex.overrideDOMText;
+         if (null != Hx) {
+           this.findPointInside(xx, Hx.length);
+           for (let xx = Hx.iter(); !xx.next().done;) xx.lineBreak ? this.lineBreak() : this.append(xx.value)
+         } else 3 == xx.nodeType ? this.readTextNode(xx) : "BR" == xx.nodeName ? xx.nextSibling && this.lineBreak() : 1 == xx.nodeType && this.readRange(xx.firstChild, null)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10526-L10532` → after: `L8837-L8838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8837-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8837-L8838) · [Before (L10526-L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10526-L10532)

```diff
- 
-       function eg(rr, Wr) {
-         if (void 0 === rr || tg(rr)) return rr;
-         for (rr = rr.original; rr;) {
-           if (tg(rr)) return !Wr || Wr(rr) ? rr : void 0;
-           rr = rr.original
-         }
+       findPointBefore(xx, Ex) {
+         for (let Hx of this.points) Hx.node == xx && xx.childNodes[Hx.offset] == Ex && (Hx.pos = this.text.length)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10534-L10536` → after: `L8840-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8840-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8840-L8841) · [Before (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10534-L10536)

```diff
- 
-       function Ig(rr) {
-         return rr.length >= 2 && 95 === rr.charCodeAt(0) && 95 === rr.charCodeAt(1) ? "_" + rr : rr
+       findPointInside(xx, Ex) {
+         for (let Hx of this.points)(3 == xx.nodeType ? Hx.node == xx : xx.contains(Hx.node)) && (Hx.pos = this.text.length + (sH(xx, Hx.node, Hx.offset) ? Ex : 0))
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10539-L10541` → after: `L8845-L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8845-L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8845-L8849) · [Before (L10539-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10539-L10541)

```diff
-       function vg(rr) {
-         const Wr = rr;
-         return Wr.length >= 3 && 95 === Wr.charCodeAt(0) && 95 === Wr.charCodeAt(1) && 95 === Wr.charCodeAt(2) ? Wr.substr(1) : Wr
+     function sH(xx, Ex, Hx) {
+       for (;;) {
+         if (!Ex || Hx < Wx(Ex)) return !1;
+         if (Ex == xx) return !0;
+         Hx = mx(Ex) + 1, Ex = Ex.parentNode
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10544-L10545` → after: `L8853-L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8853-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8853-L8858) · [Before (L10544-L10545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10544-L10545)

```diff
-       function Mg(rr) {
-         return vg(rr.escapedText)
+     function xK(xx, Ex) {
+       let Hx;
+       for (; xx != Ex && xx; xx = xx.nextSibling) {
+         let Ex = hH.get(xx);
+         if (!(null === Ex || void 0 === Ex ? void 0 : Ex.isWidget())) return !1;
+         Ex && (Hx || (Hx = [])).push(Ex)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10547-L10550` → after: `L8860-L8918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8860-L8918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8860-L8918) · [Before (L10547-L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10547-L10550)

```diff
- 
-       function Jg(rr) {
-         const Wr = Pd(rr.escapedText);
-         return Wr ? Zo(Wr, zp) : void 0
+       if (Hx)
+         for (let Kx of Hx) {
+           let xx = Kx.overrideDOMText;
+           if (null === xx || void 0 === xx ? void 0 : xx.length) return !1
+         }
+       return !0
+     }
+     class EK {
+       constructor(xx, Ex) {
+         this.node = xx, this.offset = Ex, this.pos = -1
+       }
+     }
+     class HK {
+       constructor(xx, Ex, Hx, rx) {
+         this.typeOver = rx, this.bounds = null, this.text = "", this.domChanged = Ex > -1;
+         let {
+ ... (43 more added lines; see GitHub link above)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10553-L10554` → after: `L8922-L9122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8922-L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L8922-L9122) · [Before (L10553-L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10553-L10554)

```diff
-       function qg(rr) {
-         return rr.valueDeclaration && Fn(rr.valueDeclaration) ? Mg(rr.valueDeclaration.name) : vg(rr.escapedName)
+     function KK(xx, Ex, Hx, Kx) {
+       if (xx.isComposite()) {
+         let rx = -1,
+           vx = -1,
+           Bx = -1,
+           ox = -1;
+         for (let fx = 0, cx = Kx, Tx = Kx; fx < xx.children.length; fx++) {
+           let Kx = xx.children[fx],
+             px = cx + Kx.length;
+           if (cx < Ex && px > Hx) return KK(Kx, Ex, Hx, cx);
+           if (px >= Ex && -1 == rx && (rx = fx, vx = cx), cx > Hx && Kx.dom.parentNode == xx.dom) {
+             Bx = fx, ox = Tx;
+             break
+           }
+           Tx = px, cx = px + Kx.breakAfter
+         }
+ ... (185 more added lines; see GitHub link above)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10556-L10558` → after: `L9124-L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9124-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9124-L9125) · [Before (L10556-L10558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10556-L10558)

```diff
- 
-       function Hg(rr) {
-         const Wr = rr.parent.parent;
+       runHandlers(xx, Ex) {
+         let Hx = this.handlers[xx];
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10560-L10578` → after: `L9127-L9133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9127-L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9127-L9133) · [Before (L10560-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10560-L10578)

```diff
-           if (HS(Wr)) return ug(Wr);
-           switch (Wr.kind) {
-             case 244:
-               if (Wr.declarationList && Wr.declarationList.declarations[0]) return ug(Wr.declarationList.declarations[0]);
-               break;
-             case 245:
-               let rr = Wr.expression;
-               switch (227 === rr.kind && 64 === rr.operatorToken.kind && (rr = rr.left), rr.kind) {
-                 case 212:
-                   return rr.name;
-                 case 213:
-                   const Wr = rr.argumentExpression;
-                   if (aO(Wr)) return Wr
-               }
-               break;
-             case 218:
- ... (3 more removed lines; see GitHub link above)
+           for (let xx of Hx.observers) xx(this.view, Ex);
+           for (let xx of Hx.handlers) {
+             if (Ex.defaultPrevented) break;
+             if (xx(this.view, Ex)) {
+               Ex.preventDefault();
+               break
+             }
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10582-L10585` → after: `L9137-L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9137-L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9137-L9149) · [Before (L10582-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10582-L10585)

```diff
- 
-       function ug(rr) {
-         const Wr = ig(rr);
-         return Wr && aO(Wr) ? Wr : void 0
+       ensureHandlers(xx) {
+         let Ex = TK(xx),
+           Hx = this.handlers,
+           Kx = this.view.contentDOM;
+         for (let rx in Ex)
+           if ("scroll" != rx) {
+             let xx = !Ex[rx].handlers.length,
+               vx = Hx[rx];
+             vx && xx != !vx.handlers.length && (Kx.removeEventListener(rx, this.handleEvent), vx = null), vx || Kx.addEventListener(rx, this.handleEvent, {
+               passive: xx
+             })
+           } for (let rx in Hx) "scroll" == rx || Ex[rx] || Kx.removeEventListener(rx, this.handleEvent);
+         this.handlers = Ex
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10587-L10589` → after: `L9151-L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9151-L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9151-L9155) · [Before (L10587-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10587-L10589)

```diff
- 
-       function Tg(rr, Wr) {
-         return !(!sg(rr) || !aO(rr.name) || Mg(rr.name) !== Mg(Wr)) || !(!Nh(rr) || !Yr(rr.declarationList.declarations, (rr => Tg(rr, Wr))))
+       keydown(xx) {
+         if (this.lastKeyCode = xx.keyCode, this.lastKeyTime = Date.now(), 9 == xx.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
+         if (this.tabFocusMode > 0 && 27 != xx.keyCode && PK.indexOf(xx.keyCode) < 0 && (this.tabFocusMode = -1), tx.android && tx.chrome && !xx.synthetic && (13 == xx.keyCode || 8 == xx.keyCode)) return this.view.observer.delayAndroidKey(xx.key, xx.keyCode), !0;
+         let Ex;
+         return !tx.ios || xx.synthetic || xx.altKey || xx.metaKey || xx.shiftKey || !((Ex = pK.find((Ex => Ex.keyCode == xx.keyCode))) && !xx.ctrlKey || hK.indexOf(xx.key) > -1 && xx.ctrlKey) ? (229 != xx.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Ex  … [truncated]
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10591-L10593` → after: `L9157-L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9157-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9157-L9159) · [Before (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10591-L10593)

```diff
- 
-       function Yg(rr) {
-         return rr.name || Hg(rr)
+       flushIOSKey(xx) {
+         let Ex = this.pendingIOSKey;
+         return !!Ex && (!("Enter" == Ex.key && xx && xx.from < xx.to && /^\S+$/.test(xx.insert.toString())) && (this.pendingIOSKey = void 0, rE(this.view.contentDOM, Ex.key, Ex.keyCode, Ex instanceof KeyboardEvent ? Ex : void 0)))
```
