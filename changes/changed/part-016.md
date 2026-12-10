# Changed — Bundle Modifications Report (Part 016 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `16 / 76` (**326** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 21. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L164` → after: `L461-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L461-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L461-L465) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L164)

```diff
-       return null !== (pt = Wt(tt)) && void 0 !== pt ? pt : mt
+       const mr = Wr.indexOf(null !== (or = rr.failedUpN) && void 0 !== or ? or : -1);
+       return mr >= 0 && oW(rr.failedUpAt) ? {
+         step: mr,
+         untilMs: performance.now() + gr.d.stepUp.failWaitsMs[0]
+       } : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L166` → after: `L467-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L467-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L467-L470) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L166)

```diff
-     let Et = null;
+     let SW = null,
+       EW = !1,
+       BW = "";
+     const NW = new Set;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L169-L176` → after: `L473-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L473-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L473-L509) · [Before (L169-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L169-L176)

```diff
-       if (null === Et) {
-         const tt = [],
-           pt = new kt.n(Rt);
-         let ht = 0;
-         for (; !pt.done;) ht += (0, kt.w)(pt.next()), tt.push(ht);
-         Et = Object.freeze(tt)
-       }
-       return Et
+       for (const rr of NW) rr()
+     }
+ 
+     function zW() {
+       return EW ? null : (wW(), null === SW ? (null !== mW || null !== (0, Vr.peekGpuVendor)() ? xW() : VW(1)) ? RW() : null : xW() ? SW.currentStep() : null)
+     }
+ 
+     function DW() {
+       const rr = zW();
+       if (null === rr) return null;
+       const Wr = ur(),
+         or = Wr[Math.min(rr, Wr.length - 1)];
+       return or === pW() ? null : or
+     }
+ 
+     function pW() {
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L180` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L513-L515) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L180)

```diff
-       return ut(tt)
+       return NW.add(rr), () => {
+         NW.delete(rr)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L183` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L518) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L183)

```diff
-     function tp(tt, pt) {
+     function aW(rr, Wr, or) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L185` → after: `L520-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L520-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L520-L531) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L185)

```diff
-       return 0 !== ((null !== (ht = Pt(tt)) && void 0 !== ht ? ht : 0) & pt)
+       if (null !== SW || EW || (0, tr.m)()) return;
+       const Vr = (0, Gr.c)(rr, Wr, or);
+       null !== Vr && ((0, tr.o)(Vr.vendor), "" !== Vr.renderer && (0, mr.v)(Vr.vendor, Vr.renderer)), BW = `${rr}:${(null===Vr||void 0===Vr?void 0:Vr.renderer)||(null===Vr||void 0===Vr?void 0:Vr.vendor)||""}`, (null === (xr = ir()) || void 0 === xr ? void 0 : xr.gpu) !== BW && (S … [truncated]
+         gpu: BW
+       }), ZW = null), fW(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var rr;
+           null === (rr = SW) || void 0 === rr || rr.hidden()
+         } catch (Wr) {
+           eW(), console.error("The quality steps stopped", Wr)
+         }
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L188-L189` → after: `L536-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L536-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L536-L607) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L188-L189)

```diff
-     function pp(tt) {
-       return tp(tt, kt.b.OnlyInSearch)
+     function fW() {
+       var rr;
+       const Wr = null !== (rr = ir()) && void 0 !== rr ? rr : {
+           gpu: BW
+         },
+         or = ur();
+       CW = Hr();
+       const mr = RW();
+       AW = or[0] === (0, Rr.o)(CW)[0] && null === (0, nr.k)(), SW = new br({
+           changed: UW,
+           pn: () => {
+             OW({
+               heldN: void 0
+             })
+           },
+           held: rr => {
+ ... (56 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L192-L193` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L610-L611) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L192-L193)

```diff
-     function hp(tt) {
-       return tp(tt, kt.b.OnlyInCategory)
+     function wW() {
+       null !== SW && Hr() !== CW && (ZW = null, fW())
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L197` → after: `L615-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L615-L619) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L197)

```diff
-       return tp(tt, kt.b.DevOnly)
+       Sr.g.setItem(yr(), {
+         ...ir(),
+         ...rr,
+         gpu: BW
+       })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L200-L201` → after: `L626-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L626-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L626-L627) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L200-L201)

```diff
-     function Rp(tt) {
-       return !tp(tt, kt.b.HiddenByDefault) && void 0
+     function GW() {
+       kW++
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L204-L207` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L630-L632) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L204-L207)

```diff
-     function Ap(tt, pt, ht, Lt) {
-       var Rt;
-       const At = null !== (Rt = Pt(tt)) && void 0 !== Rt ? Rt : 0;
-       return 0 !== (At & kt.b.DisabledInPublicLobbies) && pt || 0 !== (At & kt.b.DisabledInProduction) && !0 || !ht || !Lt && 0 !== (At & kt.b.DevOnly)
+     function tW(rr, Wr, or) {
+       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       wW(), null !== SW && (rr - cW >= 1e3 && (bW = kW - hW > gr.d.sceneChange.meshesPerSecond, hW = kW, cW = rr), Ir.b.isHeld() || er.c.isHeld() ? SW.paused(rr) : SW.frame(rr, Wr, or && !document.hidden && xW(), bW || mr > 0 || (0, Zr.p)()))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L212-L221` → after: `L636-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L636-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L636-L643) · [Before (L212-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L212-L221)

```diff
-       if (null === bp) {
-         const tt = bt.split(kt.m),
-           pt = new Map,
-           ht = new kt.n(At);
-         let Lt = 0,
-           Rt = 0;
-         for (; !ht.done;) {
-           Lt += (0, kt.w)(ht.next());
-           const At = ht.next();
-           pt.set(Lt, Object.freeze(tt.slice(Rt, Rt + At))), Rt += At
+       if (!EW) {
+         EW = !0, null !== SW && (SW = null, AW && OW({
+           noGain: void 0
+         }));
+         try {
+           UW()
+         } catch (rr) {
+           console.error("The quality steps' resize to the player's n failed", rr)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L225` → after: `L646-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L646-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/251.js#L646-L682) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/251.js#L225)

```diff
-       return bp
+     }
+ 
+     function IW() {
+       var rr;
+       null === (rr = SW) || void 0 === rr || rr.resized(performance.now())
+     }
+   },
+   37302: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr
+     });
+     var mr = or(103),
+       xr = or(765);
+ 
+     function Vr(rr, Wr, or) {
+       if ("webgpu" === rr) return or ? ((0, mr.seedGpuVendor)(or), {
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L46` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L4) · [Before (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L4-L46)

```diff
-   43776: (tt, pt, ht) => {
-     var Lt = {
-       "./breach-zero-uncaught.webp": 43782,
-       "./breach-zero.webp": 43787,
-       "./brood-father-uncaught.webp": 43796,
-       "./brood-father.webp": 43804,
-       "./carousel-uncaught.webp": 43808,
-       "./carousel.webp": 43816,
-       "./deadlock-uncaught.webp": 43825,
-       "./deadlock.webp": 43830,
-       "./doom-warlord-uncaught.webp": 43833,
-       "./doom-warlord.webp": 43838,
-       "./frost-revenant-uncaught.webp": 43844,
-       "./frost-revenant.webp": 43851,
-       "./hollow-choir-uncaught.webp": 43858,
-       "./hollow-choir.webp": 43862,
- ... (27 more removed lines; see GitHub link above)
+   37380: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L48` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L6) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L48)

```diff
-       c: () => bt
+       b: () => Vr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L50-L52` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L8-L9) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L50-L52)

```diff
-     var Lt = ht(1330),
-       Rt = ht.n(Lt),
-       At = ht(1504);
+     var mr = or(6273),
+       xr = or(6278);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L56-L57` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L13-L18) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L56-L57)

```diff
-         owned: pt,
-         total: ht
+         children: Wr,
+         showing: or,
+         globallyUniqueKey: Vr,
+         alwaysMountChildren: Zr = !1,
+         doGameplayStartStopOnShow: dr = !0,
+         keepsMovement: Rr = !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L59-L68` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L20) · [Before (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L59-L68)

```diff
-       return ht <= 1 ? null : (0, At.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: ht
-         }, ((tt, ht) => (0, At.jsx)("span", {
-           className: Rt()("TierPip", {
-             Filled: ht < pt
-           })
-         }, ht)))
-       })
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L71-L73` → after: `L23-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L23-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L23-L37) · [Before (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L71-L73)

```diff
-   43773: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       default: () => Th
+   37595: (rr, Wr, or) => {
+     or.d(Wr, {
+       A: () => Lr,
+       E: () => Sr,
+       G: () => ar,
+       e: () => Dr,
+       h: () => zr,
+       k: () => Nr,
+       o: () => Ur,
+       p: () => Rr,
+       q: () => gr,
+       r: () => Xr,
+       u: () => nr,
+       x: () => pr,
+       z: () => Kr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L75-L99` → after: `L39-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L39-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L39-L68) · [Before (L75-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L75-L99)

```diff
-     var Lt = ht(64);
-     var Rt = ht(22),
-       At = ht(2504),
-       bt = ht(26),
-       Ut = ht(3981),
-       Gt = ht(1330),
-       et = ht.n(Gt),
-       kt = ht(1760),
-       mt = ht(1418),
-       Tt = ht(6434),
-       Ot = ht(1780),
-       rt = ht(1762),
-       ft = ht(2509),
-       Kt = ht(1646),
-       it = ht(2353),
-       qt = ht(2444),
- ... (9 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(4571),
+       Vr = or(4074),
+       Zr = or(25),
+       dr = or(5974);
+     const Rr = 8,
+       gr = "InGameHeaderContainer",
+       Xr = "TopRightElements",
+       nr = "TopRightAlerts";
+ 
+     function Sr(rr) {
+       const [Wr] = (0, xr.e)(), [or, Vr] = (0, mr.useState)(!1);
+       return (0, mr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const Wr = document.querySelector(`.${gr}`),
+           or = document.querySelector(`.${Xr}`),
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L101-L103` → after: `L70-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L70-L75) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L101-L103)

```diff
-     var Dt = ht(1504);
-     const Mt = "containmentBreach",
-       Ct = "Gold Coin";
+     const Er = `.InGameUi .${gr}`,
+       Br = [Er, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       Nr = `.InGameUi .${Xr}`,
+       Ur = `${Nr} .${dr.c}`,
+       zr = "cornerPushed",
+       Dr = 1e3;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L105-L151` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L77-L80) · [Before (L105-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L105-L151)

```diff
-     function jt(tt) {
-       let {
-         open: pt,
-         onDismiss: ht,
-         title: Lt,
-         className: Rt,
-         decor: At,
-         headerExtra: bt,
-         status: Ut,
-         statusRefused: Gt = !1,
-         children: kt
-       } = tt;
-       const mt = `${Rt}Title`;
-       return (0, Dt.jsx)(Tt.b, {
-         show: pt,
-         close: ht,
- ... (31 more removed lines; see GitHub link above)
+     function pr(rr, Wr, or) {
+       for (const mr of or) Wr.includes(mr) || rr.observe(mr);
+       for (const mr of Wr) or.includes(mr) || rr.unobserve(mr);
+       return or
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L154-L161` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L83-L84) · [Before (L154-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L154-L161)

```diff
-     function lt(tt) {
-       let {
-         itemName: pt
-       } = tt;
-       return (0, Dt.jsx)(ft.e, {
-         itemName: pt,
-         amount: 0
-       })
+     function Kr(rr, Wr) {
+       return lr(rr).some((rr => Qr(rr, Wr)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L164-L180` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L87-L91) · [Before (L164-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L164-L180)

```diff
-     function Xt(tt) {
-       let {
-         anomalyId: pt,
-         caught: ht
-       } = tt;
-       const Rt = (0, Lt.useRef)(null);
-       return (0, Ot.c)(Rt, !ht), (0, Dt.jsx)("span", {
-         ref: Rt,
-         className: et()("BoardMugshot", {
-           Uncaught: !ht
-         }),
-         children: (0, Dt.jsx)("img", {
-           src: Bt(pt, ht),
-           alt: "",
-           draggable: !1
-         })
- ... (1 more removed lines; see GitHub link above)
+     function Lr(rr, Wr) {
+       return lr(rr).some((rr => {
+         var or;
+         return rr.getBoundingClientRect().bottom > Wr.top && 0 !== (null === (or = rr.closest(`.${dr.h}-exit`)) || void 0 === or ? void 0 : or.getBoundingClientRect().height) && Qr(rr, Wr)
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L184-L211` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L95) · [Before (L184-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L184-L211)

```diff
-       let {
-         itemName: pt,
-         amount: ht,
-         held: Lt,
-         inTile: Rt = !1
-       } = tt;
-       return (0, Dt.jsx)(Kt.d, {
-         delayShow: 200,
-         hoverOnly: Rt,
-         placement: "top",
-         tooltipClassName: "BoardChipTooltipBox",
-         tooltipInner: (0, Dt.jsx)(Wt, {
-           itemName: pt,
-           amount: ht,
-           held: Lt
-         }),
- ... (12 more removed lines; see GitHub link above)
+       return Array.from(rr.querySelectorAll(`:scope > .${dr.h} .NotificationToast`))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L215-L288` → after: `L98-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L98-L101) · [Before (L215-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L215-L288)

```diff
-     function Wt(tt) {
-       var pt;
-       let {
-         itemName: ht,
-         amount: Lt,
-         held: Rt
-       } = tt;
-       const {
-         t: At
-       } = (0, mt.A)(), bt = (0, qt.h)("itemInfo", (tt => tt[ht])), {
-         lore: Ut,
-         droppedBy: Gt
-       } = function(tt) {
-         if ("string" !== typeof tt) return {
-           lore: tt,
-           droppedBy: null
- ... (58 more removed lines; see GitHub link above)
+     function Qr(rr, Wr) {
+       const or = rr.getBoundingClientRect(),
+         mr = new DOMMatrixReadOnly(getComputedStyle(rr).transform).m41;
+       return or.width > 0 && Wr.left < or.right - mr + Rr && Wr.right > or.left - mr - Rr
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L292-L318` → after: `L110-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L110-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L110-L129) · [Before (L292-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L292-L318)

```diff
-       let {
-         icon: pt,
-         name: ht,
-         selected: Lt,
-         locked: Rt,
-         className: At,
-         buttonRef: bt,
-         onSelect: Ut,
-         children: Gt
-       } = tt;
-       return (0, Dt.jsxs)("button", {
-         ref: bt,
-         type: "button",
-         className: et()("BoardTile", At, {
-           Selected: Lt,
-           Locked: Rt
- ... (11 more removed lines; see GitHub link above)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
+         or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [dr, gr] = (0, mr.useState)(Fr), Xr = (0, mr.useRef)(null);
+       return (0, mr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const mr = new ResizeObserver((() => {
+           lr()
+         }));
+         mr.observe(rr), Wr && Wr !== rr && mr.observe(Wr);
+         let dr = [],
+           Sr = null;
+ 
+         function zr(rr, Wr, or) {
+           gr((mr => mr.top === rr && mr.bottom === Wr && mr.belowToasts === or ? mr : {
+             top: rr,
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L320-L341` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L131-L135) · [Before (L320-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L320-L341)

```diff
-     function Pt(tt) {
-       let {
-         icon: pt,
-         name: ht,
-         children: Lt
-       } = tt;
-       return (0, Dt.jsxs)("header", {
-         className: "BoardDetailHeader",
-         children: [(0, Dt.jsx)("span", {
-           className: "BoardDetailIcon",
-           children: pt
-         }), (0, Dt.jsxs)("div", {
-           className: "BoardDetailHeading",
-           children: [(0, Dt.jsx)("h3", {
-             children: ht
-           }), (0, Dt.jsx)("span", {
- ... (6 more removed lines; see GitHub link above)
+         function Lr(rr) {
+           var or, mr;
+           const xr = null !== (or = null === Wr || void 0 === Wr || null === (mr = Wr.offsetParent) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : 0;
+           return Math.ceil(rr + Rr / 2) - Math.round(xr)
+         }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L343-L361` → after: `L137-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L137-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L137-L160) · [Before (L343-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L343-L361)

```diff
-     function gt(tt) {
-       let {
-         coins: pt,
-         children: ht
-       } = tt;
-       return (0, Dt.jsxs)("div", {
-         className: "BoardWallet",
-         children: [(0, Dt.jsx)(st, {
-           itemName: Ct,
-           amount: pt
-         }), ht]
-       })
-     }
-     var Ft = ht(42763);
-     const nt = "containmentCodexView";
-     class vt extends Ft.d {
- ... (3 more removed lines; see GitHub link above)
+         function lr() {
+           var Wr;
+           const Vr = rr.getBoundingClientRect(),
+             Zr = Math.ceil(Vr.bottom),
+             gr = function() {
+               var rr, Wr;
+               const or = Br.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
+               Sr = xr ? document.querySelector(Ur) : null;
+               const Vr = null === (rr = Sr) || void 0 === rr ? void 0 : rr.closest(Nr),
+                 Zr = null === (Wr = Sr) || void 0 === Wr ? void 0 : Wr.closest(`.${nr}`);
+               return dr = pr(mr, dr, Sr && Vr && Zr ? [...or, Sr, Vr, Zr] : or), or
+             }(),
+             Xr = function(rr) {
+               if (!Sr) return null;
+               const Wr = Sr.getBoundingClientRect();
+               return Wr.height <= 0 ? null : Kr(Sr, rr) ? Lr(Wr.bottom) : null
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L363-L371` → after: `L162-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L162-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L162-L167) · [Before (L363-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L363-L371)

```diff
-       }
-       dm(tt) {
-         this.entries = tt.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           entries: this.entries,
-           selectedId: this.selectedId
+         Xr.current = lr;
+         const Qr = setInterval(lr, Dr);
+         lr(), window.addEventListener("resize", lr);
+         const Fr = (0, Zr.m)(Vr.c, lr);
+         return () => {
+           Xr.current = null, mr.disconnect(), clearInterval(Qr), window.removeEventListener("resize", lr), Fr()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L373-L573` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L169-L172) · [Before (L373-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L373-L573)

```diff
-       }
-     }
-     const Zt = {
-         codexAnyDifficulty: `${Mt}:codexNeedsAny`,
-         codexNormalOnly: `${Mt}:codexNeedsNormal`,
-         codexHardOnly: `${Mt}:codexNeedsHard`
-       },
-       yt = {
-         codexContained: "Contained",
-         codexEncountered: "Sighted",
-         codexUnidentified: "Unknown"
-       },
-       Nt = {
-         codexContained: `${Mt}:codexContainedBadge`,
-         codexEncountered: `${Mt}:codexEncounteredBadge`,
-         codexUnidentified: `${Mt}:codexUnidentifiedBadge`
- ... (185 more removed lines; see GitHub link above)
+       }), [rr, Wr, or, xr]), (0, mr.useLayoutEffect)((() => {
+         var rr;
+         null === (rr = Xr.current) || void 0 === rr || rr.call(Xr)
+       }), [dr.top, dr.belowToasts]), dr
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L575-L576` → after: `L174-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L174-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L174-L181) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L575-L576)

```diff
- 
-     function Jt(tt) {
+   },
+   64293: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Vr
+     });
+     var mr = or(68),
+       xr = or(1425);
+     const Vr = (0, mr.memo)((function(rr) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L580-L596` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L185-L187) · [Before (L580-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L580-L596)

```diff
-       const ht = (0, kt.i)(nt, pt.getSnapshot()),
-         {
-           t: Lt
-         } = (0, mt.A)();
-       if (0 === ht.entries.length) return null;
-       const Rt = ht.entries.find((tt => tt.codexEntryId === ht.selectedId)),
-         At = ht.entries.filter((tt => "codexContained" === tt.codexEntryState)).length,
-         bt = ht.entries.map((tt => tt.codexEntryId)).sort().indexOf(Rt.codexEntryId) + 1;
-       return (0, Dt.jsxs)(jt, {
-         open: ht.open,
-         onDismiss: pt.dismiss,
-         title: Lt(`${Mt}:codexTitle`),
-         className: "ContainmentCodexPanel",
-         headerExtra: (0, Dt.jsx)(Et, {
-           contained: At,
-           total: ht.entries.length
- ... (1 more removed lines; see GitHub link above)
+       return (0, xr.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: Wr.bindElement,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L598-L606` → after: `L189-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L189-L194) · [Before (L598-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L598-L606)

```diff
-           className: "BoardTiles",
-           children: ht.entries.map((tt => (0, Dt.jsx)(ct, {
-             entry: tt,
-             selected: tt === Rt,
-             onSelect: pt.select
-           }, tt.codexEntryId)))
-         }), (0, Dt.jsx)(St, {
-           entry: Rt,
-           fileNumber: bt
+           className: "DamageFeedbackLow",
+           children: (0, xr.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
+         }), (0, xr.jsx)("div", {
+           className: "DamageFeedbackArcs"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L609-L624` → after: `L197-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L197-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L197-L232) · [Before (L609-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L609-L624)

```diff
-     }
-     var tp = ht(432),
-       pp = ht(37479);
-     class hp extends Ft.d {
-       constructor(tt, pt, ht, Lt, Rt, At) {
-         super(tt, pt, ht), this.requests = Lt, this.toRequest = Rt, this.predict = At, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = tt => {
-           this.selectedId = tt, this.emit()
-         }, this.act = (tt, pt) => {
-           if (!this.open || null === this.board || !this.requests.send(this.toRequest(tt, pt), this.rollBack)) return;
-           const ht = this.predict(this.board, tt, pt);
-           null !== ht && (this.board = ht.board, this.notice = ht.notice, this.emit())
-         }, this.rollBack = () => {
-           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
-         }, this.unsubscribeRequests = Lt.subscribe((() => {
-           this.emit()
-         }))
+     }))
+   },
+   64287: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Rr
+     });
+     var mr = or(3958),
+       xr = or(25);
+     const Vr = "DamageFeedbackArcsShown",
+       Zr = .45,
+       dr = .2;
+     class Rr {
+       constructor(rr, Wr) {
+         let {
+           arcs: or = !0,
+           edgeGlow: mr = !0,
+ ... (20 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L627-L633` → after: `L235-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L235-L239) · [Before (L627-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L627-L633)

```diff
-         const pt = this.messageOpens(tt);
-         if (pt && this.open) return this.board === this.confirmed && (this.board = tt), this.confirmed = tt, void this.emit();
-         this.board = tt, this.confirmed = tt;
-         const ht = this.requests.settle();
-         if (pt) return this.notice = null, this.selectedId = this.openingSelection(tt), void this.show();
-         const Lt = this.messageNotice(tt);
-         (null !== Lt || ht) && (this.notice = Lt), this.emit()
+         rr !== this.enabled && (this.enabled = rr, this.showCustomDamage(), rr || this.clearHits(), this.showRoot())
+       }
+       frame(rr) {
+         this.syncHealth(), this.cameraHeading = rr;
+         for (const Wr of this.arcs) this.drawArcAngle(Wr)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L636` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L242) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L636)

```diff
-         this.unsubscribeRequests(), super.dispose()
+         xr.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Vr)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L638-L639` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L244-L245) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L638-L639)

```diff
-       onClosed() {
-         this.notice = null
+       showCustomDamage() {
+         document.body.classList.toggle(Vr, this.enabled && this.parts.arcs)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L641-L664` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L247-L248) · [Before (L641-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L641-L664)

```diff
-     }
- 
-     function Lp(tt, pt) {
-       return tt.loadoutCoins >= pt.loadoutCostCoins && pt.loadoutCostParts.every((pt => function(tt, pt) {
-         return Rp(tt, pt).loadoutHeldPartAmount
-       }(tt, pt.loadoutPartCurrency) >= pt.loadoutPartAmount))
-     }
- 
-     function Rp(tt, pt) {
-       return tt.loadoutHeldParts.find((tt => tt.loadoutHeldPartCurrency === pt))
-     }
- 
-     function Ap(tt, pt) {
-       return tt.loadoutSlots.find((tt => tt.loadoutSlotKind === pt))
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       showRoot() {
+         this.root && (this.root.style.display = this.enabled ? "" : "none")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L666-L681` → after: `L250-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L250-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L250-L272) · [Before (L666-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L666-L681)

```diff
-       const Lt = tt.loadoutPerks.find((tt => tt.loadoutPerkId === ht));
-       return Lt ? function(tt, pt, ht) {
-         const Lt = pt.loadoutPerkOwned,
-           Rt = pt.loadoutPerkEquipped,
-           At = pt.loadoutPerkName,
-           bt = bp(tt);
-         if ("loadoutUnlock" === ht) {
-           if (Lt || !Lp(tt, pt.loadoutPerkCost)) return null;
-           const ht = {
-             ...pt,
-             loadoutPerkOwned: !0,
-             loadoutPerkEquipped: !bt
-           };
-           return {
-             board: mp(Tp(tt, pt.loadoutPerkCost), ht),
-             notice: Op(bt ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", At)
+       syncHealth() {
+         var rr;
+         const Wr = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
+           or = null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.watchingId) && void 0 !== rr ? rr : null;
+         or !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, this.clearHits()), this.readWatching = or);
+         const xr = (0, mr.e)(Wr, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
+           Vr = (0, mr.e)(Wr, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
+           Zr = (0, mr.e)(Wr, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
+         if (Object.is(xr, this.readHealth) && Object.is(Vr, this.readShield) && Object.is(Zr, this.readMaxHealth)) return;
+         if (this.readHealth = xr, this.readShield = Vr, this.readMaxHealth = Zr, null === xr || void 0 === xr || !Zr) return this.lastHealthPool = null, this.maxHealth = null, this.nx = 1, this.dead = !1, void this.drawLow();
+         const dr = xr + (null !== Vr && void 0 !== Vr ? Vr : 0);
+         if (null !== this.lastHealthPool && dr < this.lastHealthPool) {
+           const rr = performance.now(),
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L684-L742` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L275) · [Before (L684-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L684-L742)

```diff
-         if ("loadoutUpgrade" === ht || !Lt || "loadoutEquip" === ht === Rt || !Rt && bt) return null;
-         return {
-           board: mp(tt, {
-             ...pt,
-             loadoutPerkEquipped: !Rt
-           }),
-           notice: Op(Rt ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", At)
-         }
-       }(tt, Lt, pt) : null
-     }
- 
-     function Gp(tt, pt, ht, Lt) {
-       const Rt = ht.loadoutOptionOwnedTier,
-         At = ht.loadoutOptionName;
-       if ("loadoutEquip" === Lt) return 0 === Rt ? null : {
-         board: kp(tt, pt, ht.loadoutOptionId, null),
- ... (43 more removed lines; see GitHub link above)
+         this.dead = xr <= 0, this.dead && this.clearHits(), this.lastHealthPool = dr, this.maxHealth = Zr, this.nx = xr > 0 ? xr / Zr : 1, this.drawLow()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L744-L749` → after: `L277-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L277-L280) · [Before (L744-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L744-L749)

```diff
-     }
- 
-     function mp(tt, pt) {
-       return {
-         ...tt,
-         loadoutPerks: tt.loadoutPerks.map((tt => tt.loadoutPerkId === pt.loadoutPerkId ? pt : tt))
+       onHurt(rr, Wr) {
+         if (this.syncHealth(), this.dead || !this.enabled) return;
+         const or = Math.min(1, this.takeDamageFrac(Wr) / .3);
+         null !== rr && this.parts.arcs && this.showArc(rr, or), this.parts.edgeGlow && this.flashEdge(null === rr ? null : rr - this.cameraHeading, .4 + .6 * or)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L751-L785` → after: `L282-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L282-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L282-L312) · [Before (L751-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L751-L785)

```diff
-     }
- 
-     function Tp(tt, pt) {
-       return {
-         ...tt,
-         loadoutCoins: tt.loadoutCoins - pt.loadoutCostCoins,
-         loadoutHeldParts: tt.loadoutHeldParts.map((tt => {
-           const ht = pt.loadoutCostParts.find((pt => pt.loadoutPartCurrency === tt.loadoutHeldPartCurrency));
-           return ht ? {
-             ...tt,
-             loadoutHeldPartAmount: tt.loadoutHeldPartAmount - ht.loadoutPartAmount
-           } : tt
-         }))
-       }
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+       takeDamageFrac(rr) {
+         if (void 0 !== rr && this.maxHealth) return rr / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
+         const {
+           frac: Wr
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, Wr
+       }
+       drawLow() {
+         if (!this.lowLayer || !this.parts.lowHealthShade) return;
+         const rr = Xr((Zr - this.nx) / .25),
+           Wr = Xr((dr - this.nx) / .15000000000000002),
+           or = this.nx < Zr;
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L787-L804` → after: `L314-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L314-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L314-L345) · [Before (L787-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L787-L804)

```diff
-       }
-       messageOpens(tt) {
-         return tt.loadoutMessageOpens
-       }
-       messageNotice(tt) {
-         return tt.loadoutNotice
-       }
-       openingSelection(tt) {
-         return Kp(tt, this.slot)
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           loadout: this.board,
-           slot: this.slot,
-           selectedId: this.selectedId,
- ... (2 more removed lines; see GitHub link above)
+         xr.direction = rr, this.drawArcAngle(xr);
+         const Vr = xr.fade ? Number(getComputedStyle(xr.element).opacity) : 0;
+         null === (or = xr.fade) || void 0 === or || or.cancel(), null === (mr = xr.pop) || void 0 === mr || mr.cancel(), xr.element.style.opacity = "1";
+         const Zr = xr.element.animate([{
+           opacity: Vr
+         }, {
+           opacity: 1
+         }], 144);
+         xr.fade = Zr, xr.pop = xr.element.animate([{
+           scale: 1.1 + (1.16 - 1.1) * Wr
+         }, {
+           scale: 1
+         }], {
+           duration: 160,
+           easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
+         });
+ ... (16 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L807-L853` → after: `L348-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L348-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L348-L366) · [Before (L807-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L807-L853)

```diff
-     }
- 
-     function Kp(tt, pt) {
-       if ("loadoutPerks" === pt) {
-         var ht;
-         const pt = tt.loadoutPerks;
-         return (null !== (ht = pt.find((tt => tt.loadoutPerkEquipped))) && void 0 !== ht ? ht : pt[0]).loadoutPerkId
-       }
-       return Ap(tt, pt).loadoutSlotEquippedId
-     }
-     const ip = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
-     var qp = ht(41020),
-       op = ht(1490);
-     const Ip = {
-         loadoutPrimary: `${Mt}:loadoutSlotPrimary`,
-         loadoutSecondary: `${Mt}:loadoutSlotSecondary`,
- ... (31 more removed lines; see GitHub link above)
+       drawArcAngle(rr) {
+         const Wr = rr.direction - this.cameraHeading;
+         (null === rr.drawnAngle || Math.abs(Wr - rr.drawnAngle) > .005) && (rr.drawnAngle = Wr, rr.element.style.rotate = `${Wr}rad`)
+       }
+       flashEdge(rr, Wr) {
+         var or, mr, xr;
+         if (!this.root) return;
+         let Vr = this.flashes.find((Wr => null === Wr.angle || null === rr ? Wr.angle === rr : gr(Wr.angle, rr) < .5));
+         if (!Vr) {
+           const Wr = document.createElement("div");
+           Wr.className = "DamageFeedbackFlash";
+           const or = Wr.appendChild(document.createElement("div"));
+           or.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Wr, this.arcLayer), Vr = {
+             element: Wr,
+             glow: or,
+             angle: rr,
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L855-L896` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L368-L370) · [Before (L855-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L855-L896)

```diff
-       }
-       const Lt = Ap(tt, pt.loadoutTargetSection),
-         Rt = Lt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === ht));
-       return {
-         name: Rt.loadoutOptionName,
-         owned: Rt.loadoutOptionOwnedTier > 0,
-         equipped: Lt.loadoutSlotEquippedId === ht
-       }
-     }
- 
-     function Mp(tt, pt, ht, Lt) {
-       const [Rt, At] = tt(`${Mt}:${pt}`, {
-         [ht]: "\x01"
-       }).split("\x01");
-       return (0, Dt.jsxs)(Dt.Fragment, {
-         children: [Rt, (0, Dt.jsx)("span", {
- ... (26 more removed lines; see GitHub link above)
+         const Zr = null === (or = Vr.animation) || void 0 === or || null === (mr = or.effect) || void 0 === mr ? void 0 : mr.getComputedTiming().progress,
+           dr = null === Zr || void 0 === Zr ? 0 : Vr.level * (1 - Zr);
+         Vr.level = Math.min(1, Math.max(Wr, dr + .6 * Wr)), Vr.angle = rr;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L898-L1543` → after: `L372-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L372-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L372-L400) · [Before (L898-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L898-L1543)

```diff
-           target: tt,
-           info: ht
-         } = Ut;
-         pt.slot !== tt.loadoutTargetSection ? (Gt = {
-           kind: "section",
-           id: tt.loadoutTargetSection
-         }, et = Mp(At, "loadoutWalkthroughSection", "section", At(Ip[tt.loadoutTargetSection]))) : pt.selectedId !== tt.loadoutTargetId ? (Gt = {
-           kind: "BO",
-           id: tt.loadoutTargetId
-         }, et = Mp(At, "loadoutWalkthroughPick", "name", ht.name)) : (Gt = {
-           kind: "act",
-           id: tt.loadoutTargetId
-         }, et = Mp(At, ht.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", ht.name))
-       }
-       const kt = null === Gt ? null : function(tt) {
-           return `${tt.kind}:${tt.id}`
- ... (630 more removed lines; see GitHub link above)
+           x: Rr,
+           y: Xr,
+           rx: Sr,
+           ry: Er
+         } = function(rr, Wr) {
+           const or = window.innerWidth,
+             mr = window.innerHeight;
+           if (null === rr) return {
+             x: or / 2,
+             y: mr / 2,
+             rx: 0,
+             ry: 0
+           };
+           const xr = Math.sin(rr),
+             Vr = -Math.cos(rr),
+             Zr = or / 2 / Math.max(1e-6, Math.abs(xr)),
+ ... (13 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1545-L1556` → after: `L402-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L402-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L402-L429) · [Before (L1545-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L1545-L1556)

```diff
-         })), Hp), this.snapshot = this.buildSnapshot()
-       }
-       messageOpens(tt) {
-         return tt.locatorMessageOpens
-       }
-       messageNotice(tt) {
-         return tt.locatorNotice
-       }
-       openingSelection(tt) {
-         var pt;
-         const ht = tt.locatorEntries;
-         return (null !== (pt = ht.find((tt => tt.locatorEntryArmed))) && void 0 !== pt ? pt : ht[0]).locatorEntryId
+         }(rr, Vr.level), {
+           style: Br
+         } = Vr.glow;
+         Vr.glow.classList.toggle("Everywhere", null === rr), Br.setProperty("--glowX", `${Rr}px`), Br.setProperty("--glowY", `${Xr}px`), Br.setProperty("--glowRx", `${Sr}px`), Br.setProperty("--glowRy", `${Er}px`), Vr.element.style.transformOrigin = `${Rr}px ${Xr}px`, null === (x … [truncated]
+         const Nr = Vr.element.animate([{
+           opacity: 0,
+           scale: .82,
+           easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
+         }, {
+           opacity: Vr.level,
+           scale: 1,
+           offset: .12,
+           easing: "linear"
+         }, {
+           opacity: .8 * Vr.level,
+           offset: .38,
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1558-L1564` → after: `L431-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L431-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L431-L434) · [Before (L1558-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L1558-L1564)

```diff
-       buildSnapshot() {
-         return {
-           open: this.open,
-           locators: this.board,
-           selectedId: this.selectedId,
-           pending: this.requests.isPending(),
-           notice: this.notice
+       clearHits() {
+         for (const mr of this.arcs) {
+           var rr, Wr;
+           null === (rr = mr.fade) || void 0 === rr || rr.cancel(), mr.fade = null, null === (Wr = mr.pop) || void 0 === Wr || Wr.cancel(), mr.element.remove()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1723-L1781` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L445-L446) · [Before (L1723-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L1723-L1781)

```diff
-     function Ah(tt) {
-       let {
-         controller: pt
-       } = tt;
-       const ht = (0, kt.i)(zp, pt.getSnapshot()),
-         {
-           t: Lt
-         } = (0, mt.A)(),
-         Rt = ht.locators;
-       if (null === Rt) return null;
-       const At = Rt.locatorEntries.find((tt => tt.locatorEntryId === ht.selectedId)),
-         bt = ht.notice;
-       return (0, Dt.jsxs)(jt, {
-         open: ht.open,
-         onDismiss: pt.dismiss,
-         title: Lt(`${Mt}:locatorTitle`),
- ... (43 more removed lines; see GitHub link above)
+     function gr(rr, Wr) {
+       return Math.abs(Math.atan2(Math.sin(rr - Wr), Math.cos(rr - Wr)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1785-L1798` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L450) · [Before (L1785-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L1785-L1798)

```diff
-       let {
-         loadout: pt,
-         codex: ht,
-         locator: Lt
-       } = tt;
-       return (0, Dt.jsxs)(Dt.Fragment, {
-         children: [(0, Dt.jsx)(xp, {
-           controller: pt
-         }), (0, Dt.jsx)(Jt, {
-           controller: ht
-         }), (0, Dt.jsx)(Ah, {
-           controller: Lt
-         })]
-       })
+       return Math.max(0, Math.min(1, rr))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1834-L1890` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/252.js#L453-L454) · [Before (L1834-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/252.js#L1834-L1890)

```diff
-     function mh(tt) {
-       const pt = kh.get(tt);
-       if (void 0 === pt) return null;
-       const ht = document.createElement("img");
-       return ht.src = pt, ht.alt = "", ht.draggable = !1, ht.style.imageRendering = "pixelated", ht
-     }
-     const Th = function() {
-       let tt, pt = !1,
-         ht = null,
-         Gt = null;
-       const et = [],
-         kt = tt => {
-           for (const pt of et) pt !== tt && pt.close();
-           (0, Ut.x)()
-         },
-         mt = tt => {
- ... (41 more removed lines; see GitHub link above)
+     function nr(rr, Wr) {
+       const or = rr.indexOf(Wr); - 1 !== or && rr.splice(or, 1)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L186` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L4) · [Before (L4-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L186)

```diff
-   37483: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Rt,
-       d: () => bt,
-       e: () => At
-     });
-     var Lt = ht(64);
-     const Rt = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(tt) {
-         var pt;
-         return null !== (pt = this.inFlight.get(tt)) && void 0 !== pt ? pt : 0
-       }
-       setInFlight(tt, pt) {
- ... (167 more removed lines; see GitHub link above)
+   37416: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L188` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L6-L29) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L188)

```diff
-       default: () => ab
+       MAX_BLOCK_ID: () => mr,
+       armourReductionOf: () => Mr,
+       clipSizeOf: () => vr,
+       creativeAltNames: () => ZW,
+       creativeCategoryOf: () => Pr,
+       creativeItemCategories: () => dr,
+       creativeItemCategoryIcons: () => Rr,
+       creativeItemIds: () => ir,
+       descriptionOf: () => tr,
+       displayNameOf: () => Gr,
+       dropsNothing: () => Hr,
+       enchantmentPerksOf: () => sr,
+       gunTypeOf: () => qr,
+       harvestsNullLevelOf: () => ur,
+       isDevOnlyItem: () => oW,
+       itemIsDisabled: () => xW,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L190-L552` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L31-L51) · [Before (L190-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L190-L552)

```diff
-     const Lt = ["market", "demolition", "mining", "woodcutting", "farming"];
-     var Rt = ht(64),
-       At = ht(26),
-       bt = ht(42929),
-       Ut = ht(3986),
-       Gt = ht(3981),
-       et = ht(43918),
-       kt = ht(4554);
-     const mt = "greenvilleBackpackView";
-     class Tt {
-       constructor(tt, pt) {
-         this.bm = tt, this.onCentredBurst = pt, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
-       }
-       getView() {
-         return this.view
-       }
- ... (347 more removed lines; see GitHub link above)
+     const mr = 8646,
+       xr = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       Vr = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       Zr = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       dr = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Rr = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L555-L603` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L54-L55) · [Before (L555-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L555-L603)

```diff
-       let {
-         unload: pt,
-         from: ht
-       } = tt;
-       const Lt = (0, it.c)(),
-         [At, bt] = (0, Rt.useState)([]),
-         [Ut, Gt] = (0, Rt.useState)([]),
-         et = (0, Rt.useRef)(null),
-         mt = (0, Rt.useRef)(null === pt || void 0 === pt ? void 0 : pt.token);
-       (0, Rt.useLayoutEffect)((() => {
-         if (null !== pt && pt.token !== mt.current && (mt.current = pt.token, !Lt && !(0, kt.c)())) {
-           const tt = function(tt, pt) {
-             const ht = Math.max(1, Math.min(4, Math.floor(14 / tt.items.length))),
-               Lt = [];
-             for (const [At, bt] of tt.items) {
-               const tt = Math.min(bt, ht);
- ... (33 more removed lines; see GitHub link above)
+       let Wr = null;
+       return or => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L605-L652` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L57-L58) · [Before (L605-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L605-L652)

```diff
-         null === (tt = et.current) || void 0 === tt || tt.cancel()
-       }), []);
-       const Tt = (0, Rt.useCallback)(((tt, pt) => {
-           var ht;
-           null !== pt && void 0 !== pt && pt.slot && (null === (ht = et.current) || void 0 === ht || ht.cancel(), et.current = pt.element.animate(vt, {
-             duration: 200,
-             easing: "ease-out"
-           }));
-           if (null !== pt && null !== tt.gain) {
-             const ht = pt.element.getBoundingClientRect(),
-               Lt = {
-                 id: tt.id,
-                 item: tt.item,
-                 count: tt.gain,
-                 at: {
-                   x: ht.left + ht.width / 2,
- ... (32 more removed lines; see GitHub link above)
+         return Wr ??= (0, Xr.E)(rr, 10218), null !== (mr = Wr[or]) && void 0 !== mr ? mr : 0
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L656-L949` → after: `L62-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L62-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L62-L68) · [Before (L656-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L656-L949)

```diff
-       let {
-         x: Lt,
-         y: Rt
-       } = tt;
-       return `translate(${Lt}px, ${Rt}px) scale(${pt}) rotate(${ht}deg)`
-     }
- 
-     function xt(tt) {
-       let {
-         flight: pt,
-         onLanded: ht
-       } = tt;
-       const Lt = (0, Rt.useRef)(null);
-       return (0, Rt.useEffect)((() => {
-         const {
-           from: tt,
- ... (278 more removed lines; see GitHub link above)
+       const mr = Sr(rr);
+       let xr = null,
+         Vr = [];
+       return rr => {
+         const Zr = mr(rr);
+         if (0 !== Zr) return null === xr && (xr = Wr.split(Xr.v), Vr = new Array(xr.length)), Vr[Zr - 1] ??= or(xr[Zr - 1])
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L953-L1002` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L72) · [Before (L953-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L953-L1002)

```diff
-       let {
-         drop: pt,
-         onLanded: ht
-       } = tt;
-       const Lt = (0, Rt.useRef)(null);
-       return (0, Rt.useLayoutEffect)((() => {
-         const {
-           driftEm: tt,
-           spinDeg: Rt
-         } = pt, At = Lt.current.animate([{
-           transform: `translate(${tt}em, -3.2em) rotate(${Rt}deg) scale(1.2)`,
-           opacity: 0
-         }, {
-           transform: `translate(${.7*tt}em, -2.4em) rotate(${.7*Rt}deg) scale(1.1)`,
-           opacity: 1,
-           offset: .25
- ... (34 more removed lines; see GitHub link above)
+       return rr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1023-L1031` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L76) · [Before (L1023-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1023-L1031)

```diff
-       var pt;
-       let {
-         sounds: ht
-       } = tt;
-       const Lt = null === (pt = (0, hp.j)("currencyAmounts")) || void 0 === pt ? void 0 : pt[Rp];
-       return !Lt || Lt.hidden ? null : (0, Qt.jsx)(mp, {
-         gold: Lt.amount,
-         sounds: ht
-       })
+       return rr === Xr.g ? null : (0, Xr.H)(rr)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1034-L1122` → after: `L84-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L84-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L84-L108) · [Before (L1034-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1034-L1122)

```diff
-     function mp(tt) {
-       let {
-         gold: pt,
-         sounds: ht
-       } = tt;
-       const Lt = (0, it.c)(),
-         [At, bt] = (0, Rt.useState)([]),
-         Ut = (0, Rt.useRef)(null),
-         Gt = (0, Rt.useRef)(null),
-         et = (0, Rt.useRef)(null),
-         mt = (0, Rt.useRef)(null),
-         Tt = (0, Rt.useRef)(pt);
-       (0, Rt.useLayoutEffect)((() => {
-         const tt = pt - Tt.current;
-         if (Tt.current = pt, !(tt <= 0) && (ht.onGain(), !Lt && !(0, kt.c)())) {
-           const pt = function(tt) {
- ... (73 more removed lines; see GitHub link above)
+     function Lr(rr, Wr, or) {
+       Kr !== (0, gr.h)() && (Kr = (0, gr.h)(), Dr.clear(), pr.clear());
+       let mr = rr.get(Wr);
+       return void 0 === mr && (mr = or(), void 0 !== mr && rr.set(Wr, mr)), mr
+     }
+     const lr = Er("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       Qr = Er("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Fr = Er(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       ar = Er("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       Cr = Er(">O`+#%#)$)%9$", "none|sniper", Br),
+       Ar = Er("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", Br),
+       fr = Sr("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       wr = Sr("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       Or = Er("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (rr => "" === rr ? null : Number(rr))),
+       kr = Er("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       hr = Er(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1126-L1284` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L112-L113) · [Before (L1126-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1126-L1284)

```diff
-       let {
-         coin: pt,
-         target: ht,
-         onLanded: Lt
-       } = tt;
-       const At = (0, Rt.useRef)(null),
-         [bt] = (0, Rt.useState)((() => Lp.b.getLanding(Rp))),
-         [Ut, Gt] = (0, Rt.useState)(null !== bt);
-       return (0, Rt.useEffect)((() => {
-         const tt = (null !== bt && void 0 !== bt ? bt : ht.current).getBoundingClientRect(),
-           {
-             burst: Rt
-           } = pt,
-           Ut = window.innerWidth / 2,
-           et = window.innerHeight / 2,
-           kt = tt.left + tt.width / 2,
- ... (143 more removed lines; see GitHub link above)
+       const Wr = zr(rr);
+       return null !== Wr ? Wr : Lr(pr, rr, (() => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1286-L1378` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L115-L116) · [Before (L1286-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1286-L1378)

```diff
-         this.confirmed = pt, tt === (null === (ht = this.sent) || void 0 === ht ? void 0 : ht.id) && (this.answerTimer.stop(), this.sendHeld())
-       }
-       clear() {
-         this.sent = void 0, this.held = void 0, this.answerTimer.stop()
-       }
-       sendPick(tt) {
-         this.sent = {
-           BO: tt,
-           id: this.nextId++
-         }, this.answerTimer.restart(), this.send(tt, this.sent.id)
-       }
-       sendHeld() {
-         const tt = this.held;
-         return this.sent = void 0, this.held = void 0, void 0 !== tt && tt !== this.confirmed && (this.sendPick(tt), !0)
-       }
-     }
- ... (77 more removed lines; see GitHub link above)
+         return null !== (Wr = (0, Xr.J)(Gr(rr))) && void 0 !== Wr ? Wr : void 0
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1388-L1396` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L120) · [Before (L1388-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1388-L1396)

```diff
-       var pt;
-       let {
-         item: ht,
-         className: Lt
-       } = tt;
-       return (0, Qt.jsx)(Mp.c, {
-         className: Lt,
-         text: null !== (pt = (0, Bp.displayNameOf)((0, Dp.c)(ht))) && void 0 !== pt ? pt : ht
-       })
+       return lr(rr)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1400-L1406` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L124) · [Before (L1400-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1400-L1406)

```diff
-       let {
-         item: pt
-       } = tt;
-       return (0, Qt.jsx)(Kt.e, {
-         itemName: pt,
-         amount: 0
-       })
+       return Qr(rr)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1410-L1452` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L128) · [Before (L1410-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1410-L1452)

```diff
-       let {
-         open: pt,
-         onDismiss: ht,
-         title: Lt,
-         className: Rt,
-         headerExtra: At,
-         tabs: bt,
-         status: Ut,
-         children: Gt
-       } = tt;
-       const et = `${Rt}Title`;
-       return (0, Qt.jsx)(Cp.b, {
-         show: pt,
-         close: ht,
-         togglePointerLock: !1,
-         ignorePressesAsShown: !0,
- ... (27 more removed lines; see GitHub link above)
+       return Fr(rr)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1456-L1480` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L132) · [Before (L1456-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1456-L1480)

```diff
-       let {
-         tabs: pt,
-         selected: ht,
-         onSelect: Lt
-       } = tt;
-       return (0, Qt.jsx)("nav", {
-         className: "GreenvilleBoardTabs",
-         "data-pad-tabs": "1",
-         children: pt.map((tt => {
-           const pt = tt.id === ht;
-           return (0, Qt.jsxs)("button", {
-             type: "button",
-             className: rt()("GreenvilleBoardTab", {
-               Selected: pt
-             }),
-             "aria-pressed": pt,
- ... (9 more removed lines; see GitHub link above)
+       return ar(rr)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1484-L1499` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L136) · [Before (L1484-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1484-L1499)

```diff
-       let {
-         className: pt,
-         roomy: ht = !1,
-         children: Lt
-       } = tt;
-       return (0, Qt.jsx)("div", {
-         className: rt()("GreenvilleBoardTiles", pt, {
-           Roomy: ht
-         }),
-         style: ht ? {
-           "--tile-columns": (At = Rt.Children.count(Lt), At <= 3 ? At : Math.min(4, Math.ceil(At / 2)))
-         } : void 0,
-         "data-pad-select-on-focus": !0,
-         children: Lt
-       });
-       var At
+       return Cr(rr)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1503-L1528` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L140) · [Before (L1503-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1503-L1528)

```diff
-       let {
-         icon: pt,
-         name: ht,
-         selected: Lt,
-         locked: Rt = !1,
-         className: At,
-         onSelect: bt,
-         children: Ut
-       } = tt;
-       return (0, Qt.jsxs)("button", {
-         type: "button",
-         className: rt()("GreenvilleBoardTile", At, {
-           Selected: Lt,
-           Locked: Rt
-         }),
-         "aria-pressed": Lt,
- ... (10 more removed lines; see GitHub link above)
+       return Ar(rr)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1532-L1558` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L144) · [Before (L1532-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1532-L1558)

```diff
-       let {
-         icon: pt,
-         name: ht,
-         badges: Lt,
-         children: Rt
-       } = tt;
-       return (0, Qt.jsxs)("section", {
-         className: "GreenvilleBoardDetail",
-         children: [(0, Qt.jsxs)("header", {
-           className: "GreenvilleBoardDetailHeader",
-           children: [(0, Qt.jsx)("span", {
-             className: "GreenvilleBoardDetailHero",
-             children: (0, Qt.jsx)("span", {
-               className: "GreenvilleBoardDetailIcon",
-               children: pt
-             })
- ... (11 more removed lines; see GitHub link above)
+       return 0 !== wr(rr)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1562-L1585` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L148) · [Before (L1562-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1562-L1585)

```diff
-       let {
-         level: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, Wt.A)();
-       return (0, Qt.jsxs)("span", {
-         className: "GreenvilleBoardBadge Muted",
-         children: [(0, Qt.jsx)(Qp.e, {
-           name: "lock"
-         }), ht("greenvilleGame:boardLevelBadge", {
-           level: pt
-         })]
-       })
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       return Or(rr)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1589-L1599` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L152) · [Before (L1589-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1589-L1599)

```diff
-       let {
-         line: pt,
-         picked: ht,
-         level: Lt
-       } = tt;
-       const Rt = pt[3];
-       return (0, Qt.jsxs)(Qt.Fragment, {
-         children: [ht && (0, Qt.jsx)(Fp, {}), Rt > Lt && (0, Qt.jsx)(gp, {
-           level: Rt
-         })]
-       })
+       return 0 !== fr(rr)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1603-L1644` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L156-L159) · [Before (L1603-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1603-L1644)

```diff
-       let {
-         view: pt,
-         controller: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, Wt.A)(), Rt = pt.selected, At = pt.explosives[Rt], [bt, Ut, Gt, et, kt] = At, mt = Rt === pt.picked, Tt = et > pt.level;
-       return (0, Qt.jsxs)(Pp, {
-         icon: (0, Qt.jsx)(lp, {
-           item: bt
-         }),
-         name: Lt(`greenvilleGame:${Ut}`),
-         badges: Tt && (0, Qt.jsx)(gp, {
-           level: et
-         }),
-         children: [(0, Qt.jsx)("p", {
- ... (26 more removed lines; see GitHub link above)
+       const Wr = kr(rr);
+       if (void 0 === Wr || Wr.startsWith(Xr.s)) return null === Wr || void 0 === Wr ? void 0 : Wr.slice(Xr.s.length);
+       const or = (0, gr.g)(rr);
+       return void 0 === or ? void 0 : `${or}${Xr.v}${Wr}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1648-L1763` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L163-L164) · [Before (L1648-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1648-L1763)

```diff
-       let {
-         controller: pt
-       } = tt;
-       const ht = (0, qt.i)(qp, pt.getView()),
-         {
-           t: Lt
-         } = (0, Wt.A)();
-       return 0 === ht.explosives.length ? null : (0, Qt.jsxs)(Xp, {
-         open: ht.open,
-         onDismiss: pt.dismiss,
-         title: Lt("greenvilleGame:demolitionDepotTitle"),
-         className: "GreenvilleDepotBoard",
-         headerExtra: (0, Qt.jsx)("span", {
-           className: "GreenvilleBoardLevel",
-           children: Lt("greenvilleGame:demolitionDepotLevel", {
-             level: ht.level
- ... (100 more removed lines; see GitHub link above)
+       var Wr;
+       return null !== (Wr = hr(rr)) && void 0 !== Wr ? Wr : nr
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1767-L2050` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L169-L174) · [Before (L1767-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L1767-L2050)

```diff
-       const {
-         t: tt
-       } = (0, Wt.A)();
-       return (0, Qt.jsx)("span", {
-         className: "GreenvilleBoardBadge",
-         children: tt("greenvilleGame:dealershipGarageOut")
-       })
-     }
- 
-     function Hp(tt) {
-       let {
-         car: pt,
-         out: ht,
-         awaiting: Lt,
-         controller: Rt
-       } = tt;
- ... (268 more removed lines; see GitHub link above)
+       if (null === yr) {
+         const rr = [],
+           Wr = new Xr.y(xr);
+         let or = 0;
+         for (; !Wr.done;) or += (0, Xr.O)(Wr.next()), rr.push(or);
+         yr = Object.freeze(rr)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2052-L2090` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L176) · [Before (L2052-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2052-L2090)

```diff
-     }
-     var ph = ht(1646),
-       hh = ht(2444);
- 
-     function Lh(tt) {
-       let {
-         amount: pt,
-         fullAmount: ht = pt,
-         item: Lt = Ap,
-         held: Rt,
-         inTile: At = !1,
-         iconRef: bt
-       } = tt;
-       return (0, Qt.jsx)(ph.d, {
-         delayShow: 200,
-         hoverOnly: At,
- ... (23 more removed lines; see GitHub link above)
+       return yr
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2094-L2172` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L180) · [Before (L2094-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2094-L2172)

```diff
-       let {
-         item: pt,
-         amount: ht,
-         held: Lt
-       } = tt;
-       const {
-         t: Rt
-       } = (0, Wt.A)(), At = (0, hh.h)("itemInfo", (tt => tt[pt]));
-       return (0, Qt.jsxs)("div", {
-         className: "GreenvilleChipTooltip",
-         children: [(0, Qt.jsxs)("div", {
-           className: "GreenvilleChipTooltipHeader",
-           children: [(0, Qt.jsx)("span", {
-             className: "GreenvilleChipTooltipIcon",
-             children: (0, Qt.jsx)(lp, {
-               item: pt
- ... (63 more removed lines; see GitHub link above)
+       return cr(rr)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2182-L2231` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L184-L185) · [Before (L2182-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2182-L2231)

```diff
-       return tt.Ae ? tt.ready ? "Ready" : tt.slot === pt ? "Tracking" : "Accepted" : "New"
-     }
- 
-     function eh(tt) {
-       let {
-         state: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, Wt.A)();
-       return (0, Qt.jsx)("span", {
-         className: rt()("GreenvilleBoardBadge GreenvilleLumberState", pt, {
-           Muted: "Accepted" === pt
-         }),
-         children: ht(`greenvilleGame:${Uh[pt]}`)
-       })
- ... (34 more removed lines; see GitHub link above)
+       var or;
+       return 0 !== ((null !== (or = br(rr)) && void 0 !== or ? or : 0) & Wr)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2235-L2253` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L189) · [Before (L2235-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2235-L2253)

```diff
-       let {
-         order: pt,
-         inTile: ht = !1
-       } = tt;
-       const {
-         t: Lt
-       } = (0, Wt.A)();
-       return (0, Qt.jsxs)("span", {
-         className: "GreenvilleLumberReward",
-         children: [(0, Qt.jsx)(Lh, {
-           amount: pt.gold,
-           inTile: ht
-         }), (0, Qt.jsx)("span", {
-           className: "GreenvilleLumberExp",
-           children: Lt("greenvilleGame:boardExpGain", {
-             exp: pt.exp
- ... (3 more removed lines; see GitHub link above)
+       return jr(rr, Xr.d.OnlyInSearch)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2257-L2296` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L193) · [Before (L2257-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2257-L2296)

```diff
-       let {
-         view: pt,
-         order: ht,
-         controller: Lt
-       } = tt;
-       const {
-         t: Rt
-       } = (0, Wt.A)(), {
-         slot: At,
-         items: bt,
-         Ae: Ut,
-         ready: Gt
-       } = ht, et = bh(At, Ut, Lt.accept), kt = bt.reduce(((tt, pt) => {
-         let [, ht, Lt] = pt;
-         return tt + Math.max(0, ht - Lt)
-       }), 0);
- ... (24 more removed lines; see GitHub link above)
+       return jr(rr, Xr.d.OnlyInCategory)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2300-L2337` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L197) · [Before (L2300-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2300-L2337)

```diff
-       let {
-         view: pt,
-         controller: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, Wt.A)(), Rt = pt.orders[pt.selectedSlot], At = Gh(Rt, pt.tracked), bt = Rt.Ae && Rt.slot === pt.tracked;
-       return (0, Qt.jsxs)(Pp, {
-         icon: (0, Qt.jsx)(lp, {
-           item: Rt.items[0][0]
-         }),
-         name: Lt(`greenvilleGame:${Rt.titleKey}`),
-         badges: (0, Qt.jsxs)(Qt.Fragment, {
-           children: [(0, Qt.jsx)(eh, {
-             state: At
-           }), bt && "Ready" === At && (0, Qt.jsx)(eh, {
- ... (22 more removed lines; see GitHub link above)
+       return jr(rr, Xr.d.DevOnly)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2341-L2378` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L201) · [Before (L2341-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2341-L2378)

```diff
-       let {
-         view: pt,
-         controller: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, Wt.A)();
-       return (0, Qt.jsxs)(Qt.Fragment, {
-         children: [(0, Qt.jsx)(dp, {
-           className: "GreenvilleLumberTickets",
-           roomy: !0,
-           children: pt.orders.map((tt => {
-             const Rt = Gh(tt, pt.tracked);
-             return (0, Qt.jsxs)(Wp, {
-               icon: (0, Qt.jsx)(lp, {
-                 item: tt.items[0][0]
- ... (22 more removed lines; see GitHub link above)
+       return !jr(rr, Xr.d.HiddenByDefault) && void 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2381-L2390` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L204-L207) · [Before (L2381-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2381-L2390)

```diff
-     function fh(tt) {
-       let {
-         item: pt
-       } = tt;
-       return (0, Qt.jsx)("span", {
-         className: "GreenvilleLumberLogEnd",
-         children: (0, Qt.jsx)(lp, {
-           item: pt
-         })
-       })
+     function xW(rr, Wr, or, mr) {
+       var xr;
+       const Vr = null !== (xr = br(rr)) && void 0 !== xr ? xr : 0;
+       return 0 !== (Vr & Xr.d.DisabledInPublicLobbies) && Wr || 0 !== (Vr & Xr.d.DisabledInProduction) && !0 || !or || !mr && 0 !== (Vr & Xr.d.DevOnly)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2393-L2400` → after: `L211-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L211-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L211-L215) · [Before (L2393-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2393-L2400)

```diff
-     function Kh(tt) {
-       let {
-         view: pt,
-         controller: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, Wt.A)(), [Rt, At, bt] = pt.sellLines[pt.selectedWood], Ut = function(tt, pt) {
+     function ZW() {
+       if (null === VW) {
+         const rr = Zr.split(Xr.v),
+           Wr = new Map,
+           or = new Xr.y(Vr);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2403-L2952` → after: `L218-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L218-L221) · [Before (L2403-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2403-L2952)

```diff
-         for (const Rt of tt.orders)
-           if (Rt.Ae)
-             for (const [tt, At, bt] of Rt.items) tt === pt && (ht += At, Lt = bt);
-         return Math.min(ht, Lt)
-       }(pt, Rt), Gt = pt.sellLines.some((tt => {
-         let [, pt] = tt;
-         return pt > 0
-       }));
-       return (0, Qt.jsxs)(Pp, {
-         icon: (0, Qt.jsx)(fh, {
-           item: Rt
-         }),
-         name: (0, Qt.jsx)(jp, {
-           item: Rt
-         }),
-         badges: At > 0 && (0, Qt.jsx)("span", {
- ... (534 more removed lines; see GitHub link above)
+         for (; !or.done;) {
+           mr += (0, Xr.O)(or.next());
+           const Vr = or.next();
+           Wr.set(mr, Object.freeze(rr.slice(xr, xr + Vr))), xr += Vr
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2954-L7890` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/253.js#L223) · [Before (L2954-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/253.js#L2954-L7890)

```diff
-       }(tt, pt.slot))
-     }
- 
-     function Ph(tt) {
-       return tt.filter((tt => {
-         let [, , pt] = tt;
-         return pt > 0
-       }))
-     }
- 
-     function gh(tt, pt) {
-       let [ht, Lt] = pt;
-       return tt.find((tt => {
-         let [pt, Rt] = tt;
-         return pt === ht && Rt === Lt
-       }))
- ... (4921 more removed lines; see GitHub link above)
+         VW = Wr
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L6` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L5) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L6)

```diff
-   39763: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Bt,
+   39577: (rr, Wr, or) => {
+     or.d(Wr, {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L9-L15` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L8-L14) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L9-L15)

```diff
-       k: () => Mt
-     });
-     var Lt = ht(39749),
-       Rt = ht(5860),
-       At = ht(39771),
-       bt = ht(5873);
-     const Ut = new(ht(39773).d)(new URL(ht.p + ht.u(43), ht.b), {
+       i: () => Cr
+     });
+     var mr = or(39570),
+       xr = or(5793),
+       Vr = or(39586),
+       Zr = or(5804);
+     const dr = new(or(39592).e)(new URL(or.p + or.u(44), or.b), {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L19-L20` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L18-L19) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L19-L20)

```diff
-     var Gt = ht(1166),
-       et = ht(97);
+     var Rr = or(1079),
+       gr = or(103);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L35` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L34) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L35)

```diff
-       Ot || console.warn(`[loading-character] pictures are taken on the page, as their worker ${tt}`), Ot = !0, null === (pt = Tt) || void 0 === pt || pt.then((tt => {
+       Er || console.warn(`[loading-character] pictures are taken on the page, as their worker ${rr}`), Er = !0, null === (Wr = Sr) || void 0 === Wr || Wr.then((rr => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L52` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L51) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L52)

```diff
-             "started" !== Rt.type ? "failed" !== Rt.type ? (null === (Lt = ft.get(Rt.id)) || void 0 === Lt || Lt(Rt.url), ft.delete(Rt.id)) : qt(`failed a picture (${Rt.message})`) : pt(tt)
+             "started" !== xr.type ? "failed" !== xr.type ? (null === (mr = Nr.get(xr.id)) || void 0 === mr || mr(xr.url), Nr.delete(xr.id)) : Dr(`failed a picture (${xr.message})`) : Wr(rr)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L56` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L55) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L56)

```diff
-             qt(`stopped (${pt})`), ht(new Error(pt))
+             Dr(`stopped (${Wr})`), or(new Error(Wr))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L59` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L58) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L59)

```diff
-         return (0, Gt.l)(pt, kt, `did not start in ${kt/1e3} s`).catch((pt => {
+         return (0, Rr.k)(Wr, Xr, `did not start in ${Xr/1e3} s`).catch((Wr => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L96` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L95) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L96)

```diff
-           (0, Lt.d)((() => {
+           (0, mr.b)((() => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L101` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L100) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L101)

```diff
-             if ("km" === ht.wanted(Tt.height)) return ht.km(), void At();
+             if ("pn" === or.wanted(Sr.height)) return or.pn(), void Vr();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L160` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L159) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L160)

```diff
-                   qt(`did not start (${String(kt)})`)
+                   Dr(`did not start (${String(Xr)})`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L178` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L177) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L178)

```diff
-                   return ft.delete(At), tt.close(), qt(`refused a picture (${String(kt)})`), "failed"
+                   return Nr.delete(Vr), rr.close(), Dr(`refused a picture (${String(Xr)})`), "failed"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L180-L181` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L179-L180) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L180-L181)

```diff
-                 const et = `did not answer in ${mt/1e3} s`;
-                 return (0, Gt.l)(bt, mt, et).catch((() => (qt(et), "failed")))
+                 const gr = `did not answer in ${nr/1e3} s`;
+                 return (0, Rr.k)(Zr, nr, gr).catch((() => (Dr(gr), "failed")))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L218` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L217) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L218)

```diff
-       return et ? (et.drawImage(ht, Lt, bt, Rt, Ut, 0, 0, Gt.width, Gt.height), (0, At.b)(et.getImageData(0, 0, Gt.width, Gt.height).data) ? Gt.toDataURL("image/webp", .85) : null) : null
+       return gr ? (gr.drawImage(or, mr, Zr, xr, dr, 0, 0, Rr.width, Rr.height), (0, Vr.c)(gr.getImageData(0, 0, Rr.width, Rr.height).data) ? Rr.toDataURL("image/webp", .85) : null) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L221` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L220) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L221)

```diff
-   39771: (tt, pt, ht) => {
+   39586: (rr, Wr, or) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L228` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L227) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L228)

```diff
-       b: () => Lt
+       c: () => mr
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L231-L233` → after: `L230-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L230-L232) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L231-L233)

```diff
-   37510: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => At
+   37486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L255` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L254) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L255)

```diff
-   37503: (tt, pt, ht) => {
+   37478: (rr, Wr, or) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L258-L261` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L257-L260) · [Before (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L258-L261)

```diff
-       g: () => et
-     });
-     var Lt = ht(1901),
-       Rt = ht(37510);
+       d: () => gr
+     });
+     var mr = or(1856),
+       xr = or(37486);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L266-L267` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L265-L266) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L266-L267)

```diff
-         ...Rt.e.store,
-         yaw: Rt.e.store.yaw + (null !== (pt = Lt.b[tt].previewYaw) && void 0 !== pt ? pt : 0)
+         ...xr.c.store,
+         yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L398-L404` → after: `L397-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L397-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L397-L403) · [Before (L398-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L398-L404)

```diff
-   37499: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Lt.c,
-       g: () => bt,
-       j: () => Lt.g
-     });
-     var Lt = ht(37503);
+   37476: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => mr.c,
+       f: () => Zr,
+       j: () => mr.d
+     });
+     var mr = or(37478);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L417` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L416) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L417)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), h … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(319), or.e(299), or.e(298), or.e(104), or.e(284), or.e(129), or.e(287), or.e(233), or.e(153), or.e(198) … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L434-L436` → after: `L433-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L433-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L433-L435) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L434-L436)

```diff
-       return Lt.g.openMobLineup(tt)
-     }
-     Lt.g.setDefaultHost((() => new At))
+       return mr.d.openMobLineup(rr)
+     }
+     mr.d.setDefaultHost((() => new Vr))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L438-L439` → after: `L437-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L437-L439) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L438-L439)

```diff
-   39749: (tt, pt, ht) => {
-     ht.d(pt, {
+   39570: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Dr,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L442-L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L443) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L442-L443)

```diff
-       j: () => ft,
-       m: () => Ot,
+       k: () => Sr,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L446-L447` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L446) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L446-L447)

```diff
-       s: () => Kt,
-       w: () => it,
+       t: () => zr,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L496` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L495) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L496)

```diff
-       return !(At + bt.length > 0 && (Ut || tt - et < 1e3 / Math.min(At > 0 ? Lt : 1 / 0, ...bt.map((tt => tt.fps))) - Rt)) && (et = tt, !0)
+       return !(Vr + Zr.length > 0 && (dr || rr - gr < 1e3 / Math.min(Vr > 0 ? mr : 1 / 0, ...Zr.map((rr => rr.fps))) - xr)) && (gr = rr, !0)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L516-L518` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L515-L517) · [Before (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L516-L518)

```diff
-   39773: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt
+   39592: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L556` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/254.js#L555) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/254.js#L556)

```diff
-           if (pt > 0 && ht.searchParams.set("cache-bust", `${Date.now()}-${pt}`), await this.fetchWhole(ht, tt)) return this.scriptUrl = ht, !0;
+           if (Wr > 0 && or.searchParams.set("cache-bust", `${Date.now()}-${Wr}`), await this.fetchWhole(or, rr)) return this.scriptUrl = or, !0;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L4)

```diff
-   40461: (tt, pt, ht) => {
+   40216: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L8-L9)

```diff
-     var Lt = ht(64),
-       Rt = ht(5143);
+     var mr = or(68),
+       xr = or(5164);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L16)

```diff
-         } = (0, Rt.e)(tt);
+         } = (0, xr.d)(rr);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L29-L36` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L29-L36) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L29-L36)

```diff
-   40430: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Tt,
-       h: () => mt,
-       j: () => Gt
-     });
-     var Lt = ht(40442),
-       Rt = ht(40437);
+   40189: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Sr,
+       g: () => nr,
+       h: () => Rr
+     });
+     var mr = or(40200),
+       xr = or(40192);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L43-L44)

```diff
-           LL: "catmull-rom-spline",
-           point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
+           EZ: "catmull-rom-spline",
+           point: [or, mr, xr + (.5 === rr ? Wr : 0)]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L51)

```diff
-         Sh: 3200,
+         RZ: 3200,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L53)

```diff
-         tL: {
+         XZ: {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L58)

```diff
-                 LL: "catmull-rom-spline",
+                 EZ: "catmull-rom-spline",
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L67)

```diff
-                 LL: "catmull-rom-spline",
+                 EZ: "catmull-rom-spline",
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L82)

```diff
-       Gt = (0, Rt.c)((0, Lt.e)(Ut), "mobIdle"),
+       Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L85-L90` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L85-L90) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L85-L90)

```diff
-       mt = (0, Rt.c)((0, Lt.e)(et), "gunReady"),
-       Tt = (0, Rt.c)((0, Lt.e)(kt), "gunAimed")
-   },
-   37510: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => At
+       nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
+       Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
+   },
+   37486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L112` → after: `L112-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L112-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L112-L128) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L112)

```diff
-   40437: (tt, pt, ht) => {
+   40192: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr,
+       f: () => Vr
+     });
+     const mr = new WeakMap;
+ 
+     function xr(rr, Wr) {
+       return mr.set(rr, Wr), rr
+     }
+ 
+     function Vr(rr) {
+       var Wr;
+       return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
+     }
+   },
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L117-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L133-L134) · [Before (L117-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L117-L134)

```diff
-     const Lt = new WeakMap;
- 
-     function Rt(tt, pt) {
-       return Lt.set(tt, pt), tt
-     }
- 
-     function At(tt) {
-       var pt;
-       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
-     }
-   },
-   37503: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => At,
-       g: () => et
-     });
- ... (2 more removed lines; see GitHub link above)
+     var mr = or(1856),
+       xr = or(37486);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L139-L140)

```diff
-         ...Rt.e.store,
-         yaw: Rt.e.store.yaw + (null !== (pt = Lt.b[tt].previewYaw) && void 0 !== pt ? pt : 0)
+         ...xr.c.store,
+         yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L271-L277` → after: `L271-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L271-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L271-L277) · [Before (L271-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L271-L277)

```diff
-   37499: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Lt.c,
-       g: () => bt,
-       j: () => Lt.g
-     });
-     var Lt = ht(37503);
+   37476: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => mr.c,
+       f: () => Zr,
+       j: () => mr.d
+     });
+     var mr = or(37478);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L290)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), h … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(319), or.e(299), or.e(298), or.e(104), or.e(284), or.e(129), or.e(287), or.e(233), or.e(153), or.e(198) … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L307-L311` → after: `L307-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L307-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L307-L311) · [Before (L307-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L307-L311)

```diff
-       return Lt.g.openMobLineup(tt)
-     }
-     Lt.g.setDefaultHost((() => new At))
-   },
-   57930: (tt, pt, ht) => {
+       return mr.d.openMobLineup(rr)
+     }
+     mr.d.setDefaultHost((() => new Vr))
+   },
+   66476: (rr, Wr, or) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L315-L316` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L315-L316) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L315-L316)

```diff
-     var Lt = ht(64),
-       Rt = ht(1330),
+     var mr = or(68),
+       xr = or(1247),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L318-L321` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L318-L321) · [Before (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L318-L321)

```diff
-       bt = ht(37499),
-       Ut = ht(40430),
-       Gt = ht(40461),
-       et = ht(1504);
+       Zr = or(37476),
+       dr = or(40189),
+       Rr = or(40216),
+       gr = or(1425);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L337-L338` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L337-L338) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L337-L338)

```diff
-             bC: Lt.name,
-             animation: Lt.aimed ? Ut.d : Ut.h
+             eC: mr.name,
+             animation: mr.aimed ? dr.e : dr.g
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/255.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/255.js#L362)

```diff
-       return (0, Gt.d)(Rt, bt.g, Tt), (0, et.jsx)("div", {
+       return (0, Rr.d)(xr, Zr.f, Sr), (0, gr.jsx)("div", {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L4)

```diff
-   57702: (tt, pt, ht) => {
+   66482: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L8-L9)

```diff
-     var Lt = ht(64),
-       Rt = ht(1330),
+     var mr = or(68),
+       xr = or(1247),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L11-L14` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L11-L14) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L11-L14)

```diff
-       bt = ht(40461),
-       Ut = ht(37499),
-       Gt = ht(40430),
-       et = ht(1504);
+       Zr = or(40216),
+       dr = or(37476),
+       Rr = or(40189),
+       gr = or(1425);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L23)

```diff
-         animation: Rt = Gt.j,
+         animation: xr = Rr.h,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L38)

```diff
-   40461: (tt, pt, ht) => {
+   40216: (rr, Wr, or) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L42-L43` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L42-L43) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L42-L43)

```diff
-     var Lt = ht(64),
-       Rt = ht(5143);
+     var mr = or(68),
+       xr = or(5164);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L50)

```diff
-         } = (0, Rt.e)(tt);
+         } = (0, xr.d)(rr);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L63-L70` → after: `L63-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L63-L70) · [Before (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L63-L70)

```diff
-   40430: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Tt,
-       h: () => mt,
-       j: () => Gt
-     });
-     var Lt = ht(40442),
-       Rt = ht(40437);
+   40189: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Sr,
+       g: () => nr,
+       h: () => Rr
+     });
+     var mr = or(40200),
+       xr = or(40192);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L77-L78` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L77-L78) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L77-L78)

```diff
-           LL: "catmull-rom-spline",
-           point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
+           EZ: "catmull-rom-spline",
+           point: [or, mr, xr + (.5 === rr ? Wr : 0)]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L85)

```diff
-         Sh: 3200,
+         RZ: 3200,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L87)

```diff
-         tL: {
+         XZ: {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L92)

```diff
-                 LL: "catmull-rom-spline",
+                 EZ: "catmull-rom-spline",
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L101)

```diff
-                 LL: "catmull-rom-spline",
+                 EZ: "catmull-rom-spline",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L116)

```diff
-       Gt = (0, Rt.c)((0, Lt.e)(Ut), "mobIdle"),
+       Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L119-L124` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L119-L124) · [Before (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L119-L124)

```diff
-       mt = (0, Rt.c)((0, Lt.e)(et), "gunReady"),
-       Tt = (0, Rt.c)((0, Lt.e)(kt), "gunAimed")
-   },
-   37510: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => At
+       nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
+       Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
+   },
+   37486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L146)

```diff
-   37503: (tt, pt, ht) => {
+   37478: (rr, Wr, or) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L149-L152` → after: `L149-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L149-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L149-L152) · [Before (L149-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L149-L152)

```diff
-       g: () => et
-     });
-     var Lt = ht(1901),
-       Rt = ht(37510);
+       d: () => gr
+     });
+     var mr = or(1856),
+       xr = or(37486);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L157-L158` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L157-L158) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L157-L158)

```diff
-         ...Rt.e.store,
-         yaw: Rt.e.store.yaw + (null !== (pt = Lt.b[tt].previewYaw) && void 0 !== pt ? pt : 0)
+         ...xr.c.store,
+         yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L289-L295` → after: `L289-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L289-L295) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L289-L295)

```diff
-   37499: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Lt.c,
-       g: () => bt,
-       j: () => Lt.g
-     });
-     var Lt = ht(37503);
+   37476: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => mr.c,
+       f: () => Zr,
+       j: () => mr.d
+     });
+     var mr = or(37478);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L308)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), h … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(319), or.e(299), or.e(298), or.e(104), or.e(284), or.e(129), or.e(287), or.e(233), or.e(153), or.e(198) … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L325-L327` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/256.js#L325-L327) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/256.js#L325-L327)

```diff
-       return Lt.g.openMobLineup(tt)
-     }
-     Lt.g.setDefaultHost((() => new At))
+       return mr.d.openMobLineup(rr)
+     }
+     mr.d.setDefaultHost((() => new Vr))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   40297: (tt, pt, ht) => {
+   53194: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L6)

```diff
-       GiftOpening: () => Up
+       CharacterPreview: () => zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L8-L146` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L8-L17) · [Before (L8-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L8-L146)

```diff
-     var Lt = ht(64),
-       Rt = ht(1330),
-       At = ht.n(Rt),
-       bt = ht(1418),
-       Ut = ht(22),
-       Gt = ht(1797),
-       et = ht(37510),
-       kt = ht(6434),
-       mt = ht(1762),
-       Tt = ht(1679),
-       Ot = ht(3907),
-       rt = ht(4448),
-       ft = ht(3896),
-       Kt = ht(1345),
-       it = ht(5507),
-       qt = ht(1504);
- ... (123 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(5164),
+       Vr = or(727),
+       Zr = or(4217),
+       dr = or(37486),
+       Rr = or(37476),
+       gr = or(5114),
+       Xr = or(4575),
+       nr = or(1452),
+       Sr = or(1425);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L148-L159` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L19) · [Before (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L148-L159)

```diff
-     function jt(tt) {
-       let {
-         gift: pt
-       } = tt;
-       const ht = Mt(pt);
-       return null === ht ? null : (0, qt.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${ht}"`
-       })
-     }
- 
-     function lt(tt) {
+     function Er(rr, Wr, or) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L161-L165` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L21-L22) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L161-L165)

```diff
-         gift: pt,
-         preview: ht,
-         analyticsValue: Lt,
-         onReplay: Rt,
-         onClose: At
+         framing: mr,
+         owner: xr
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L226` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L25-L31) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L226)

```diff
-         Xt.c.play(ut(tt, pt), Wt[tt]).rate(Math.pow(2, 2 * ht / 12))
+         (0, nr.logClientErrorFromEveryPage)(Wr, {
+           site: "characterPreview",
+           step: rr,
+           framing: mr,
+           owner: xr,
+           client: Rr.j.client()
+         })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L228` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L33) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L228)

```diff
-         console.warn("[gift-opening] a sound failed to play", Lt)
+         console.warn("Failed to log the character preview's failure", Vr)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L231-L404` → after: `L36-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L36-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L36-L106) · [Before (L231-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L231-L404)

```diff
-     const gt = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class Ft {
-       constructor(tt, pt) {
-         this.parts = tt, this.options = pt, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(tt) {
-         this.phase = tt, this.options.onPhase(tt)
-       }
-       at(tt, pt) {
-         this.timers.push(setTimeout(pt, tt))
-       }
-       animate(tt, pt, ht) {
-         this.animations.push(tt.animate(pt, {
-           fill: "forwards",
-           ...ht
-         }))
- ... (158 more removed lines; see GitHub link above)
+     let Br = null;
+     const Nr = [],
+       Ur = .6 * Math.PI,
+       zr = (0, mr.memo)((0, mr.forwardRef)((function(rr, Wr) {
+         let {
+           onReady: or,
+           onDrawn: nr,
+           onSetupFailed: zr,
+           owner: Dr = "other",
+           framing: pr = "player",
+           forcedCosmetics: Kr,
+           BX: Lr,
+           emotePlaySeq: lr,
+           turntableFromYaw: Qr = null,
+           nametag: Fr
+         } = rr;
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L406-L861` → after: `L108-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L108-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L108-L149) · [Before (L406-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L406-L861)

```diff
-         this.animate(this.parts.lid, [{
-           transform: "translateY(-0.36em)"
-         }, {
-           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
-           offset: .55
-         }, {
-           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
-         }], At);
-         for (const et of this.parts.lid.querySelectorAll(":scope > *")) this.animate(et, [{
-           opacity: 1
-         }, {
-           opacity: 1,
-           offset: .55
-         }, {
-           opacity: 0
-         }], At);
- ... (440 more removed lines; see GitHub link above)
+           return {
+             updateCosmetic: rr,
+             setAllCosmetics(Wr) {
+               for (const mr of Vr.p) {
+                 var or;
+                 rr(mr, null !== (or = Wr[mr]) && void 0 !== or ? or : (0, Zr.b)(mr))
+               }
+             },
+             isReady() {
+               var rr, Wr;
+               return null !== (rr = null === (Wr = wr.current) || void 0 === Wr ? void 0 : Wr.isReady()) && void 0 !== rr && rr
+             },
+             resetCamera() {
+               var rr;
+               null === (rr = wr.current) || void 0 === rr || rr.resetCamera()
+             },
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L883-L925` → after: `L152-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L152-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L152-L178) · [Before (L883-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L883-L925)

```diff
-           tt.globalAlpha = 1, tt.globalCompositeOperation = "source-over"
-         }
-       }
-     }
-     var pp = ht(3872),
-       hp = ht(1894),
-       Lp = ht(1901),
-       Rp = ht(2943);
-     var Ap = ht(4554);
-     const bp = 5e3;
- 
-     function Up(tt) {
-       let {
-         request: pt
-       } = tt;
-       const {
- ... (27 more removed lines; see GitHub link above)
+         }), [Kr, pr, Hr]), (0, mr.useEffect)((() => {
+           const rr = gr.e.register(Dr);
+           let Wr = !0;
+           const or = rr => {
+             const or = wr.current,
+               mr = Rr.j.openCharacter(ar.current, pr);
+             if (wr.current = mr, Br = mr, or) {
+               or.close();
+               const {
+                 width: rr,
+                 height: Wr
+               } = fr.current;
+               rr > 0 && Wr > 0 && mr.resize(rr, Wr)
+             }
+             kr.current = {}, cr(!1), mr.ready.then((() => {
+               if (Wr && wr.current === mr)
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L928-L933` → after: `L182-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L182-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L182-L196) · [Before (L928-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L928-L933)

```diff
-               ...pt
-             },
-             Ut = new Set;
-           for (const Gt of (0, Rp.l)(ht)) {
-             const [tt, pt] = Gt.split("|");
-             Ut.has(tt) || (Ut.add(tt), bt[tt] = pt)
+             reopen: () => {
+               or(!0)
+             }
+           };
+           return Nr.push(mr), () => {
+             Wr = !1, rr();
+             const or = wr.current;
+             Br === or && (or.resetCamera(), Br = null), or.close(), wr.current = null;
+             const xr = Nr.indexOf(mr);
+             if (Nr.splice(xr, 1), xr === Nr.length && xr > 0) {
+               const rr = Nr[xr - 1];
+               queueMicrotask((() => {
+                 Nr.at(-1) === rr && null === Br && Rr.j.sharesCharacter() && rr.reopen()
+               }))
+             }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L935-L937` → after: `L198-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L198-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L198-L206) · [Before (L935-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L935-L937)

```diff
-           return {
-             cosmetics: bt,
-             badge: Lt
+         }), []), (0, mr.useEffect)((() => {
+           Cr <= 0 || Ar <= 0 || wr.current.resize(Cr, Ar)
+         }), [Cr, Ar]), (0, mr.useEffect)((() => {
+           if (!hr) return;
+           const rr = kr.current;
+           for (const Wr of Vr.p) {
+             const or = null === Kr || void 0 === Kr ? void 0 : Kr[Wr],
+               mr = rr[Wr];
+             or && or !== mr ? wr.current.setCosmetic(Wr, or) : !or && mr && Or.current[Wr] && wr.current.setCosmetic(Wr, Or.current[Wr])
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L939-L977` → after: `L208-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L208-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L208-L227) · [Before (L939-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L939-L977)

```diff
-         }(ot.items, {
-           ...Rt.getPlayerCosmetics()
-         }))),
-         [Pt, gt] = (0, Lt.useState)("arrive"),
-         [Zt, wt] = (0, Lt.useState)(0),
-         [xt, Ht] = (0, Lt.useState)(!1),
-         [Vt, ct] = (0, Lt.useState)(!1),
-         [zt, Et] = (0, Lt.useState)(!1),
-         St = (0, Lt.useRef)(null),
-         Jt = (0, Lt.useRef)(null),
-         Up = {
-           box: (0, Lt.useRef)(null),
-           body: (0, Lt.useRef)(null),
-           lid: (0, Lt.useRef)(null),
-           seam: (0, Lt.useRef)(null),
-           character: (0, Lt.useRef)(null),
- ... (23 more removed lines; see GitHub link above)
+           kr.current = {
+             ...Kr
+           }, Jr.current = !0, Hr()
+         }), [Kr, hr, Hr]), (0, mr.useEffect)((() => {
+           hr && wr.current.playEmote(null !== Lr && void 0 !== Lr ? Lr : null)
+         }), [Lr, lr, hr]), (0, mr.useEffect)((() => {
+           hr && 0 === Mr.current && wr.current.setNametag(null !== Fr && void 0 !== Fr ? Fr : null)
+         }), [Fr, hr]), (0, mr.useEffect)((() => {
+           if (!hr || null === Qr) return;
+           const rr = wr.current,
+             {
+               pitch: Wr,
+               radius: or
+             } = dr.c[pr];
+           if ((0, Xr.e)()) return rr.setOrbit({
+             yaw: Qr + Ur,
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L979-L1004` → after: `L229-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L229-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L229-L239) · [Before (L979-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L979-L1004)

```diff
-         window.addEventListener("resize", Rt),
-           function(tt) {
-             for (const pt of ["wobble", "pop", "sparkle", "sting"]) Xt.c.preload(ut(pt, tt))
-           }(Mt), gt("arrive");
-         const At = new Ft({
-           box: Up.box.current,
-           body: Up.body.current,
-           lid: Up.lid.current,
-           seam: Up.seam.current,
-           character: Up.character.current,
-           ring: Up.ring.current,
-           beam: Up.beam.current,
-           flash: Up.flash.current,
-           shake: Up.shake.current
-         }, {
-           tier: Mt,
- ... (10 more removed lines; see GitHub link above)
+           const mr = performance.now();
+           let xr = 0;
+           const Vr = Zr => {
+             wr.current === rr && (rr.setOrbit({
+               yaw: Qr + (Zr - mr) / 6e3 * 2 * Math.PI,
+               pitch: Wr,
+               radius: or
+             }), xr = requestAnimationFrame(Vr))
+           };
+           return xr = requestAnimationFrame(Vr), () => {
+             cancelAnimationFrame(xr), Br === rr && rr.resetCamera()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1006-L1148` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L241-L243) · [Before (L1006-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1006-L1148)

```diff
-         });
-         return Jt.current = At, At.arrive(), () => {
-           window.removeEventListener("resize", Rt), At.dispose(), Lt && (! function(tt) {
-             if (tt.frameMs.length < 10) return;
-             const pt = [...tt.frameMs].sort(((tt, pt) => tt - pt)),
-               ht = {
-                 frames: pt.length,
-                 medianFps: Math.round(1e3 / Math.max(pt[Math.floor(pt.length / 2)], 1)),
-                 p95FrameMs: Math.round(pt[Math.floor(.95 * pt.length)])
-               };
-             window.giftOpeningFrames = ht, console.info("[gift-opening] frames", ht)
-           }(Lt), Lt.stop())
-         }
-       }), [Zt]);
-       const Gp = () => {
-           (0, Qt.e)(pt)
- ... (127 more removed lines; see GitHub link above)
+         }), [hr, Qr]), (0, Sr.jsx)("div", {
+           className: "CharCustomisationPreview",
+           ref: ar
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1150-L1151` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L245) · [Before (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1150-L1151)

```diff
-       })
-     }
+       })))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1153` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L247) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1153)

```diff
-   37510: (tt, pt, ht) => {
+   37486: (rr, Wr, or) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1155` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L249) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1155)

```diff
-       e: () => At
+       c: () => Vr
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1177` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L271) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1177)

```diff
-   40324: (tt, pt, ht) => {
+   37478: (rr, Wr, or) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1179-L1182` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L273-L274) · [Before (L1179-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1179-L1182)

```diff
-       b: () => At,
-       d: () => et,
-       g: () => bt,
-       i: () => Ut
+       c: () => Vr,
+       d: () => gr
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1184-L1185` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L276-L277) · [Before (L1184-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1184-L1185)

```diff
-     var Lt = ht(723),
-       Rt = ht(3028);
+     var mr = or(1856),
+       xr = or(37486);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1188` → after: `L280-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L280-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L280-L284) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1188)

```diff
-       return tt === (0, Rt.d)().fS ? (0, Rt.d)().LJ : tt
+       var Wr;
+       return {
+         ...xr.c.store,
+         yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1192-L1193` → after: `L288-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L288-L290) · [Before (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1192-L1193)

```diff
-       const ht = At(pt);
-       return String(ht) === String(tt.LJ) ? tt.LJ : ht
+       rr instanceof Promise ? rr.then(Wr).catch((rr => {
+         console.error("Couldn't open the preview", rr)
+       })) : Wr(rr)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1246-L1250` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L294-L295) · [Before (L1246-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1246-L1250)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Gt.i, this._howl = (0, Ut.countDecodesAs)(new At.Howl({
-           src: [...(0, Lt.s)(tt).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Zr(rr, (rr => {
+           this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1253-L1317` → after: `L298-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L298-L300) · [Before (L1253-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1253-L1317)

```diff
-       play() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const pt = this._howl.play(bt.e);
-         tt && this._howl.loop(!0, pt);
-         let ht = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), pt);
-         const Lt = {
-           stop: () => {
-             var tt;
-             return null === (tt = this.liveHowl()) || void 0 === tt || tt.stop(pt), Lt
-           },
-           fade: (tt, ht, Rt) => {
-             var At;
-             return null === (At = this.liveHowl()) || void 0 === At || At.fade(tt, ht, Rt, pt), Lt
-           },
-           rate: tt => {
- ... (49 more removed lines; see GitHub link above)
+       show(rr) {
+         var Wr;
+         this.view = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.show(rr)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1319-L1320` → after: `L302-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L302-L307) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1319-L1320)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       resize(rr, Wr) {
+         var or;
+         this.size = {
+           width: rr,
+           height: Wr
+         }, null === (or = this.opened) || void 0 === or || or.resize(rr, Wr)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1322-L1323` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L309-L311) · [Before (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1322-L1323)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       close() {
+         var rr;
+         this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1325-L1327` → after: `L313-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L313-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L313-L322) · [Before (L1325-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1325-L1327)

```diff
-       unloadOnceIdle() {
-         (0, bt.g)(this._howl, (() => {
-           this._unloaded = !0
+     }
+     class Rr {
+       constructor(rr) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), Zr(rr, (rr => {
+           if (this.closed) rr.close();
+           else {
+             this.opened = rr, null !== this.size && rr.resize(...this.size);
+             for (const [Wr, or] of this.cosmetics) rr.setCosmetic(Wr, or);
+             null !== this.armour && rr.setArmour(this.armour), this.still && rr.setStill(!0), this.parked && rr.setParked(!0)
+           }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1330-L1331` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L325-L326) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1330-L1331)

```diff
-       setGlobalVolume(tt) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
+       get dev() {
+         return this.opened.dev
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1333-L1360` → after: `L328-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L328-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L328-L374) · [Before (L1333-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1333-L1360)

```diff
-       _setPannerAttr(tt) {
-         let {
-           id: pt,
-           coneInnerAngle: ht = 360,
-           coneOuterAngle: Lt = 360,
-           coneOuterGain: Rt = 0,
-           distanceModel: At = "inverse",
-           maxDistance: bt = 1e3,
-           panningModel: Ut = "HRTF",
-           refDistance: Gt = Ot.k,
-           rolloffFactor: et = 1
-         } = tt;
-         const kt = this.liveHowl();
-         if (null === kt) return;
-         kt.pannerAttr({
-           coneOuterAngle: Lt
- ... (12 more removed lines; see GitHub link above)
+       isReady() {
+         var rr, Wr;
+         return null !== (rr = null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.isReady()) && void 0 !== rr && rr
+       }
+       setCosmetic(rr, Wr) {
+         var or;
+         this.cosmetics.set(rr, Wr), null === (or = this.opened) || void 0 === or || or.setCosmetic(rr, Wr)
+       }
+       setNametag(rr) {
+         var Wr;
+         null === (Wr = this.opened) || void 0 === Wr || Wr.setNametag(rr)
+       }
+       playEmote(rr) {
+         var Wr;
+         null === (Wr = this.opened) || void 0 === Wr || Wr.playEmote(rr)
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1365-L1368` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L379) · [Before (L1365-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1365-L1368)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Kt.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rt.m.subscribe("appManagerUpdated|soundVolume", (tt => {
-           const pt = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const ht of pt) ht.setGlobalVolume(tt)
-         }))
+         this.host = null, this.makeDefault = null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1370-L1410` → after: `L381-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L381-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L381-L390) · [Before (L1370-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1370-L1410)

```diff
-       play(tt, pt) {
-         var ht;
-         let At, bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (ht = (0, Tt.d)()) || void 0 === ht ? void 0 : ht.LJ,
-           Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ot.i,
-           Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ot.k,
-           kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var rt;
-         (0, Tt.d)() ? At = !!Array.isArray(bt) || (0, et.b)(bt) !== (null === (rt = (0, Tt.d)()) || void 0 === rt ? void 0 : rt.LJ): At = !1;
-         const ft = (0, Lt.i)(tt),
-           it = this.loadSound(At ? this.spatialSounds : this.stereoSounds, tt);
-         if (!At) {
-           const tt = it.play(kt);
-           return tt.setRelativeVolume(pt), tt
-         }
-         const qt = (0, Tt.d)(),
-           ot = Array.isArray(bt) ? bt : qt.fC.EY(bt),
- ... (25 more removed lines; see GitHub link above)
+       setHost(rr) {
+         this.host = rr
+       }
+       setDefaultHost(rr) {
+         this.makeDefault = rr
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1412-L1414` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L392) · [Before (L1412-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1412-L1414)

```diff
-         return Yt = it.play(kt), Yt.setRelativeVolume(pt), Yt.setPannerAttr({
-           refDistance: Gt
-         }), Yt.setPosition([ot[0], ot[1] + Rt.e.Di * Rt.e.playerEyeToHeightRatio, ot[2]]), !kt && (0, Qt.i)() && (0, Qt.f)(ft, tt, ot[0] - It[0], ot[2] - It[2]), Yt
+         return this.host
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1416-L1419` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L394-L395) · [Before (L1416-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1416-L1419)

```diff
-       preload(tt) {
-         const pt = (0, Lt.o)(tt) ? [tt] : (0, Lt.u)(tt);
-         if (0 === pt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
-         for (const ht of pt) this.loadSound(this.stereoSounds, ht)
+       openMob(rr) {
+         return new dr(this.current().openMob(rr))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1421-L1437` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L397-L398) · [Before (L1421-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1421-L1437)

```diff
-       preloadAtIdle(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ot.e;
-         const ht = tt.filter((tt => !this.idlePreloads.has(tt)));
-         for (const Rt of ht) this.idlePreloads.add(Rt);
-         const Lt = this.idlePreloadGeneration;
-         (0, qt.e)(ht, {
-           ...pt,
-           pA: () => Lt !== this.idlePreloadGeneration,
-           fetchFile: tt => {
-             this.idlePreloads.delete(tt);
-             try {
-               return this.preload(tt), Promise.resolve()
-             } catch (pt) {
-               return Promise.reject(pt)
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+       openPet(rr) {
+         return new dr(this.current().openPet(rr))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1439-L1447` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L400-L401) · [Before (L1439-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1439-L1447)

```diff
-       loadSound(tt, pt) {
-         const ht = tt[pt];
-         if (ht) return ht;
-         const Rt = this.makeSound(tt, pt);
-         for (const bt of null !== (At = (0, Lt.p)(pt)) && void 0 !== At ? At : []) {
-           var At;
-           tt[bt] || this.makeSound(tt, bt)
-         }
-         return Rt
+       openMobLineup(rr) {
+         return new dr(this.current().openMobLineup(rr))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1449-L1452` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L403-L404) · [Before (L1449-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1449-L1452)

```diff
-       makeSound(tt, pt) {
-         (0, ot.f)(pt);
-         const ht = new Mt(pt);
-         return ht.setGlobalVolume(ft.b.get("soundVolume")), tt[pt] = ht, ht
+       client() {
+         return this.current().client
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1454-L1455` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L406-L407) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1454-L1455)

```diff
-       freeSoundsAfterGame() {
-         (0, It.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1457-L1459` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/257.js#L409-L410) · [Before (L1457-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/257.js#L1457-L1459)

```diff
-       freeSounds() {
-         for (const tt of [this.stereoSounds, this.spatialSounds])
-           for (const [pt, ht] of Object.entries(tt)) !it.b.has((0, Lt.i)(pt)) && ht.loaded() && (ht.unloadOnceIdle(), delete tt[pt])
+       openCharacter(rr, Wr) {
+         return new Rr(this.current().openCharacter(rr, Wr))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L4)

```diff
-   40292: (tt, pt, ht) => {
+   40083: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L6)

```diff
-       default: () => Lp
+       GiftOpening: () => ZW
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L12` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L27) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L12)

```diff
-     var Lt = ht(64);
-     const Rt = "newPlayerDeal",
-       At = 36e5,
-       bt = [4, 12, 20, 20, 30];
-     const Ut = 12 * At;
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1329),
+       dr = or(20),
+       Rr = or(1776),
+       gr = or(37486),
+       Xr = or(6268),
+       nr = or(1733),
+       Sr = or(1644),
+       Er = or(3894),
+       Br = or(4475),
+       Nr = or(3880),
+       Ur = or(1267),
+       zr = or(5468),
+       Dr = or(1425);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L15` → after: `L30-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L30-L93) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L15)

```diff
-       return tt - Ut
+       let {
+         wrap: Wr,
+         className: or,
+         rootRef: mr,
+         bodyRef: xr,
+         lidRef: Zr,
+         seamRef: dr
+       } = rr;
+       const Rr = pr[Wr];
+       return (0, Dr.jsxs)("div", {
+         className: Vr()("GiftBox", `GiftBoxWrap_${Wr}`, or),
+         ref: mr,
+         children: [(0, Dr.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, Dr.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L18-L20` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L99-L109) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L18-L20)

```diff
-     function et(tt, pt, ht) {
-       const Lt = Gt(ht);
-       return pt >= Lt && pt < ht && (null === tt.lastShownAt || tt.lastShownAt < Lt)
+     function Fr(rr, Wr) {
+       const [or] = Wr.cosmeticPacks;
+       return void 0 !== or ? (0, Qr.j)(or) : Wr.superDays > 0 ? rr("paymentHistory:superRankDays", {
+         count: Wr.superDays
+       }) : Wr.hyperDays > 0 ? rr("paymentHistory:hyperRankDays", {
+         count: Wr.hyperDays
+       }) : void 0 !== Wr.seasonPassLevel ? rr("paymentHistory:seasonPassLevel", {
+         level: Wr.seasonPassLevel
+       }) : rr("paymentHistory:premiumCurrency", {
+         count: Wr.premiumCurrency
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L23` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L112-L113) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L23)

```diff
-     function kt(tt, pt) {
+     function ar(rr) {
+       var Wr, or;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L25-L31` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L115-L120) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L25-L31)

```diff
-         arrival: ht,
-         now: Lt,
-         endsAt: Rt,
-         playedOnDevice: Ut
-       } = pt;
-       return !(Lt >= Rt || !Ut) && (!(!et(tt, Lt, Rt) && 0 !== tt.shownCount && null !== tt.lastShownAt) || "open" === ht && Lt - tt.lastShownAt >= (Gt = tt.shownCount, bt[Math.min(Math.max(Gt, 1), bt.length) - 1] * At));
-       var Gt
+         t: mr
+       } = (0, Zr.v)(), xr = (0, lr.e)(null !== (Wr = rr.message) && void 0 !== Wr ? Wr : "");
+       return null === xr ? null : mr(xr.key, {
+         name: rr.recipientName,
+         tier: null !== (or = rr.tierLabel) && void 0 !== or ? or : ""
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L63-L65` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L125-L126) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L63-L65)

```diff
-         shownView: pt,
-         close: ht,
-         shownAt: Rt
+         gift: Wr,
+         shown: or
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L69-L86` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L130) · [Before (L69-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L69-L86)

```diff
-       } = (0, dt.A)(), bt = (0, Xt.L)(), {
-         purchaseUnderWay: Ut,
-         notice: Gt,
-         needsLogin: et,
-         buyPack: kt
-       } = (0, Ft.c)("popup", (() => {
-         ht(!1)
-       })), mt = null === bt;
-       (0, Lt.useEffect)((() => {
-         mt && ht(!1)
-       }), [mt, ht]);
-       const Tt = null !== bt && void 0 !== bt ? bt : pt;
-       (0, Lt.useLayoutEffect)((() => {
-         Rt.current = performance.now()
-       }), [Rt]);
-       const Ot = tt => {
- ... (2 more removed lines; see GitHub link above)
+       } = (0, Zr.v)(), xr = ar(Wr);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L88` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L132-L134) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L88)

```diff
-         className: "NewPlayerDealPopup",
+         className: Vr()("GiftOpeningCard", {
+           GiftOpeningCardShown: or
+         }),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L90-L91` → after: `L136-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L136-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L136-L140) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L90-L91)

```diff
-           className: "NewPlayerDealPopupTitle",
-           children: At("newPlayerDeal:title")
+           className: "GiftOpeningItem SmallTextBold",
+           children: Fr(mr, Wr.items)
+         }), null !== xr && (0, Dr.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: xr
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L93-L125` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L142-L143) · [Before (L93-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L93-L125)

```diff
-           className: "NewPlayerDealPopupSub",
-           children: At("newPlayerDeal:samePrice")
-         }), (0, nt.jsx)(Pt.d, {
-           className: "NewPlayerDealClockBig",
-           endsAt: Tt.endsAt,
-           children: (0, nt.jsx)("span", {
-             className: "NewPlayerDealClockLimit",
-             children: At("newPlayerDeal:limit")
-           })
-         }), (0, nt.jsx)(Pt.g, {
-           view: Tt,
-           needsLogin: et,
-           busy: Ut,
-           highlight: null,
-           lit: !0,
-           limitBelow: !1,
- ... (17 more removed lines; see GitHub link above)
+           className: "GiftOpeningFrom SmallTextLight",
+           children: Wr.senderName
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L132-L133` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L150) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L132-L133)

```diff
-         arm: pt,
-         children: ht
+         gift: Wr
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L135-L137` → after: `L152-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L152-L156) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L135-L137)

```diff
-       return (0, Lt.useEffect)((() => {
-         (0, Xt.B)(!0)
-       }), []), (0, Xt.N)(pt, "popup"), ht
+       const or = ar(Wr);
+       return null === or ? null : (0, Dr.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${or}"`
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L141-L143` → after: `L160-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L160-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L160-L216) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L141-L143)

```diff
-       let pt = null;
-       const ht = {
-         current: 1 / 0
+       let {
+         gift: Wr,
+         preview: or,
+         analyticsValue: mr,
+         onReplay: xr,
+         onClose: Vr
+       } = rr;
+       const {
+         t: gr
+       } = (0, Zr.v)(), {
+         gameState: Xr
+       } = (0, dr.s)(["gameState"]), Er = !or && Wr.items.cosmeticPacks.length > 0 && !(0, dr.h)(Xr);
+       return (0, Dr.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [or && (0, Dr.jsxs)(nr.e, {
+           className: "GiftOpeningButton",
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L145-L154` → after: `L218-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L218-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L218-L359) · [Before (L145-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L145-L154)

```diff
-       let Lt = () => {};
-       It.NotificationProvider.showCustomPopup({
-         body: Rt => (Lt = Rt, (0, nt.jsx)(Zt, {
-           arm: tt.arm,
-           children: (0, nt.jsx)(vt, {
-             shownView: tt,
-             close: tt => {
-               pt ??= tt, Rt()
-             },
-             shownAt: ht
+ 
+     function cr(rr, Wr) {
+       return "sting" === rr ? Or[Wr] : kr[rr]
+     }
+ 
+     function br(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         wr.e.play(cr(rr, Wr), hr[rr]).rate(Math.pow(2, 2 * or / 12))
+       } catch (mr) {
+         console.warn("[gift-opening] a sound failed to play", mr)
+       }
+     }
+     const Gr = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class tr {
+       constructor(rr, Wr) {
+ ... (126 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L156-L165` → after: `L361-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L361-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L361-L551) · [Before (L156-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L156-L165)

```diff
-         })),
-         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
-         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
-         dismiss: () => {
-           (0, gt.g)(ht.current, performance.now()) || Lt()
-         },
-         unlockPointerKey: "NewPlayerDealPopup"
-       }).getResult().then((ht => {
-         (0, Xt.B)(!1), !1 !== pt && "notificationTornDown" !== ht && (0, Xt.y)("new_player_deal.close", (0, gt.c)(tt.arm, "popup"))
-       }))
+         })), dr.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, dr, {
+           duration: xr,
+           easing: "linear"
+         });
+         const Rr = this.parts.box.querySelector(".GiftBoxCracks");
+         Rr && this.animate(Rr, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: xr,
+           easing: "steps(3, end)"
+         });
+ ... (175 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L167-L170` → after: `L553-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L553-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L553-L598) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L167-L170)

```diff
-     const Nt = 2500,
-       wt = 6e4;
-     const xt = 500,
-       Ht = 6e4;
+     var er = or(4638);
+     const Ir = {
+       2: 500,
+       3: 1200
+     };
+     const vr = {
+       1: {
+         arriveMs: 450,
+         wobbles: [5, 9],
+         chargeMs: 500,
+         hitStopMs: 80,
+         revealAt: 700,
+         cardAt: 1050,
+         buttonsAt: 2400,
+         burstParticles: 50,
+         flashAlpha: .25,
+ ... (30 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L173-L179` → after: `L601-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L601-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L601-L620) · [Before (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L173-L179)

```diff
-       const pt = Date.now() + Ht;
-       return new Promise((ht => {
-         const Lt = () => {
-           tt() ? (0, Mt.g)() || It.NotificationProvider.hasPopup() || (0, Dt.l)() || (0, Xt.p)() || null !== Ot.b.get("openEverythingMenuName") ? Date.now() > pt ? ht(!1) : setTimeout(Lt, xt) : ht(!0) : ht(!1)
-         };
-         Lt()
-       }))
+       const Wr = vr[rr];
+       return {
+         ...Wr,
+         burstAt: Wr.chargeMs + Wr.hitStopMs
+       }
+     }
+     const Jr = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function qr(rr, Wr, or) {
+       const mr = document.createElement("canvas"),
+         xr = Math.ceil(rr * Wr);
+       mr.width = xr, mr.height = xr;
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L186-L187` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L624-L626) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L186-L187)

```diff
-       var ht;
-       return (null === (ht = Et) || void 0 === ht ? void 0 : ht.accountId) === pt && Et.shownCount === tt.shownCount
+       return qr(16, Wr, ((Wr, or) => {
+         Wr.fillStyle = rr, Wr.fillRect(.3 * or, 0, .4 * or, or)
+       }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L191-L220` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L630-L632) · [Before (L191-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L191-L220)

```diff
-       return !!St(pt, ht) && (Et = null, (0, Xt.t)(ht), yt(tt), !0)
-     }
-     async function tp(tt, pt, ht, Lt) {
-       if (zt) return !1;
-       let Rt;
-       zt = !0;
-       try {
-         Rt = await async function(tt) {
-           const {
-             newPlayerDeal: pt,
-             counted: ht
-           } = await (0, ot.postJsonWithMetricsCookiesAndJsonResponse)(`${qt.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: tt
-           }, {
-             retries: 1
-           });
- ... (14 more removed lines; see GitHub link above)
+       return qr(14, or, ((or, mr) => {
+         or.fillStyle = Wr, or.fillRect(0, 0, mr, mr), or.fillStyle = rr, or.fillRect(0, 0, mr, .35 * mr)
+       }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L224-L298` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L635-L642) · [Before (L224-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L224-L298)

```diff
-     function hp(tt, pt, ht, Rt, At) {
-       var bt;
-       const {
-         gameState: Ut
-       } = (0, Ot.l)(["gameState"]), Tt = "landingPage" === Ut, {
-         pointing: rt
-       } = (0, Bt.g)(), ft = (0, Lt.useRef)(rt);
-       ft.current = rt;
-       const Kt = (0, Lt.useRef)(tt);
-       Kt.current = tt;
-       const qt = (0, Lt.useRef)(pt);
-       qt.current = pt;
-       const ot = (0, Lt.useRef)(ht);
-       ot.current = ht;
-       const [It, Dt] = (0, Lt.useState)(null), Mt = (0, Lt.useRef)(0), Ct = (0, Lt.useRef)(0), jt = (0, Lt.useRef)(!1), lt = (0, Lt.useCallback)((tt => {
-         "open" === function(tt) {
- ... (59 more removed lines; see GitHub link above)
+     function Tr(rr, Wr) {
+       return qr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Wr, ((Wr, or) => {
+         const mr = or / 2;
+         Wr.fillStyle = rr, Wr.beginPath();
+         for (let rr = 0; rr < 10; rr++) {
+           const or = rr % 2 === 0 ? mr : .45 * mr,
+             xr = -Math.PI / 2 + rr * Math.PI / 5;
+           Wr.lineTo(mr + Math.cos(xr) * or, mr + Math.sin(xr) * or)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L300` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L644-L645) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L300)

```diff
-       }), [It, st, Rt])
+         Wr.closePath(), Wr.fill()
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L303-L392` → after: `L648-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L648-L652) · [Before (L303-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L303-L392)

```diff
-     function Lp() {
-       const {
-         userContext: tt
-       } = (0, jt.d)(), pt = (0, rt.usePurchasesAllowed)(), [ht, At] = (0, Lt.useState)(st.j);
-       (0, Lt.useEffect)((() => (At((0, st.j)()), (0, st.l)(At))), []);
-       const bt = (0, Xt.d)(tt);
-       ! function(tt, pt, ht) {
-         const [At, bt] = (0, Lt.useState)(0);
-         (0, Lt.useEffect)((() => {
-           if (!pt || null === tt) return;
-           if (null !== ht) return void(0, Xt.A)(tt, (0, st.f)());
-           if (null !== (0, Xt.g)(tt)) return;
-           let Lt, At = !1;
-           return (0, Kt.getBillingClient)().getOfferings(Rt).then((pt => {
-             let {
-               offering: ht
- ... (74 more removed lines; see GitHub link above)
+     function Yr(rr, Wr) {
+       return qr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Wr, ((Wr, or) => {
+         const mr = Wr.createRadialGradient(or / 2, or / 2, 0, or / 2, or / 2, or / 2);
+         mr.addColorStop(0, "rgba(255,255,255,1)"), mr.addColorStop(.25, rr), mr.addColorStop(1, "rgba(0,0,0,0)"), Wr.fillStyle = mr, Wr.fillRect(0, 0, or, or)
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L394-L411` → after: `L654-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L654-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L654-L697) · [Before (L394-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L394-L411)

```diff
-   },
-   37517: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => rt,
-       g: () => Kt
-     });
-     ht(37523);
-     var Lt = ht(64),
-       Rt = ht(1330),
-       At = ht.n(Rt),
-       bt = ht(1418),
-       Ut = ht(1762),
-       Gt = ht(4252),
-       et = ht(1679),
-       kt = ht(3907),
-       mt = ht(4559),
- ... (2 more removed lines; see GitHub link above)
+     const sr = {
+       classic: rr => [Hr("#e63946", rr), Hr("#ffffff", rr), Hr("#ffd166", rr), Hr("#2a9d8f", rr), Tr("#ffd166", rr, 14)],
+       blocks: rr => [ur("#6abe30", "#8a5a33", rr), ur("#8a5a33", "#6d4426", rr), ur("#9da3a6", "#7b8083", rr), ur("#7ff3f0", "#3fb7c0", rr)],
+       sweater: rr => [Yr("#ffffff", rr, 18), Yr("#dff3ff", rr, 12), Tr("#ffffff", rr, 12)],
+       festive: rr => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Wr => function(rr, Wr) {
+         return qr(26, Wr, ((Wr, or) => {
+           Wr.font = `${Math.round(.8*or)}px sans-serif`, Wr.textAlign = "center", Wr.textBaseline = "middle", Wr.fillText(rr, or / 2, or / 2 + .05 * or)
+         }))
+       }(Wr, rr)))
+     };
+     const yr = {
+       classic: {
+         gravity: 1e3,
+         speed: [380, 760],
+         lifeMs: [1e3, 1500],
+         drag: .35,
+ ... (28 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L414-L426` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L700-L701) · [Before (L414-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L414-L426)

```diff
-       let {
-         endsAt: pt,
-         className: ht,
-         children: Lt
-       } = tt;
-       return (0, Ot.jsxs)("span", {
-         className: At()("NewPlayerDealClock", ht),
-         children: [(0, Ot.jsx)(et.e, {
-           name: "hourglass"
-         }), (0, Ot.jsx)(Gt.g, {
-           toTime: pt
-         }), Lt]
-       })
+       let [Wr, or] = rr;
+       return Wr + Math.random() * (or - Wr)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L430-L490` → after: `L705-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L705-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L705-L765) · [Before (L430-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L430-L490)

```diff
-       let {
-         offered: pt,
-         needsLogin: ht,
-         busy: Lt,
-         highlight: Rt,
-         lit: Gt,
-         onBuy: et
-       } = tt;
-       const {
-         t: rt
-       } = (0, bt.A)(), {
-         pack: ft
-       } = pt, Kt = (0, mt.g)(pt.package);
-       return (0, Ot.jsxs)("div", {
-         className: At()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: Rt
- ... (45 more removed lines; see GitHub link above)
+       return rr[Math.floor(Math.random() * rr.length)]
+     }
+     class jr {
+       constructor(rr, Wr) {
+         var or, mr, xr;
+         this.canvas = rr, this.options = Wr, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const Wr = Math.min(rr - this.lastAt, 50);
+           this.lastAt = rr, this.spawnLingering(Wr), this.step(Wr), this.draw();
+           const or = rr < this.embersUntil || rr < this.rainUntil;
+           this.frame = this.particles.length > 0 || or ? requestAnimationFrame(this.yn) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = rr.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Wr.phone ? 1.5 : 2), this.sprites = (or = Wr.wrap, mr = Jr[Wr.tier], xr = this.scale, {
+           burst: sr[or](xr),
+           spark: Yr(mr, xr),
+           rain: [Tr("#ffc83d", xr, 16), Hr("#ffc83d", xr), Hr("#fff1b8", xr)]
+         }), this.resize()
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L492-L493` → after: `L767-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L767-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L767-L885) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L492-L493)

```diff
-         })]
-       })
+         }
+       }
+       burst(rr, Wr, or, mr) {
+         const xr = yr[this.options.wrap];
+         for (let Vr = 0; Vr < this.count(or); Vr++) {
+           const or = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             Vr = ir(xr.speed);
+           this.add({
+             sprite: Pr(this.sprites.burst),
+             x: rr + 30 * (Math.random() - .5),
+             y: Wr,
+             vx: Math.cos(or) * Vr,
+             iG: Math.sin(or) * Vr,
+             gravity: xr.gravity,
+             drag: xr.drag,
+             spin: 14 * (Math.random() - .5),
+ ... (103 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L498-L504` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L896) · [Before (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L498-L504)

```diff
-         view: pt,
-         needsLogin: ht,
-         busy: Rt,
-         highlight: Ut,
-         lit: Gt = !1,
-         limitBelow: et = !0,
-         onBuy: kt
+         request: Wr
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L508-L515` → after: `L900-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L900-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L900-L1117) · [Before (L508-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L508-L515)

```diff
-       } = (0, bt.A)();
-       return (0, Ot.jsxs)("div", {
-         className: At()("NewPlayerDealPacks", pt.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [pt.packs.map(((tt, pt) => (0, Ot.jsxs)(Lt.Fragment, {
-           children: [pt > 0 && (0, Ot.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, Ot.jsx)("i", {})
+       } = (0, Zr.v)(), {
+         userContext: xr
+       } = (0, Ur.d)(), {
+         gift: pr,
+         preview: lr
+       } = Wr, {
+         isTouchScreen: Qr
+       } = (0, dr.s)(["isTouchScreen"]), Fr = function(rr) {
+         var Wr;
+         const or = er.k.find((Wr => Wr.id === rr));
+         return null !== (Wr = null === or || void 0 === or ? void 0 : or.id) && void 0 !== Wr ? Wr : "classic"
+       }(pr.wrap), ar = (Or = pr.gems) >= Ir[3] ? 3 : Or >= Ir[2] ? 2 : 1;
+       var Or;
+       const kr = `${Fr}:t${ar}`,
+         [hr] = (0, mr.useState)((() => function(rr, Wr) {
+           const [or] = rr.cosmeticPacks;
+ ... (202 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L517-L523` → after: `L1119-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1119-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L1119-L1128) · [Before (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L517-L523)

```diff
-             offered: tt,
-             needsLogin: ht,
-             busy: Rt,
-             highlight: Ut === tt.pack.packageId,
-             lit: Gt,
-             onBuy: () => {
-               kt(tt)
+             gift: pr,
+             shown: "card" === br || "done" === br
+           }), "done" !== br && (0, Dr.jsx)("button", {
+             type: "button",
+             className: "GiftOpeningTap",
+             "data-pad-default-focus": !0,
+             "aria-label": or("giftOpening:tapToOpen"),
+             onClick: () => {
+               var rr;
+               ("wait" !== br || dW) && (null === (rr = yr.current) || void 0 === rr || rr.tap())
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L526-L532` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L1145) · [Before (L526-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L526-L532)

```diff
-         }, tt.pack.packageId))), et && (0, Ot.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, Ot.jsx)("span", {
-             className: "NewPlayerDealLimit",
-             children: mt("newPlayerDeal:limit")
-           })
-         })]
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L536` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L1149) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L536)

```diff
-   37525: (tt, pt, ht) => {
+   37486: (rr, Wr, or) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L541-L566` → after: `L1153-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1153-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L1153-L1177) · [Before (L541-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L541-L566)

```diff
-     ht(37523);
-     var Lt = ht(4337),
-       Rt = ht(1797),
-       At = ht(4327),
-       bt = ht(4375),
-       Ut = ht(4402),
-       Gt = ht(4354),
-       et = ht(1418),
-       kt = ht(1631),
-       mt = ht(1345),
-       Tt = ht(1762),
-       Ot = ht(1679),
-       rt = ht(3907),
-       ft = ht(4269),
-       Kt = ht(4235),
-       it = ht(4238),
- ... (10 more removed lines; see GitHub link above)
+     const mr = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       xr = {
+         ...mr,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       Vr = {
+         player: mr,
+         store: xr,
+         showcase: {
+           ...xr,
+ ... (9 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L569-L576` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L1180) · [Before (L569-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L569-L576)

```diff
-       kt.NotificationProvider.showCustomPopup({
-         body: pt => (0, ot.jsx)(Bt, {
-           gems: tt,
-           close: pt
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return rr === (0, mr.f)().WH ? (0, mr.f)().ZH : rr
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L578-L603` → after: `L1182-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1182-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L1182-L1339) · [Before (L578-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L578-L603)

```diff
- 
-     function Bt(tt) {
-       let {
-         gems: pt,
-         close: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, et.A)();
-       return (0, ot.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, ot.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, ot.jsx)(Ot.e, {
-             name: "circle-check"
-           }), (0, ot.jsx)(rt.b, {
- ... (10 more removed lines; see GitHub link above)
+   },
+   40089: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Cr
+     });
+     var mr = or(40094),
+       xr = or(860),
+       Vr = or(7071),
+       Zr = or(40100),
+       dr = or(40105),
+       Rr = or(40157),
+       gr = or(40112),
+       Xr = or(440),
+       nr = or.n(Xr),
+       Sr = or(3030),
+       Er = or(40151),
+ ... (142 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L605-L651` → after: `L1341-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1341-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L1341-L1386) · [Before (L605-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L605-L651)

```diff
- 
-     function Dt(tt) {
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: ht
-       } = (0, mt.d)(), Rt = (tt, ht) => {
-         pt(), (0, At.c)(tt, ht, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: Ut,
-         notice: et,
-         buy: kt
-       } = (0, bt.b)(Rt), Tt = (0, Gt.usePageBillingEligible)(ht), Ot = (0, it.j)(), rt = null === Ot ? !Tt : Ot.guest && !ht.isLoggedIn();
-       return {
-         purchaseUnderWay: Ut,
- ... (31 more removed lines; see GitHub link above)
+     const Cr = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ur.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Br.l.subscribe("appManagerUpdated|soundVolume", (rr => {
+           const Wr = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const or of Wr) or.setGlobalVolume(rr)
+         }))
+       }
+       play(rr, Wr) {
+         var or;
+         let Vr, Zr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (or = (0, Sr.f)()) || void 0 === or ? void 0 : or.ZH,
+           dr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Er.e,
+           Rr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Er.i,
+           Xr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var Br;
+         (0, Sr.f)() ? Vr = !!Array.isArray(Zr) || (0, gr.d)(Zr) !== (null === (Br = (0, Sr.f)()) || void 0 === Br ? void 0 : Br.ZH): Vr = !1;
+         const Nr = (0, mr.l)(rr),
+ ... (30 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L653-L654` → after: `L1388-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1388-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L1388-L1423) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L653-L654)

```diff
-             }(tt, ht, At)
-           })) : rt ? Rt(At.pack.packageId, null) : Qt((0, Kt.d)(ht), At)
+             })) return Fr
+         }
+         return lr = zr.play(Xr), lr.setRelativeVolume(Wr), lr.setPannerAttr({
+           refDistance: Rr
+         }), lr.setPosition([pr[0], pr[1] + xr.c.QE * xr.c.playerEyeToHeightRatio, pr[2]]), !Xr && (0, Lr.k)() && (0, Lr.i)(Nr, rr, pr[0] - Kr[0], pr[2] - Kr[2]), lr
+       }
+       preload(rr) {
+         const Wr = (0, mr.q)(rr) ? [rr] : (0, mr.v)(rr);
+         if (0 === Wr.length) throw new Error(`Invalid sound name ${rr} (no sound has it or starts with it)`);
+         for (const or of Wr) this.loadSound(this.stereoSounds, or)
+       }
+       preloadAtIdle(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
+         const or = rr.filter((rr => !this.idlePreloads.has(rr)));
+         for (const xr of or) this.idlePreloads.add(xr);
+         const mr = this.idlePreloadGeneration;
+ ... (20 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L658-L659` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/258.js#L1440) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/258.js#L658-L659)

```diff
-   },
-   37523: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L395) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/259.js#L4)

```diff
-   37529: (tt, pt, ht) => {
+   40074: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => oW
+     });
+     var mr = or(68);
+     const xr = "newPlayerDeal",
+       Vr = 36e5,
+       Zr = [4, 12, 20, 20, 30];
+     const dr = 12 * Vr;
+ 
+     function Rr(rr) {
+       return rr - dr
+     }
+ 
+     function gr(rr, Wr, or) {
+       const mr = Rr(or);
+ ... (376 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L6` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/259.js#L397-L398) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/259.js#L6)

```diff
-       d: () => Lt
+       e: () => Br,
+       f: () => Ur
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L8-L9` → after: `L400-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L400-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/259.js#L400-L659) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/259.js#L8-L9)

```diff
-     const Lt = 10
-   }
+     or(37502);
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1329),
+       dr = or(1733),
+       Rr = or(4262),
+       gr = or(1644),
+       Xr = or(3894),
+       nr = or(4583),
+       Sr = or(2873),
+       Er = or(1425);
+ 
+     function Br(rr) {
+       let {
+         endsAt: Wr,
+ ... (244 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/260.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/260.js#L2)

```diff
- export const ids = [259, 260];
+ export const ids = [260];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L241` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/260.js#L4) · [Before (L4-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L241)

```diff
-   40213: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Kt,
-       e: () => Ot,
-       g: () => ft
-     });
-     var Lt = ht(1330),
-       Rt = ht.n(Lt),
-       At = ht(4129),
-       bt = ht(40227),
-       Ut = ht(40247),
-       Gt = ht(1418),
-       et = ht(40222),
-       kt = ht(40239),
-       mt = ht(1504);
- 
- ... (222 more removed lines; see GitHub link above)
+   37512: (rr, Wr, or) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [259, 261];
+ export const ids = [260, 261];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L4)

```diff
-   45800: (tt, pt, ht) => {
+   40007: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L8-L10) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L7-L10)

```diff
-       f: () => mt
-     });
-     ht(45809);
-     var Lt = ht(1330),
+       h: () => Nr
+     });
+     var mr = or(1247),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L12-L32` → after: `L12-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L12-L23) · [Before (L12-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L12-L32)

```diff
-       At = ht(1418),
-       bt = ht(40222),
-       Ut = ht(45788),
-       Gt = ht(40239),
-       et = ht(45817),
-       kt = ht(1504);
- 
-     function mt() {
-       const {
-         t: tt
-       } = (0, At.A)();
-       return (0, kt.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: tt("achievements:unverifiedHint"),
-         children: tt("achievements:unverified")
-       })
- ... (5 more removed lines; see GitHub link above)
+       Vr = or(4122),
+       Zr = or(40019),
+       dr = or(40032),
+       Rr = or(1329),
+       gr = or(40013),
+       Xr = or(40026),
+       nr = or(1425);
+ 
+     function Sr(rr) {
+       let {
+         achievementKey: Wr,
+         unlockedAt: or
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L37-L70` → after: `L28-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L28-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L28-L46) · [Before (L37-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L37-L70)

```diff
-       } = (0, At.A)(), bt = Lt.code, Ut = (0, et.f)(pt);
-       return (0, kt.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, kt.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === Ut.length ? ht("achievements:creatorGamesEmpty") : ht("achievements:creatorGamesNotice")
-         }), Ut.map((tt => (0, kt.jsxs)("section", {
-           className: Rt()("AchievementCreatorGame", {
-             Current: tt.current
-           }),
-           children: [(0, kt.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, kt.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: tt.name
-             }), (0, kt.jsx)(mt, {}), (0, kt.jsx)("span", {
- ... (18 more removed lines; see GitHub link above)
+       } = (0, Rr.v)(), dr = (0, Vr.k)(Wr), Sr = Zr.h.getDefinition(Wr);
+       if (!dr || !Sr) return null;
+       const Er = null === or ? Sr.title : `${Sr.title}\n${mr("achievements:unlockedOn",{date:(0,Xr.d)(xr.code,or)})}`;
+       return (0, nr.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Er,
+         children: (0, nr.jsx)(gr.c, {
+           scope: dr.scope,
+           id: dr.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function Er(rr) {
+       var Wr;
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L74-L86` → after: `L50-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L50-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L50-L157) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L74-L86)

```diff
-       } = (0, At.A)();
-       return 0 === (0, et.f)(pt).length ? null : (0, kt.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, kt.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: ht("achievements:creatorGames")
-         }), (0, kt.jsx)(Tt, {
-           snapshot: pt
-         })]
-       })
-     }
- 
-     function rt(tt) {
+       } = (0, Rr.v)(), Vr = null === or.achKey ? null : Zr.h.getDefinition(or.achKey);
+       if (null !== or.achKey && !Vr) return null;
+       const dr = null !== or.achKey ? (0, nr.jsx)(Sr, {
+         achievementKey: or.achKey,
+         unlockedAt: or.achUnlockedAt
+       }) : (0, nr.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: xr("achievements:secretTitle"),
+         children: (0, nr.jsx)(Br, {
+           scope: or.achScope
+         })
+       });
+       return mr ? (0, nr.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.title) && void 0 !== Wr ? Wr : xr("achievements:secretTitle"),
+ ... (92 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L93` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L164-L166) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L93)

```diff
-       } = (0, At.A)(), et = null === pt.unlockedAt;
+       } = (0, xr.v)();
+       if (!mr.d && 0 === or.achShowcase.length) return null;
+       const nr = (0, mr.g)(null !== (Wr = or.achXp) && void 0 !== Wr ? Wr : 0);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L95-L120` → after: `L168-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L168-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L168-L178) · [Before (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L95-L120)

```diff
-         className: Rt()("AchievementRow", {
-           Locked: et
-         }),
-         children: [(0, kt.jsx)(bt.e, {
-           className: "AchievementRowIcon",
-           scope: pt.scope,
-           id: pt.id,
-           locked: et
-         }), (0, kt.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, kt.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: pt.title
-           }), (0, kt.jsx)("span", {
-             className: "AchievementRowDescription",
-             children: pt.description
- ... (10 more removed lines; see GitHub link above)
+         className: "ProfileCardAchievements",
+         children: [mr.d && (0, Xr.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, dr.T)(Rr, gr.code, nr),
+           style: {
+             color: (0, mr.f)(nr.level)
+           },
+           children: [(0, Xr.jsx)(Vr.e, {
+             name: "trophy"
+           }), Rr("achievements:accountLevel", {
+             level: nr.level.toLocaleString(gr.code)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L126` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L187) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L126)

```diff
-   45770: (tt, pt, ht) => {
+   40040: (rr, Wr, or) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L128-L170` → after: `L189-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L189-L196) · [Before (L128-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L128-L170)

```diff
-       b: () => Gt,
-       e: () => Ut
-     });
-     var Lt = ht(4137),
-       Rt = ht(1418),
-       At = ht(40239),
-       bt = ht(1504);
- 
-     function Ut(tt) {
-       return `AchievementDifficulty-${tt}`
-     }
- 
-     function Gt(tt) {
-       let {
-         difficulty: pt,
-         labelShown: ht = !0
- ... (27 more removed lines; see GitHub link above)
+       e: () => Sr,
+       g: () => Rr,
+       i: () => nr,
+       m: () => gr,
+       n: () => Zr,
+       p: () => dr
+     });
+     var mr = or(40019),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L172-L396` → after: `L198-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L198-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L198-L202) · [Before (L172-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L172-L396)

```diff
-       Gt = ht(4137);
-     const et = new Map([
-       [Gt.db, () => ht.e(355).then((() => ht(55356))).then((tt => tt.default))]
-     ]);
-     var kt = ht(1679),
-       mt = ht(1504);
-     const Tt = new Map;
- 
-     function Ot(tt) {
-       var pt;
-       const [ht, Rt] = (0, Lt.useState)(null);
-       return (0, Lt.useEffect)((() => {
-         if (null === tt || Tt.has(tt) || ! function(tt) {
-             return et.has(tt)
-           }(tt)) return;
-         let pt = !0;
- ... (209 more removed lines; see GitHub link above)
+       Vr = or(4122);
+ 
+     function Zr(rr) {
+       return rr.achRecent.length > 0 || rr.achSets.some((rr => rr.achUnlocked > 0))
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L400-L421` → after: `L206-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L206-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L206-L216) · [Before (L400-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L400-L421)

```diff
-       const Lt = null !== (ht = (0, rt.b)(pt.companions, tt)) && void 0 !== ht ? ht : null,
-         Rt = (0, jt.c)(pt, tt);
-       if (Rt) {
-         const {
-           scope: pt,
-           id: ht,
-           title: At,
-           description: bt,
-           gameName: Ut
-         } = Rt;
-         return {
-           key: tt,
-           scope: pt,
-           id: ht,
-           title: At,
-           description: bt,
- ... (6 more removed lines; see GitHub link above)
+       return Wr || (null !== (or = rr.achXp) && void 0 !== or ? or : 0) > 0 || Zr(rr)
+     }
+ 
+     function Rr(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr.h;
+       const or = [],
+         Zr = [];
+       let dr = 0;
+       for (const mr of rr) {
+         const rr = Wr.getDefinition(mr);
+         rr && (Wr.isClaimableIn(mr, []) ? (or.push(mr), dr += (0, xr.ib)(rr)) : Zr.push((0, Vr.k)(mr).scope))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L423-L464` → after: `L218-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L218-L224) · [Before (L423-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L423-L464)

```diff
-       const At = (0, ft.k)(tt),
-         bt = Kt.g.getDefinition(tt);
-       return At && bt ? {
-         key: tt,
-         scope: At.scope,
-         id: At.name,
-         title: bt.title,
-         description: bt.description,
-         difficulty: (0, it.L)(bt),
-         claimXp: (0, it.ab)(bt),
-         reward: Kt.g.getReward(tt),
-         creatorGameName: null,
-         companion: Lt
-       } : (console.warn(`No achievement ${tt} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       if (0 === or.length && 0 === Zr.length) return null;
+       const Rr = new Set(Zr);
+       return {
+         keys: or,
+         xp: dr,
+         inGames: Zr.length,
+         inGameScope: 1 === Rr.size ? [...Rr][0] : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L466-L715` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L226-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L226-L238) · [Before (L466-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L466-L715)

```diff
-       const Ut = function(tt, pt, ht, Lt) {
-           const Rt = ht.filter((tt => Lt.unclaimed.includes(tt.key)));
-           let At = 0;
-           for (const Gt of Rt) At += Gt.claimXp;
-           const bt = tt => Lt.rewardScopes.includes(tt.scope),
-             [Ut] = Rt;
-           if (1 === Rt.length && Ut.reward && !bt(Ut)) return (0, Ct.K)(tt, pt, At, [Ut.reward], Ut.scope);
-           const et = (0, Gt.i)(Rt.map((tt => bt(tt) ? tt.reward : null)));
-           return (0, Ct.K)(tt, pt, At, et, null)
-         }(tt, pt, Lt, Rt),
-         et = At && null !== Ut ? tt("achievements:toastToClaim", {
-           what: Ut
-         }) : Ut;
-       if ("backfill" === ht.kind) return {
-         name: (0, Ct.C)(tt, pt, ht.backfill.scope, ht.backfill.keys),
-         happened: null,
- ... (234 more removed lines; see GitHub link above)
+     }
+ 
+     function gr(rr) {
+       return rr.achSets.filter((rr => rr.achScope !== xr.lb && rr.achUnlocked > 0)).sort(((rr, Wr) => Wr.achUnlocked - rr.achUnlocked || Wr.achUnlocked / Wr.achTotal - rr.achUnlocked / rr.achTotal))
+     }
+     const Xr = 4;
+ 
+     function nr(rr) {
+       return rr > Xr + 1 ? Xr : rr
+     }
+ 
+     function Sr(rr) {
+       return rr.achRecent.filter((Wr => null === Wr.achKey || !rr.achShowcase.includes(Wr.achKey)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L718-L1078` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L241) · [Before (L718-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L718-L1078)

```diff
-   45745: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => mt,
-       h: () => et,
-       i: () => Ot
-     });
-     var Lt = ht(64),
-       Rt = ht(45720);
- 
-     function At(tt) {
-       let {
-         achRarities: pt
-       } = tt;
-       return new Map(Object.entries(pt).map((tt => {
-         let [pt, {
-           achPercent: ht,
- ... (345 more removed lines; see GitHub link above)
+   37512: (rr, Wr, or) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1083-L1084` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/261.js#L246) · [Before (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/261.js#L1083-L1084)

```diff
-   },
-   45809: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L2)

```diff
- export const ids = [259, 262];
+ export const ids = [260, 262];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L10) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L11)

```diff
-   55351: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       GameAchievementsPanel: () => Xt,
-       default: () => lt
-     });
-     ht(40208);
-     var Lt = ht(64),
-       Rt = ht(1330),
+   42405: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Er,
+       d: () => nr
+     });
+     or(42408);
+     var mr = or(1247),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L13-L34` → after: `L12-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L12-L19) · [Before (L13-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L13-L34)

```diff
-       bt = ht(1300),
-       Ut = ht(40227),
-       Gt = ht(45738),
-       et = ht(1418),
-       kt = ht(45731),
-       mt = ht(1762),
-       Tt = ht(1679),
-       Ot = ht(45745),
-       rt = ht(45788),
-       ft = (ht(45809), ht(4137)),
-       Kt = ht(40222),
-       it = ht(45770),
-       qt = ht(45781),
-       ot = ht(45796),
-       It = ht(40239),
-       Qt = ht(1504);
- ... (6 more removed lines; see GitHub link above)
+       Vr = or(1329),
+       Zr = or(40013),
+       dr = or(42388),
+       Rr = or(40026),
+       gr = or(42417),
+       Xr = or(1425);
+ 
+     function nr() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L37-L44` → after: `L22-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L22-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L22-L28) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L37-L44)

```diff
-       } = (0, et.A)(), Rt = (0, It.n)(Lt, pt);
-       return null !== Rt && (0, Qt.jsx)("span", {
-         className: At()("AchievementProgressNote", ht),
-         title: Lt("achievements:progressLimitDetail"),
-         children: Rt
-       })
-     }
-     var Bt = ht(45756);
+       } = (0, Vr.v)();
+       return (0, Xr.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: rr("achievements:unverifiedHint"),
+         children: rr("achievements:unverified")
+       })
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L48-L49` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L32) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L48-L49)

```diff
-         view: pt,
-         context: ht
+         snapshot: Wr
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L54-L56` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L37) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L54-L56)

```diff
-       } = (0, et.A)(), bt = null === pt.unlockedAt, Ut = (0, It.j)(Lt, pt), Gt = bt || pt.toClaim ? (0, It.L)(Lt, Rt.code, pt.xp) : null, kt = ht.rarities.get(pt.key), mt = (0, qt.j)(Lt, Rt.code, pt, Date.now()), Ot = null === ht.claims && pt.scope !== ft.db ? Lt("achievements:cl … [truncated]
-         game: (0, It.t)(Lt, pt.scope)
-       }) : Lt("achievements:toClaimTag");
+       } = (0, Vr.v)(), Zr = mr.code, dr = (0, gr.d)(Wr);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L58` → after: `L39-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L39-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L39-L95) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L58)

```diff
-         className: At()("AchievementRow", (0, it.e)(pt.difficulty), {
+         className: "AchievementCreatorGames",
+         children: [(0, Xr.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === dr.length ? or("achievements:creatorGamesEmpty") : or("achievements:creatorGamesNotice")
+         }), dr.map((rr => (0, Xr.jsxs)("section", {
+           className: xr()("AchievementCreatorGame", {
+             Current: rr.current
+           }),
+           children: [(0, Xr.jsxs)("div", {
+             className: "AchievementCreatorGameHeading",
+             children: [(0, Xr.jsx)("span", {
+               className: "AchievementCreatorGameName",
+               children: rr.name
+             }), (0, Xr.jsx)(nr, {}), (0, Xr.jsx)("span", {
+               className: "AchievementCreatorGameCount",
+               children: null === rr.total ? or("achievements:creatorUnlockedCount", {
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L61` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L98) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L61)

```diff
-         children: [(0, Qt.jsx)(Kt.e, {
+         children: [(0, Xr.jsx)(Zr.c, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L65-L66` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L102) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L65-L66)

```diff
-           locked: bt,
-           hidden: pt.hidden
+           locked: gr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L69-L84` → after: `L105-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L105-L108) · [Before (L69-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L69-L84)

```diff
-           children: [(0, Qt.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, Qt.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, It.B)(Lt, pt), pt.tier && (0, Qt.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, It.v)(Lt, pt.tier),
-                 children: `${(0,Bt.y)(pt.tier.index)}/${(0,Bt.y)(pt.tier.count)}`
-               })]
-             }), null !== Gt && (0, Qt.jsx)("span", {
-               className: "AchievementRowXp",
-               children: Gt
-             }), (0, Qt.jsx)(it.b, {
-               difficulty: pt.difficulty
-             })]
-           }), Ut && (0, Qt.jsx)("span", {
+           children: [(0, Xr.jsx)("span", {
+             className: "AchievementRowTitle",
+             children: Wr.title
+           }), (0, Xr.jsx)("span", {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L86-L88` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L110) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L86-L88)

```diff
-             children: Ut
-           }), (0, Qt.jsx)(Yt, {
-             view: pt
+             children: Wr.description
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L94` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L116) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L94)

```diff
-             }), !bt && (0, Qt.jsx)("span", {
+             }), null !== Wr.unlockedAt && (0, Xr.jsx)("span", {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L120` → after: `L142-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L142-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L142-L313) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L120)

```diff
-         secrets: pt
+         difficulty: Wr,
+         labelShown: or = !0
+       } = rr;
+       const {
+         t: Rr
+       } = (0, xr.v)(), gr = mr.e.indexOf(Wr) + 1;
+       return (0, Zr.jsxs)("span", {
+         className: `AchievementDifficultyPips ${dr(Wr)}`,
+         children: [(0, Zr.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: mr.e.map(((rr, Wr) => (0, Zr.jsx)("span", {
+             className: Wr < gr ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, rr)))
+         }), (0, Zr.jsx)("span", {
+           className: or ? "AchievementDifficultyLabel" : "VisuallyHidden",
+ ... (156 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L125` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L318-L321) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L125)

```diff
-       } = (0, et.A)();
+       } = (0, Vr.v)(), gr = dr("achievements:progress", {
+         value: Wr.toLocaleString(Rr.code),
+         target: or.toLocaleString(Rr.code)
+       });
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L127-L139` → after: `L323-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L323-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L323-L572) · [Before (L127-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L127-L139)

```diff
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, Qt.jsx)(Kt.e, {
-           className: "AchievementRowIcon",
-           scope: pt[0].scope,
-           id: pt[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, Qt.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, Qt.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === pt.length ? ht("achievements:secretCountOne") : ht("achievements:secretCountMany", {
-               count: pt.length.toLocaleString(Lt.code)
+         className: xr()("AchievementProgress", {
+           Compact: mr
+         }),
+         children: [(0, Zr.jsx)("div", {
+           className: "AchievementProgressBar",
+           role: "progressbar",
+           "aria-valuemin": 0,
+           "aria-valuemax": or,
+           "aria-valuenow": Wr,
+           "aria-valuetext": gr,
+           children: (0, Zr.jsx)("div", {
+             className: "AchievementProgressBarFill",
+             style: {
+               width: `${Math.min(100,100*Wr/or)}%`
+             }
+           })
+ ... (234 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L141-L149` → after: `L574-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L574-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L574-L583) · [Before (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L141-L149)

```diff
-           }), (0, Bt.k)(pt).map((tt => {
-             let [pt, Rt] = tt;
-             return (0, Qt.jsx)("span", {
-               className: "AchievementRowDescription",
-               children: 1 === Rt ? ht("achievements:secretHint", {
-                 hint: pt
-               }) : ht("achievements:secretHintShared", {
-                 hint: pt,
-                 count: Rt.toLocaleString(Lt.code)
+           }), (0, fr.jsxs)("div", {
+             className: "NotificationToastText",
+             title: null !== lr && void 0 !== lr ? lr : void 0,
+             children: [(0, fr.jsx)("div", {
+               className: "NotificationToastName",
+               children: Nr
+             }), [Ur, zr].map(((rr, Wr) => rr && (0, fr.jsx)("div", {
+               className: "NotificationToastStatus",
+               children: (0, fr.jsx)("span", {
+                 children: rr
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L151-L248` → after: `L585-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L585-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L585-L599) · [Before (L151-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L151-L248)

```diff
-             }, pt)
-           }))]
-         })]
-       })
-     }
-     var Ct = ht(40250);
-     const jt = 6;
- 
-     function lt(tt) {
-       var pt;
-       let {
-         gameNameWithVariation: ht,
-         inEventPanel: Lt
-       } = tt;
-       const Rt = function(tt) {
-           var pt;
- ... (82 more removed lines; see GitHub link above)
+             }, Wr)))]
+           }), (0, fr.jsx)(pr.d, {
+             action: nr ? {
+               label: Zr("achievements:toastShow"),
+               answersToY: !0,
+               analyticsClick: {
+                 id: "achievements.toast_show",
+                 value: "click"
+               },
+               onClick: () => {
+                 br(or), Vr()
+               }
+             } : null,
+             showKeys: xr,
+             hide: Vr
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L251` → after: `L602-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L602-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L602-L715) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L251)

```diff
-       })
+       },
+       isClaimable: rr => cr(rr, Zr.achievementClientState.getSnapshot()),
+       show: br
+     });
+     const tr = new class {
+       constructor(rr) {
+         this.options = rr, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+       }
+       attach(rr) {
+         const Wr = [rr.onUnlock((rr => {
+           this.push(rr)
+         })), rr.onBackfill((rr => {
+           this.pushBackfill(rr)
+         })), rr.onClaimed((rr => {
+           this.pushClaimed(rr)
+         })), rr.subscribe((() => {
+ ... (98 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L254` → after: `L718-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L718-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L718-L1078) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L254)

```diff
-   37529: (tt, pt, ht) => {
+   42345: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => nr,
+       f: () => gr,
+       g: () => Er
+     });
+     var mr = or(68),
+       xr = or(42313);
+ 
+     function Vr(rr) {
+       let {
+         achRarities: Wr
+       } = rr;
+       return new Map(Object.entries(Wr).map((rr => {
+         let [Wr, {
+           achPercent: or,
+ ... (345 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L259` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/262.js#L1083-L1084) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/262.js#L259)

```diff
-   }
+   },
+   42408: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263, 658];
+ export const ids = [260, 263];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   57266: (tt, pt, ht) => {
+   52854: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L6)

```diff
-       CharacterCustomisationUI: () => qp
+       GameAchievementsPanel: () => wr,
+       default: () => fr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L14` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L9-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L14)

```diff
-     var Lt = ht(64),
-       Rt = ht(3686),
-       At = ht(5895),
-       bt = ht(5866),
-       Ut = ht(1345),
-       Gt = ht(1348),
-       et = ht(1330),
+     or(39999);
+     var mr = or(68),
+       xr = or(1247),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L16-L131` → after: `L13-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L13-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L13-L28) · [Before (L16-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L16-L131)

```diff
-       mt = ht(752),
-       Tt = ht(702),
-       Ot = ht(696),
-       rt = ht(424),
-       ft = ht(1418),
-       Kt = ht(2945),
-       it = ht(1901),
-       qt = ht(4218),
-       ot = ht(6633),
-       It = ht(4508),
-       Qt = ht(2444),
-       Yt = ht(1762),
-       Bt = ht(3864),
-       Dt = ht(22),
-       Mt = ht(57269),
-       Ct = ht(1894),
- ... (100 more removed lines; see GitHub link above)
+       Zr = or(1224),
+       dr = or(40019),
+       Rr = or(42329),
+       gr = or(1329),
+       Xr = or(42320),
+       nr = or(1733),
+       Sr = or(1644),
+       Er = or(42345),
+       Br = or(42388),
+       Nr = (or(42408), or(4129)),
+       Ur = or(40013),
+       zr = or(42374),
+       Dr = or(42381),
+       pr = or(42397),
+       Kr = or(40026),
+       Lr = or(1425);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L135-L136` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L32-L33) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L135-L136)

```diff
-         wornOutfit: pt,
-         onApply: ht
+         view: Wr,
+         className: or
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L140-L236` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L37-L41) · [Before (L140-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L140-L236)

```diff
-       } = (0, ft.A)(), {
-         accountId: At,
-         data: bt
-       } = (0, Pt.f)(Zt, !1), {
-         userContext: Gt
-       } = (0, Ut.d)();
- 
-       function et(tt) {
-         var ht;
-         (0, ot.c)(null !== (ht = Zt.getState().data) && void 0 !== ht ? ht : [], pt, tt) ? Ft.i.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): Zt.save(tt, pt)
-       }
-       return (0, Lt.useEffect)((() => {
-         Zt.ensureLoaded()
-       }), []), null === bt || At !== Gt.whamm ? null : (0, Nt.jsxs)("div", {
- ... (81 more removed lines; see GitHub link above)
+       } = (0, gr.v)(), xr = (0, Kr.m)(mr, Wr);
+       return null !== xr && (0, Lr.jsx)("span", {
+         className: Vr()("AchievementProgressNote", or),
+         title: mr("achievements:progressLimitDetail"),
+         children: xr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L242-L247` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L48-L49) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L242-L247)

```diff
-         HL: pt,
-         VL: ht,
-         missingRanks: Lt,
-         playerRanks: Rt,
-         canBuy: At,
-         closePopup: bt
+         view: Wr,
+         context: or
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L250-L312` → after: `L52-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L52-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L52-L114) · [Before (L250-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L250-L312)

```diff
-         t: Ut
-       } = (0, ft.A)(), Gt = (0, Bt.s)(Date.now()), et = Ot.m.find((tt => Rt.includes(tt.rank))), kt = Ut((void 0 === et ? Gt : (0, Bt.l)(et.id)).nameKey), {
-         title: mt,
-         subtitle: rt,
-         textOpts: Kt,
-         soldRankUnlocks: it
-       } = function(tt, pt, ht, Lt) {
-         const Rt = tt.find((tt => !(0, Ot.h)(Ot.m, tt)));
-         if (void 0 === Rt) return {
-           title: ht.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === Rt) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
- ... (47 more removed lines; see GitHub link above)
+         t: mr,
+         selectedLanguage: xr
+       } = (0, gr.v)(), Zr = null === Wr.unlockedAt, dr = (0, Kr.h)(mr, Wr), Rr = Zr || Wr.toClaim ? (0, Kr.P)(mr, xr.code, Wr.xp) : null, Xr = or.rarities.get(Wr.key), nr = (0, Dr.j)(mr, xr.code, Wr, Date.now()), Er = null === or.claims && Wr.scope !== Nr.lb ? mr("achievements:cl … [truncated]
+         game: (0, Kr.r)(mr, Wr.scope)
+       }) : mr("achievements:toClaimTag");
+       return (0, Lr.jsxs)("div", {
+         className: Vr()("AchievementRow", (0, zr.d)(Wr.difficulty), {
+           Locked: Zr
+         }),
+         children: [(0, Lr.jsx)(Ur.c, {
+           className: "AchievementRowIcon",
+           scope: Wr.scope,
+           id: Wr.id,
+           locked: Zr,
+           hidden: Wr.hidden
+         }), (0, Lr.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L455-L460` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L120) · [Before (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L455-L460)

```diff
-         emotes: pt,
-         equippedEmoteIds: ht,
-         ownedPacks: Lt,
-         onUpdateLoadout: Rt,
-         onEmoteSelected: At,
-         onEquipPreviewSkin: bt
+         secrets: Wr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L463-L467` → after: `L123-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L123-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L123-L135) · [Before (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L463-L467)

```diff
-         t: Ut
-       } = (0, ft.A)(), Gt = new Set(ht), et = ht.length >= mt.m;
-       return (0, Nt.jsxs)(Nt.Fragment, {
-         children: [!1, (0, Nt.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
+         t: or,
+         selectedLanguage: mr
+       } = (0, gr.v)();
+       return (0, Lr.jsxs)("div", {
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, Lr.jsx)(Ur.c, {
+           className: "AchievementRowIcon",
+           scope: Wr[0].scope,
+           id: Wr[0].id,
+           locked: !0,
+           hidden: !0
+         }), (0, Lr.jsxs)("div", {
+           className: "AchievementRowBody",
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L469-L472` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L137-L139) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L469-L472)

```diff
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: Ut("emotes:equippedCount", {
-               count: ht.length,
-               max: mt.m
+             className: "AchievementRowTitle",
+             children: 1 === Wr.length ? or("achievements:secretCountOne") : or("achievements:secretCountMany", {
+               count: Wr.length.toLocaleString(mr.code)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L474-L539` → after: `L141-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L141-L150) · [Before (L474-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L474-L539)

```diff
-           }), (0, Nt.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: Ut("emotes:loadoutHint")
-           })]
-         }), (0, Nt.jsx)("div", {
-           className: "CharCustomisationSectionItems",
-           children: pt.map((tt => {
-             var pt, bt;
-             let {
-               VL: mt
-             } = tt;
-             const Tt = mt,
-               Ot = ht.indexOf(Tt),
-               rt = -1 !== Ot,
-               ft = (0, St.s)("emote", Tt, Lt),
-               Kt = ft || !rt && et;
- ... (50 more removed lines; see GitHub link above)
+           }), (0, Qr.q)(Wr).map((rr => {
+             let [Wr, xr] = rr;
+             return (0, Lr.jsx)("span", {
+               className: "AchievementRowDescription",
+               children: 1 === xr ? or("achievements:secretHint", {
+                 hint: Wr
+               }) : or("achievements:secretHintShared", {
+                 hint: Wr,
+                 count: xr.toLocaleString(mr.code)
+               })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L541` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L152) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L541)

```diff
-           }))
+           }))]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L549-L552` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L162-L163) · [Before (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L549-L552)

```diff
-         HL: ht,
-         VL: Lt,
-         colourGroup: Rt,
-         onPickColour: At
+         gameNameWithVariation: or,
+         inEventPanel: mr
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L554-L642` → after: `L165-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L165-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L165-L177) · [Before (L554-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L554-L642)

```diff
-       const bt = null === (pt = (0, Kt.f)(Lt)) || void 0 === pt ? void 0 : pt[1].toString(),
-         Ut = Rt.colours.map(((tt, pt) => ({
-           colour: tt,
-           index: pt
-         }))).sort(((tt, pt) => tt.colour.order - pt.colour.order));
-       return (0, Nt.jsxs)("div", {
-         className: "CharCustomisationPiecePanel",
-         children: [(0, Nt.jsx)(st.e, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: rt.L[ht]
-         }), (0, Nt.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: Ut.map((tt => {
-             let {
-               colour: pt,
-               index: ht
- ... (73 more removed lines; see GitHub link above)
+       const xr = function(rr) {
+           var Wr;
+           return null !== (Wr = dr.h.getAchievementSetsForGame((0, Zr.f)(rr, !0))[0]) && void 0 !== Wr ? Wr : null
+         }(or),
+         Vr = (0, Cr.h)(xr && {
+           achScope: xr.scope
+         }),
+         gr = "loaded" === Vr.status ? Vr.response : null;
+       return xr && null !== (null === gr || void 0 === gr ? void 0 : gr.achView) && (0, Rr.f)(null !== (Wr = null === gr || void 0 === gr ? void 0 : gr.achReleasedScopes) && void 0 !== Wr ? Wr : Rr.c.releasedSets, xr.scope) ? (0, Lr.jsx)(wr, {
+         set: xr,
+         response: gr,
+         inEventPanel: mr
+       }) : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L665-L667` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L182-L184) · [Before (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L665-L667)

```diff
-         sections: et,
-         jump: Pt,
-         onSectionShown: gt
+         set: Wr,
+         response: or,
+         inEventPanel: xr
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L670-L944` → after: `L187-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L187-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L187-L202) · [Before (L670-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L670-L944)

```diff
-         t: Ft
-       } = (0, ft.A)(), {
-         userContext: nt,
-         isUserContextUpdating: vt
-       } = (0, Ut.d)(), Zt = (0, Rt.e)(), {
-         gameState: Ht
-       } = (0, Dt.l)(["gameState"]), [Vt, hp] = (0, Lt.useState)({}), Rp = (0, Lt.useRef)(Vt);
-       Rp.current = Vt;
-       const [bp, Up] = (0, Lt.useState)({}), [Gp, mp] = (0, Lt.useState)(null), {
-         previewEmote: Tp,
-         triggerEmote: Op
-       } = (0, It.e)(), ip = (0, Lt.useRef)(mt.y.reduce(((tt, pt) => (tt[pt] = (0, qt.d)(pt), tt)), {})), qp = (0, Lt.useRef)(!1), op = (0, Lt.useRef)(null), {
-         listRef: Ip,
-         listProps: Qp,
-         isSectionDrawn: Yp,
-         sectionRef: Bp
- ... (259 more removed lines; see GitHub link above)
+         t: Zr,
+         selectedLanguage: dr
+       } = (0, gr.v)(), [Nr, Ur] = (0, mr.useState)(!1), zr = (0, mr.useMemo)((() => function(rr) {
+         var Wr, or, mr, xr, Vr, Zr, dr, gr;
+         return (0, Xr.e)({
+           hasRecord: null !== rr,
+           releasedScopes: null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.achReleasedScopes) && void 0 !== Wr ? Wr : Rr.c.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (or = null === rr || void 0 === rr || null === (mr = rr.achOwnSet) || void 0 === mr ? void 0 : mr.achUnlocks) && void 0 !== or ? or : {},
+           claims: null !== (xr = null === rr || void 0 === rr || null === (Vr = rr.achOwnSet) || void 0 === Vr ? void 0 : Vr.achClaims) && void 0 !== xr ? xr : {},
+           counters: null !== (Zr = null === rr || void 0 === rr || null === (dr = rr.achOwnSet) || void 0 === dr ? void 0 : dr.achCounters) && void 0 !== Zr ? Zr : {},
+           showcase: null !== (gr = null === rr || void 0 === rr ? void 0 : rr.achView.achShowcase) && void 0 !== gr ? gr : [],
+           creatorGames: [],
+           creatorSet: null,
+           companions: {}
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L946-L974` → after: `L204-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L204-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L204-L230) · [Before (L946-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L946-L974)

```diff
-       }
- 
-       function ph(tt) {
-         return (0, Nt.jsxs)(Nt.Fragment, {
-           children: [("cape" === tt || "nameColour" === tt) && !(0, Ot.c)(Zp) && (0, Nt.jsxs)("div", {
-             className: "CharCustomisationBodyHeader",
-             children: [(0, Nt.jsx)(Bt.g, {}), Ft((0, Bt.s)(Date.now()).unlockWithKey), np && (0, Nt.jsx)(Yt.m, {
-               onClick: () => {
-                 ct()
-               },
-               children: Ft("general:getItNow")
-             })]
-           }), "characters" === tt && th(), "emote" === tt && (0, Nt.jsx)(ep, {
-             emotes: vp.get("emote"),
-             equippedEmoteIds: (0, St.n)(ip.current.emote, Pp, Fp),
-             ownedPacks: Pp,
- ... (13 more removed lines; see GitHub link above)
+       }(or)), [or]), Dr = (0, Qr.t)(zr, Wr), pr = Dr.filter((rr => !rr.hidden)), Kr = Dr.filter((rr => rr.hidden)), lr = (0, Qr.z)(zr, Wr), Cr = {
+         claims: null,
+         saveShowcase: null,
+         rarities: (0, Er.c)(),
+         friends: null
+       }, fr = pr.length > Ar || Kr.length > 0;
+       return 0 === Dr.length ? null : (0, Lr.jsx)("section", {
+         className: Vr()("GameAchievementsPanel", {
+           InEventPanel: xr
+         }),
+         children: (0, Lr.jsxs)("div", {
+           className: "GameAchievementsPanelCard",
+           children: [(0, Lr.jsxs)("div", {
+             className: "GameAchievementsPanelHeader",
+             children: [(0, Lr.jsxs)("h2", {
+               className: "GameAchievementsPanelTitle",
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1021-L1066` → after: `L234-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L234-L239) · [Before (L1021-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L1021-L1066)

```diff
-             className: "CharCustomisationPreviewColumn",
-             children: [Dp && (0, Nt.jsx)("div", {
-               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
-               children: (0, Nt.jsx)(ut.d, {
-                 cosmetics: {
-                   ...ip.current,
-                   ...Vt
-                 }
-               })
-             }), !Dp && (0, Nt.jsx)(Mt.CharacterPreview, {
-               ref: op,
-               forcedCosmetics: Vt,
-               ak: Tp.id,
-               emotePlaySeq: Tp.seq,
-               nametag: wp,
-               onReady: () => {
- ... (30 more removed lines; see GitHub link above)
+             className: "GameAchievementsPanelList",
+             children: [(Nr ? pr : pr.slice(0, Ar)).map((rr => (0, Lr.jsx)(Fr, {
+               view: rr,
+               context: Cr
+             }, rr.key))), Nr && Kr.length > 0 && (0, Lr.jsx)(ar, {
+               secrets: Kr
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1316` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L254) · [Before (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L1316)

```diff
-   37536: (tt, pt, ht) => {
+   37512: (rr, Wr, or) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1318` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L256) · [Before (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L1318)

```diff
-       c: () => bt
+       d: () => mr
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1320-L1362` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/263.js#L258) · [Before (L1320-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/263.js#L1320-L1362)

```diff
-     var Lt = ht(2391),
-       Rt = ht(1823);
-     const At = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(tt, pt) {
-         tt !== this.userContext && this.sendHeld(), this.userContext = tt;
-         for (const [Lt, Rt] of pt) this.pending.set(Lt, Rt);
-         if (null !== this.timer) return;
-         const ht = this.lastSentAt + 1100 - Date.now();
-         ht <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), ht), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (27 more removed lines; see GitHub link above)
+     const mr = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L8)

```diff
-   37603: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Ut,
-       f: () => At,
-       i: () => Rt
+   53187: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       CharacterCustomisationUI: () => zW
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10` → after: `L8-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L8-L131) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L10)

```diff
-     let Lt = "/";
+     var mr = or(68),
+       xr = or(3695),
+       Vr = or(5819),
+       Zr = or(5798),
+       dr = or(1267),
+       Rr = or(1270),
+       gr = or(1247),
+       Xr = or.n(gr),
+       nr = or(727),
+       Sr = or(682),
+       Er = or(675),
+       Br = or(412),
+       Nr = or(1329),
+       Ur = or(2950),
+       zr = or(1856),
+       Dr = or(4217),
+ ... (108 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L13-L14` → after: `L134-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L134-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L134-L230) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L13-L14)

```diff
-       Lt = tt
-     }
+       let {
+         wornOutfit: Wr,
+         onApply: or
+       } = rr;
+       const {
+         t: xr
+       } = (0, Nr.v)(), {
+         accountId: Vr,
+         data: Zr
+       } = (0, br.h)(vr, !1), {
+         userContext: Rr
+       } = (0, dr.d)();
+ 
+       function gr(rr) {
+         var or;
+         (0, pr.c)(null !== (or = vr.getState().data) && void 0 !== or ? or : [], Wr, rr) ? tr.i.showMessage({
+ ... (81 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L19-L38` → after: `L375-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L375-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L375-L415) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L19-L38)

```diff
-     let bt = !1;
-     async function Ut(tt, pt) {
-       if (!bt) {
-         bt = !0;
-         try {
-           const [{
-             reloadBloxd: Lt
-           }, {
-             NotificationProvider: Rt
-           }] = await Promise.all([Promise.resolve().then((() => ht(2169))), Promise.resolve().then((() => ht(1631)))]);
-           if (!tt || !0 === await Rt.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
-               destructive: !0,
-               cancelText: "Cancel",
- ... (4 more removed lines; see GitHub link above)
+     const mW = CSS.supports("content-visibility", "auto");
+ 
+     function xW(rr, Wr, or) {
+       const xr = (0, mr.useRef)(null),
+         Vr = (0, mr.useRef)(new Map),
+         Zr = (0, mr.useRef)(null),
+         dr = (0, mr.useRef)(null),
+         [Rr, gr] = (0, mr.useState)(new Set);
+ 
+       function Xr() {
+         null !== dr.current && (cancelAnimationFrame(dr.current), dr.current = null)
+       }
+ 
+       function nr(rr, Wr, or) {
+         if (0 === or) return void(dr.current = null);
+         const mr = xr.current,
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L40-L65` → after: `L417-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L417-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L417-L543) · [Before (L40-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L40-L65)

```diff
-         bt = !1
-       }
-     }
-   },
-   45593: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => kt,
-       c: () => bt,
-       g: () => Gt,
-       h: () => At,
-       k: () => Ut,
-       l: () => et
-     });
-     let Lt = null,
-       Rt = null;
- 
- ... (10 more removed lines; see GitHub link above)
+       }), [rr]), (0, mr.useLayoutEffect)((() => {
+         var mr;
+         const xr = 0 === Wr.seq ? rr[0] : rr.includes(Wr.tab) ? Wr.tab : null !== (mr = Zr.current) && void 0 !== mr ? mr : rr[0];
+         Zr.current = xr, or(xr);
+         const dr = Vr.current.get(Wr.tab);
+         return 0 !== Wr.seq && dr && nr(dr, 0, 30), Xr
+       }), [Wr]), {
+         listRef: xr,
+         listProps: {
+           onScroll: function() {
+             if (null !== dr.current) return;
+             const Wr = xr.current,
+               mr = Wr.getBoundingClientRect().top,
+               Rr = Wr.scrollTop + Wr.clientHeight >= Wr.scrollHeight - 2;
+             let gr = rr[0];
+             for (const or of rr) {
+ ... (111 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L70-L71` → after: `L548-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L548-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L548-L586) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L70-L71)

```diff
-       null !== (pt = Lt) && void 0 !== pt && pt(tt) && (Rt = {
-         ...tt
+       let {
+         OV: or,
+         kV: mr,
+         colourGroup: xr,
+         onPickColour: Vr
+       } = rr;
+       const Zr = null === (Wr = (0, Ur.i)(mr)) || void 0 === Wr ? void 0 : Wr[1].toString(),
+         dr = xr.colours.map(((rr, Wr) => ({
+           colour: rr,
+           index: Wr
+         }))).sort(((rr, Wr) => rr.colour.order - Wr.colour.order));
+       return (0, Jr.jsxs)("div", {
+         className: "CharCustomisationPiecePanel",
+         children: [(0, Jr.jsx)(Or.e, {
+           className: "CharCustomisationPiecePanelIcon",
+           name: Br.B[or]
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L74-L109` → after: `L589-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L589-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L589-L642) · [Before (L74-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L74-L109)

```diff
- 
-     function Gt() {
-       return "undefined" === typeof location ? null : function(tt) {
-         const pt = new URLSearchParams(tt).get("renderDistanceMax");
-         if (null === pt || !/^\d{1,2}$/.test(pt)) return null;
-         const ht = Number(pt);
-         return ht >= 1 && ht <= 64 ? ht : null
-       }(location.search)
-     }
- 
-     function et(tt, pt) {
-       return null === pt ? tt : {
-         horizontal: Math.min(tt.horizontal, pt),
-         vertical: tt.vertical
-       }
-     }
- ... (20 more removed lines; see GitHub link above)
+     var XW = or(4447),
+       nW = or(3746);
+     const SW = {
+       skin: "homePage:getTriedOnSkin",
+       hat: "homePage:getTriedOnHat",
+       head: "homePage:getTriedOnHead",
+       eyebrows: "homePage:getTriedOnEyebrows",
+       eyes: "homePage:getTriedOnEyes",
+       back: "homePage:getTriedOnBack",
+       body: "homePage:getTriedOnBody",
+       legs: "homePage:getTriedOnLegs",
+       shoes: "homePage:getTriedOnShoes",
+       cape: "homePage:getTriedOnCape",
+       nameColour: "homePage:getTriedOnNameColour",
+       profileEffect: "homePage:getTriedOnProfileEffect",
+       emote: "homePage:getTriedOnEmote",
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L114-L116` → after: `L647-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L647-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L647-L1071) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L114-L116)

```diff
-       const ht = (null === (pt = Lt) || void 0 === pt ? void 0 : pt.conn) === tt ? Lt.reason : null;
-       return Lt = null, ht
-     }
+       let {
+         children: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, Nr.v)(), {
+         userContext: xr
+       } = (0, dr.d)(), Vr = null !== (Wr = xr.dailyDrop) && void 0 !== Wr && Wr.hidden ? mr("dailyDrop:lockedFromHidden") : mr("dailyDrop:lockedFrom");
+       return (0, Jr.jsx)(dW.e, {
+         tooltipInner: (0, Jr.jsx)(Jr.Fragment, {
+           children: Vr
+         }),
+         children: or
+       })
+     }
+     const zW = (0, mr.memo)((function(rr) {
+ ... (409 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L118` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L1073) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L118)

```diff
-   39905: (tt, pt, ht) => {
+   37520: (rr, Wr, or) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L120-L123` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L1075) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L120-L123)

```diff
-       c: () => kt,
-       g: () => Gt,
-       j: () => Ut,
-       l: () => et
+       d: () => Zr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L125-L154` → after: `L1077-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1077-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L1077-L1108) · [Before (L125-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L125-L154)

```diff
-     var Lt = ht(2403);
-     let Rt = null,
-       At = 0;
-     const bt = new Set;
- 
-     function Ut() {
-       return Rt
-     }
- 
-     function Gt() {
-       return At
-     }
- 
-     function et(tt) {
-       Rt = tt, At++, (0, Lt.b)();
-       for (const pt of bt) pt()
- ... (14 more removed lines; see GitHub link above)
+     var mr = or(2321),
+       xr = or(1793);
+     const Vr = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(rr, Wr) {
+         rr !== this.userContext && this.sendHeld(), this.userContext = rr;
+         for (const [mr, xr] of Wr) this.pending.set(mr, xr);
+         if (null !== this.timer) return;
+         const or = this.lastSentAt + 1100 - Date.now();
+         or <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), or), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L157-L162` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1111-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/264.js#L1111-L1118) · [Before (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/264.js#L157-L162)

```diff
-     function Rt(tt) {
-       Lt = tt
-     }
- 
-     function At() {
-       return Lt
+     function Zr(rr, Wr) {
+       for (const [or, mr] of Wr) rr.setPlayerCosmetics(or, mr);
+       if (null === mr.gameBridge.latest("connectedGame").websocketUrl) Vr.save(rr, Wr);
+       else
+         for (const [or, xr] of Wr) mr.gameBridge.send("updateMyCosmetic", {
+           OV: or,
+           kV: xr
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L4)

```diff
-   37634: (tt, pt, ht) => {
+   37609: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L6-L7)

```diff
-       c: () => Rt,
-       f: () => At
+       b: () => xr,
+       e: () => Vr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L9)

```diff
-     var Lt = ht(5653);
+     var mr = or(5606);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L15)

```diff
-         const pt = new BroadcastChannel(Lt.l);
+         const Wr = new BroadcastChannel(mr.j);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L27)

```diff
-       return "string" === typeof pt ? pt : null
+       return "string" === typeof Wr ? Wr : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L30)

```diff
-   37629: (tt, pt, ht) => {
+   37607: (rr, Wr, or) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L32-L34` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L32-L34) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L32-L34)

```diff
-       c: () => bt,
-       g: () => Rt,
-       h: () => At
+       d: () => Zr,
+       f: () => xr,
+       g: () => Vr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L36)

```diff
-     var Lt = ht(5653);
+     var mr = or(5606);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L39)

```diff
-       const At = bt(await tt.getItem(Lt.f, pt));
+       const Vr = Zr(await rr.getItem(mr.c, Wr));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L41)

```diff
-       const Ut = await tt.getItem(Lt.h, pt);
+       const dr = await rr.getItem(mr.g, Wr);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L43)

```diff
-         await Promise.all([tt.removeItem(Lt.f), tt.removeItem(Lt.h)])
+         await Promise.all([rr.removeItem(mr.c), rr.removeItem(mr.g)])
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L46)

```diff
-         source: "string" === typeof Ut ? Ut : null
+         source: "string" === typeof dr ? dr : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L51)

```diff
-       return (0, Lt.s)() ? Promise.resolve(null) : Rt(tt, !1, (tt => {
+       return (0, mr.q)() ? Promise.resolve(null) : xr(rr, !1, (rr => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L53)

```diff
-       }), Lt.s)
+       }), mr.q)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L62)

```diff
-   58777: (tt, pt, ht) => {
+   54249: (rr, Wr, or) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L69-L70` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/265.js#L68-L70) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/265.js#L69-L70)

```diff
-       g: () => rt,
-       j: () => Lt
+       h: () => Nr,
+       k: () => Br,
+       l: () => mr
```
