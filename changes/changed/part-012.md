# Changed — Bundle Modifications Report (Part 012 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `12 / 76` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 39. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L474-L497` → after: `L1466-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1466-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/156.js#L1466-L1472) · [Before (L474-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/156.js#L474-L497)

```diff
-       } = (0, bt.A)();
-       return (0, Gt.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: At.F.map((tt => {
-           const At = Lt(tt);
-           return (0, Gt.jsxs)("button", {
-             type: "button",
-             "aria-pressed": tt === pt,
-             className: Rt()("ShaderPackViewOption", {
-               Selected: tt === pt
-             }),
-             onClick: () => {
-               ht(tt)
-             },
-             children: [null !== At && (0, Gt.jsx)("img", {
-               src: At,
- ... (8 more removed lines; see GitHub link above)
+       } = (0, Ur.v)(), {
+         userContext: Er
+       } = (0, dr.d)(), zr = (0, Zr.d)(), [Dr, pr] = (0, mr.useState)(null), [Kr, Lr] = (0, mr.useState)(null), [lr, Qr] = (0, mr.useState)(!1), Fr = (0, mr.useCallback)((() => {
+         Lr(null), Vr.e.getGameApprovalInfo(Er, Wr).then((rr => {
+           zr.current && pr(rr)
+         })).catch((rr => {
+           console.error("Failed to get game approval info", rr), zr.current && Lr(Sr("studio:approvalLoadFailed"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L5` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L6) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L5)

```diff
-   8959: (tt, pt, ht) => {
-     ht.d(pt, {
+   37193: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Rr,
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7-L85` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/157.js#L8-L57) · [Before (L7-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/157.js#L7-L85)

```diff
-       f: () => Ot,
-       h: () => mt,
-       i: () => rt
-     });
-     var Lt = ht(64),
-       Rt = ht(8950),
-       At = ht(1823),
-       bt = ht(8947),
-       Ut = ht(8963),
-       Gt = ht(1345);
-     const et = "shaderPackListingView",
-       kt = "shaderPackListingFilterOpen";
- 
-     function mt() {
-       var tt;
-       const [pt, ht] = (0, Ut.d)(et, Rt.F[0]);
- ... (63 more removed lines; see GitHub link above)
+       g: () => Xr,
+       j: () => dr,
+       l: () => nr,
+       n: () => Zr
+     });
+     var mr = or(2083);
+     let xr = !1;
+     const Vr = [];
+ 
+     function Zr(rr) {
+       if (rr !== xr) {
+         xr = rr;
+         for (const rr of Vr) rr()
+       }
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L88` → after: `L60-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L60-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/157.js#L60-L424) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/157.js#L88)

```diff
-       fb: () => ot,
+       h: () => dr
+     });
+     let mr = !1;
+     const xr = [];
+ 
+     function Vr() {
+       return mr
+     }
+ 
+     function Zr(rr) {
+       if (mr === rr) return !1;
+       mr = rr;
+       for (const Wr of xr) Wr();
+       return !0
+     }
+ 
+ ... (349 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L90-L91` → after: `L426-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L426-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/157.js#L426-L623) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/157.js#L90-L91)

```diff
-       ib: () => lt,
-       j: () => Tt,
+       i: () => dr,
+       k: () => gr,
+       n: () => Sr
+     });
+     var mr = or(40347);
+     const xr = "data-camera-fade",
+       Vr = "data-catches-game-presses",
+       Zr = "data-camera-fade-layer";
+ 
+     function dr(rr) {
+       return rr instanceof Element && rr.hasAttribute(Vr)
+     }
+     let Rr = null;
+ 
+     function gr(rr) {
+       Rr = rr
+ ... (182 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L93-L135` → after: `L625-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L625-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/157.js#L625-L634) · [Before (L93-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/157.js#L93-L135)

```diff
-       p: () => st,
-       t: () => Ot,
-       u: () => dt,
-       v: () => vt,
-       w: () => rt,
-       x: () => it,
-       z: () => jt
-     });
-     var Lt = ht(8950),
-       Rt = ht(707),
-       At = ht(6486);
-     const bt = "/shader-packs",
-       Ut = `${bt}/publish`;
- 
-     function Gt(tt) {
-       return `${bt}/${encodeURIComponent(tt)}`
- ... (27 more removed lines; see GitHub link above)
+       p: () => dr
+     });
+     const mr = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       xr = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       Vr = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       Zr = 3;
+ 
+     function dr(rr) {
+       return void 0 === rr ? -1 : xr.indexOf(rr)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L138-L300` → after: `L637-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L637-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/157.js#L637-L641) · [Before (L138-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/157.js#L138-L300)

```diff
-       return tt.withFeatures.includes(pt) ? "with" : tt.withoutFeatures.includes(pt) ? "without" : null
-     }
- 
-     function it(tt) {
-       return null === tt ? "with" : "with" === tt ? "without" : null
-     }
- 
-     function qt(tt) {
-       return "with" === tt ? "only" : null === tt ? "include" : void 0
-     }
- 
-     function ot(tt, pt) {
-       const ht = Kt(tt, pt),
-         Lt = tt => tt.filter((tt => tt !== pt));
-       return {
-         withFeatures: null === ht ? [...tt.withFeatures, pt] : Lt(tt.withFeatures),
- ... (147 more removed lines; see GitHub link above)
+       return dr(Wr) > dr(rr) ? Wr : rr
+     }
+   },
+   8738: (rr, Wr, or) => {
+     or.d(Wr, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L303-L363` → after: `L644-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L644-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/157.js#L644-L654) · [Before (L303-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/157.js#L303-L363)

```diff
-       g: () => Kt,
-       h: () => Ot,
-       k: () => It,
-       o: () => rt,
-       q: () => Bt,
-       s: () => Gt,
-       t: () => Rt,
-       u: () => Yt,
-       v: () => At,
-       z: () => Ut
-     });
-     const Lt = ["forest", "desert", "water", "night", "cave"];
-     const Rt = {
-         full: {
-           width: 3840,
-           height: 2160
- ... (45 more removed lines; see GitHub link above)
+       d: () => dr,
+       g: () => gr
+     });
+     const mr = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((rr => `Key${rr}`)), ...Array.from({
+         length: 10
+       }, ((rr, Wr) => `Digit${Wr}`)), ...Array.from({
+         length: 12
+       }, ((rr, Wr) => `F${Wr+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((rr, Wr) => `Numpad${Wr}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       xr = new Map(mr.map(((rr, Wr) => [rr, Wr])));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L367-L379` → after: `L658-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L658-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/157.js#L658-L668) · [Before (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/157.js#L367-L379)

```diff
-       return tt === qt || null !== (pt = null === tt || void 0 === tt ? void 0 : tt.startsWith(ot)) && void 0 !== pt && pt
-     }
- 
-     function Qt(tt, pt) {
-       return `shaderPacks/${tt}/${pt}.json`
-     }
- 
-     function Yt(tt, pt, ht, Lt) {
-       return null === pt.renderId ? Bt(tt, pt.baselineVersion, ht, Lt) : `${tt}/${function(tt,pt,ht,Lt){return`shaderPacks/${tt}/${pt}/${ht}-${Lt}.webp`}(pt.packId,pt.renderId,ht,Lt)}`
-     }
- 
-     function Bt(tt, pt, ht, Lt) {
-       return `${tt}/${function(tt,pt,ht){return`shaderPacks/baseline/${tt}/${pt}-${ht}.webp`}(pt,ht,Lt)}`
+       return null !== (Wr = xr.get(rr)) && void 0 !== Wr ? Wr : 0
+     }
+     const Zr = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
+ 
+     function dr(rr) {
+       return /^Key[A-Z]$/.test(rr) ? "letter" : /^(Digit|Numpad)\d$/.test(rr) ? "digit" : Zr.has(rr) ? "symbol" : null
+     }
+     const Rr = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
+ 
+     function gr(rr) {
+       return 1 << Rr.indexOf(rr)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158];
+ export const ids = [158, 159];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L89) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L4)

```diff
-   45865: (tt, pt, ht) => {
+   8762: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => xr
+     });
+     var mr = or(1425);
+ 
+     function xr(rr) {
+       let {
+         href: Wr,
+         children: or
+       } = rr;
+       return (0, mr.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: Wr,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (70 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L6` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L91) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L6)

```diff
-       ShaderPackCategory: () => Rp
+       default: () => hr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L8-L25` → after: `L93-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L93-L105) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L8-L25)

```diff
-     var Lt = ht(64),
-       Rt = ht(1762),
-       At = ht(1418),
-       bt = ht(97),
-       Ut = ht(8993),
-       Gt = ht(983),
-       et = ht(5200),
-       kt = ht(9026),
-       mt = ht(9016),
-       Tt = ht(5215),
-       Ot = ht(9023),
-       rt = ht(5224),
-       ft = ht(8947),
-       Kt = ht(7327),
-       it = ht(4587),
-       qt = ht(7360),
- ... (2 more removed lines; see GitHub link above)
+     const mr = 36;
+     var xr = or(68),
+       Vr = or(1329),
+       Zr = or(773),
+       dr = or(867),
+       Rr = or(1733),
+       gr = or(1574),
+       Xr = or(20),
+       nr = or(2031),
+       Sr = or(5128),
+       Er = or(5137),
+       Br = or(5444),
+       Nr = or(1425);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L28` → after: `L108-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L108-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L108-L223) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L28)

```diff
-       return null === tt ? "none" : (0, Ot.isShaderPackPreset)(tt.preset) ? tt.preset : "custom"
+       let {
+         allowsPersonalizedAds: Wr
+       } = rr;
+       return (0, Nr.jsxs)(Nr.Fragment, {
+         children: [(0, Nr.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, Nr.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, Nr.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, Nr.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, Nr.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, Nr.jsxs)("table", {
+           children: [(0, Nr.jsxs)("tr", {
+ ... (100 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L31-L32` → after: `L226-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L226-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L226-L585) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L31-L32)

```diff
-     function Yt(tt, pt) {
-       return tt ? "checking" : !1 === pt ? "noWebGpu" : "unchecked"
+     function zr(rr) {
+       let {
+         allowsPersonalizedAds: Wr
+       } = rr;
+       return (0, Nr.jsxs)(Nr.Fragment, {
+         children: [(0, Nr.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, Nr.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, Nr.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, Nr.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, Nr.jsxs)("table", {
+           children: [(0, Nr.jsxs)("tr", {
+             children: [(0, Nr.jsx)("td", {
+ ... (344 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L36-L37` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1514) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L36-L37)

```diff
-       const ht = (0, kt.storedPackOutcome)(tt, pt);
-       return "none" !== ht.kind || "noCompiler" === ht.reason || "presetOff" === ht.reason && null !== tt && null !== pt && (0, kt.shaderPackNeedsCheck)(tt, pt)
+       return rr.replace(/^the /, "").localeCompare(Wr.replace(/^the /, ""))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L39-L61` → after: `L1516-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1516-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1516-L1518) · [Before (L39-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L39-L61)

```diff
-     var Dt = ht(1504);
-     const Mt = {
-       none: {
-         title: "shaderPack:choiceNone",
-         subtitle: "shaderPack:noneSubtitle"
-       },
-       low: {
-         title: "shaderPack:choiceLow",
-         subtitle: "shaderPack:lowSubtitle"
-       },
-       high: {
-         title: "shaderPack:choiceHigh",
-         subtitle: "shaderPack:highSubtitle"
-       },
-       ultra: {
-         title: "shaderPack:choiceUltra",
- ... (7 more removed lines; see GitHub link above)
+     const Qr = new Intl.ListFormat("en-GB", {
+       type: "conjunction"
+     });
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L63-L74` → after: `L1520-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1520-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1520-L1543) · [Before (L63-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L63-L74)

```diff
-     function Ct(tt) {
-       let {
-         value: pt,
-         onChange: ht,
-         busy: Lt,
-         presetsDisabled: Rt,
-         onlyNone: At,
-         ownPackName: bt,
-         t: Ut
-       } = tt;
-       const Gt = It.map((tt => {
-         const pt = Mt[tt];
+     function Fr() {
+       const {
+         countries: rr,
+         subdivisions: Wr
+       } = function(rr) {
+         const Wr = [],
+           or = [];
+         for (const [mr, xr] of Object.entries(Kr))
+           if ("bySubdivision" === xr.status) {
+             const Wr = Object.entries(Lr).filter((Wr => {
+               let [or, xr] = Wr;
+               return or.startsWith(`${mr}-`) && rr(xr)
+             })).map((rr => {
+               let [, Wr] = rr;
+               return Wr.name
+             }));
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L76-L88` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1545-L1546) · [Before (L76-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L76-L88)

```diff
-           value: tt,
-           label: (0, Dt.jsxs)(Dt.Fragment, {
-             children: [(0, Dt.jsx)("span", {
-               className: "ShaderPackChoiceTitle",
-               children: Ut(pt.title)
-             }), (0, Dt.jsx)("span", {
-               className: "ShaderPackChoiceSubtitle",
-               children: "custom" === tt && null !== bt ? (0, qt.i)(Ut, "shaderPack:customSubtitlePack", {
-                 name: bt
-               }) : Ut(pt.subtitle)
-             })]
-           }),
-           disabled: Lt || At && "none" !== tt || (0, Ot.isShaderPackPreset)(tt) && Rt
+           countries: Wr.sort(lr),
+           subdivisions: or.sort(((rr, Wr) => lr(rr.country, Wr.country)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L91-L96` → after: `L1554-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1554-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1554-L1565) · [Before (L91-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L91-L96)

```diff
-       return (0, Dt.jsx)(it.c, {
-         className: "ShaderPackChoices",
-         options: Gt,
-         value: pt,
-         onChange: ht,
-         ariaLabel: Ut("settingsMenu:shaderPack")
+       return (0, Nr.jsxs)("ul", {
+         children: [(0, Nr.jsxs)("li", {
+           children: ["Countries and territories: ", Qr.format(rr), "."]
+         }), Wr.map((rr => {
+           let {
+             country: Wr,
+             names: or
+           } = rr;
+           return (0, Nr.jsxs)("li", {
+             children: ["In ", Wr, ": ", Qr.format(or), "."]
+           }, Wr)
+         }))]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L116-L171` → after: `L1570-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1570-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1570-L1602) · [Before (L116-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L116-L171)

```diff
-       const {
-         pathname: tt,
-         search: pt
-       } = (0, lt.p)();
-       return function() {
-         let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${tt}${pt}`;
-         (0, ft.D)(ht), (0, Wt.d)()
-       }
-     }
- 
-     function nt(tt) {
-       const pt = Ft(),
-         ht = (0, Xt.useNavigatePreserveSearch)(),
-         Rt = (0, Lt.useRef)(!1);
-       return Lt => {
-         if ("newTab" !== tt) return "inPlace" === tt ? (pt(), void ht(Lt)) : void(Rt.current || (Rt.current = !0, async function() {
- ... (40 more removed lines; see GitHub link above)
+       return (0, Nr.jsxs)(Nr.Fragment, {
+         children: [(0, Nr.jsx)("h3", {
+           id: "session-recordings",
+           children: "2.5 Session Recordings"
+         }), (0, Nr.jsx)("p", {
+           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
+         }), (0, Nr.jsx)("p", {
+           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
+         }), (0, Nr.jsx)("p", {
+           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
+         }), (0, Nr.jsx)("p", {
+           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
+         }), (0, Nr.jsx)("p", {
+           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
+         }), (0, Nr.jsx)("p", {
+           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L203-L222` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1606) · [Before (L203-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L203-L222)

```diff
-     function zt(tt) {
-       var pt, ht;
-       let {
-         stored: Lt,
-         checking: Rt,
-         webGpuUsable: At,
-         changePending: bt,
-         compiler: Ut,
-         t: Gt
-       } = tt;
-       const et = function(tt, pt, ht, Lt, Rt) {
-           const At = (0, kt.storedPackOutcome)(tt, Rt);
-           return "none" === At.kind ? "noCompiler" === At.reason ? pt ? "checking" : "noCompiler" : "presetOff" === At.reason ? (0, kt.shaderPackNeedsCheck)(tt, Rt) ? Yt(pt, ht) : "failedRecheck" : "otherApiVersion" === At.reason ? "wrongApiVersion" : "failed" : (0, ot.g)() ? "ha … [truncated]
-         }(Lt, Rt, At, bt, Ut),
-         Tt = "failed" === et || "failedRecheck" === et,
-         Ot = Tt || "wrongApiVersion" === et || "noCompiler" === et,
- ... (4 more removed lines; see GitHub link above)
+     function Cr() {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L224-L250` → after: `L1608-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1608-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1608-L1613) · [Before (L224-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L224-L250)

```diff
-         children: [(0, Dt.jsxs)("div", {
-           className: yt()("ShaderPackStatus", {
-             Ready: "ready" === et,
-             Failed: Ot
-           }),
-           children: ["ready" === et && (0, Dt.jsx)(wt.e, {
-             name: "circle-check"
-           }), Ot && (0, Dt.jsx)(wt.e, {
-             name: "triangle-exclamation"
-           }), "harnessBuild" === et ? (0, ot.e)() : Gt(ct(et, Lt, !0 === (null === Kt || void 0 === Kt ? void 0 : Kt.forWarnings)), {
-             packVersion: String(Lt.manifest.apiVersion),
-             version: String(Nt.b)
-           })]
-         }), Kt && (0, Dt.jsx)(xt.d, {
-           diagnostics: Kt.errors,
-           more: Lt.validation.moreErrors,
- ... (11 more removed lines; see GitHub link above)
+         children: [(0, Nr.jsx)("h3", {
+           children: "2.6 Our Staff Analytics Tool"
+         }), (0, Nr.jsx)("p", {
+           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
+         }), (0, Nr.jsx)("p", {
+           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L257-L301` → after: `L1618-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1618-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1618-L1640) · [Before (L257-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L257-L301)

```diff
-     function Jt(tt) {
-       let {
-         pack: pt,
-         keptAside: ht,
-         removeDisabled: Lt,
-         tV: At,
-         paused: bt,
-         t: Ut,
-         ...Gt
-       } = tt;
-       const {
-         name: et,
-         author: kt,
-         description: mt
-       } = pt.manifest;
-       return (0, Dt.jsxs)("div", {
- ... (29 more removed lines; see GitHub link above)
+     function Ar() {
+       return (0, Nr.jsxs)(Nr.Fragment, {
+         children: [(0, Nr.jsx)("h2", {
+           children: "8. Your Rights"
+         }), (0, Nr.jsx)("h3", {
+           children: "8.1 Your Choices and Control"
+         }), (0, Nr.jsx)("p", {
+           children: "As a user of Bloxd.io, you have the right to:"
+         }), (0, Nr.jsxs)("ul", {
+           children: [(0, Nr.jsx)("li", {
+             children: "Access Your Data: Request a copy of the personal information we hold about you."
+           }), (0, Nr.jsx)("li", {
+             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
+           }), (0, Nr.jsx)("li", {
+             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
+           }), (0, Nr.jsx)("li", {
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L303-L306` → after: `L1642-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1642-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1642-L1696) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L303-L306)

```diff
-         }), !ht && !bt && (0, Dt.jsx)(zt, {
-           stored: pt,
-           t: Ut,
-           ...Gt
+         }), (0, Nr.jsx)("h3", {
+           children: "8.2 Parental Choices and Control "
+         }), (0, Nr.jsx)("p", {
+           children: "As a verified parent or guardian of a child using Bloxd.io, you have the right to:"
+         }), (0, Nr.jsxs)("ul", {
+           children: [(0, Nr.jsx)("li", {
+             children: "Access Your Child\u2019s Data: Request a copy of the personal information we\u2019ve collected about your child, including details like username, email address, and chat logs."
+           }), (0, Nr.jsx)("li", {
+             children: "Correct Your Child\u2019s Data: Ask us to correct any inaccurate or incomplete information about your child."
+           }), (0, Nr.jsx)("li", {
+             children: "Delete Your Child\u2019s Data: Request the deletion of your child\u2019s account and all associated data. Once verified, we will delete this data promptly, typically within 30 days. This will also remove any saved progress in the game."
+           }), (0, Nr.jsx)("li", {
+             children: "Limit Data Collection for Your Child: Request that we limit the collection or use of certain types of data, such as usage information, from your child."
+           })]
+         }), Er.e && (0, Nr.jsx)("p", {
+           children: "For session recordings, you can also object to your child being recorded, or ask to see or delete recordings of their play; section 2.5 says which copies a deletion request might not remove."
+ ... (39 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L327` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1703) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L327)

```diff
-         setApplySettingsCallback: ht
+         section: Wr
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L329-L484` → after: `L1705-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1705-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1705-L1739) · [Before (L329-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L329-L484)

```diff
-       const {
-         t: it
-       } = (0, At.A)(), qt = nt(gt()), [ot, It] = (0, Lt.useState)(null), [Yt, Mt] = (0, Lt.useState)(null), [lt, Xt] = (0, Lt.useState)(null), [st, dt] = (0, Lt.useState)(null), [Wt] = (0, Lt.useState)(Gt.k), [ut, Pt] = (0, Lt.useState)(!1), [Ft, Zt] = (0, Lt.useState)(!0), [yt,  … [truncated]
-         loading: Vt,
-         error: ct,
-         setError: Rp,
-         onFiles: Ap
-       } = (0, jt.e)((async tt => {
-         const pt = await (0, Ut.loadPageShaderPackCompiler)();
-         if (!pt) return void Rp(it("shaderPack:compilerUnavailable"));
-         Xt(pt);
-         const ht = (0, kt.toStoredShaderPack)(tt, await (0, mt.h)(pt, tt.files, !1));
-         (0, rt.noteShaderPackChosen)(), await (0, kt.saveShaderPack)(ht, pt) ? (Mt(null), It(ht), bp(ot, ht, pt)) : Rp(it("shaderPack:saveFailed"))
-       }));
- 
-       function bp(tt, pt, Lt) {
- ... (140 more removed lines; see GitHub link above)
+       return (0, Nr.jsxs)(Nr.Fragment, {
+         children: [(0, Nr.jsxs)("h3", {
+           children: [Wr, " The AI Helper in the Code Editor"]
+         }), (0, Nr.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, Nr.jsxs)("ul", {
+           children: [(0, Nr.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: Dr.k,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, Nr.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+           }), (0, Nr.jsxs)("li", {
+             children: ["ChatGPT: when Bot.xd isn\u2019t working on our website, or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab that sends OpenAI, a company in the United States, your question, the code of the file you have open, the names … [truncated]
+               href: Dr.q,
+ ... (19 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L508-L510` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1746) · [Before (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L508-L510)

```diff
-         diagnostics: pt,
-         more: ht = 0,
-         t: Lt
+         section: Wr
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L512-L528` → after: `L1748-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1748-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1748-L1763) · [Before (L512-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L512-L528)

```diff
-       return (0, At.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [pt.map(((tt, pt) => {
-           const ht = (0, Rt.g)(tt),
-             Ut = function(tt, pt) {
-               const ht = (0, Rt.e)(null !== tt && void 0 !== tt ? tt : []);
-               if (0 === ht.length) return null;
-               return ht.map((tt => tt.map((tt => pt(bt[tt]))).join(", "))).join("; ")
-             }(tt.variants, Lt);
-           return (0, At.jsxs)("li", {
-             children: [ht && (0, At.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: ht
-             }), tt.message, Ut && (0, At.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: Lt("shaderPack:onlyIn", {
- ... (1 more removed lines; see GitHub link above)
+       return (0, Nr.jsxs)(Nr.Fragment, {
+         children: [(0, Nr.jsx)("h4", {
+           children: "AI Helper"
+         }), (0, Nr.jsxs)("table", {
+           children: [(0, Nr.jsxs)("tr", {
+             children: [(0, Nr.jsx)("td", {
+               children: (0, Nr.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, Nr.jsx)("td", {
+               children: (0, Nr.jsx)("p", {
+                 children: "What They Collect"
+               })
+             }), (0, Nr.jsx)("td", {
+               children: (0, Nr.jsx)("p", {
+                 children: "What They Do"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L531-L555` → after: `L1766-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1766-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1766-L1831) · [Before (L531-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L531-L555)

```diff
-           }, pt)
-         })), ht > 0 && (0, At.jsx)("li", {
-           children: Lt("shaderPack:moreErrors", {
-             count: String(ht)
-           })
-         })]
-       })
-     }
- 
-     function Gt(tt) {
-       let {
-         className: pt,
-         label: ht,
-         diagnostics: Rt,
-         t: bt
-       } = tt;
- ... (9 more removed lines; see GitHub link above)
+           }), (0, Nr.jsxs)("tr", {
+             children: [(0, Nr.jsx)("td", {
+               children: (0, Nr.jsx)("p", {
+                 children: "OVHcloud"
+               })
+             }), (0, Nr.jsx)("td", {
+               children: (0, Nr.jsxs)("p", {
+                 children: ["AI Helper questions, game code and chats, as section ", Wr, " describes"]
+               })
+             }), (0, Nr.jsx)("td", {
+               children: (0, Nr.jsx)("p", {
+                 children: "Runs the AI models that answer some Super Bot.xd questions, and that staff use to test changes to the AI Helper."
+               })
+             })]
+           }), (0, Nr.jsxs)("tr", {
+             children: [(0, Nr.jsx)("td", {
+ ... (50 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L578-L583` → after: `L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1836) · [Before (L578-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L578-L583)

```diff
-     function ft(tt) {
-       let {
-         busy: pt,
-         disabled: ht,
-         onFiles: Lt
-       } = tt;
+     function Or() {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L586-L597` → after: `L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1839) · [Before (L586-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L586-L597)

```diff
-       } = (0, et.A)(), {
-         getRootProps: kt,
-         getInputProps: mt,
-         isDragActive: Tt,
-         open: ft
-       } = (0, bt.d)({
-         onDrop: Lt,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: ht
-       });
+       } = (0, Vr.v)(), Wr = !(0, dr.shouldUseUkPrivacyPolicy)(), or = Er.e ? "2.7" : "2.5";
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L599-L607` → after: `L1841-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1841-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1841-L1847) · [Before (L599-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L599-L607)

```diff
-         ...kt({
-           className: At()("ShaderPackDropZone", {
-             ActiveDrag: Tt,
-             Disabled: ht
-           })
-         }),
-         children: [(0, rt.jsx)("input", {
-           ...mt({
-             webkitdirectory: "true"
+         className: "LegalText",
+         children: [(0, Nr.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: rr("homePage:privacyPolicy")
+         }), (0, Nr.jsx)("p", {
+           children: (0, Nr.jsxs)("em", {
+             children: ["Last updated: ", Sr.k.toLocaleDateString()]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L609-L621` → after: `L1849-L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1849-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1849-L1923) · [Before (L609-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L609-L621)

```diff
-         }), pt && (0, rt.jsx)(Ut.b, {}), !pt && (0, rt.jsxs)(rt.Fragment, {
-           children: [(0, rt.jsx)("div", {
-             className: "ShaderPackDropZoneIcon",
-             children: (0, rt.jsx)(Gt.e, {
-               name: "up-from-bracket"
-             })
-           }), (0, rt.jsx)("div", {
-             className: "ShaderPackDropZoneInstructions",
-             children: Rt((0, Ot.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-           }), (0, rt.jsx)(Ot.c, {
-             disabled: ht,
-             openFolderPicker: ft,
-             onFiles: Lt
+         }), (0, Nr.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, Nr.jsx)("h2", {
+           children: "1. Who We Are"
+         }), (0, Nr.jsx)("p", {
+           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
+         }), (0, Nr.jsx)("p", {
+           children: "Whether you\u2019re a parent, guardian, or player, this document is designed to provide you with clear and straightforward information about our privacy practices. We\u2019re committed to providing a safe and enjoyable environment for our younger players whil … [truncated]
+         }), (0, Nr.jsx)(zr, {
+           allowsPersonalizedAds: Wr
+         }), Er.e && (0, Nr.jsxs)(Nr.Fragment, {
+           children: [(0, Nr.jsx)(ar, {}), (0, Nr.jsx)(Cr, {})]
+         }), (0, Nr.jsx)(fr, {
+           section: or
+         }), (0, Nr.jsx)("h2", {
+           children: "3. Third-Party Data Use"
+ ... (59 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L627` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L1998) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L627)

```diff
-     function Kt(tt) {
+     function kr() {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L629-L637` → after: `L2000-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2000-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L2000-L2006) · [Before (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L629-L637)

```diff
-         t: pt
-       } = (0, et.A)(), [ht, Rt] = (0, Lt.useState)(!1), [At, bt] = (0, Lt.useState)(null), Ut = (0, Lt.useRef)(!1);
-       return {
-         loading: ht,
-         error: At,
-         setError: bt,
-         onFiles: async function(ht) {
-           if (!Ut.current) {
-             Ut.current = !0, Rt(!0), bt(null);
+         adMobPrivacyOptionsRequired: rr
+       } = (0, Xr.s)(["adMobPrivacyOptionsRequired"]);
+       if (!rr) return null;
+       return (0, Nr.jsx)(Rr.e, {
+         className: "PrivacyChoicesButton",
+         onClick: () => {
+           (async () => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L639` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L2008) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L639)

```diff
-               await tt(await (0, kt.e)(ht))
+               await nr.appBridge.request("ads.showPrivacyOptions", {})
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L641-L643` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L2010) · [Before (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L641-L643)

```diff
-               Lt instanceof mt.c ? bt((0, Tt.i)(pt, Lt.translationKey, Lt.params)) : (console.error("Failed to load the shader pack", Lt), bt(pt("shaderPack:unexpectedError")))
-             } finally {
-               Ut.current = !1, Rt(!1)
+               console.error("Failed to open AdMob privacy options:", rr)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L645-L880` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L2012) · [Before (L645-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L645-L880)

```diff
-           }
-         }
-       }
-     }
-   },
-   8947: (tt, pt, ht) => {
-     ht.d(pt, {
-       D: () => kt,
-       G: () => Xt,
-       I: () => ft,
-       K: () => nt,
-       N: () => gt,
-       Q: () => bt,
-       R: () => Ft,
-       V: () => Gt,
-       W: () => Ut,
- ... (220 more removed lines; see GitHub link above)
+           })()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L882-L937` → after: `L2014-L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2014-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L2014-L2015) · [Before (L882-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L882-L937)

```diff
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       At = ["popular", "updated", "newest"],
-       bt = 3,
-       Ut = 32,
-       Gt = 300;
- 
-     function et(tt, pt) {
-       return tt.slice(0, pt).replace(/[\uD800-\uDBFF]$/, "")
- ... (40 more removed lines; see GitHub link above)
+         children: "Manage Privacy Choices"
+       })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L940-L941` → after: `L2018-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2018-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/158.js#L2018-L2035) · [Before (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/158.js#L940-L941)

```diff
-     function Bt(tt, pt, ht, Lt) {
-       return `${tt}/${function(tt,pt,ht){return`shaderPacks/baseline/${tt}/${pt}-${ht}.webp`}(pt,ht,Lt)}`
+     function hr() {
+       return (0, xr.useEffect)((() => {
+         const rr = window.location.hash.slice(1);
+         var Wr;
+         "" !== rr && (null === (Wr = document.getElementById(rr)) || void 0 === Wr || Wr.scrollIntoView())
+       }), []), (0, Nr.jsxs)(Nr.Fragment, {
+         children: [(0, Zr.isDiscordClient)() && (0, Nr.jsx)(Nr.Fragment, {
+           children: (0, Nr.jsx)(Rr.e, {
+             className: "PrivacyChoicesButton",
+             onClick: () => {
+               (0, gr.p)()
+             },
+             children: "Adjust Discord Privacy Choices"
+           })
+         }), (0, Nr.jsx)(kr, {}), (0, Nr.jsx)(Br.e, {
+           className: "PrivacyPolicyLinks"
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   37180: (tt, pt, ht) => {
+   8753: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L6` → after: `L6-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/159.js#L6)

```diff
-       startHarnessShaderPack: () => mt
+       WorldCodeAiChatGptNotice: () => Er,
+       WorldCodeAiDeepSeekNotice: () => Sr,
+       WorldCodeAiMistralNotice: () => nr,
+       d: () => Zr,
+       g: () => Xr,
+       k: () => gr,
+       m: () => Rr,
+       q: () => dr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L8-L16` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/159.js#L15-L24) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/159.js#L8-L16)

```diff
-     var Lt = ht(8950),
-       Rt = ht(5210),
-       At = ht(9011),
-       bt = ht(8993),
-       Ut = ht(5203),
-       Gt = ht(5186),
-       et = ht(5227),
-       kt = ht(9016);
-     async function mt(tt, pt) {
+     var mr = or(1329),
+       xr = or(8762),
+       Vr = or(1425);
+     const Zr = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       dr = "https://openai.com/policies/terms-of-use/",
+       Rr = "https://openai.com/policies/privacy-policy/",
+       gr = "https://openai.com/enterprise-privacy/",
+       Xr = "https://legal.mistral.ai/terms/privacy-policy";
+ 
+     function nr() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L18-L142` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/159.js#L26-L36) · [Before (L18-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/159.js#L18-L142)

```diff
-         stored: ht,
-         info: mt
-       } = await async function(tt, pt) {
-         const ht = await async function(tt) {
-           const pt = await fetch(tt);
-           if (!pt.ok) throw new Error(`Couldn't fetch the shader pack at ${tt}: HTTP ${pt.status}`);
-           const ht = await pt.json();
-           if (!(0, Lt.h)(ht)) throw new Error(`The shader pack at ${tt} isn't a shader pack listing source`);
-           return ht
-         }(tt);
-         if (!(0, Ut.h)(ht.apiVersion)) throw new Error(`The pack is for shader pack API version ${ht.apiVersion}; this build runs version ${Ut.b}`);
-         const Gt = {
-             manifest: {
-               apiVersion: ht.apiVersion,
-               name: ht.name,
-               author: ht.author,
- ... (109 more removed lines; see GitHub link above)
+         t: rr
+       } = (0, mr.v)();
+       return (0, Vr.jsxs)(Vr.Fragment, {
+         children: [rr("aiHelperSafetyCheck:notice"), " ", (0, Vr.jsx)(xr.c, {
+           href: gr,
+           children: rr("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Vr.jsx)(xr.c, {
+           href: Xr,
+           children: rr("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L145-L165` → after: `L39-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/159.js#L39-L48) · [Before (L145-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/159.js#L145-L165)

```diff
-     function rt(tt, pt) {
-       return {
-         apiVersion: pt.apiVersion,
-         name: tt.name,
-         author: tt.ownerName,
-         description: tt.description || null,
-         keepCircleShadows: !0 === pt.keepCircleShadows
-       }
-     }
-     const ft = "Bloxdhub",
-       Kt = "https://bloxdhub.com/shaders";
- 
-     function it(tt) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
-     }
-     const qt = "Screenshot generation failed.",
- ... (5 more removed lines; see GitHub link above)
+     function Sr() {
+       const {
+         t: rr
+       } = (0, mr.v)();
+       return (0, Vr.jsxs)(Vr.Fragment, {
+         children: [rr("superBotXd:deepSeekNotice"), " ", (0, Vr.jsx)(xr.c, {
+           href: Zr,
+           children: rr("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L168-L177` → after: `L51-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L51-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/159.js#L51-L63) · [Before (L168-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/159.js#L168-L177)

```diff
-     function Qt(tt, pt) {
-       return `shaderPacks/${tt}/${pt}.json`
-     }
- 
-     function Yt(tt, pt, ht, Lt) {
-       return null === pt.renderId ? Bt(tt, pt.baselineVersion, ht, Lt) : `${tt}/${function(tt,pt,ht,Lt){return`shaderPacks/${tt}/${pt}/${ht}-${Lt}.webp`}(pt.packId,pt.renderId,ht,Lt)}`
-     }
- 
-     function Bt(tt, pt, ht, Lt) {
-       return `${tt}/${function(tt,pt,ht){return`shaderPacks/baseline/${tt}/${pt}-${ht}.webp`}(pt,ht,Lt)}`
+     function Er() {
+       const {
+         t: rr
+       } = (0, mr.v)();
+       return (0, Vr.jsxs)(Vr.Fragment, {
+         children: [rr("aiHelperChatGpt:notice"), " ", (0, Vr.jsx)(xr.c, {
+           href: dr,
+           children: rr("aiHelperChatGpt:terms")
+         }), " ", (0, Vr.jsx)(xr.c, {
+           href: Rr,
+           children: rr("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 341];
+ export const ids = [159, 160, 681];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   45343: (tt, pt, ht) => {
+   8762: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L7)

```diff
-       c: () => Tt,
-       installListedShaderPack: () => mt
+       c: () => xr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L9-L54` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L8-L13) · [Before (L9-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L9-L54)

```diff
-     var Lt = ht(8950),
-       Rt = ht(5210),
-       At = ht(1429),
-       bt = ht(8993),
-       Ut = ht(5203),
-       Gt = ht(5200),
-       et = ht(9026),
-       kt = ht(9016);
-     async function mt(tt) {
-       const pt = await (0, bt.loadPageShaderPackCompiler)();
-       if (null === pt) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const ht = await Tt(tt, pt);
-       return "failed" === ht.kind ? ht : await (0, et.saveShaderPack)(ht.stored, pt) ? ((0, Gt.d)(), ht) : {
- ... (30 more removed lines; see GitHub link above)
+     var mr = or(1425);
+ 
+     function xr(rr) {
+       let {
+         href: Wr,
+         children: or
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L56-L83` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L15-L24) · [Before (L56-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L56-L83)

```diff
-       if (!(0, Ut.h)(bt)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const mt = (0, Rt.B)(ht.files);
-       if ("string" === typeof mt) return console.error(`A listed shader pack breaks the pack rules: ${mt}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const Tt = await (0, kt.h)(pt, mt, !1);
-       if (!1 === (null === Tt || void 0 === Tt ? void 0 : Tt.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const Ot = {
-         manifest: (0, Lt.o)(tt, {
- ... (12 more removed lines; see GitHub link above)
+       return (0, mr.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: Wr,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [or, " ", (0, mr.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L86` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L27) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L86)

```diff
-   57277: (tt, pt, ht) => {
+   8753: (rr, Wr, or) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L88` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L29-L36) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L88)

```diff
-       followListingUpdates: () => rt
+       WorldCodeAiChatGptNotice: () => Er,
+       WorldCodeAiDeepSeekNotice: () => Sr,
+       WorldCodeAiMistralNotice: () => nr,
+       d: () => Zr,
+       g: () => Xr,
+       k: () => gr,
+       m: () => Rr,
+       q: () => dr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L90-L224` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L38-L45) · [Before (L90-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L90-L224)

```diff
-     var Lt = ht(131),
-       Rt = ht(22),
-       At = ht(1823),
-       bt = ht(1348),
-       Ut = ht(8993),
-       Gt = ht(5203),
-       et = ht(5200),
-       kt = ht(45343),
-       mt = ht(9026),
-       Tt = ht(5215);
-     const Ot = ["apiVersion", "invalid", "errors"];
-     async function rt(tt, pt) {
-       const ht = await bt.userContextManager.getCurrentUserContext(),
-         rt = await At.d.getShaderPackVersions(ht, [pt.packId]),
-         ft = function(tt, pt, ht) {
-           var Lt;
- ... (119 more removed lines; see GitHub link above)
+     var mr = or(1329),
+       xr = or(8762),
+       Vr = or(1425);
+     const Zr = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       dr = "https://openai.com/policies/terms-of-use/",
+       Rr = "https://openai.com/policies/privacy-policy/",
+       gr = "https://openai.com/enterprise-privacy/",
+       Xr = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L226-L236` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L47-L59) · [Before (L226-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L226-L236)

```diff
-     function et(tt, pt) {
-       return tt.slice(0, pt).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const kt = 64,
-       mt = 512,
-       Tt = 18e5;
- 
-     function Ot(tt) {
-       const pt = tt,
-         ht = null === pt || void 0 === pt ? void 0 : pt.files;
-       return "number" === typeof(null === pt || void 0 === pt ? void 0 : pt.apiVersion) && "string" === typeof pt.name && (null === pt.author || "string" === typeof pt.author) && (void 0 === pt.keepCircleShadows || "boolean" === typeof pt.keepCircleShadows) && "object" === typeof … [truncated]
+     function nr() {
+       const {
+         t: rr
+       } = (0, mr.v)();
+       return (0, Vr.jsxs)(Vr.Fragment, {
+         children: [rr("aiHelperSafetyCheck:notice"), " ", (0, Vr.jsx)(xr.c, {
+           href: gr,
+           children: rr("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Vr.jsx)(xr.c, {
+           href: Xr,
+           children: rr("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L239-L259` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L62-L71) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L239-L259)

```diff
-     function rt(tt, pt) {
-       return {
-         apiVersion: pt.apiVersion,
-         name: tt.name,
-         author: tt.ownerName,
-         description: tt.description || null,
-         keepCircleShadows: !0 === pt.keepCircleShadows
-       }
-     }
-     const ft = "Bloxdhub",
-       Kt = "https://bloxdhub.com/shaders";
- 
-     function it(tt) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
-     }
-     const qt = "Screenshot generation failed.",
- ... (5 more removed lines; see GitHub link above)
+     function Sr() {
+       const {
+         t: rr
+       } = (0, mr.v)();
+       return (0, Vr.jsxs)(Vr.Fragment, {
+         children: [rr("superBotXd:deepSeekNotice"), " ", (0, Vr.jsx)(xr.c, {
+           href: Zr,
+           children: rr("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L262-L271` → after: `L74-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/160.js#L74-L86) · [Before (L262-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/160.js#L262-L271)

```diff
-     function Qt(tt, pt) {
-       return `shaderPacks/${tt}/${pt}.json`
-     }
- 
-     function Yt(tt, pt, ht, Lt) {
-       return null === pt.renderId ? Bt(tt, pt.baselineVersion, ht, Lt) : `${tt}/${function(tt,pt,ht,Lt){return`shaderPacks/${tt}/${pt}/${ht}-${Lt}.webp`}(pt.packId,pt.renderId,ht,Lt)}`
-     }
- 
-     function Bt(tt, pt, ht, Lt) {
-       return `${tt}/${function(tt,pt,ht){return`shaderPacks/baseline/${tt}/${pt}-${ht}.webp`}(pt,ht,Lt)}`
+     function Er() {
+       const {
+         t: rr
+       } = (0, mr.v)();
+       return (0, Vr.jsxs)(Vr.Fragment, {
+         children: [rr("aiHelperChatGpt:notice"), " ", (0, Vr.jsx)(xr.c, {
+           href: dr,
+           children: rr("aiHelperChatGpt:terms")
+         }), " ", (0, Vr.jsx)(xr.c, {
+           href: Rr,
+           children: rr("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 162, 167];
+ export const ids = [161];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   9023: (tt, pt, ht) => {
+   8771: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/161.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L11)

```diff
-       SHADER_PACK_PRESETS: () => Ut,
-       isShaderPackPreset: () => Gt,
-       loadShaderPackPreset: () => et,
-       toStoredPreset: () => kt,
-       turnOffFailedPreset: () => Tt,
-       withCurrentPreset: () => mt
+       default: () => Vr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L13-L284` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/161.js#L8-L9) · [Before (L13-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/161.js#L13-L284)

```diff
-     var Lt = ht(8985),
-       Rt = ht(9026),
-       At = ht(5215),
-       bt = ht(1042);
-     const Ut = ["low", "high", "ultra"];
- 
-     function Gt(tt) {
-       return Ut.includes(tt)
-     }
-     async function et(tt) {
-       const {
-         PRESET_SOURCES: pt
-       } = await ht.e(242).then((() => ht(37170)));
-       return (0, Lt.i)(pt[tt])
-     }
- 
- ... (256 more removed lines; see GitHub link above)
+     var mr = or(1329),
+       xr = or(1425);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L287-L487` → after: `L12-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L12-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/161.js#L12-L240) · [Before (L287-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/161.js#L287-L487)

```diff
-       return ft((async () => {
-         await At.f.removeItem(kt)
-       }))
-     }
- 
-     function Qt(tt, pt) {
-       return ft((async () => null === await (0, Gt.d)(!0) && Bt(tt, pt)))
-     }
- 
-     function Yt(tt, pt, ht) {
-       return ft((async () => JSON.stringify(await (0, Gt.d)()) === JSON.stringify(tt) && (null === pt ? (await Dt(), !0) : Bt(pt, ht))))
-     }
-     async function Bt(tt, pt) {
-       const ht = await At.f.setItem(Gt.b, tt);
-       return ht && ut(tt, pt), ht
-     }
- ... (185 more removed lines; see GitHub link above)
+       const {
+         t: rr
+       } = (0, mr.v)();
+       return (0, xr.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, xr.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: rr("homePage:termsOfService")
+         }), (0, xr.jsx)("p", {
+           children: (0, xr.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, xr.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, xr.jsx)("h3", {
+           children: "1. General Information"
+ ... (213 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 167];
+ export const ids = [162];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   9023: (tt, pt, ht) => {
+   8773: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/162.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/162.js#L6-L11)

```diff
-       SHADER_PACK_PRESETS: () => Ut,
-       isShaderPackPreset: () => Gt,
-       loadShaderPackPreset: () => et,
-       toStoredPreset: () => kt,
-       turnOffFailedPreset: () => Tt,
-       withCurrentPreset: () => mt
+       default: () => Sr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L13-L284` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/162.js#L8-L16) · [Before (L13-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/162.js#L13-L284)

```diff
-     var Lt = ht(8985),
-       Rt = ht(9026),
-       At = ht(5215),
-       bt = ht(1042);
-     const Ut = ["low", "high", "ultra"];
- 
-     function Gt(tt) {
-       return Ut.includes(tt)
-     }
-     async function et(tt) {
-       const {
-         PRESET_SOURCES: pt
-       } = await ht.e(242).then((() => ht(37170)));
-       return (0, Lt.i)(pt[tt])
-     }
- 
- ... (256 more removed lines; see GitHub link above)
+     var mr = or(1743),
+       xr = or(68),
+       Vr = or(113),
+       Zr = or(1820),
+       dr = or(405),
+       Rr = or(412),
+       gr = or(2181);
+     const Xr = new URL(dr.q[Rr.d.PRODUCTION]).origin;
+     var nr = or(1425);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L287-L371` → after: `L19-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/162.js#L19-L41) · [Before (L287-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/162.js#L287-L371)

```diff
-       return ft((async () => {
-         await At.f.removeItem(kt)
-       }))
-     }
- 
-     function Qt(tt, pt) {
-       return ft((async () => null === await (0, Gt.d)(!0) && Bt(tt, pt)))
-     }
- 
-     function Yt(tt, pt, ht) {
-       return ft((async () => JSON.stringify(await (0, Gt.d)()) === JSON.stringify(tt) && (null === pt ? (await Dt(), !0) : Bt(pt, ht))))
-     }
-     async function Bt(tt, pt) {
-       const ht = await At.f.setItem(Gt.b, tt);
-       return ht && ut(tt, pt), ht
-     }
- ... (69 more removed lines; see GitHub link above)
+       const rr = (0, Zr.q)();
+       return (0, xr.useEffect)((() => {
+         const Wr = Vr.currentUrl.getSearchParam("code");
+         Vr.currentUrl.removeSearchParam("code"), null === Wr && (console.error("No authorization code found in the URL"), window.close());
+         const or = {
+           type: `oauth_authentication_${rr.providerName}`,
+           code: Wr
+         };
+         for (const rr of (xr = window.location.origin) === Xr ? [xr, `https://${gr.d}`] : [xr]) {
+           var mr;
+           null === (mr = window.opener) || void 0 === mr || mr.postMessage(or, rr)
+         }
+         var xr;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   8993: (tt, pt, ht) => {
+   8775: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L6)

```diff
-       loadPageShaderPackCompiler: () => fp
+       default: () => Gr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L28` → after: `L8-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L8-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L186) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L28)

```diff
-     var Lt = {};
-     ht.r(Lt), ht.d(Lt, {
-       wbt: () => Rt,
-       cV: () => At,
-       default: () => Ht,
-       xbt: () => bt,
-       Hbt: () => Ut,
-       initSync: () => xt,
-       Nm: () => Gt,
-       Vbt: () => et,
-       zbt: () => kt,
-       abt: () => mt,
-       iW: () => Tt,
-       Ebt: () => Ot,
-       TE: () => rt,
-       Jbt: () => ft
- ... (5 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1820),
+       Vr = or(1247),
+       Zr = or.n(Vr),
+       dr = or(412),
+       Rr = or(8783),
+       gr = or(1644),
+       Xr = or(1806),
+       nr = or(6303),
+       Sr = or(1733),
+       Er = or(5452),
+       Br = or(6309),
+       Nr = or(2016),
+       Ur = or(6299),
+       zr = or(1267),
+       Dr = or(20),
+ ... (163 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L30-L32` → after: `L188-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L188-L196) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L30-L32)

```diff
-       __destroy_into_raw() {
-         const tt = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, it.unregister(this), tt
+ 
+       function dW(rr) {
+         Jr((Wr => {
+           (0, ar.fb)(Wr, {
+             ...qr,
+             pageNumber: 1,
+             ...rr
+           })
+         }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L34-L249` → after: `L198-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L198-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L198-L407) · [Before (L34-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L34-L249)

```diff
-       free() {
-         const tt = this.__destroy_into_raw();
-         yt.hS2z(tt, 0)
-       }
-       get tUt() {
-         let tt, pt;
-         try {
-           const ht = yt.zLtJ(this.__wbg_ptr);
-           return tt = ht[0], pt = ht[1], Bt(ht[0], ht[1])
-         } finally {
-           yt.uO6s(tt, pt, 1)
-         }
-       }
-       get features() {
-         const tt = yt.zVpX(this.__wbg_ptr);
-         var pt = ot(tt[0], tt[1]);
- ... (200 more removed lines; see GitHub link above)
+ 
+       function RW() {
+         const rr = Hr.trim() || null;
+         dW({
+           searchQuery: rr,
+           ...null !== rr && !vr.current && (0, ar.m)(qr) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, Ur.c)(ZW), (0, wr.c)(), (0, mr.useEffect)((() => {
+         if (kr) return;
+         const rr = ++mW.current,
+           Wr = JSON.parse(xW);
+         Pr(!0), rW(!1), async function(rr) {
+           if ("mine" === rr.section) return {
+ ... (194 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L251-L252` → after: `L409-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L409-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L409-L418) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L251-L252)

```diff
-           EM6Y: function(tt) {
-             return null === lt(tt)
+           view: qr,
+           previewView: Gr
+         }), "listing" === (null === sr || void 0 === sr ? void 0 : sr.kind) && (0, Ar.jsx)(Br.e, {
+           className: "ShaderPackBrowsePagination",
+           page: sr.page.pageNumber,
+           totalPages: sr.page.totalPages,
+           onSetPage: rr => {
+             Jr((Wr => {
+               (0, nr.o)(Wr, rr)
+             }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L254-L301` → after: `L420-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L420-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L420-L424) · [Before (L254-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L254-L301)

```diff
-           CMSo: function(tt) {
-             return "string" === typeof lt(tt)
-           },
-           Xmci: function(tt, pt) {
-             const ht = lt(pt),
-               Lt = "string" === typeof ht ? ht : void 0;
-             var Rt, At = void 0 === (Rt = Lt) || null === Rt ? 0 : function(tt, pt, ht) {
-                 if (void 0 === ht) {
-                   const ht = nt.encode(tt),
-                     Lt = pt(ht.length, 1) >>> 0;
-                   return jt().subarray(Lt, Lt + ht.length).set(ht), Nt = ht.length, Lt
-                 }
-                 let Lt = tt.length,
-                   Rt = pt(Lt, 1) >>> 0;
-                 const At = jt();
-                 let bt = 0;
- ... (32 more removed lines; see GitHub link above)
+           getPageHref: function(rr) {
+             const Wr = new URLSearchParams(Mr);
+             (0, nr.o)(Wr, rr);
+             const or = Wr.toString();
+             return or ? `${Cr.pathname}?${or}` : Cr.pathname
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L303-L606` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L426-L427) · [Before (L303-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L303-L606)

```diff
-         }
-       }
-     }
-     Symbol.dispose && (Rt.prototype[Symbol.dispose] = Rt.prototype.free);
-     const it = "undefined" === typeof FinalizationRegistry ? {
-       register: () => {},
-       unregister: () => {}
-     } : new FinalizationRegistry((tt => yt.hS2z(tt, 1)));
- 
-     function qt(tt) {
-       st === Xt.length && Xt.push(Xt.length + 1);
-       const pt = st;
-       return st = Xt[pt], Xt[pt] = tt, pt
-     }
- 
-     function ot(tt, pt) {
- ... (288 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L609-L612` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L430) · [Before (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L609-L612)

```diff
-   9e3: (tt, pt, ht) => {
-     tt.exports = ht.p + "static/media/bloxd_wasm_shader_pack_bg.397256a862125f854f58.wasm"
-   },
-   8997: (tt, pt, ht) => {
+   8785: (rr, Wr, or) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L614` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L432) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L614)

```diff
-       c: () => bt
+       e: () => dr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L616-L631` → after: `L434-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L434-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L434-L452) · [Before (L616-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L616-L631)

```diff
-     var Lt = ht(3050),
-       Rt = ht(6987),
-       At = ht(6975);
- 
-     function bt(tt, pt) {
-       const ht = Object.prototype.hasOwnProperty.call(Rt.d, tt) ? Rt.d[tt]() : void 0;
-       if (void 0 !== ht) return {
-         sha256: ht,
-         onMismatch: () => {
-           (0, At.y)(tt, pt)
-         },
-         onReloaded: () => {
-           (0, At.y)(tt, "reload")
-         }
-       };
-       throw new Lt.l(`${tt} has no release digest, so this build refuses it`)
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(1329),
+       Zr = or(1425);
+ 
+     function dr(rr) {
+       let {
+         item: Wr,
+         className: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, Vr.v)();
+       return null === Wr.renderId || Wr.previewsOutdated ? (0, Zr.jsx)("div", {
+         className: xr()("ShaderPackPreviewsNotice", or),
+         children: (0, Zr.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L634` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L455) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L634)

```diff
-   9002: (tt, pt, ht) => {
+   8797: (rr, Wr, or) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L636-L639` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L457) · [Before (L636-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L636-L639)

```diff
-       e: () => jt,
-       i: () => lt,
-       l: () => Dt,
-       o: () => Bt
+       e: () => gr
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L641-L658` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L459-L464) · [Before (L641-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L641-L658)

```diff
-     var Lt = ht(9011);
-     const Rt = 8,
-       At = 3,
-       bt = 1,
-       Ut = 2,
-       Gt = 4,
-       et = 8,
-       kt = 16,
-       mt = 32,
-       Tt = 64,
-       Ot = 128,
-       rt = 256,
-       ft = 512,
-       Kt = 1024,
-       it = 2048,
-       qt = 16384,
- ... (2 more removed lines; see GitHub link above)
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(8783),
+       Zr = or(1329),
+       dr = or(8778),
+       Rr = or(1425);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L661-L717` → after: `L467-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L467-L471) · [Before (L661-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L661-L717)

```diff
-       if (!tt) return 0;
-       const pt = It.indexOf(tt);
-       if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
-       return pt
-     }
- 
-     function Yt(tt) {
-       if (0 === tt) return null;
-       const pt = It[tt];
-       if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
-       return pt
-     }
- 
-     function Bt(tt) {
-       const pt = Lt.e.length;
-       return {
- ... (41 more removed lines; see GitHub link above)
+       let {
+         selected: Wr,
+         onSelect: or,
+         imageUrl: mr
+       } = rr;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L719-L791` → after: `L473-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L473-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/163.js#L473-L499) · [Before (L719-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/163.js#L719-L791)

```diff
-         hooks: pt,
-         moduleCodes: ht,
-         reads: mt
-       } = tt;
-       return Array.from(tt.variantFlags, ((tt, Tt) => {
-         const Ot = Tt * At,
-           It = ht[Rt + Tt];
-         return {
-           key: Bt(Tt),
-           hooks: {
-             vertex: Yt(pt[Ot]),
-             surface: Yt(pt[Ot + 1]),
-             light: Yt(pt[Ot + 2])
-           },
-           moduleCode: ht[Tt],
-           sceneDepth: 0 !== (tt & bt),
- ... (57 more removed lines; see GitHub link above)
+         t: gr
+       } = (0, Zr.v)();
+       return (0, Rr.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Vr.H.map((rr => {
+           const Vr = mr(rr);
+           return (0, Rr.jsxs)("button", {
+             type: "button",
+             "aria-pressed": rr === Wr,
+             className: xr()("ShaderPackViewOption", {
+               Selected: rr === Wr
+             }),
+             onClick: () => {
+               or(rr)
+             },
+             children: [null !== Vr && (0, Rr.jsx)("img", {
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4-L625` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L625)

```diff
-   39718: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Jt,
-       g: () => Lp,
-       k: () => zt,
-       l: () => pp,
-       n: () => Et,
-       q: () => St
-     });
-     var Lt = ht(3042),
-       Rt = ht(3063),
-       At = ht(39684),
-       bt = ht(8997),
-       Ut = ht(6975),
-       Gt = ht(3058),
-       et = ht(3050),
- ... (606 more removed lines; see GitHub link above)
+   8788: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L628` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/164.js#L7) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/164.js#L628)

```diff
-       f: () => mt,
+       e: () => Er,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L632-L635` → after: `L11-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L11-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/164.js#L11-L109) · [Before (L632-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/164.js#L632-L635)

```diff
-     var Lt = ht(3058),
-       Rt = ht(3050),
-       At = ht(39730);
-     const bt = new Map;
+     var mr = or(68),
+       xr = or(8783),
+       Vr = or(1793),
+       Zr = or(8778),
+       dr = or(8793),
+       Rr = or(1267);
+     const gr = "shaderPackListingView",
+       Xr = "shaderPackListingFilterOpen";
+ 
+     function nr() {
+       var rr;
+       const [Wr, or] = (0, dr.d)(gr, xr.H[0]);
+       return [null !== (rr = xr.H.find((rr => rr === Wr))) && void 0 !== rr ? rr : xr.H[0], or]
+     }
+ 
+     function Sr() {
+ ... (83 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L639-L658` → after: `L113-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L113-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/164.js#L113-L326) · [Before (L639-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/164.js#L639-L658)

```diff
-       const pt = tt.url();
-       bt.set(pt.href, {
-         url: pt,
-         replace: !0 === bt.get(pt.href)?.replace
-       })
-     }
- 
-     function et(tt) {
-       const pt = tt.url();
-       (0, At.h)(pt), bt.set(pt.href, {
-         url: pt,
-         replace: !0
-       })
-     }
- 
-     function kt() {
- ... (4 more removed lines; see GitHub link above)
+       gr = rr
+     }
+ 
+     function nr() {
+       return gr
+     }
+ 
+     function Sr() {
+       gr = null
+     }
+ 
+     function Er(rr) {
+       return rr.playerHasRank("developer") || rr.playerHasRank("admin")
+     }
+     const Br = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
+       Nr = {
+ ... (198 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L660` → after: `L328-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L328-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/164.js#L328-L347) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/164.js#L660)

```diff
-         of bt.values())(0, At.d)(pt, ht) && tt++;
+       },
+       Vr = ["popular", "updated", "newest"],
+       Zr = 3,
+       dr = 32,
+       Rr = 300;
+ 
+     function gr(rr, Wr) {
+       return rr.slice(0, Wr).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Xr = 64,
+       nr = 512,
+       Sr = 18e5;
+ 
+     function Er(rr) {
+       const Wr = rr,
+         or = null === Wr || void 0 === Wr ? void 0 : Wr.files;
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L662-L764` → after: `L349-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L349-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/164.js#L349-L379) · [Before (L662-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/164.js#L662-L764)

```diff
-         due: bt.size - tt,
-         filledBefore: tt
-       }
-     }
- 
-     function mt() {
-       return Ut ??= async function() {
-         const tt = {
-           downloaded: 0,
-           failed: 0
-         };
-         for (const [ht, {
-             url: Ut,
-             replace: Gt
-           }] of [...bt])
-           if ((0, At.d)(Ut, Gt)) bt.delete(ht);
- ... (87 more removed lines; see GitHub link above)
+         apiVersion: Wr.apiVersion,
+         name: rr.name,
+         author: rr.ownerName,
+         description: rr.description || null,
+         keepCircleShadows: !0 === Wr.keepCircleShadows
+       }
+     }
+     const Nr = "Bloxdhub",
+       Ur = "https://bloxdhub.com/shaders";
+ 
+     function zr(rr) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
+     }
+     const Dr = "Screenshot generation failed.",
+       pr = "Its screenshots couldn't be generated:";
+ 
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L3546` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L6) · [Before (L4-L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L3546)

```diff
-   37216: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Ut,
-       d: () => bt
-     });
-     var Lt = ht(900),
-       Rt = ht(776),
-       At = ht(37222);
- 
-     function bt() {
-       var tt, pt, ht;
-       return null !== (tt = (0, Lt.k)(null !== (pt = null === (ht = (0, Rt.n)()) || void 0 === ht ? void 0 : ht.renderer) && void 0 !== pt ? pt : null, (0, Rt.k)())) && void 0 !== tt ? tt : "unknown"
-     }
- 
-     function Ut(tt, pt, ht, Lt, Rt) {
-       const bt = null === pt ? "untimed" : `${Math.round(pt)} ms`;
- ... (3527 more removed lines; see GitHub link above)
+   42459: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       ShaderPackCategory: () => oW
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3548-L3574` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L8-L25) · [Before (L3548-L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3548-L3574)

```diff
-     var Lt = ht(991),
-       Rt = ht(1007);
-     let At;
- 
-     function bt(tt) {
-       var pt;
-       const ht = At;
-       return At = void 0, null !== (pt = Gt(tt)) && void 0 !== pt ? pt : ht
-     }
- 
-     function Ut(tt) {
-       try {
-         const pt = Gt(tt);
-         void 0 !== pt && (At = pt, (0, Rt.c)((0, Lt.o)(pt.reason, pt.message)))
-       } catch (pt) {
-         console.warn("Couldn't keep the WebGPU loss's cause", pt)
- ... (11 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1733),
+       Vr = or(1329),
+       Zr = or(103),
+       dr = or(8823),
+       Rr = or(958),
+       gr = or(5199),
+       Xr = or(8866),
+       nr = or(8858),
+       Sr = or(5223),
+       Er = or(8864),
+       Br = or(5227),
+       Nr = or(8778),
+       Ur = or(8896),
+       zr = or(4618),
+       Dr = or(7210),
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3577` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L28) · [Before (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3577)

```diff
-       return tt instanceof Error ? tt : void 0
+       return null === rr ? "none" : (0, Er.isShaderPackPreset)(rr.preset) ? rr.preset : "custom"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3581-L3637` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L32) · [Before (L3581-L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3581-L3637)

```diff
-       return "lost" !== tt && "frames_refused" !== tt ? {} : (0, Lt.o)("frames_refused" === tt ? tt : null === pt || void 0 === pt ? void 0 : pt.reason, null === pt || void 0 === pt ? void 0 : pt.message)
-     }
-   },
-   40027: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Pt,
-       e: () => st,
-       i: () => Xt,
-       j: () => lt,
-       n: () => Ct,
-       o: () => It,
-       p: () => ot,
-       q: () => ut,
-       t: () => vt,
-       v: () => nt,
-       y: () => Zt
- ... (41 more removed lines; see GitHub link above)
+       return rr ? "checking" : !1 === Wr ? "noWebGpu" : "unchecked"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3652-L3656` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L36-L37) · [Before (L3652-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3652-L3656)

```diff
-       return tt !== Lt.m.RenderInternal ? null : pt === Kt ? "recovered" : pt === it ? "failed" : null
-     }
- 
-     function It(tt) {
-       return "recovered" === tt ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
+       const or = (0, Xr.storedPackOutcome)(rr, Wr);
+       return "none" !== or.kind || "noCompiler" === or.reason || "presetOff" === or.reason && null !== rr && null !== Wr && (0, Xr.shaderPackNeedsCheck)(rr, Wr)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3659-L3669` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L41-L43) · [Before (L3659-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3659-L3669)

```diff
-         0: "transform",
-         1: "object",
-         2: "instance batch",
-         3: "material",
-         4: "terrain part",
-         5: "particle system",
-         6: "geometry",
-         7: "texture",
-         9: "shader pack",
-         10: "text plane",
-         11: "object chunk"
+       none: {
+         title: "shaderPack:choiceNone",
+         subtitle: "shaderPack:noneSubtitle"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3671-L3676` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L45-L47) · [Before (L3671-L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3671-L3676)

```diff
-       Yt = {
-         1: "mesh undecodable",
-         2: "part refused",
-         3: "terrain ids full",
-         4: "unknown terrain id",
-         5: "buffer failed"
+       low: {
+         title: "shaderPack:choiceLow",
+         subtitle: "shaderPack:lowSubtitle"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3678-L3680` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L49-L51) · [Before (L3678-L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3678-L3680)

```diff
-       Bt = {
-         13: "underwater twins path",
-         15: "underwater twins built"
+       high: {
+         title: "shaderPack:choiceHigh",
+         subtitle: "shaderPack:highSubtitle"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3682-L3684` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L53-L55) · [Before (L3682-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3682-L3684)

```diff
-       Dt = {
-         11: "none read after view",
-         12: "some read after view"
+       ultra: {
+         title: "shaderPack:choiceUltra",
+         subtitle: "shaderPack:ultraSubtitle"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3686-L3825` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L57-L59) · [Before (L3686-L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3686-L3825)

```diff
-       Mt = {
-         1: "view waited drained",
-         2: "view waited capped",
-         3: "none after view",
-         4: "some after view",
-         5: "no wait no clock",
-         6: "no wait parallel links",
-         7: "view shown unheld",
-         ...Dt,
-         ...Bt,
-         14: "underwater twins tripped"
-       };
- 
-     function Ct(tt, pt) {
-       return tt === Lt.m.RenderSerialLinks && void 0 !== Bt[pt]
-     }
- ... (124 more removed lines; see GitHub link above)
+       custom: {
+         title: "shaderPack:choiceCustom",
+         subtitle: "shaderPack:customSubtitle"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3827-L3829` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L61) · [Before (L3827-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3827-L3829)

```diff
-     }
-     const gt = 2,
-       Ft = new Map;
+     };
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3833-L3840` → after: `L65-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L65-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L65-L97) · [Before (L3833-L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3833-L3840)

```diff
-         group: pt,
-         instance: ht
-       } = tt, Lt = Ft.get(pt);
-       return void 0 === Lt && (Lt = [], Ft.set(pt, Lt)), !Lt.includes(ht) && (Lt.length >= gt || (Lt.push(ht), !1))
-     }
- 
-     function vt() {
-       return Ft.size > 0
+         value: Wr,
+         onChange: or,
+         busy: mr,
+         presetsDisabled: xr,
+         onlyNone: Vr,
+         ownPackName: Zr,
+         t: dr
+       } = rr;
+       const Rr = Kr.map((rr => {
+         const Wr = ar[rr];
+         return {
+           value: rr,
+           label: (0, Fr.jsxs)(Fr.Fragment, {
+             children: [(0, Fr.jsx)("span", {
+               className: "ShaderPackChoiceTitle",
+               children: dr(Wr.title)
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3844` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L109-L112) · [Before (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3844)

```diff
-       Ft.clear()
+       const {
+         gameState: rr
+       } = (0, Or.s)(["gameState"]);
+       return "landingPage" === rr || "studio" === rr ? "inPlace" : Zr.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3891-L3948` → after: `L116-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L116-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L116-L122) · [Before (L3891-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3891-L3948)

```diff
-       return Ut ??= function() {
-         let tt = null;
-         try {
-           var pt, ht, Rt;
-           const bt = document.createElement("canvas"),
-             Ut = {
-               powerPreference: At.b
-             };
-           if (tt = null !== (pt = bt.getContext("webgl2", Ut)) && void 0 !== pt ? pt : bt.getContext("webgl", Ut), !tt) return null;
-           const Gt = tt.getExtension("WEBGL_debug_renderer_info");
-           if (!Gt) return "unknown";
-           const et = String(null !== (ht = tt.getParameter(Gt.UNMASKED_RENDERER_WEBGL)) && void 0 !== ht ? ht : "");
-           return "" === et ? "unknown" : (0, Lt.j)(String(null !== (Rt = tt.getParameter(Gt.UNMASKED_VENDOR_WEBGL)) && void 0 !== Rt ? Rt : ""), et)
-         } catch {
-           return null
-         } finally {
- ... (42 more removed lines; see GitHub link above)
+       const {
+         pathname: rr,
+         search: Wr
+       } = (0, fr.n)();
+       return function() {
+         let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${rr}${Wr}`;
+         (0, Nr.A)(or), (0, hr.f)()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L3954-L4092` → after: `L127-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L127-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L127-L139) · [Before (L3954-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L3954-L4092)

```diff
-       var pt;
-       return null !== (pt = tt.harnessPolicy) && void 0 !== pt ? pt : it
-     }
-     class ot {
-       constructor(tt) {
-         this.deps = tt, this.pagePack = void 0, this.loaded = null, this.policy = it, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async tt => (this.loaded = tt, "active" === tt.status && (this.handOverToPreviews(tt.pack, qt(tt)), this.policy = await this.homePolicy(tt), this.handOver()), tt)))
-       }
-       async join(tt) {
-         this.leave();
-         const pt = this.game,
-           [ht, Rt] = await Promise.all([this.pagePack, this.policyOf(tt)]);
-         if (pt !== this.game || "none" === ht.status) return null;
-         const At = "active" === ht.status ? ht.pack.variants : ht.variants,
-           bt = (0, Lt.o)(At, Rt);
- ... (123 more removed lines; see GitHub link above)
+       const Wr = tr(),
+         or = (0, wr.useNavigatePreserveSearch)(),
+         xr = (0, mr.useRef)(!1);
+       return mr => {
+         if ("newTab" !== rr) return "inPlace" === rr ? (Wr(), void or(mr)) : void(xr.current || (xr.current = !0, async function() {
+           const rr = "shaderPackListing:leaveGameToBrowse";
+           return kr.gameBridge.latest("connectedGame").replay ? (0, br.d)(rr) : (0, br.h)(rr)
+         }().then((rr => {
+           rr && (Wr("/"), or(mr))
+         })).finally((() => {
+           xr.current = !1
+         }))));
+         window.open(cr.currentUrl.mergeSearchParamsInto(mr), "_blank", "noopener")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4097-L4125` → after: `L143-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L143-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L143-L158) · [Before (L4097-L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4097-L4125)

```diff
-     function Qt(tt, pt, Lt, bt) {
-       return Promise.resolve().then((() => ht(5224))).then((pt => {
-         let {
-           noteShaderPackPresetRenderer: ht
-         } = pt;
-         ht((() => Promise.resolve(null !== tt)))
-       })).catch((tt => {
-         bt("the shader pack preset test could not load", tt)
-       })), Rt.m.subscribe(It, (tt => {
-         let {
-           translationKey: pt,
-           stillCurrent: ht,
-           reasonKey: Lt
-         } = tt;
-         ht() && Rt.m.bm("chat", (0, At.j)(pt, Lt))
-       })), new ot({
- ... (13 more removed lines; see GitHub link above)
+     function Ir(rr) {
+       let {
+         to: Wr,
+         className: or,
+         children: mr
+       } = rr;
+       const xr = Gr(),
+         Vr = tr(),
+         Zr = er(xr);
+       return "leaveGame" === xr ? (0, Fr.jsx)("a", {
+         className: or,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+           Zr(Wr)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4127-L4135` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L160-L161) · [Before (L4127-L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4127-L4135)

```diff
-         failInGame: (tt, pt) => {
-           pt && ht.e(294).then((() => ht(43588))).then((tt => {
-             let {
-               reportShaderPackFailedInGame: pt
-             } = tt;
-             pt()
-           })).catch((tt => {
-             bt("the shader pack's failure could not be reported", tt)
-           })), Rt.m.bm(At.h, tt)
+         onKeyDown: rr => {
+           "Enter" === rr.key && rr.target === rr.currentTarget && (rr.preventDefault(), Zr(Wr))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4137-L4152` → after: `L163-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L163-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L163-L169) · [Before (L4137-L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4137-L4152)

```diff
-         warn: bt
-       })
-     }
-     async function Yt() {
-       const [{
-         shaderPackPage: tt,
-         harnessShaderPackMode: pt
-       }, {
-         shaderPackTextures: Lt
-       }] = await Promise.all([Promise.resolve().then((() => ht(5186))), Promise.resolve().then((() => ht(5227)))]), Rt = await tt.load();
-       return "active" !== Rt.status ? Rt : {
-         status: "active",
-         pack: {
-           variants: Rt.pack.variants,
-           layers: Lt().layers,
-           keepCircleShadows: Rt.pack.keepCircleShadows
+         children: mr
+       }) : (0, Fr.jsx)(wr.LinkPreserveSearch, {
+         to: Wr,
+         className: or,
+         target: "newTab" === xr ? "_blank" : void 0,
+         onClick: () => {
+           "inPlace" === xr && Vr()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4154-L4165` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L171-L172) · [Before (L4154-L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4154-L4165)

```diff
-         harnessPolicy: pt()
-       }
-     }
-     async function Bt(tt) {
-       var pt;
-       const [{
-         shaderPackPage: Lt,
-         harnessShaderPackMode: Rt
-       }, {
-         getShaderPackPolicy: At
-       }] = await Promise.all([Promise.resolve().then((() => ht(5186))), ht.e(122).then((() => ht(55343)))]);
-       return await Lt.load(), null !== (pt = Rt()) && void 0 !== pt ? pt : At(tt)
+         children: mr
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4167-L4184` → after: `L174-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L174-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L174-L200) · [Before (L4167-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4167-L4184)

```diff
-   },
-   40167: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Ut,
-       g: () => Kt,
-       h: () => Gt,
-       l: () => et,
-       p: () => kt,
-       r: () => Tt
-     });
-     var Lt = ht(39804),
-       Rt = ht(40169);
-     const At = "atlas:",
-       bt = 3e4;
-     class Ut extends Error {
-       constructor(tt, pt) {
- ... (2 more removed lines; see GitHub link above)
+     var vr = or(1247),
+       Mr = or.n(vr),
+       Jr = or(5205),
+       qr = or(1644),
+       Hr = or(8812);
+     const ur = {
+         ready: "shaderPack:statusReady",
+         readyAfterReload: "shaderPack:statusReadyAfterReload",
+         noWebGpu: "shaderPack:statusNoWebGpu",
+         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
+         failed: "shaderPack:statusFailed",
+         failedRecheck: "shaderPack:statusFailedRecheck",
+         wrongApiVersion: "shaderPack:statusWrongApiVersion",
+         checking: "shaderPack:statusChecking",
+         unchecked: "shaderPack:statusUnchecked",
+         noCompiler: "shaderPack:statusNoCompiler"
+ ... (11 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4188-L4200` → after: `L204-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L204-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L204-L308) · [Before (L4188-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4188-L4200)

```diff
-       if (!tt.startsWith(At)) return null;
-       const pt = Number(tt.slice(At.length));
-       return Number.isInteger(pt) && pt >= 0 ? pt : null
-     }
-     async function et() {
-       const tt = await ht.e(268).then((() => ht(37657)));
-       return {
-         atlasSheets: tt.blockAtlasUrls,
-         texture: pt => {
-           var ht, Lt, At;
-           return null !== (ht = null !== (Lt = null !== (At = tt.animatedBlockTextures[pt]) && void 0 !== At ? At : tt.rotatedBlockTextures[pt]) && void 0 !== Lt ? Lt : Rt.e[pt]) && void 0 !== ht ? ht : null
-         }
-       }
+       var Wr, or;
+       let {
+         stored: mr,
+         checking: xr,
+         webGpuUsable: Vr,
+         changePending: Zr,
+         compiler: dr,
+         t: Rr
+       } = rr;
+       const gr = function(rr, Wr, or, mr, xr) {
+           const Vr = (0, Xr.storedPackOutcome)(rr, xr);
+           return "none" === Vr.kind ? "noCompiler" === Vr.reason ? Wr ? "checking" : "noCompiler" : "presetOff" === Vr.reason ? (0, Xr.shaderPackNeedsCheck)(rr, xr) ? lr(Wr, or) : "failedRecheck" : "otherApiVersion" === Vr.reason ? "wrongApiVersion" : "failed" : (0, pr.f)() ? "ha … [truncated]
+         }(mr, xr, Vr, Zr, dr),
+         Sr = "failed" === gr || "failedRecheck" === gr,
+         Er = Sr || "wrongApiVersion" === gr || "noCompiler" === gr,
+         Br = "ready" === gr || "readyAfterReload" === gr,
+ ... (89 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4202-L4225` → after: `L310-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L310-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L310-L320) · [Before (L4202-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4202-L4225)

```diff
-     async function kt(tt) {
-       const pt = new AbortController,
-         ht = setTimeout((() => {
-           pt.abort(new DOMException(`${tt} took over ${bt} ms`, "TimeoutError"))
-         }), bt);
-       let Lt;
-       try {
-         const ht = await fetch(tt, {
-           signal: pt.signal
-         });
-         if (!ht.ok) throw new Ut(tt, ht.status);
-         Lt = await ht.blob()
-       } finally {
-         clearTimeout(ht)
-       }
-       const Rt = await createImageBitmap(Lt, {
- ... (8 more removed lines; see GitHub link above)
+     var jr = or(37311);
+     const rW = {
+       none: "settings.shader_pack_preset.none",
+       low: "settings.shader_pack_preset.low",
+       high: "settings.shader_pack_preset.high",
+       ultra: "settings.shader_pack_preset.ultra",
+       custom: "settings.shader_pack_preset.custom"
+     };
+ 
+     function WW(rr) {
+       return null !== rr && void 0 === rr.preset ? rr : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4231-L4290` → after: `L329-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L329-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L329-L340) · [Before (L4231-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4231-L4290)

```diff
-         width: pt,
-         height: ht
-       } = tt, Rt = Math.max(1, Math.min(ht, mt)), At = (0, Lt.d)(pt, Rt, {
-         willReadFrequently: !0
-       });
-       if (!At) throw new Error("no 2D context to read the texture back");
-       At.globalCompositeOperation = "copy";
-       const bt = new Uint8Array(pt * ht * 4);
-       for (let Lt = 0; Lt < ht; Lt += Rt) {
-         const Ut = Math.min(Rt, ht - Lt);
-         At.drawImage(tt, 0, Lt, pt, Ut, 0, 0, pt, Ut), bt.set(At.getImageData(0, 0, pt, Ut).data, Lt * pt * 4)
-       }
-       return {
-         width: pt,
-         height: ht,
-         pixels: bt
- ... (44 more removed lines; see GitHub link above)
+         t: zr
+       } = (0, Vr.v)(), Dr = er(Gr()), [pr, Kr] = (0, mr.useState)(null), [lr, ar] = (0, mr.useState)(null), [fr, wr] = (0, mr.useState)(null), [Or, kr] = (0, mr.useState)(null), [hr] = (0, mr.useState)(Rr.k), [cr, br] = (0, mr.useState)(!1), [tr, vr] = (0, mr.useState)(!0), [Mr,  … [truncated]
+         loading: Tr,
+         error: Yr,
+         setError: oW,
+         onFiles: mW
+       } = (0, Ar.f)((async rr => {
+         const Wr = await (0, dr.loadPageShaderPackCompiler)();
+         if (!Wr) return void oW(zr("shaderPack:compilerUnavailable"));
+         wr(Wr);
+         const or = (0, Xr.toStoredShaderPack)(rr, await (0, nr.g)(Wr, rr.files, !1));
+         (0, Br.noteShaderPackChosen)(), await (0, Xr.saveShaderPack)(or, Wr) ? (ar(null), Kr(or), xW(pr, or, Wr)) : oW(zr("shaderPack:saveFailed"))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4313-L4376` → after: `L343-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L343-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L343-L346) · [Before (L4313-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4313-L4376)

```diff
-     function ft() {}
-     class Kt {
-       constructor(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rt,
-           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
-         this.core = tt, this.retryMs = pt, this.keepBelow = ht, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
-       }
-       async swap(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : et,
-           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const Lt = ++this.started,
-           Rt = {
-             decode: ht.decode,
-             wholeAtlas: ht.wholeAtlas
-           };
-         return this.loadAndHandOver(pt, Rt, tt, (() => {
- ... (48 more removed lines; see GitHub link above)
+       function xW(rr, Wr, mr) {
+         (function(rr, Wr, or, mr) {
+           return or || Qr(rr, mr) || Qr(Wr, mr)
+         })(rr, Wr, (0, gr.b)(), mr) && ((0, gr.e)(), or((() => Ur.l)))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4378-L4384` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L348-L349) · [Before (L4378-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4378-L4384)

```diff
-       async loadAndHandOver(tt, pt, ht, Lt) {
-         let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const At = this.core.terrainTextureNames();
-         var bt;
-         if (0 === At.length) return null === (bt = Rt.onTaken) || void 0 === bt || bt.call(Rt, null, new Set), !0;
-         let Ut, et;
+       async function VW(rr, Wr) {
+         vr(!0), ur(rr), oW(null), (0, Br.noteShaderPackChosen)();
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4386` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L351) · [Before (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4386)

```diff
-           Ut = await tt(), et = await Ot(At, Ut, pt.decode)
+           await Wr()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4388-L4436` → after: `L353-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L353-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L353-L485) · [Before (L4388-L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4388-L4436)

```diff
-           return Lt() ? null : (ht({
-             name: null,
-             url: null,
-             error: Kt
-           }), !1)
-         }
-         if (Lt() || this.stopped()) return null;
-         for (const Gt of et.failures) ht(Gt);
-         const kt = Rt.allOrNothingExcept;
-         if (void 0 !== kt && et.failures.some((tt => {
-             let {
-               name: pt
-             } = tt;
-             return null === pt || !kt.has(pt)
-           })) || !0 === pt.wholeAtlas && et.failures.some((tt => {
-             let {
- ... (33 more removed lines; see GitHub link above)
+           console.error("Failed to change the shader pack", or), oW(zr("shaderPack:unexpectedError"))
+         } finally {
+           vr(!1), ur(null)
+         }
+       }(0, mr.useEffect)((() => {
+         let rr = !1;
+         return async function() {
+           const Wr = (0, Zr.hasUsableWebGpuAdapter)(),
+             [or, mr] = await Promise.all([(0, Sr.f)(), (0, Xr.loadOwnShaderPack)()]);
+           if (rr) return;
+           Kr(or), ar(mr), Jr(!0), vr(!1);
+           const xr = null !== or ? (0, dr.loadPageShaderPackCompiler)() : null,
+             Vr = await Wr;
+           if (rr) return;
+           kr(Vr), Vr || (0, jr.f)().then((Wr => {
+             rr || br(Wr)
+ ... (117 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4439` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L488) · [Before (L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4439)

```diff
-   37369: (tt, pt, ht) => {
+   8812: (rr, Wr, or) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4441-L4443` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L490-L491) · [Before (L4441-L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4441-L4443)

```diff
-       c: () => et,
-       f: () => Tt,
-       j: () => kt
+       d: () => dr,
+       h: () => Rr
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4445-L4449` → after: `L493-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L493-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L493-L503) · [Before (L4445-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4445-L4449)

```diff
-     var Lt = ht(900),
-       Rt = ht(97),
-       At = ht(768),
-       bt = ht(1015);
-     const Ut = new Set(["mali_bifrost"]);
+     var mr = or(1644),
+       xr = or(7210),
+       Vr = or(1425);
+     const Zr = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4451-L4452` → after: `L505-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L505-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L505-L536) · [Before (L4451-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4451-L4452)

```diff
-     function Gt() {
-       return !1
+     function dr(rr) {
+       let {
+         diagnostics: Wr,
+         more: or = 0,
+         t: mr
+       } = rr;
+       return (0, Vr.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [Wr.map(((rr, Wr) => {
+           const or = (0, xr.g)(rr),
+             dr = function(rr, Wr) {
+               const or = (0, xr.d)(null !== rr && void 0 !== rr ? rr : []);
+               if (0 === or.length) return null;
+               return or.map((rr => rr.map((rr => Wr(Zr[rr]))).join(", "))).join("; ")
+             }(rr.variants, mr);
+           return (0, Vr.jsxs)("li", {
+ ... (16 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4455-L4464` → after: `L539-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L539-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L539-L556) · [Before (L4455-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4455-L4464)

```diff
-     function et() {
-       if (bt.g) return;
-       const tt = (0, Rt.pageOperatingSystem)();
-       if ("android" !== tt && "windows" !== tt) return;
-       if ("windows" === tt) {
-         if ((0, bt.e)("webgl_default")) return;
-         return tt => "qualcomm" === (0, Rt.normaliseGpuVendor)((0, At.b)(tt).vendor)
-       }
-       const pt = (0, Lt.o)();
-       return null !== pt && Ut.has(pt) ? (0, bt.e)("bifrost_webgl2") ? void 0 : tt => (0, Lt.l)((0, At.b)(tt).vendor, pt) : (0, bt.e)("webgl_default") ? void 0 : Gt
+     function Rr(rr) {
+       let {
+         className: Wr,
+         label: or,
+         diagnostics: xr,
+         t: Zr
+       } = rr;
+       return 0 === xr.length ? null : (0, Vr.jsxs)(Vr.Fragment, {
+         children: [(0, Vr.jsxs)("div", {
+           className: Wr,
+           children: [(0, Vr.jsx)(mr.e, {
+             name: "triangle-exclamation"
+           }), " ", Zr(or)]
+         }), (0, Vr.jsx)(dr, {
+           diagnostics: xr,
+           t: Zr
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4467-L4468` → after: `L577-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L577-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L577-L623) · [Before (L4467-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4467-L4468)

```diff
-     function kt(tt, pt) {
-       return "override" === tt ? () => !0 : "setting" === tt ? mt : pt()
+     function Nr(rr) {
+       let {
+         busy: Wr,
+         disabled: or,
+         onFiles: mr
+       } = rr;
+       const {
+         t: xr
+       } = (0, gr.v)(), {
+         getRootProps: Xr,
+         getInputProps: nr,
+         isDragActive: Sr,
+         open: Nr
+       } = (0, Zr.e)({
+         onDrop: mr,
+         noClick: !0,
+ ... (31 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4473-L4489` → after: `L628-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L628-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L628-L645) · [Before (L4473-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4473-L4489)

```diff
-         vendor: pt,
-         architecture: ht
-       } = (0, At.b)(tt);
-       return "powervr_rogue" !== (0, Lt.g)(pt, ht) || "powervr_b_d" === (0, Lt.o)()
-     }
-     async function Tt(tt) {
-       try {
-         const pt = kt(tt ? "setting" : "default", et),
-           ht = navigator.gpu;
-         if (void 0 === pt || pt === Gt || void 0 === ht) return !1;
-         const Lt = await (0, At.l)(ht, {
-           seed: !1,
-           compatibility: pt
-         });
-         return "string" !== typeof Lt && Lt.compatibility && !(0, At.e)(Lt.adapter)
-       } catch (pt) {
- ... (1 more removed lines; see GitHub link above)
+         t: Wr
+       } = (0, gr.v)(), [or, xr] = (0, mr.useState)(!1), [Vr, Zr] = (0, mr.useState)(null), dr = (0, mr.useRef)(!1);
+       return {
+         loading: or,
+         error: Vr,
+         setError: Zr,
+         onFiles: async function(or) {
+           if (!dr.current) {
+             dr.current = !0, xr(!0), Zr(null);
+             try {
+               await rr(await (0, Xr.e)(or))
+             } catch (mr) {
+               mr instanceof nr.b ? Zr((0, Sr.i)(Wr, mr.translationKey, mr.params)) : (console.error("Failed to load the shader pack", mr), Zr(Wr("shaderPack:unexpectedError")))
+             } finally {
+               dr.current = !1, xr(!1)
+             }
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4493` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L649) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4493)

```diff
-   40036: (tt, pt, ht) => {
+   8778: (rr, Wr, or) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4495-L4496` → after: `L651-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L651-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L651-L675) · [Before (L4495-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4495-L4496)

```diff
-       c: () => Gt,
-       e: () => et
+       A: () => Xr,
+       C: () => wr,
+       G: () => Nr,
+       H: () => er,
+       I: () => Gr,
+       M: () => Zr,
+       O: () => tr,
+       S: () => Rr,
+       V: () => dr,
+       X: () => cr,
+       _: () => br,
+       cb: () => pr,
+       d: () => Dr,
+       e: () => ar,
+       f: () => Ur,
+       fb: () => fr,
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4498-L4500` → after: `L677-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L677-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L677-L681) · [Before (L4498-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4498-L4500)

```diff
-     var Lt = ht(97),
-       Rt = ht(6247);
-     const At = "webgpuPipeline";
+     var mr = or(8783),
+       xr = or(684),
+       Vr = or(6303);
+     const Zr = "/shader-packs",
+       dr = `${Zr}/publish`;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4503` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L684) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4503)

```diff
-       return tt.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+       return `${Zr}/${encodeURIComponent(rr)}`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4507-L4514` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L688-L689) · [Before (L4507-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4507-L4514)

```diff
-     function Gt() {
-       if (null === Ut) try {
-         tt = (0, Lt.getBrowserName)(), pt = (0, Lt.getBrowserVersion)(), ht = (0, Lt.getOperatingSystem)(), Rt = (0, Lt.getOperatingSystemVersion)(), Ut = `${tt.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===pt?"unknown":bt(pt)}-${ht}${void 0===Rt?"":`_${bt(Rt)}`}`
-       } catch (At) {
-         console.warn("The user agent couldn't be read for its browser code", At), Ut = "unknown"
-       }
-       var tt, pt, ht, Rt;
-       return Ut
+     function Xr(rr) {
+       gr = rr
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4518-L4559` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L693) · [Before (L4518-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4518-L4559)

```diff
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const pt = `WGPU-${Gt()}`,
-         Lt = (tt, Lt) => {
-           const {
-             reason: bt,
-             message: Ut
-           } = Lt, Gt = String(Ut);
-           if ((0, Rt.t)(bt, Gt)) return;
-           const et = {
-             pipeline: null !== tt && void 0 !== tt ? tt : "",
-             reason: String(bt),
-             browserMessage: Gt
-           };
-           Promise.resolve().then((() => ht(40017))).then((tt => {
-             let {
-               reportCrash: ht
- ... (26 more removed lines; see GitHub link above)
+       return gr
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4571-L4581` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L697) · [Before (L4571-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4571-L4581)

```diff
-       let tt = null;
-       try {
-         return tt = document.createElement("canvas").getContext("webgl2"), null !== tt
-       } catch {
-         return !1
-       } finally {
-         try {
-           var pt, ht;
-           null === (pt = tt) || void 0 === pt || null === (ht = pt.getExtension("WEBGL_lose_context")) || void 0 === ht || ht.loseContext()
-         } catch {}
-       }
+       gr = null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4584-L4585` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L700-L701) · [Before (L4584-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4584-L4585)

```diff
-     function bt() {
-       "hidden" === document.visibilityState && (Rt = !1, document.removeEventListener("visibilitychange", bt))
+     function Er(rr) {
+       return rr.playerHasRank("developer") || rr.playerHasRank("admin")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4588-L4589` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L713-L714) · [Before (L4588-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4588-L4589)

```diff
-     function Ut() {
-       Rt || "visible" !== document.visibilityState || !(0, Lt.q)() && !At() || (Rt = !0, document.addEventListener("visibilitychange", bt))
+     function Ur(rr, Wr) {
+       return rr.withFeatures.includes(Wr) ? "with" : rr.withoutFeatures.includes(Wr) ? "without" : null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4592-L4593` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L717-L718) · [Before (L4592-L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4592-L4593)

```diff
-     function Gt() {
-       return Rt || At()
+     function zr(rr) {
+       return null === rr ? "with" : "with" === rr ? "without" : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4623-L4626` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L722) · [Before (L4623-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4623-L4626)

```diff
-       if (!tt) return 0;
-       const pt = It.indexOf(tt);
-       if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
-       return pt
+       return "with" === rr ? "only" : null === rr ? "include" : void 0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4629-L4633` → after: `L725-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L725-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L725-L731) · [Before (L4629-L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4629-L4633)

```diff
-     function Yt(tt) {
-       if (0 === tt) return null;
-       const pt = It[tt];
-       if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
-       return pt
+     function pr(rr, Wr) {
+       const or = Ur(rr, Wr),
+         mr = rr => rr.filter((rr => rr !== Wr));
+       return {
+         withFeatures: null === or ? [...rr.withFeatures, Wr] : mr(rr.withFeatures),
+         withoutFeatures: "with" === or ? [...rr.withoutFeatures, Wr] : mr(rr.withoutFeatures)
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4637` → after: `L742-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L742-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L742-L745) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4637)

```diff
-       const pt = Lt.e.length;
+       var Wr, or, xr;
+       const Zr = rr.get(Kr),
+         dr = (null !== (Wr = rr.get(lr)) && void 0 !== Wr ? Wr : Cr).split(","),
+         Rr = rr.get(Fr);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4639-L4640` → after: `L747-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L747-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L747-L753) · [Before (L4639-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4639-L4640)

```diff
-         strict: tt >= pt,
-         program: Lt.e[tt % pt]
+         section: "favourites" === Zr || "mine" === Zr ? Zr : "explore",
+         sort: null !== (or = mr.C.find((Wr => Wr === rr.get(Lr)))) && void 0 !== or ? or : ar,
+         withFeatures: Br.filter((rr => dr.includes(rr) && !dr.includes(`-${rr}`))),
+         withoutFeatures: Br.filter((rr => dr.includes(`-${rr}`))),
+         searchQuery: (null === (xr = rr.get(Qr)) || void 0 === xr ? void 0 : xr.slice(0, mr.M)) || null,
+         pageNumber: (0, Vr.g)(rr.get(Vr.e)),
+         banned: "only" === Rr ? "with" : "include" === Rr ? null : "without"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4645` → after: `L764-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L764-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L764-L773) · [Before (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4645)

```diff
-       return Number(tt.strict) * Lt.e.length + Lt.e.indexOf(tt.program)
+       const Wr = new URLSearchParams;
+       return fr(Wr, {
+         section: "explore",
+         sort: ar,
+         withFeatures: "strict" === rr ? [rr] : [rr, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${Zr}?${Wr.toString()}`
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4649` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L777) · [Before (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4649)

```diff
-       return "" === tt ? [] : tt.split(" ")
+       return hr(rr) === Cr
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4653-L4656` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L781) · [Before (L4653-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4653-L4656)

```diff
-       if (null === tt) return 0;
-       if (tt === Lt.j) return rt;
-       if (tt === Lt.g) return ft;
-       throw new Error(`"${tt}" is not what bloxdSky calls`)
+       return null !== rr.searchQuery || "with" === rr.banned || hr(rr) !== Cr
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4660-L4676` → after: `L785-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L785-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L785-L788) · [Before (L4660-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4660-L4676)

```diff
-       const pt = {
-         variantFlags: new Uint16Array(Rt),
-         hooks: new Uint8Array(Rt * At),
-         moduleCodes: Array(Rt).fill(""),
-         reads: Array(2 * Rt).fill("")
-       };
-       for (const ht of tt) {
-         const tt = Dt(ht.key),
-           Lt = (tt, pt) => null === ht.hooks.surface || ht.reads.fragment.includes(tt) ? 0 : pt;
-         pt.variantFlags[tt] = (ht.sceneDepth ? bt : 0) | (ht.movesVertices ? Ut : 0) | (ht.sunShadow ? Gt : 0) | (ht.airShadow ? et : 0) | (ht.discards ? kt : 0) | Lt("localPosition", mt) | Lt("enchantSpeed", Tt) | Lt("enchantTier", Ot) | Ct(ht.sky) | (ht.noise ? Kt : 0) | (ht.st … [truncated]
-       }
-       if (tt.some((tt => void 0 !== tt.retryModuleCode))) {
-         const ht = Array(Rt).fill("");
-         for (const pt of tt) ht[Dt(pt.key)] = pt.retryModuleCode ?? "";
-         pt.moduleCodes.push(...ht)
-       }
- ... (1 more removed lines; see GitHub link above)
+       return Br.flatMap((Wr => {
+         const or = Ur(rr, Wr);
+         return "with" === or ? [Wr] : "without" === or ? [`-${Wr}`] : []
+       })).join(",")
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4681-L4683` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L815) · [Before (L4681-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4681-L4683)

```diff
-         hooks: pt,
-         moduleCodes: ht,
-         reads: mt
+         pending: Zr
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4685-L4715` → after: `L817-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L817-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L817-L850) · [Before (L4685-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4685-L4715)

```diff
-       return Array.from(tt.variantFlags, ((tt, Tt) => {
-         const Ot = Tt * At,
-           It = ht[Rt + Tt];
-         return {
-           key: Bt(Tt),
-           hooks: {
-             vertex: Yt(pt[Ot]),
-             surface: Yt(pt[Ot + 1]),
-             light: Yt(pt[Ot + 2])
-           },
-           moduleCode: ht[Tt],
-           sceneDepth: 0 !== (tt & bt),
-           sunShadow: 0 !== (tt & Gt),
-           airShadow: 0 !== (tt & et),
-           movesVertices: 0 !== (tt & Ut),
-           discards: 0 !== (tt & kt),
- ... (15 more removed lines; see GitHub link above)
+       if (null === rr.brokenError || Zr && !Zr.error || Vr.push({
+           tone: "warning",
+           text: xr("shaderPackListing:ownerBroken"),
+           detail: rr.brokenError
+         }), null !== Zr && void 0 !== Zr && Zr.error) Vr.push({
+         tone: "warning",
+         text: xr(Wr ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, mr.l)(Zr.error) ? null : Zr.error
+       });
+       else if (Zr) {
+         const rr = null === Zr.renderNotBefore ? 0 : Zr.renderNotBefore - or,
+           mr = String(Math.ceil(rr / 6e4)),
+           dr = xr(Wr ? rr > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : rr > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+             minutes: mr
+           });
+         Vr.push({
+ ... (18 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4718` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L853) · [Before (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4718)

```diff
-   40143: (tt, pt, ht) => {
+   8783: (rr, Wr, or) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4720-L4721` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L855-L856) · [Before (L4720-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4720-L4721)

```diff
-       A: () => Ut,
-       D: () => Gt,
+       C: () => Vr,
+       E: () => dr,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4723` → after: `L858-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L858-L860) · [Before (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4723)

```diff
-       J: () => ot,
+       H: () => mr,
+       K: () => Sr,
+       M: () => Xr,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4725-L4728` → after: `L862-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L862-L865) · [Before (L4725-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4725-L4728)

```diff
-       O: () => it,
-       R: () => qt,
-       b: () => Rt,
-       d: () => Lt,
+       Q: () => nr,
+       T: () => gr,
+       c: () => Nr,
+       g: () => zr,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4732-L4733` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L870) · [Before (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4732-L4733)

```diff
-       s: () => kt,
-       t: () => mt,
+       q: () => Qr,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4735` → after: `L872-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L872-L873) · [Before (L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4735)

```diff
-       x: () => et
+       v: () => xr,
+       z: () => lr
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4737-L4760` → after: `L875-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L875-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L875-L888) · [Before (L4737-L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4737-L4760)

```diff
-     const Lt = 3,
-       Rt = 0,
-       At = 1,
-       bt = 2,
-       Ut = {
-         uniform: 3,
-         bO: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       Gt = 10,
-       et = {
-         uniform: 11,
- ... (8 more removed lines; see GitHub link above)
+     const mr = ["forest", "desert", "water", "night", "cave"];
+     const xr = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4762-L4790` → after: `L890-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L890-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L890-L893) · [Before (L4762-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4762-L4790)

```diff
-       mt = 256,
-       Tt = "BloxdPackInputs",
-       Ot = "bloxdPackInputs",
-       rt = [{
-         name: "seconds",
-         type: "f32",
-         offset: 0
-       }, {
-         name: "lit",
-         type: "u32",
-         offset: 4
-       }, {
-         name: "renderOffset",
-         type: "vec3i",
-         offset: 16
-       }, {
- ... (13 more removed lines; see GitHub link above)
+       Vr = ["popular", "updated", "newest"],
+       Zr = 3,
+       dr = 32,
+       Rr = 300;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4792-L4802` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L895-L896) · [Before (L4792-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4792-L4802)

```diff
-     function Kt() {
-       const tt = rt.map((tt => {
-           let {
-             name: pt,
-             type: ht
-           } = tt;
-           return `    ${pt}: ${ht},\n`
-         })).join(""),
-         pt = `@group(${Lt})`,
-         ht = kt;
-       return `struct ${Tt} {\n${tt}}\n${pt} @binding(${Rt}) var<uniform> ${Ot}: ${Tt};\n${pt} @binding(${ht.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pt} @binding(${ht.sampler}) var bloxdNoiseSampler: sampler;\n`
+     function gr(rr, Wr) {
+       return rr.slice(0, Wr).replace(/[\uD800-\uDBFF]$/, "")
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4805-L4811` → after: `L902-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L902-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L902-L905) · [Before (L4805-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4805-L4811)

```diff
-     function it() {
-       const tt = new Uint8Array(mt * mt * 4);
-       for (let pt = 0; pt < tt.length; pt++) {
-         let ht = pt ^ pt >>> 16;
-         ht = Math.imul(ht, 2146121005), ht ^= ht >>> 15, ht = Math.imul(ht, 2221713035), tt[pt] = (ht ^ ht >>> 16) >>> 24
-       }
-       return tt
+     function Er(rr) {
+       const Wr = rr,
+         or = null === Wr || void 0 === Wr ? void 0 : Wr.files;
+       return "number" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.apiVersion) && "string" === typeof Wr.name && (null === Wr.author || "string" === typeof Wr.author) && (void 0 === Wr.keepCircleShadows || "boolean" === typeof Wr.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4815-L4818` → after: `L909-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L909-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L909-L915) · [Before (L4815-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4815-L4818)

```diff
-       const ht = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ft),
-         [Lt, Rt, At, bt, Ut, Gt] = rt;
-       ht.setFloat32(Lt.offset, pt.seconds, !0), ht.setUint32(Rt.offset, pt.lit ? 1 : 0, !0);
-       for (let et = 0; et < 3; et++) ht.setInt32(At.offset + 4 * et, pt.renderOffset[et], !0), ht.setFloat32(bt.offset + 4 * et, pt.sunDirection[et], !0), ht.setFloat32(Ut.offset + 4 * et, pt.eyePosition[et], !0), ht.setFloat32(Gt.offset + 4 * et, pt.shadowDirection[et], !0)
+       return {
+         apiVersion: Wr.apiVersion,
+         name: rr.name,
+         author: rr.ownerName,
+         description: rr.description || null,
+         keepCircleShadows: !0 === Wr.keepCircleShadows
+       }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4822-L4834` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L921) · [Before (L4822-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4822-L4834)

```diff
-       const pt = new Uint32Array(Math.max(1, tt.length));
-       return tt.forEach(((tt, ht) => {
-         let {
-           id: Lt,
-           rotation: Rt
-         } = tt;
-         pt[ht] = 65535 & Lt | (3 & Rt) << 16
-       })), pt
-     }
-     const It = {
-       off: 0,
-       strict: 1,
-       allow: 2
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4836-L4851` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L923-L924) · [Before (L4836-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4836-L4851)

```diff
-   },
-   9011: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Lt,
-       f: () => At,
-       g: () => bt,
-       j: () => Rt,
-       l: () => et,
-       o: () => kt,
-       r: () => Ut,
-       t: () => Gt
-     });
-     const Lt = ["terrain", "liquid", "model", "sky"],
-       Rt = "bloxdSkyLight",
-       At = "bloxdSky",
-       bt = "bloxdDefaultSkyLight";
+     const Dr = "Screenshot generation failed.",
+       pr = "Its screenshots couldn't be generated:";
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4853-L4860` → after: `L926-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L926-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L926-L928) · [Before (L4853-L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4853-L4860)

```diff
-     function Ut() {
-       const tt = [];
-       for (const pt of [!1, !0])
-         for (const ht of Lt) tt.push({
-           strict: pt,
-           program: ht
-         });
-       return tt
+     function Kr(rr) {
+       var Wr;
+       return rr === Dr || null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.startsWith(pr)) && void 0 !== Wr && Wr
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4863-L4864` → after: `L931-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L931-L932) · [Before (L4863-L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4863-L4864)

```diff
-     function Gt(tt) {
-       return `${tt.strict?"strict":"allow"}.${tt.program}`
+     function Lr(rr, Wr) {
+       return `shaderPacks/${rr}/${Wr}.json`
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4867-L4868` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L935-L936) · [Before (L4867-L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4867-L4868)

```diff
-     function et(tt) {
-       return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
+     function lr(rr, Wr, or, mr) {
+       return null === Wr.renderId ? Qr(rr, Wr.baselineVersion, or, mr) : `${rr}/${function(rr,Wr,or,mr){return`shaderPacks/${rr}/${Wr}/${or}-${mr}.webp`}(Wr.packId,Wr.renderId,or,mr)}`
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4871-L4872` → after: `L939-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/165.js#L939-L940) · [Before (L4871-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/165.js#L4871-L4872)

```diff
-     function kt(tt, pt) {
-       return "off" !== pt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === pt) && !et(tt))))
+     function Qr(rr, Wr, or, mr) {
+       return `${rr}/${function(rr,Wr,or){return`shaderPacks/baseline/${rr}/${Wr}-${or}.webp`}(Wr,or,mr)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   9002: (tt, pt, ht) => {
+   37144: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6-L7` → after: `L6-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L104) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L7)

```diff
-       e: () => jt,
-       i: () => lt,
+       startHarnessShaderPack: () => nr
+     });
+     var mr = or(8783),
+       xr = or(5211),
+       Vr = or(8851),
+       Zr = or(8823),
+       dr = or(5205),
+       Rr = or(5189),
+       gr = or(5236),
+       Xr = or(8858);
+     async function nr(rr, Wr) {
+       const {
+         stored: or,
+         info: nr
+       } = await async function(rr, Wr) {
+         const or = await async function(rr) {
+ ... (83 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L9` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L106-L110) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L9)

```diff
-       o: () => Bt
+       p: () => Br,
+       q: () => Qr,
+       u: () => Rr,
+       v: () => xr,
+       z: () => lr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L11-L12` → after: `L112-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L112-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L112-L127) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L11-L12)

```diff
-     var Lt = ht(9011);
-     const Rt = 8,
+     const mr = ["forest", "desert", "water", "night", "cave"];
+     const xr = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       Vr = ["popular", "updated", "newest"],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L20-L22` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L130-L135) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L20-L22)

```diff
-       Tt = 64,
-       Ot = 128,
-       rt = 256,
+       Rr = 300;
+ 
+     function gr(rr, Wr) {
+       return rr.slice(0, Wr).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Xr = 64,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L24-L28` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L137) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L24-L28)

```diff
-       Kt = 1024,
-       it = 2048,
-       qt = 16384,
-       ot = 32768,
-       It = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Lt.j, Lt.g];
+       Sr = 18e5;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L31-L219` → after: `L140-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L140-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L140-L142) · [Before (L31-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L31-L219)

```diff
-       if (!tt) return 0;
-       const pt = It.indexOf(tt);
-       if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
-       return pt
-     }
- 
-     function Yt(tt) {
-       if (0 === tt) return null;
-       const pt = It[tt];
-       if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
-       return pt
-     }
- 
-     function Bt(tt) {
-       const pt = Lt.e.length;
-       return {
- ... (173 more removed lines; see GitHub link above)
+       const Wr = rr,
+         or = null === Wr || void 0 === Wr ? void 0 : Wr.files;
+       return "number" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.apiVersion) && "string" === typeof Wr.name && (null === Wr.author || "string" === typeof Wr.author) && (void 0 === Wr.keepCircleShadows || "boolean" === typeof Wr.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L223-L226` → after: `L146-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L146-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L146-L152) · [Before (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L223-L226)

```diff
-       const ht = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ft),
-         [Lt, Rt, At, bt, Ut, Gt] = rt;
-       ht.setFloat32(Lt.offset, pt.seconds, !0), ht.setUint32(Rt.offset, pt.lit ? 1 : 0, !0);
-       for (let et = 0; et < 3; et++) ht.setInt32(At.offset + 4 * et, pt.renderOffset[et], !0), ht.setFloat32(bt.offset + 4 * et, pt.sunDirection[et], !0), ht.setFloat32(Ut.offset + 4 * et, pt.eyePosition[et], !0), ht.setFloat32(Gt.offset + 4 * et, pt.shadowDirection[et], !0)
+       return {
+         apiVersion: Wr.apiVersion,
+         name: rr.name,
+         author: rr.ownerName,
+         description: rr.description || null,
+         keepCircleShadows: !0 === Wr.keepCircleShadows
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L230-L237` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L158) · [Before (L230-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L230-L237)

```diff
-       const pt = new Uint32Array(Math.max(1, tt.length));
-       return tt.forEach(((tt, ht) => {
-         let {
-           id: Lt,
-           rotation: Rt
-         } = tt;
-         pt[ht] = 65535 & Lt | (3 & Rt) << 16
-       })), pt
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L239-L269` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L160-L161) · [Before (L239-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L239-L269)

```diff
-     const It = {
-       off: 0,
-       strict: 1,
-       allow: 2
-     }
-   },
-   9011: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Lt,
-       f: () => At,
-       g: () => bt,
-       j: () => Rt,
-       l: () => et,
-       o: () => kt,
-       r: () => Ut,
-       t: () => Gt
- ... (15 more removed lines; see GitHub link above)
+     const Dr = "Screenshot generation failed.",
+       pr = "Its screenshots couldn't be generated:";
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L272-L276` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L164-L165) · [Before (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L272-L276)

```diff
-       return `${tt.strict?"strict":"allow"}.${tt.program}`
-     }
- 
-     function et(tt) {
-       return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
+       var Wr;
+       return rr === Dr || null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.startsWith(pr)) && void 0 !== Wr && Wr
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L280` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L169) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L280)

```diff
-       return "off" !== pt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === pt) && !et(tt))))
+       return `shaderPacks/${rr}/${Wr}.json`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L282-L313` → after: `L171-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/166.js#L171-L178) · [Before (L282-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/166.js#L282-L313)

```diff
-   },
-   57261: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       SHADER_PACK_INPUTS_BINDING: () => At.b,
-       SHADER_PACK_INPUTS_GROUP: () => At.d,
-       SHADER_PACK_INPUTS_SIZE: () => At.h,
-       SHADER_PACK_INPUTS_VAR: () => At.l,
-       SHADER_PACK_MODES: () => At.p,
-       SHADER_PACK_NOISE_BINDINGS: () => At.s,
-       SHADER_PACK_NOISE_SIZE: () => At.t,
-       SHADER_PACK_PROGRAMS: () => Lt.e,
-       SHADER_PACK_SCENE_DEPTH_BINDING: () => At.u,
-       SHADER_PACK_SKY_BINDINGS: () => At.x,
-       SHADER_PACK_SUN_SHADOW_BINDINGS: () => At.A,
-       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => At.D,
-       SHADER_PACK_TEXTURES_BINDING: () => At.G,
- ... (16 more removed lines; see GitHub link above)
+ 
+     function lr(rr, Wr, or, mr) {
+       return null === Wr.renderId ? Qr(rr, Wr.baselineVersion, or, mr) : `${rr}/${function(rr,Wr,or,mr){return`shaderPacks/${rr}/${Wr}/${or}-${mr}.webp`}(Wr.packId,Wr.renderId,or,mr)}`
+     }
+ 
+     function Qr(rr, Wr, or, mr) {
+       return `${rr}/${function(rr,Wr,or){return`shaderPacks/baseline/${rr}/${Wr}-${or}.webp`}(Wr,or,mr)}`
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167];
+ export const ids = [167, 303];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L22` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L7) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L22)

```diff
-   9026: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       forgetOwnShaderPack: () => It,
-       forgetShaderPackActiveHint: () => Wt,
-       isOtherApiVersion: () => lt,
-       isShaderPackActive: () => Ct,
-       loadOwnShaderPack: () => ot,
-       pageShaderPackValidationVersion: () => Xt,
-       reconcileStoredShaderPackHint: () => dt,
-       removeShaderPack: () => Mt,
-       replaceShaderPack: () => Yt,
-       restoreOwnShaderPack: () => qt,
-       saveShaderPack: () => Kt,
-       saveShaderPackIfNone: () => Qt,
-       shaderPackNeedsCheck: () => st,
-       storedPackOutcome: () => jt,
- ... (3 more removed lines; see GitHub link above)
+   41864: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Sr,
+       installListedShaderPack: () => nr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L24-L34` → after: `L9-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L9-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/167.js#L9-L76) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/167.js#L24-L34)

```diff
-     var Lt = ht(5210),
-       Rt = ht(5203),
-       At = ht(39),
-       bt = ht(1104),
-       Ut = ht(5224),
-       Gt = ht(5215),
-       et = ht(5227);
-     const kt = "shaderPackOwn";
-     let mt = null;
- 
-     function Tt(tt, pt, ht) {
+     var mr = or(8783),
+       xr = or(5211),
+       Vr = or(1343),
+       Zr = or(8823),
+       dr = or(5205),
+       Rr = or(5199),
+       gr = or(8866),
+       Xr = or(8858);
+     async function nr(rr) {
+       const Wr = await (0, Zr.loadPageShaderPackCompiler)();
+       if (null === Wr) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const or = await Sr(rr, Wr);
+       return "failed" === or.kind ? or : await (0, gr.saveShaderPack)(or.stored, Wr) ? ((0, Rr.e)(), or) : {
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L36-L40` → after: `L78-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L78-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/167.js#L78-L178) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/167.js#L36-L40)

```diff
-         manifest: tt.manifest,
-         files: (0, Lt.C)(tt.files),
-         validation: pt,
-         ...ht && {
-           listing: ht
+         kind: "loaded",
+         stored: (0, gr.toStoredShaderPack)(Er, Sr, {
+           packId: rr.packId,
+           sourceHash: rr.sourceHash
+         })
+       }
+     }
+   },
+   53197: (rr, Wr, or) => {
+     or.d(Wr, {
+       followListingUpdates: () => Br
+     });
+     var mr = or(128),
+       xr = or(20),
+       Vr = or(1793),
+       Zr = or(1270),
+ ... (85 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L46-L51` → after: `L252-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/167.js#L252-L255) · [Before (L46-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/167.js#L46-L51)

```diff
-       return Object.keys(tt.files).map((pt => ({
-         path: pt,
-         source: tt.files[pt]
-       })))
-     }
-     let rt = Promise.resolve();
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
+     }
+     const Dr = "Screenshot generation failed.",
+       pr = "Its screenshots couldn't be generated:";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L54-L55` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/167.js#L258-L259) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/167.js#L54-L55)

```diff
-       const pt = rt.then(tt);
-       return rt = pt.catch((() => {})), pt
+       var Wr;
+       return rr === Dr || null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.startsWith(pr)) && void 0 !== Wr && Wr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L59-L169` → after: `L263-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L263-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/167.js#L263-L271) · [Before (L59-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/167.js#L59-L169)

```diff
-       return ft((async () => {
-         const ht = await Bt(tt, pt);
-         return ht && void 0 === tt.preset && await At.f.removeItem(kt), ht
-       }))
-     }
- 
-     function it(tt, pt) {
-       return ft((async () => {
-         const ht = await (0, Gt.d)(!0);
-         return !(null !== ht && void 0 === ht.preset && !await At.f.setItem(kt, ht)) && (null === tt ? (await Dt(), !0) : Bt(tt, pt))
-       }))
-     }
- 
-     function qt(tt) {
-       return ft((async () => {
-         var pt;
- ... (95 more removed lines; see GitHub link above)
+       return `shaderPacks/${rr}/${Wr}.json`
+     }
+ 
+     function lr(rr, Wr, or, mr) {
+       return null === Wr.renderId ? Qr(rr, Wr.baselineVersion, or, mr) : `${rr}/${function(rr,Wr,or,mr){return`shaderPacks/${rr}/${Wr}/${or}-${mr}.webp`}(Wr.packId,Wr.renderId,or,mr)}`
+     }
+ 
+     function Qr(rr, Wr, or, mr) {
+       return `${rr}/${function(rr,Wr,or){return`shaderPacks/baseline/${rr}/${Wr}-${or}.webp`}(Wr,or,mr)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/168.js#L4)

```diff
-   9037: (tt, pt, ht) => {
+   8896: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/168.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/168.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => Rt
+       b: () => Br,
+       f: () => Kr,
+       i: () => Nr,
+       l: () => pr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L12` → after: `L11-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L11-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/168.js#L11-L1143) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L12)

```diff
-     var Lt = ht(3132);
- 
-     function Rt(tt) {
-       return Lt.l.toBuffer(tt)
-     }
+     var mr = or(68),
+       xr = or(8902),
+       Vr = or(6137),
+       Zr = or(1618),
+       dr = or(4618),
+       Rr = or(1247),
+       gr = or.n(Rr),
+       Xr = or(1604),
+       nr = or(2083),
+       Sr = or(8890),
+       Er = or(1425);
+ 
+     function Br(rr) {
+       let {
+         label: Wr,
+         onClick: or,
+ ... (1117 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/169.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/169.js#L2)

```diff
- export const ids = [169];
+ export const ids = [169, 170, 176];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/169.js#L4)

```diff
-   9055: (tt, pt, ht) => {
+   8864: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L6-L8` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/169.js#L6-L11) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/169.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => Kt,
-       DiscordLoginCancelledError: () => ft,
-       discordPopupTimeoutMs: () => rt
+       SHADER_PACK_PRESETS: () => dr,
+       isShaderPackPreset: () => Rr,
+       loadShaderPackPreset: () => gr,
+       toStoredPreset: () => Xr,
+       turnOffFailedPreset: () => Sr,
+       withCurrentPreset: () => nr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L10-L42` → after: `L13-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L13-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/169.js#L13-L275) · [Before (L10-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/169.js#L10-L42)

```diff
-     var Lt = ht(707),
-       Rt = ht(421),
-       At = ht(1348),
-       bt = ht(1366),
-       Ut = ht.n(bt),
-       Gt = ht(1429),
-       et = ht(39),
-       kt = ht(723),
-       mt = ht(2276),
-       Tt = ht(1631),
-       Ot = ht(1432);
-     const rt = 6e5;
-     class ft extends Error {
-       constructor() {
-         super(...arguments), this.name = At.discordLoginCancelledErrorName
-       }
- ... (17 more removed lines; see GitHub link above)
+     var mr = or(8821),
+       xr = or(8866),
+       Vr = or(5223),
+       Zr = or(1144);
+     const dr = ["low", "high", "ultra"];
+ 
+     function Rr(rr) {
+       return dr.includes(rr)
+     }
+     async function gr(rr) {
+       const {
+         PRESET_SOURCES: Wr
+       } = await or.e(244).then((() => or(37130)));
+       return (0, mr.i)(Wr[rr])
+     }
+ 
+ ... (247 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L44-L79` → after: `L277-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L277-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/169.js#L277-L413) · [Before (L44-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/169.js#L44-L79)

```diff
-         const ht = this.popupWindowPromiseReject;
-         null === (pt = this.popupWindow) || void 0 === pt || pt.close(), this.resetPopupState(), null === ht || void 0 === ht || ht(tt)
-       }
-       openDiscordOAuthWindow() {
-         const tt = Ot.d.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${tt}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((tt, pt) => {
-           Tt.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
-             cancelTooltip: "Cancel Discord login"
-           }).getResult().then((ht => {
- ... (20 more removed lines; see GitHub link above)
+         const or = null !== (Wr = await Vr.f.getItem(Xr)) && void 0 !== Wr ? Wr : null;
+         return null !== or && await Qr(or, rr) ? (await Vr.f.removeItem(Xr), or) : null
+       }))
+     }
+     async function pr() {
+       var rr;
+       return null !== (rr = await Vr.f.getItem(Xr)) && void 0 !== rr ? rr : null
+     }
+ 
+     function Kr() {
+       return Nr((async () => {
+         await Vr.f.removeItem(Xr)
+       }))
+     }
+ 
+     function Lr(rr, Wr) {
+ ... (121 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L81-L112` → after: `L415-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L415-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/169.js#L415-L418) · [Before (L81-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/169.js#L81-L112)

```diff
-         if (console.log("Discord OAuth window opened:", pt), !pt) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
-         this.popupWindow = pt;
-         const ht = window.setInterval((() => {
-           pt.closed && this.popupWindowPromise === tt && (window.clearInterval(ht), this.popupWindowCheckInterval = null, window.setTimeout((() => {
-             this.popupWindowPromise === tt && this.failPopup(new ft("Discord authentication was cancelled - popup window was closed"))
-           }), 1e3))
-         }), 200);
-         this.popupWindowCheckInterval = ht
-       }
-       async exchangeAuthorizationCodeForAccessToken(tt, pt) {
-         const {
-           accessToken: ht,
-           refreshToken: Lt
-         } = await Ut()((async () => await (0, At.postJsonWithMetricsCookiesAndJsonResponse)(`${Gt.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
-           authorizationCode: tt,
-           bloxdClientEnvironment: Ot.d.clientEnvironment,
- ... (16 more removed lines; see GitHub link above)
+       }(mr);
+       if (!xr) return null;
+       if (or && "blink" === (0, Zr.c)()) return Nr(rr, [], Wr);
+       const Vr = await async function(rr) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L114-L126` → after: `L420-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L420-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/169.js#L420-L446) · [Before (L114-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/169.js#L114-L126)

```diff
-           const Lt = await Ut()((async () => {
-             try {
-               return await (0, At.postJsonWithMetricsCookiesAndJsonResponse)(`${Gt.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: pt
-               }, {
-                 retries: 0
-               }, tt.getMetricsCookies())
-             } catch (ht) {
-               if (it(ht)) throw new(Ut().AbortError)(ht);
-               (0, mt.f)(ht)
-             }
-           }), {
-             retries: 3
+           return await rr.requestDevice()
+         } catch (Wr) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Wr), null
+         }
+       }(xr);
+       if (!Vr) return null;
+       let Rr = !1;
+       Vr.lost.then((() => {
+         Rr = !0
+       }));
+       try {
+         const or = await Promise.all(Wr.validationModules.map((Wr => async function(rr, Wr, or) {
+           Wr.pushErrorScope("validation");
+           const mr = Wr.createShaderModule({
+               code: or.code
+             }),
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L128-L144` → after: `L448-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L448-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/169.js#L448-L487) · [Before (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/169.js#L128-L144)

```diff
-           ht = Lt.accessToken, et.d.setItem(this.bloxdDiscordRefreshTokenKey, Lt.refreshToken)
-         } catch (Lt) {
-           if (it(Lt)) return et.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, mt.d)(Lt)) throw Lt;
-           return console.error("Failed to refresh Discord access token:", Lt), null
-         }
-         return {
-           accessToken: ht
-         }
-       }
-       signOut() {
-         this.failPopup(new ft("Signed out of Discord during login")), et.d.removeItem(this.bloxdDiscordRefreshTokenKey)
-       }
-     }
- 
-     function it(tt) {
- ... (1 more removed lines; see GitHub link above)
+           return Zr
+         }(rr, Vr, Wr))));
+         return Rr ? null : Nr(rr, rr.qP(or.flat()), Wr)
+       } catch (gr) {
+         return console.error("Couldn't validate the shader pack on WebGPU.", gr), null
+       } finally {
+         Vr.destroy()
+       }
+     }
+     async function Er(rr, Wr) {
+       var or, Zr;
+       let dr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Wr.PJ((0, xr.storedShaderPackFiles)(rr), (0, Vr.shaderPackTextures)());
+       if (!(0, xr.shaderPackNeedsCheck)(rr, Wr) || (0, xr.isOtherApiVersion)(rr) || null !== (or = rr.validation) && void 0 !== or && or.failedInGame) return rr;
+       const Rr = await Sr(Wr, dr(), (0, mr.isShaderPackPreset)(rr.preset), Br());
+       if (!Rr) return rr;
+       const gr = !1 === (null === (Zr = rr.validation) || void 0 === Zr ? void 0 : Zr.ok) && !rr.validation.fromRecheck,
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/170.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/170.js#L2)

```diff
- export const ids = [170];
+ export const ids = [170, 176];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L7` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L11) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L7)

```diff
-   9068: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => bt,
-       e: () => Ut
+   8864: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       SHADER_PACK_PRESETS: () => dr,
+       isShaderPackPreset: () => Rr,
+       loadShaderPackPreset: () => gr,
+       toStoredPreset: () => Xr,
+       turnOffFailedPreset: () => Sr,
+       withCurrentPreset: () => nr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L9-L119` → after: `L13-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L13-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/170.js#L13-L57) · [Before (L9-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/170.js#L9-L119)

```diff
-     var Lt = ht(97);
-     const Rt = "AW-16469618203",
-       At = !(0, Lt.isMobileApp)();
- 
-     function bt() {
-       At && window.gtag("config", Rt)
-     }
- 
-     function Ut() {
-       At && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Rt}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   9059: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
- ... (95 more removed lines; see GitHub link above)
+     var mr = or(8821),
+       xr = or(8866),
+       Vr = or(5223),
+       Zr = or(1144);
+     const dr = ["low", "high", "ultra"];
+ 
+     function Rr(rr) {
+       return dr.includes(rr)
+     }
+     async function gr(rr) {
+       const {
+         PRESET_SOURCES: Wr
+       } = await or.e(244).then((() => or(37130)));
+       return (0, mr.i)(Wr[rr])
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L122-L126` → after: `L60-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L60-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/170.js#L60-L147) · [Before (L122-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/170.js#L122-L126)

```diff
-         async function Dt(tt, pt) {
-           const ht = await Gt.appBridge.request(`${tt}.${pt}`, {});
-           if (null === ht) return null;
-           const Lt = "google" === tt ? rt.GoogleAuthProvider.credential(ht.idToken) : It.credential({
-             idToken: ht.idToken
+       }, null)
+     }
+ 
+     function Er(rr, Wr) {
+       const or = Object.keys(rr.files);
+       return JSON.stringify(rr.manifest) === JSON.stringify(Wr.manifest) && or.length === Object.keys(Wr.files).length && or.every((or => Object.hasOwn(Wr.files, or) && rr.files[or] === Wr.files[or]))
+     }
+   },
+   8821: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => gr,
+       i: () => Xr
+     });
+     var mr = or(5211),
+       xr = or(5205),
+       Vr = or(5515);
+ ... (72 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L128` → after: `L149-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L149-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/170.js#L149-L242) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/170.js#L128)

```diff
-           return (await rt.signInWithCredential(qt, Lt)).user
+           if (!(0, xr.j)(or)) throw new Vr.b("shaderPack:loadWrongApiVersion", {
+             packVersion: JSON.stringify(or),
+             version: String(xr.c)
+           });
+           if ("string" !== typeof mr || "" === mr.trim()) throw new Vr.b("shaderPack:loadNoName");
+           if (void 0 !== Zr && null !== Zr && "string" !== typeof Zr) throw new Vr.b("shaderPack:loadAuthorNotString");
+           if (void 0 !== dr && null !== dr && "string" !== typeof dr) throw new Vr.b("shaderPack:loadDescriptionNotString");
+           if (void 0 !== Rr && "boolean" !== typeof Rr) throw new Vr.b("shaderPack:loadKeepCircleShadowsNotBoolean");
+           return {
+             apiVersion: or,
+             name: mr,
+             author: "string" === typeof Zr ? Zr : null,
+             description: "string" === typeof dr && "" !== dr.trim() ? dr : null,
+             keepCircleShadows: !0 === Rr
+           }
+         }(Sr(dr, Zr.path)),
+ ... (78 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L130-L181` → after: `L244-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L244-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/170.js#L244-L371) · [Before (L130-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/170.js#L130-L181)

```diff
-         class Mt extends Ot {
-           setUserProperties(tt) {
-             pt.setUserProperties(Kt, tt)
-           }
-           onIdTokenChanged(tt) {
-             rt.onIdTokenChanged(qt, tt)
-           }
-           canSignIn(tt) {
-             return null !== (0, et.b)(tt)
-           }
-           async signInWithPopup(tt) {
-             const pt = (0, et.b)(tt);
-             if (null === pt) return console.warn(`The app can't sign in with ${tt}; check canSignIn first`), null;
-             try {
-               return await Dt(pt, "signIn")
-             } catch (ht) {
- ... (36 more removed lines; see GitHub link above)
+       }
+     }
+ 
+     function Er(rr) {
+       return Object.keys(rr.files).map((Wr => ({
+         path: Wr,
+         source: rr.files[Wr]
+       })))
+     }
+     let Br = Promise.resolve();
+ 
+     function Nr(rr) {
+       const Wr = Br.then(rr);
+       return Br = Wr.catch((() => {})), Wr
+     }
+ 
+ ... (112 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   9074: (tt, pt, ht) => {
+   8823: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/171.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/171.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => Bt
+       loadPageShaderPackCompiler: () => BW
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L18` → after: `L8-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L616) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L18)

```diff
-     var Lt = ht(9082),
-       Rt = ht(421),
-       At = ht(723),
-       bt = ht(2169),
-       Ut = ht(1613),
-       Gt = ht(22),
-       et = ht(1432),
-       kt = ht(123),
-       mt = ht(1418),
-       Tt = ht(1460),
-       Ot = ht(2767);
+     var mr = {};
+     or.r(mr), or.d(mr, {
+       Iy: () => xr,
+       PJ: () => Vr,
+       default: () => ur,
+       vy: () => Zr,
+       RP: () => dr,
+       initSync: () => Hr,
+       So: () => Rr,
+       qP: () => gr,
+       Z2: () => Xr,
+       R7: () => nr,
+       mG: () => Sr,
+       N7: () => Er,
+       mq: () => Br,
+       K9: () => Nr
+ ... (593 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L20-L55` → after: `L618-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L618-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/171.js#L618-L642) · [Before (L20-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/171.js#L20-L55)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (20 more removed lines; see GitHub link above)
+       bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
+       bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
+       bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
+       bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
+       bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
+       bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
+       bloxd_wasm_webgl1: () => "f7df82f92f47441651e1e9df846117eeaa872aff64e72190b8506ebc7607de77",
+       bloxd_wasm_replay: () => "028e21db483a3e4bfa47cb07774b46a3d09b4b99f6c9e1b29031c305fa11559f",
+       bloxd_wasm_recorder: () => "0654b66492573bbd40e15fa85c311ff64969f0a131b872f1cc27e83d5230e88a",
+       bloxd_wasm_anim: () => "80ed336a09d71f06d680fd19a0c6f42a14c9ed7b4654129372c3ceaebe1db57f",
+       bloxd_wasm_textures: () => "e9d2e6ace2397773fbc010d29109d3ca1412086e83e6ce04ae5995578b106c18",
+       bloxd_wasm_shader_pack: () => "7257f78d4d2bf723e254e12433c400b4416fc4b2570ce0ed7847c6a27629180c"
+     };
+     var Vr = or(6820);
+ 
+     function Zr(rr, Wr) {
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L57-L82` → after: `L644-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L644-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/171.js#L644-L715) · [Before (L57-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/171.js#L57-L82)

```diff
-     async function Kt() {
-       const tt = (0, Ut.d)(),
-         {
-           verb: pt,
-           title: ht
-         } = await async function(tt) {
-           var pt;
-           const ht = "Playing";
-           if ((0, At.I)(tt)) return {
-             verb: ht,
-             title: "Bloxd"
-           };
-           const Lt = (0, kt.p)(tt);
-           var Rt;
-           if (null !== Lt) return {
-             verb: null !== (Rt = ft[tt]) && void 0 !== Rt ? Rt : rt[Lt.type],
- ... (10 more removed lines; see GitHub link above)
+       throw new mr.i(`${rr} has no release digest, so this build refuses it`)
+     }
+   },
+   8845: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Ar,
+       c: () => fr,
+       f: () => Fr,
+       j: () => Qr
+     });
+     var mr = or(8851);
+     const xr = 8,
+       Vr = 3,
+       Zr = 1,
+       dr = 2,
+       Rr = 4,
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L84-L184` → after: `L717-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L717-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/171.js#L717-L790) · [Before (L84-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/171.js#L84-L184)

```diff
-       const Lt = `${pt} in ${ht}`;
-       return (0, At.I)(tt.lobbyName) ? {
-         primary: Lt
-       } : {
-         primary: Lt,
-         secondary: `Lobby ${tt.lobbyName}`
-       }
-     }
-     var it = ht(243);
-     class qt {
-       constructor(tt, pt, ht) {
-         this.fetchCount = tt, this.subscribeToCount = pt, this.onChange = ht, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((tt => {
-           this.set(tt)
- ... (85 more removed lines; see GitHub link above)
+       for (const or of rr) {
+         const rr = Fr(or.key),
+           mr = (rr, Wr) => null === or.hooks.surface || or.reads.fragment.includes(rr) ? 0 : Wr;
+         Wr.variantFlags[rr] = (or.sceneDepth ? Zr : 0) | (or.movesVertices ? dr : 0) | (or.sunShadow ? Rr : 0) | (or.airShadow ? gr : 0) | (or.discards ? Xr : 0) | mr("localPosition", nr) | mr("enchantSpeed", Sr) | mr("enchantTier", Er) | Cr(or.sky) | (or.noise ? Ur : 0) | (or.st … [truncated]
+       }
+       if (rr.some((rr => void 0 !== rr.retryModuleCode))) {
+         const or = Array(xr).fill("");
+         for (const Wr of rr) or[Fr(Wr.key)] = Wr.retryModuleCode ?? "";
+         Wr.moduleCodes.push(...or)
+       }
+       return Wr
+     }
+ 
+     function fr(rr) {
+       const {
+         hooks: Wr,
+ ... (58 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L186-L389` → after: `L792-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L792-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/171.js#L792-L804) · [Before (L186-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/171.js#L186-L389)

```diff
-         let pt = !1;
-         setTimeout((() => {
-           pt || (console.warn("Discord SDK took too long to initialize"), (0, bt.reloadBloxd)())
-         }), 15e3), await tt.ready(), pt = !0;
-         const ht = new Bt(tt);
-         return ht.isMobilePlatform() ? (ht.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
-           ht.applyDiscordSafeAreaNotch()
-         }))) : await ht.encourageHardwareAcceleration(), ht
-       }
-       async encourageHardwareAcceleration() {
-         try {
-           const {
-             enabled: tt
-           } = await (0, ot.f)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
-           tt || console.warn("Hardware acceleration not enabled in the Discord client")
-         } catch (tt) {
- ... (188 more removed lines; see GitHub link above)
+       return rr
+     }
+ 
+     function Rr(rr) {
+       return `${rr.strict?"strict":"allow"}.${rr.program}`
+     }
+ 
+     function gr(rr) {
+       return !rr.hooks.vertex && !rr.hooks.surface && !rr.hooks.light
+     }
+ 
+     function Xr(rr, Wr) {
+       return "off" !== Wr && (null === rr || rr.some((rr => rr.key.strict === ("strict" === Wr) && !gr(rr))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L2)

```diff
- export const ids = [172];
+ export const ids = [172, 247];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L5654` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L12) · [Before (L4-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L5654)

```diff
-   9082: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => gA,
-       g: () => tL,
-       i: () => ib,
-       j: () => Eh
-     });
-     var Lt = {};
-     ht.r(Lt), ht.d(Lt, {
-       e: () => vL,
-       m: () => NL,
-       i: () => yL,
-       n: () => lL,
-       p: () => jL,
-       s: () => mR,
-       z: () => WL,
- ... (5635 more removed lines; see GitHub link above)
+   37161: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       CAPPED_COUNTS_VISIT_CAP: () => Vr,
+       reportCappedWasmFailure: () => Rr,
+       reportUncappedWasmFailure: () => dr,
+       reportWasmCrash: () => xr,
+       reportWasmFailure: () => Zr
+     });
+     var mr = or(2136);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5657-L5665` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L15) · [Before (L5657-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5657-L5665)

```diff
-       var pt, ht, Lt, Rt = tt.length - 1,
-         At = "",
-         bt = tt[0];
-       if (Rt > 0) {
-         for (At += bt, pt = 1; pt < Rt; pt++)(ht = 7 - (Lt = tt[pt] + "").length) && (At += Rb(ht)), At += Lt;
-         (ht = 7 - (Lt = (bt = tt[pt]) + "").length) && (At += Rb(ht))
-       } else if (0 === bt) return "0";
-       for (; bt % 10 === 0;) bt /= 10;
-       return At + bt
+       (0, mr.reportClientError)("wasm_load", rr.message, rr.code)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5667-L5841` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L17) · [Before (L5667-L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5667-L5841)

```diff
-     aA.absoluteValue = aA.abs = function() {
-       var tt = new this.constructor(this);
-       return tt.s && (tt.s = 1), tt
-     }, aA.comparedTo = aA.cmp = function(tt) {
-       var pt, ht, Lt, Rt, At = this;
-       if (tt = new At.constructor(tt), At.s !== tt.s) return At.s || -tt.s;
-       if (At.e !== tt.e) return At.e > tt.e ^ At.s < 0 ? 1 : -1;
-       for (pt = 0, ht = (Lt = At.d.length) < (Rt = tt.d.length) ? Lt : Rt; pt < ht; ++pt)
-         if (At.d[pt] !== tt.d[pt]) return At.d[pt] > tt.d[pt] ^ At.s < 0 ? 1 : -1;
-       return Lt === Rt ? 0 : Lt > Rt ^ At.s < 0 ? 1 : -1
-     }, aA.decimalPlaces = aA.dp = function() {
-       var tt = this,
-         pt = tt.d.length - 1,
-         ht = 7 * (pt - tt.e);
-       if (pt = tt.d[pt])
-         for (; pt % 10 == 0; pt /= 10) ht--;
- ... (159 more removed lines; see GitHub link above)
+     const Vr = mr.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5843-L5868` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L19-L23) · [Before (L5843-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5843-L5868)

```diff
-       function ht(tt, pt, ht) {
-         for (var Lt = 0; ht--;) tt[ht] -= Lt, Lt = tt[ht] < pt[ht] ? 1 : 0, tt[ht] = Lt * VA + tt[ht] - pt[ht];
-         for (; !tt[0] && tt.length > 1;) tt.shift()
-       }
-       return function(Lt, Rt, At, bt) {
-         var Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt = Lt.constructor,
-           Ct = Lt.s == Rt.s ? 1 : -1,
-           jt = Lt.d,
-           lt = Rt.d;
-         if (!Lt.s) return new Mt(Lt);
-         if (!Rt.s) throw Error(ZA + "Division by zero");
-         for (Gt = Lt.e - Rt.e, Bt = lt.length, Qt = jt.length, rt = (Ot = new Mt(Ct)).d = [], et = 0; lt[et] == (jt[et] || 0);) ++et;
-         if (lt[et] > (jt[et] || 0) && --Gt, (qt = null == At ? At = Mt.precision : bt ? At + (hb(Lt) - hb(Rt)) + 1 : At) < 0) return new Mt(0);
-         if (qt = qt / 7 + 2 | 0, et = 0, 1 == Bt)
-           for (kt = 0, lt = lt[0], qt++;
-             (et < Qt || kt) && qt--; et++) ot = kt * VA + (jt[et] || 0), rt[et] = ot / lt | 0, kt = ot % lt | 0;
- ... (10 more removed lines; see GitHub link above)
+     function Zr(rr, Wr, or, xr) {
+       (0, mr.reportClientError)(rr, Wr, or, !1, mr.MAX_ERRORS_PER_VISIT, {
+         context: xr
+       })
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5870-L5884` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L25-L28) · [Before (L5870-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5870-L5884)

```diff
-     function pb(tt, pt) {
-       var ht, Lt, Rt, At, bt, Ut = 0,
-         Gt = 0,
-         et = tt.constructor,
-         kt = et.precision;
-       if (hb(tt) > 16) throw Error(NA + hb(tt));
-       if (!tt.s) return new et(FA);
-       for (null == pt ? (vA = !1, bt = kt) : bt = pt, At = new et(.03125); tt.abs().gte(.1);) tt = tt.times(At), Gt += 5;
-       for (bt += Math.log(xA(2, Gt)) / Math.LN10 * 2 + 5 | 0, ht = Lt = Rt = new et(FA), et.precision = bt;;) {
-         if (Lt = Ub(Lt.times(tt), bt), ht = ht.times(++Ut), JA((At = Rt.plus(tb(Lt, ht, bt))).d).slice(0, bt) === JA(Rt.d).slice(0, bt)) {
-           for (; Gt--;) Rt = Ub(Rt.times(Rt), bt);
-           return et.precision = kt, null == pt ? (vA = !0, Ub(Rt, kt)) : Rt
-         }
-         Rt = At
-       }
+     function dr(rr, Wr, or, xr) {
+       (0, mr.reportClientError)(rr, Wr, or, !1, 1 / 0, {
+         context: xr
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5887-L5889` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L31-L34) · [Before (L5887-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5887-L5889)

```diff
-     function hb(tt) {
-       for (var pt = 7 * tt.e, ht = tt.d[0]; ht >= 10; ht /= 10) pt++;
-       return pt
+     function Rr(rr, Wr, or, xr) {
+       (0, mr.reportClientError)(rr, Wr, or, !1, Vr, {
+         context: xr
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5892-L5894` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L46-L47) · [Before (L5892-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5892-L5894)

```diff
-     function Lb(tt, pt, ht) {
-       if (pt > tt.LN10.sd()) throw vA = !0, ht && (tt.precision = ht), Error(ZA + "LN10 precision limit exceeded");
-       return Ub(new tt(tt.LN10), pt)
+     function dr() {
+       return Zr()('(()=>{var rr={d:(Wr,or)=>{for(var mr in or)rr.o(or,mr)&&!rr.o(Wr,mr)&&Object.defineProperty(Wr,mr,{enumerable:!0,get:or[mr]})},o:(rr,Wr)=>Object.prototype.hasOwnProperty.call(rr,Wr),r:rr=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(r … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5897-L5899` → after: `L54-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L54-L61) · [Before (L5897-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5897-L5899)

```diff
-     function Rb(tt) {
-       for (var pt = ""; tt--;) pt += "0";
-       return pt
+     function Sr() {
+       return nr ??= (async () => (0, gr.b)((() => (0, Rr.F)(new URL(new URL(new or.U(or(39547)).href, globalThis.location?.href).href), (0, Xr.b)("bloxd_wasm_textures", "optional")))))().catch((rr => {
+         throw function(rr, Wr) {
+           return new Error(`${rr}: ${Wr instanceof Error?`${Wr.name}: ${Wr.message}`:String(Wr)}`, {
+             cause: Wr
+           })
+         }((0, Rr.K)(rr), rr)
+       })), nr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5902-L5916` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L68-L69) · [Before (L5902-L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5902-L5916)

```diff
-     function Ab(tt, pt) {
-       var ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt = 1,
-         Tt = tt,
-         Ot = Tt.d,
-         rt = Tt.constructor,
-         ft = rt.precision;
-       if (Tt.s < 1) throw Error(ZA + (Tt.s ? "NaN" : "-Infinity"));
-       if (Tt.eq(FA)) return new rt(0);
-       if (null == pt ? (vA = !1, et = ft) : et = pt, Tt.eq(10)) return null == pt && (vA = !0), Lb(rt, et);
-       if (et += 10, rt.precision = et, Lt = (ht = JA(Ot)).charAt(0), At = hb(Tt), !(Math.abs(At) < 15e14)) return Gt = Lb(rt, et + 2, ft).times(At + ""), Tt = Ab(new rt(Lt + "." + ht.slice(1)), et - 10).plus(Gt), rt.precision = ft, null == pt ? (vA = !0, Ub(Tt, ft)) : Tt;
-       for (; Lt < 7 && 1 != Lt || 1 == Lt && ht.charAt(1) > 3;) Lt = (ht = JA((Tt = Tt.times(tt)).d)).charAt(0), mt++;
-       for (At = hb(Tt), Lt > 1 ? (Tt = new rt("0." + ht), At++) : Tt = new rt(Lt + "." + ht.slice(1)), Ut = bt = Tt = tb(Tt.minus(FA), Tt.plus(FA), et), kt = Ub(Tt.times(Tt), et), Rt = 3;;) {
-         if (bt = Ub(bt.times(kt), et), JA((Gt = Ut.plus(tb(bt, new rt(Rt), et))).d).slice(0, et) === JA(Ut.d).slice(0, et)) return Ut = Ut.times(2), 0 !== At && (Ut = Ut.plus(Lb(rt, et + 2, ft).times(At + ""))), Ut = tb(Ut, new rt(mt), et), rt.precision = ft, null == pt ? (vA = ! … [truncated]
-         Ut = Gt, Rt += 2
-       }
+     function Nr() {
+       return "undefined" === typeof WebAssembly
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5919-L5931` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L75-L76) · [Before (L5919-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5919-L5931)

```diff
-     function bb(tt, pt) {
-       var ht, Lt, Rt;
-       for ((ht = pt.indexOf(".")) > -1 && (pt = pt.replace(".", "")), (Lt = pt.search(/e/i)) > 0 ? (ht < 0 && (ht = Lt), ht += +pt.slice(Lt + 1), pt = pt.substring(0, Lt)) : ht < 0 && (ht = pt.length), Lt = 0; 48 === pt.charCodeAt(Lt);) ++Lt;
-       for (Rt = pt.length; 48 === pt.charCodeAt(Rt - 1);) --Rt;
-       if (pt = pt.slice(Lt, Rt)) {
-         if (Rt -= Lt, ht = ht - Lt - 1, tt.e = wA(ht / 7), tt.d = [], Lt = (ht + 1) % 7, ht < 0 && (Lt += 7), Lt < Rt) {
-           for (Lt && tt.d.push(+pt.slice(0, Lt)), Rt -= 7; Lt < Rt;) tt.d.push(+pt.slice(Lt, Lt += 7));
-           Lt = 7 - (pt = pt.slice(Lt)).length
-         } else Lt -= Rt;
-         for (; Lt--;) pt += "0";
-         if (tt.d.push(+pt), vA && (tt.e > zA || tt.e < -zA)) throw Error(NA + ht)
-       } else tt.s = 0, tt.e = 0, tt.d = [0];
-       return tt
+     function pr(rr) {
+       return "" === rr ? [] : rr.split("\0")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5934-L5955` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L79-L81) · [Before (L5934-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5934-L5955)

```diff
-     function Ub(tt, pt, ht) {
-       var Lt, Rt, At, bt, Ut, Gt, et, kt, mt = tt.d;
-       for (bt = 1, At = mt[0]; At >= 10; At /= 10) bt++;
-       if ((Lt = pt - bt) < 0) Lt += 7, Rt = pt, et = mt[kt = 0];
-       else {
-         if ((kt = Math.ceil((Lt + 1) / 7)) >= (At = mt.length)) return tt;
-         for (et = At = mt[kt], bt = 1; At >= 10; At /= 10) bt++;
-         Rt = (Lt %= 7) - 7 + bt
-       }
-       if (void 0 !== ht && (Ut = et / (At = xA(10, bt - Rt - 1)) % 10 | 0, Gt = pt < 0 || void 0 !== mt[kt + 1] || et % At, Gt = ht < 4 ? (Ut || Gt) && (0 == ht || ht == (tt.s < 0 ? 3 : 2)) : Ut > 5 || 5 == Ut && (4 == ht || Gt || 6 == ht && (Lt > 0 ? Rt > 0 ? et / xA(10, bt - Rt … [truncated]
-       if (0 == Lt ? (mt.length = kt, At = 1, kt--) : (mt.length = kt + 1, At = xA(10, 7 - Lt), mt[kt] = Rt > 0 ? (et / xA(10, bt - Rt) % xA(10, Rt) | 0) * At : 0), Gt)
-         for (;;) {
-           if (0 == kt) {
-             (mt[0] += At) == VA && (mt[0] = 1, ++tt.e);
-             break
-           }
- ... (6 more removed lines; see GitHub link above)
+     function Kr(rr) {
+       if ("" !== rr)
+         for (const Wr of rr.split("\n")) console.error(Wr)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5959-L5976` → after: `L85-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L85-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L85-L94) · [Before (L5959-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5959-L5976)

```diff
-       var ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt = tt.constructor,
-         Ot = Tt.precision;
-       if (!tt.s || !pt.s) return pt.s ? pt.s = -pt.s : pt = new Tt(tt), vA ? Ub(pt, Ot) : pt;
-       if (Gt = tt.d, mt = pt.d, Lt = pt.e, et = tt.e, Gt = Gt.slice(), bt = et - Lt) {
-         for ((kt = bt < 0) ? (ht = Gt, bt = -bt, Ut = mt.length) : (ht = mt, Lt = et, Ut = Gt.length), bt > (Rt = Math.max(Math.ceil(Ot / 7), Ut) + 2) && (bt = Rt, ht.length = 1), ht.reverse(), Rt = bt; Rt--;) ht.push(0);
-         ht.reverse()
-       } else {
-         for ((kt = (Rt = Gt.length) < (Ut = mt.length)) && (Ut = Rt), Rt = 0; Rt < Ut; Rt++)
-           if (Gt[Rt] != mt[Rt]) {
-             kt = Gt[Rt] < mt[Rt];
-             break
-           } bt = 0
-       }
-       for (kt && (ht = Gt, Gt = mt, mt = ht, pt.s = -pt.s), Ut = Gt.length, Rt = mt.length - Ut; Rt > 0; --Rt) Gt[Ut++] = 0;
-       for (Rt = mt.length; Rt > bt;) {
-         if (Gt[--Rt] < mt[Rt]) {
- ... (2 more removed lines; see GitHub link above)
+       return async function(rr, Wr) {
+         const or = Object.keys(rr),
+           mr = [],
+           xr = new Map,
+           Vr = new Uint32Array(or.length);
+         for (const [Zr, dr] of or.entries()) {
+           const {
+             url: Wr
+           } = rr[dr];
+           xr.has(Wr) || (xr.set(Wr, mr.length), mr.push(Wr)), Vr[Zr] = xr.get(Wr)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5978-L5989` → after: `L96-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L96-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L96-L129) · [Before (L5978-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5978-L5989)

```diff
-         Gt[Rt] -= mt[Rt]
-       }
-       for (; 0 === Gt[--Ut];) Gt.pop();
-       for (; 0 === Gt[0]; Gt.shift()) --Lt;
-       return Gt[0] ? (pt.d = Gt, pt.e = Lt, vA ? Ub(pt, Ot) : pt) : new Tt(0)
-     }
- 
-     function eb(tt, pt, ht) {
-       var Lt, Rt = hb(tt),
-         At = JA(tt.d),
-         bt = At.length;
-       return pt ? (ht && (Lt = ht - bt) > 0 ? At = At.charAt(0) + "." + At.slice(1) + Rb(Lt) : bt > 1 && (At = At.charAt(0) + "." + At.slice(1)), At = At + (Rt < 0 ? "e" : "e+") + Rt) : Rt < 0 ? (At = "0." + Rb(-Rt - 1) + At, ht && (Lt = ht - bt) > 0 && (At += Rb(Lt))) : Rt >= bt … [truncated]
+         return {
+           sources: await Wr(mr),
+           names: or.join("\0"),
+           sourceOfName: Vr
+         }
+       }(rr, (async rr => {
+         const or = await async function(rr, Wr) {
+           const or = new AbortController,
+             mr = () => {
+               or.abort()
+             };
+           Wr.addEventListener("abort", mr);
+           try {
+             const Wr = await Promise.all(rr.map((async rr => {
+               try {
+                 const Wr = await fetch(rr, {
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5993` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L133-L134) · [Before (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5993)

```diff
-       if (tt.length > pt) return tt.length = pt, !0
+       const or = Ur.o.from(rr, Wr ? Ur.k.Optional : Ur.k.Error);
+       return or.code !== Ur.k.Fetch && or.code !== Ur.k.Error && (0, Br.f)(or.message), or
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L5997-L6007` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L138) · [Before (L5997-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L5997-L6007)

```diff
-       if (!tt || "object" !== typeof tt) throw Error(ZA + "Object expected");
-       var pt, ht, Lt, Rt = ["precision", 1, nA, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (pt = 0; pt < Rt.length; pt += 3)
-         if (void 0 !== (Lt = tt[ht = Rt[pt]])) {
-           if (!(wA(Lt) === Lt && Lt >= Rt[pt + 1] && Lt <= Rt[pt + 2])) throw Error(yA + ht + ": " + Lt);
-           this[ht] = Lt
-         } if (void 0 !== (Lt = tt[ht = "LN10"])) {
-         if (Lt != Math.LN10) throw Error(yA + ht + ": " + Lt);
-         this[ht] = new this(Lt)
-       }
-       return this
+       return rr.message ? new Error(`the texture worker failed: ${rr.message}`) : new Ur.o(Ur.k.Load, "the texture worker failed to start")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6009-L6592` → after: `L140-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L140-L144) · [Before (L6009-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6009-L6592)

```diff
-     var Tb = function tt(pt) {
-       var ht, Lt, Rt;
- 
-       function At(tt) {
-         var pt = this;
-         if (!(pt instanceof At)) return new At(tt);
-         if (pt.constructor = At, tt instanceof At) return pt.s = tt.s, pt.e = tt.e, void(pt.d = (tt = tt.d) ? tt.slice() : tt);
-         if ("number" === typeof tt) {
-           if (0 * tt !== 0) throw Error(yA + tt);
-           if (tt > 0) pt.s = 1;
-           else {
-             if (!(tt < 0)) return pt.s = 0, pt.e = 0, void(pt.d = [0]);
-             tt = -tt, pt.s = -1
-           }
-           return tt === ~~tt && tt < 1e7 ? (pt.e = 0, void(pt.d = [tt])) : bb(pt, tt.toString())
-         }
- ... (568 more removed lines; see GitHub link above)
+     class Fr {
+       constructor(rr) {
+         this.worker = rr, this.failure = void 0, this.abandonStep = null, rr.addEventListener("error", (rr => {
+           rr.preventDefault(), this.failure ??= Qr(rr)
+         }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6594-L6607` → after: `L146-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L146-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L146-L219) · [Before (L6594-L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6594-L6607)

```diff
- 
-       function np(tt) {
-         return "function" == typeof tt ? tt : null == tt ? Th : "object" == typeof tt ? hh(tt) ? (pt = tt[0], ht = tt[1], Vp(pt) && cp(ht) ? zp(Ep(pt), ht) : function(tt) {
-           var Lt = function(tt, pt, ht) {
-             var Lt = null == tt ? void 0 : Wp(tt, pt);
-             return void 0 === Lt ? ht : Lt
-           }(tt, pt);
-           return void 0 === Lt && Lt === ht ? function(tt, pt) {
-             return null != tt && function(tt, pt, ht) {
-               pt = Vp(pt, tt) ? [pt] : Zp(pt);
-               for (var Lt, Rt = -1, At = pt.length; ++Rt < At;) {
-                 var bt = Ep(pt[Rt]);
-                 if (!(Lt = null != tt && ht(tt, bt))) break;
-                 tt = tt[bt]
+       static async generateRequired(rr, Wr, or, Vr) {
+         let Zr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ur.c,
+           Rr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const gr = function() {
+           if (Nr()) return "this browser has no WebAssembly";
+           const rr = (0, Er.r)();
+           return "compile" === rr || "instantiate" === rr ? `the core wasm didn't load here (${(0,Er.k)()})` : null
+         }();
+         if (null !== gr) throw lr(new Ur.o(Ur.k.Load, gr), !1);
+         let Xr;
+         const nr = new AbortController;
+         try {
+           Xr = new Fr(function() {
+             try {
+               return new dr
+             } catch (rr) {
+ ... (58 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6609-L6617` → after: `L221-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L221-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L221-L249) · [Before (L6609-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6609-L6617)

```diff
-               return Lt || !!(At = tt ? tt.length : 0) && Ah(At) && Hp(bt, At) && (hh(tt) || ph(tt))
-             }(tt, pt, Pp)
-           }(tt, pt) : gp(ht, Lt, void 0, 3)
-         }) : function(tt) {
-           var pt = function(tt) {
-             for (var pt = mh(tt), ht = pt.length; ht--;) {
-               var Lt = pt[ht],
-                 Rt = tt[Lt];
-               pt[ht] = [Lt, Rt, cp(Rt)]
+             })(),
+             [Br, {
+               inputs: Nr,
+               sources: Dr
+             }] = await Promise.all([gr, Er]),
+             pr = [Nr.blocks.buffer, Nr.numbers.buffer, Nr.index.buffer, Nr.armour.buffer, Dr.sourceOfName.buffer];
+           for (const rr of Dr.sources) pr.push(rr.buffer);
+           const lr = [],
+             {
+               assets: Qr,
+               layerCap: ar,
+               warnings: Cr
+             } = await Xr.request({
+               type: "required",
+               module: Br,
+               inputs: Nr,
+ ... (13 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6620-L6639` → after: `L252-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L252-L255) · [Before (L6620-L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6620-L6639)

```diff
-           }(tt);
-           return 1 == pt.length && pt[0][2] ? zp(pt[0][0], pt[0][1]) : function(ht) {
-             return ht === tt || function(tt, pt, ht, Lt) {
-               var Rt = ht.length,
-                 At = Rt;
-               if (null == tt) return !At;
-               for (tt = Object(tt); Rt--;) {
-                 var bt = ht[Rt];
-                 if (bt[2] ? bt[1] !== tt[bt[0]] : !(bt[0] in tt)) return !1
-               }
-               for (; ++Rt < At;) {
-                 var Ut = (bt = ht[Rt])[0],
-                   Gt = tt[Ut],
-                   et = bt[1];
-                 if (bt[2]) {
-                   if (void 0 === Gt && !(Ut in tt)) return !1
- ... (4 more removed lines; see GitHub link above)
+           }(lr, Qr.imagesPerAtlas.length)), Kr(Cr), {
+             assets: Qr,
+             layerCap: ar,
+             worker: Xr
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6641-L6666` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L257-L260) · [Before (L6641-L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6641-L6666)

```diff
-         }(tt) : function(tt) {
-           return Vp(tt) ? (pt = Ep(tt), function(tt) {
-             return null == tt ? void 0 : tt[pt]
-           }) : function(tt) {
-             return function(pt) {
-               return Wp(pt, tt)
-             }
-           }(tt);
-           var pt
-         }(tt);
-         var pt, ht
-       }
- 
-       function vp(tt) {
-         if (! function(tt) {
-             var pt = tt && tt.constructor,
- ... (10 more removed lines; see GitHub link above)
+         } catch (Dr) {
+           var Br;
+           throw nr.abort(), null === (Br = Xr) || void 0 === Br || Br.terminate(), lr(Dr, !1)
+         }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6668-L6693` → after: `L262-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L262-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L262-L285) · [Before (L6668-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6668-L6693)

```diff
- 
-       function yp(tt, pt, ht, Lt, Rt, At) {
-         var bt = 2 & Rt,
-           Ut = tt.length,
-           Gt = pt.length;
-         if (Ut != Gt && !(bt && Gt > Ut)) return !1;
-         var et = At.get(tt);
-         if (et && At.get(pt)) return et == pt;
-         var kt = -1,
-           mt = !0,
-           Tt = 1 & Rt ? new Cp : void 0;
-         for (At.set(tt, pt), At.set(pt, tt); ++kt < Ut;) {
-           var Ot = tt[kt],
-             rt = pt[kt];
-           if (Lt) var ft = bt ? Lt(rt, Ot, kt, pt, tt, At) : Lt(Ot, rt, kt, tt, pt, At);
-           if (void 0 !== ft) {
- ... (10 more removed lines; see GitHub link above)
+       async generateOptional() {
+         let rr;
+         try {
+           rr = await this.request({
+             type: "optional"
+           }, [])
+         } catch (Wr) {
+           throw lr(Wr, !0)
+         } finally {
+           this.terminate()
+         }
+         return Kr(rr.warnings),
+           function(rr) {
+             let {
+               blocks: Wr,
+               counts: or,
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6695-L6700` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L287-L288) · [Before (L6695-L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6695-L6700)

```diff
-           } else if (Ot !== rt && !ht(Ot, rt, Lt, Rt, At)) {
-             mt = !1;
-             break
-           }
-         }
-         return At.delete(tt), At.delete(pt), mt
+             return xr
+           }(rr)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6702-L6708` → after: `L290-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L290-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L290-L335) · [Before (L6702-L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6702-L6708)

```diff
- 
-       function Np(tt, pt) {
-         var ht = tt.__data__;
-         return function(tt) {
-           var pt = typeof tt;
-           return "string" == pt || "number" == pt || "symbol" == pt || "boolean" == pt ? "__proto__" !== tt : null === tt
-         }(pt) ? ht["string" == typeof pt ? "string" : "hash"] : ht.map
+       terminate() {
+         var rr;
+         this.worker.terminate(), null === (rr = this.abandonStep) || void 0 === rr || rr.call(this)
+       }
+       request(rr, Wr, or) {
+         return new Promise(((mr, xr) => {
+           if (void 0 !== this.failure) return void xr(this.failure);
+           let Vr = Ur.r.None,
+             Zr = 0,
+             dr = null;
+           const Rr = () => {
+             var rr;
+             null === (rr = dr) || void 0 === rr || rr.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
+           };
+           this.abandonStep = () => {
+             Rr(), xr(new Error("the texture worker was terminated"))
+ ... (30 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6711-L6719` → after: `L339-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L339-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L339-L350) · [Before (L6711-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6711-L6719)

```diff
-       function wp(tt, pt) {
-         var ht = function(tt, pt) {
-           return null == tt ? void 0 : tt[pt]
-         }(tt, pt);
-         return Fp(ht) ? ht : void 0
-       }
-       var xp = function(tt) {
-         return tp.call(tt)
-       };
+     function ar(rr, Wr) {
+       return Wr > 0 ? `${rr}, its module's memory ${Math.round(Wr/2**20)} MiB` : rr
+     }
+   },
+   39532: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => mr,
+       c: () => xr,
+       e: () => Vr
+     });
+     const mr = 1024,
+       xr = 1024 * mr;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6721-L6723` → after: `L352-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L352-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L352-L363) · [Before (L6721-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6721-L6723)

```diff
-       function Hp(tt, pt) {
-         return !!(pt = null == pt ? Lt : pt) && ("number" == typeof tt || lt.test(tt)) && tt > -1 && tt % 1 == 0 && tt < pt
-       }
+     function Vr(rr) {
+       return (rr / xr).toFixed(1)
+     }
+   },
+   39539: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => dr,
+       g: () => Vr,
+       j: () => gr
+     });
+     var mr = or(8);
+     const xr = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6725-L6729` → after: `L365-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L365-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L365-L370) · [Before (L6725-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6725-L6729)

```diff
-       function Vp(tt, pt) {
-         if (hh(tt)) return !1;
-         var ht = typeof tt;
-         return !("number" != ht && "symbol" != ht && "boolean" != ht && null != tt && !Gh(tt)) || Bt.test(tt) || !Yt.test(tt) || null != pt && tt in Object(pt)
-       }
+     function Vr(rr) {
+       if (rr instanceof WebAssembly.RuntimeError) return !0;
+       const Wr = rr instanceof Error ? rr.stack : void 0;
+       return "string" === typeof Wr && xr.test(Wr)
+     }
+     const Zr = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6731-L6732` → after: `L372-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L372-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L372-L380) · [Before (L6731-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6731-L6732)

```diff
-       function cp(tt) {
-         return tt === tt && !bh(tt)
+     function dr(rr) {
+       var Wr;
+       let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(rr instanceof Error) || !Zr.test(rr.message)) return {};
+       if (!("detached" in or)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, mr.T)(null === (Wr = (0, mr.O)(or, "detached")) || void 0 === Wr ? void 0 : Wr.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6735-L6754` → after: `L385-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L385-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L385-L394) · [Before (L6735-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6735-L6754)

```diff
-       function zp(tt, pt) {
-         return function(ht) {
-           return null != ht && ht[tt] === pt && (void 0 !== pt || tt in Object(ht))
-         }
-       }(ep && xp(new ep(new ArrayBuffer(1))) != Qt || kp && xp(new kp) != mt || mp && xp(mp.resolve()) != rt || Tp && xp(new Tp) != Kt || Op && xp(new Op) != ot) && (xp = function(tt) {
-         var pt = tp.call(tt),
-           ht = pt == Ot ? tt.constructor : void 0,
-           Lt = ht ? Sp(ht) : void 0;
-         if (Lt) switch (Lt) {
-           case fp:
-             return Qt;
-           case Kp:
-             return mt;
-           case ip:
-             return rt;
-           case qp:
- ... (4 more removed lines; see GitHub link above)
+     function gr(rr) {
+       let Wr = "[object Object]";
+       try {
+         Wr = String(rr)
+       } catch {}
+       if ("[object Object]" !== Wr) return Wr;
+       try {
+         var or, mr;
+         return null !== (or = null === (mr = JSON.stringify(rr)) || void 0 === mr ? void 0 : mr.slice(0, Rr)) && void 0 !== or ? or : Wr
+       } catch {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6776-L6781` → after: `L397-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L397-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L397-L404) · [Before (L6776-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6776-L6781)

```diff
- 
-       function Sp(tt) {
-         if (null != tt) {
-           try {
-             return St.call(tt)
-           } catch (pt) {}
+     }
+   },
+   39525: rr => {
+     rr.exports = function(rr, Wr, or, mr) {
+       var xr = self || window;
+       try {
+         try {
+           var Vr;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6783-L6784` → after: `L406-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L406-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L406-L415) · [Before (L6783-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6783-L6784)

```diff
-             return tt + ""
-           } catch (pt) {}
+             Vr = new xr.Blob([rr])
+           } catch (gr) {
+             (Vr = new(xr.BlobBuilder || xr.WebKitBlobBuilder || xr.MozBlobBuilder || xr.MSBlobBuilder)).append(rr), Vr = Vr.getBlob()
+           }
+           var Zr = xr.URL || xr.webkitURL,
+             dr = Zr.createObjectURL(Vr),
+             Rr = new xr[Wr](dr, or);
+           return Zr.revokeObjectURL(dr), Rr
+         } catch (gr) {
+           return new xr[Wr]("data:application/javascript,".concat(encodeURIComponent(rr)), or)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6786-L6803` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L417-L419) · [Before (L6786-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6786-L6803)

```diff
-         return ""
-       }
- 
-       function Jp(tt, pt) {
-         if ("function" != typeof tt || pt && "function" != typeof pt) throw new TypeError("Expected a function");
-         var ht = function() {
-           var Lt = arguments,
-             Rt = pt ? pt.apply(this, Lt) : Lt[0],
-             At = ht.cache;
-           if (At.has(Rt)) return At.get(Rt);
-           var bt = tt.apply(this, Lt);
-           return ht.cache = At.set(Rt, bt), bt
-         };
-         return ht.cache = new(Jp.Cache || Mp), ht
-       }
- 
- ... (2 more removed lines; see GitHub link above)
+       } catch (gr) {
+         if (!mr) throw Error("Inline worker is not supported");
+         return new xr[Wr](mr, or)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6806-L6809` → after: `L436-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L436-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L436-L444) · [Before (L6806-L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6806-L6809)

```diff
-       function ph(tt) {
-         return function(tt) {
-           return Uh(tt) && Lh(tt)
-         }(tt) && Jt.call(tt, "callee") && (!bp.call(tt, "callee") || tp.call(tt) == At)
+     function Vr() {
+       if (null === xr) {
+         const rr = (0, mr.k)((rr => {
+           rr()
+         }));
+         xr = {
+           core: rr,
+           optional: rr
+         }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6811-L6812` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L446) · [Before (L6811-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6811-L6812)

```diff
-       Jp.Cache = Mp;
-       var hh = Array.isArray;
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6814-L6816` → after: `L448-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L448-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L448-L455) · [Before (L6814-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6814-L6816)

```diff
-       function Lh(tt) {
-         return null != tt && Ah(tt.length) && !Rh(tt)
-       }
+     function Zr(rr) {
+       return (0, mr.k)((Wr => {
+         const or = () => {
+           Wr()
+         };
+         (0, mr.s)(rr, or, or)
+       }))
+     }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6818-L6821` → after: `L457-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L457-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L457-L469) · [Before (L6818-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6818-L6821)

```diff
-       function Rh(tt) {
-         var pt = bh(tt) ? tp.call(tt) : "";
-         return pt == kt || "[object GeneratorFunction]" == pt
-       }
+     function dr(rr, Wr) {
+       return (0, mr.k)(((or, xr) => {
+         const Vr = () => {
+           let rr;
+           try {
+             rr = Wr()
+           } catch (Vr) {
+             return void xr(Vr)
+           }(0, mr.s)(rr, or, xr)
+         };
+         (0, mr.s)(rr, Vr, Vr)
+       }))
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6823-L6825` → after: `L471-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L471-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L471-L475) · [Before (L6823-L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6823-L6825)

```diff
-       function Ah(tt) {
-         return "number" == typeof tt && tt > -1 && tt % 1 == 0 && tt <= Lt
-       }
+     function Rr(rr) {
+       if (null === xr) return rr();
+       const Wr = dr(xr.core, rr);
+       return xr.core = Zr(Wr), Wr
+     }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6827-L6830` → after: `L477-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L477-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L477-L500) · [Before (L6827-L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6827-L6830)

```diff
-       function bh(tt) {
-         var pt = typeof tt;
-         return !!tt && ("object" == pt || "function" == pt)
-       }
+     function gr(rr) {
+       if (null === xr) return rr();
+       const Wr = xr.optional,
+         or = dr((0, mr.k)((rr => {
+           const or = () => {
+               rr()
+             },
+             Vr = () => {
+               (0, mr.s)((0, mr.k)((rr => {
+                 const Wr = () => {
+                   const or = xr?.core;
+                   if (void 0 === or) return void rr();
+                   const Vr = () => {
+                     xr?.core === or ? rr() : Wr()
+                   };
+                   (0, mr.s)(or, Vr, Vr)
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6832-L6834` → after: `L502-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L502-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L502-L525) · [Before (L6832-L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6832-L6834)

```diff
-       function Uh(tt) {
-         return !!tt && "object" == typeof tt
-       }
+     function Xr() {
+       return null !== xr
+     }
+   },
+   8829: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Zr
+     });
+     var mr = or(3050);
+     const xr = {
+       bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
+       bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
+       bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
+       bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
+       bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
+       bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6836-L6842` → after: `L527-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L527-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L527-L536) · [Before (L6836-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6836-L6842)

```diff
-       function Gh(tt) {
-         return "symbol" == typeof tt || Uh(tt) && tp.call(tt) == qt
-       }
-       var eh, kh = nt ? (eh = nt, function(tt) {
-         return eh(tt)
-       }) : function(tt) {
-         return Uh(tt) && Ah(tt.length) && !!Xt[tp.call(tt)]
+     function Zr(rr, Wr) {
+       const or = Object.prototype.hasOwnProperty.call(xr, rr) ? xr[rr]() : void 0;
+       if (void 0 !== or) return {
+         sha256: or,
+         onMismatch: () => {
+           (0, Vr.n)(rr, Wr)
+         },
+         onReloaded: () => {
+           (0, Vr.n)(rr, "reload")
+         }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6844-L6867` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/172.js#L538-L539) · [Before (L6844-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/172.js#L6844-L6867)

```diff
- 
-       function mh(tt) {
-         return Lh(tt) ? lp(tt) : vp(tt)
-       }
- 
-       function Th(tt) {
-         return tt
-       }
-       tt.exports = function(tt, pt, ht) {
-         var Lt, Rt = hh(tt) || kh(tt);
-         if (pt = np(pt), null == ht)
-           if (Rt || bh(tt)) {
-             var At = tt.constructor;
-             ht = Rt ? hh(tt) ? new At : [] : Rh(At) && bh(Lt = Rp(tt)) ? Ap(Lt) : {}
-           } else ht = {};
-         return (Rt ? vt : dp)(tt, (function(tt, Lt, Rt) {
- ... (8 more removed lines; see GitHub link above)
+       throw new mr.i(`${rr} has no release digest, so this build refuses it`)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L7)

```diff
-   9084: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       BloxdMsnAccountSdk: () => mt,
-       MsnSdkAdaptor: () => ft
+   42026: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => dr,
+       h: () => Rr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L9-L14` → after: `L9-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L9-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/173.js#L9-L69) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/173.js#L9-L14)

```diff
-     var Lt = ht(1608),
-       Rt = ht(1398),
-       At = ht(5899),
-       bt = ht(723),
-       Ut = ht(2149);
-     const Gt = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     var mr = or(39543),
+       xr = or(42030),
+       Vr = or(5356),
+       Zr = or(2770);
+ 
+     function dr() {
+       (0, Zr.k)() && (0, mr.j)()
+     }
+ 
+     function Rr() {
+       (0, Vr.i)() && (0, xr.f)()
+     }
+   },
+   42042: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => gr,
+ ... (45 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L19-L21` → after: `L428-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L428-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/173.js#L428-L556) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/173.js#L19-L21)

```diff
-         await (0, Rt.b)(Gt, {}, !1);
-         for (let tt = 0; tt < 50 && !window.$msstart; tt++) await (0, bt.R)(100)
-       }(), et
+         const rr = {
+           downloaded: 0,
+           failed: 0
+         };
+         for (const [or, {
+             url: dr,
+             replace: Rr
+           }] of [...Zr])
+           if ((0, Vr.f)(dr, Rr)) Zr.delete(or);
+           else {
+             try {
+               await (0, xr.G)(dr, {
+                 priority: "low",
+                 cache: Rr ? "reload" : "default",
+                 keep: !1
+               })
+ ... (113 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L24-L26` → after: `L559-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L559-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/173.js#L559-L584) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/173.js#L24-L26)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, Ut.b)()) return new mt;
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (Dr()) try {
+           this.worker = Lr(), gr(Er, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
+         }
+       }
+       take() {
+         const rr = this.worker;
+         if (this.worker = null, null !== rr && this.failed) throw gr(Sr, rr, []), new Error("it did not run");
+         return rr
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L28-L30` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/173.js#L586) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/173.js#L28-L30)

```diff
-           await Promise.race([kt(), (0, bt.R)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+           this.worker = dr?.take() ?? Lr()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L32-L136` → after: `L588-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L588-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/173.js#L588-L603) · [Before (L32-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/173.js#L32-L136)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", tt), null
-         }
-         return window.$msstart ? new mt : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
-       }
-       async getSignedInUser() {
-         const tt = (0, Ut.b)();
-         if (null !== tt) return tt;
-         try {
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, bt.R)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
-         } catch (pt) {
-           return "USER_NOT_CONSENTED" !== (null === pt || void 0 === pt ? void 0 : pt.code) && console.error("Failed to get the signed-in MSN Play player:", pt), null
-         }
-       }
-       async signIn() {
- ... (89 more removed lines; see GitHub link above)
+           throw zr = !0, new Error(`The zstd decoder's worker did not start: ${(0,mr.f)(Xr)}`)
+         }
+         const Rr = this.worker;
+         this.decoded = (0, Vr.k)(((Wr, Vr) => {
+           this.reject = Vr;
+           const dr = (rr, Wr) => {
+             gr(Er, Rr, [rr, Wr])
+           };
+           dr("message", (rr => {
+             Zr();
+             try {
+               const Vr = gr(Br, rr, []);
+               if (!0 === Vr) Wr();
+               else {
+                 if ("string" === typeof Vr) throw Vr.startsWith(mr.e) && (zr = !0), new Error(Vr);
+                 or(Vr, gr(xr.r, Vr, []))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L179-L197` → after: `L859-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L859-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/173.js#L859-L897) · [Before (L179-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/173.js#L179-L197)

```diff
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), ht()
-         } else Lt(`AD: Can't play MSN ${tt} ad because sdk is not loaded`)
-       }
-     }
- 
-     function Kt(tt) {
-       let pt, ht;
-       switch (tt.placement) {
-         case "top":
-           pt = (window.innerWidth - tt.width) / 2, ht = Tt;
-           break;
-         case "right":
-           pt = window.innerWidth - tt.width - Tt, ht = window.innerHeight / 2 - tt.height / 2 - 10;
-           break;
- ... (3 more removed lines; see GitHub link above)
+           try {
+             return vr(await Mr(rr, dr, {
+               ...xr,
+               reloadOnMismatch: !1
+             }), "warm")
+           } catch (Rr) {
+             const dr = await Jr(rr, Wr, or, null);
+             if (null === dr) {
+               if (!Vr) throw Rr;
+               console.warn(`${(0,mr.f)(Rr)}: downloading it again past the HTTP cache`);
+               const Wr = await Mr(rr, or, {
+                 ...xr,
+                 reload: !0
+               });
+               return or?.onReloaded?.(), vr(Wr, "warm-reloaded")
+             }
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L199-L209` → after: `L899-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L899-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/173.js#L899-L921) · [Before (L199-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/173.js#L199-L209)

```diff
-         x1: pt,
-         y1: ht,
-         x2: pt + tt.width,
-         y2: ht + tt.height
-       }
-     }
- 
-     function it(tt, pt) {
-       const ht = Kt(tt),
-         Lt = Kt(pt);
-       return !(ht.x2 <= Lt.x1 || Lt.x2 <= ht.x1 || ht.y2 <= Lt.y1 || Lt.y2 <= ht.y1)
+         __proto__: null,
+         module: rr,
+         path: Wr
+       }
+     }
+ 
+     function Mr(rr, Wr, or) {
+       return void 0 === Gr(rr.name) ? (0, xr.F)(rr.url(), Wr, or) : (0, xr.F)(rr.url(), Wr, {
+         ...or,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, dr.l)(rr.url()), or.onDownloaded?.()
+         }
+       })
+     }
+     async function Jr(rr, Wr, or, Vr) {
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L979) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   9093: (tt, pt, ht) => {
+   37165: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => dr,
+       g: () => Zr
+     });
+     var mr = or(899),
+       xr = or(765),
+       Vr = or(37174);
+ 
+     function Zr() {
+       var rr, Wr, or;
+       return null !== (rr = (0, mr.l)(null !== (Wr = null === (or = (0, xr.n)()) || void 0 === or ? void 0 : or.renderer) && void 0 !== Wr ? Wr : null, (0, xr.j)())) && void 0 !== rr ? rr : "unknown"
+     }
+ 
+     function dr(rr, Wr, or, mr, xr) {
+       const Zr = null === Wr ? "untimed" : `${Math.round(Wr)} ms`;
+ ... (960 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L6` → after: `L981-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L981-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L981-L2424) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => At
+       BUILT_IN_ANIMATIONS_SITE: () => WW,
+       CAMERA_DIRECTOR_SITE: () => dW,
+       CORE_ERRORS_SITE: () => Hr,
+       EVENT_OVERFLOW_SITE: () => rW,
+       FIRST_VIEW_SITE: () => xW,
+       GraphicsLostError: () => Ro,
+       JOIN_SITE: () => Tr,
+       LEAVE_SITE: () => Yr,
+       MAIN_THREAD_SITE: () => VW,
+       MODEL_FEED_SITE: () => sr,
+       MODEL_POOL_SITE: () => yr,
+       NON_FATAL_LOKI_REPORTS_PER_PAGE: () => XW,
+       NON_FATAL_REPORTS_PER_SESSION: () => kW,
+       PREVIEW_ANIMATIONS_SITE: () => jr,
+       RENDER_RELOAD_SITE: () => Pr,
+       REQUEST_DEVICE_SITE: () => ZW,
+ ... (1428 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L10` → after: `L2426-L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2426-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L2426-L2448) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L10)

```diff
-     var Lt = ht(1608),
-       Rt = ht(1398);
-     class At extends Lt.c {
+     var mr = or(852),
+       xr = or(39868);
+     const Vr = ["view", "startup", "skipped"];
+ 
+     function Zr(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
+       return 0 === rr.clientWidth || 0 === rr.clientHeight || 0 === Wr.width || 0 === Wr.height
+     }
+ 
+     function dr(rr) {
+       if (null === rr) return "none";
+       const [Wr, or, mr, xr] = rr, Vr = [
+         ["link", Wr],
+         ["terrain", or],
+         ["held", mr],
+         ["other", xr]
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L12` → after: `L2450-L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2450-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L2450-L3109) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L12)

```diff
-         super(), this.setOnEndCb = tt, this.name = "gamedistribution"
+         this.gap = rr, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
+           view: 0,
+           startup: 0,
+           skipped: 0
+         }, this.over = !1
+       }
+       get open() {
+         return null !== this.chunkAtMs && !this.over
+       }
+       playerChunk(rr, Wr) {
+         null !== this.chunkAtMs || this.over || (this.chunkAtMs = rr, Wr || this.pageShown(rr))
+       }
+       pageShown(rr) {
+         this.open && null === this.visibleFromMs && (this.visibleFromMs = rr, this.gap.restart(rr))
+       }
+       animationFrame(rr, Wr, or) {
+ ... (644 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L14` → after: `L3111-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L3111-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L3111-L3122) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L14)

```diff
-       static async setup() {
+       giveUp(rr, Wr, or, xr) {
+         let Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         this.onFailure({
+           file: rr,
+           url: Nr(or),
+           error: xr,
+           startup: this.startupLeft.has(rr)
+         }), Wr.ask || !this.drawn.has(rr) ? (0, mr.U)(xr) ? this.queueRecord(rr, Wr, or, Xr, Promise.resolve((0, Zr.l)(rr, (0, dr.j)(xr))), Vr) : this.buildFile(rr, Wr, or, Xr, Vr) : this.pending.delete(rr)
+       }
+       async resendIfChanged(rr) {
+         var Wr;
+         if (0 !== (rr & Vr.h)) return;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L17-L21` → after: `L3328-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R3328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L3328-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L3328-L4002) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L17-L21)

```diff
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: ht => {
-             const Lt = () => {
-               pt && (window.adCompleteSoResume(), pt = !1), tt && (tt(), tt = null)
+         try {
+           Br = or()
+         } catch (Nr) {
+           return void nr(Nr)
+         }
+         Br.then((rr => {
+           Er(), Vr(rr)
+         }), nr)
+       }))
+     }
+   },
+   39726: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => WW,
+       d: () => Yr,
+       f: () => dW,
+ ... (659 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L23-L46` → after: `L4004-L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4004-L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L4004-L4154) · [Before (L23-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L23-L46)

```diff
-             switch (ht.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), pt = !1, tt ? (tt(), tt = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), pt = !0;
-                 break;
-               case "SDK_ERROR":
-                 console.error("Gamedis SDK_ERROR fired"), Lt();
-                 break;
-               case "SDK_GDPR_TRACKING":
-               case "SDK_GDPR_TARGETING":
-               default:
-                 break;
- ... (8 more removed lines; see GitHub link above)
+           if (rr = null !== (Wr = Zr.getContext("webgl2", dr)) && void 0 !== Wr ? Wr : Zr.getContext("webgl", dr), !rr) return null;
+           const Rr = rr.getExtension("WEBGL_debug_renderer_info");
+           if (!Rr) return "unknown";
+           const gr = String(null !== (or = rr.getParameter(Rr.UNMASKED_RENDERER_WEBGL)) && void 0 !== or ? or : "");
+           return "" === gr ? "unknown" : (0, mr.j)(String(null !== (xr = rr.getParameter(Rr.UNMASKED_VENDOR_WEBGL)) && void 0 !== xr ? xr : ""), gr)
+         } catch {
+           return null
+         } finally {
+           try {
+             var Zr, dr;
+             null === (Zr = rr) || void 0 === Zr || null === (dr = Zr.getExtension("WEBGL_lose_context")) || void 0 === dr || dr.loseContext()
+           } catch {}
+         }
+       }(), dr
+     }
+ 
+ ... (135 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L49-L52` → after: `L4157-L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4157-L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L4157-L4754) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L49-L52)

```diff
-         }, await (0, Rt.b)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new At((pt => {
-           tt = pt
+         }
+       }
+       failed() {
+         this.joined && !this.offInThisGame && (this.playing ? this.fail(Nr) : this.failedWhileJoining = !0)
+       }
+       fail(rr) {
+         const Wr = this.replayGame !== this.game;
+         this.leave(), this.deps.failInGame(rr, Wr)
+       }
+       notifyFallback(rr) {
+         this.notified.has(rr) || (this.notified.add(rr), this.notify(Vr.i[rr].notice))
+       }
+       notify(rr, Wr) {
+         const or = this.game;
+         this.deps.notify(rr, (() => or === this.game && this.joined), Wr)
+       }
+ ... (582 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L55-L56` → after: `L4874-L4877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4874-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L4874-L4877) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L55-L56)

```diff
-       playVideoAd(tt, pt) {
-         this.setOnEndCb(tt), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       if (rr.some((rr => void 0 !== rr.retryModuleCode))) {
+         const or = Array(xr).fill("");
+         for (const Wr of rr) or[Fr(Wr.key)] = Wr.retryModuleCode ?? "";
+         Wr.moduleCodes.push(...or)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L58-L59` → after: `L4879-L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4879-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L4879-L5012) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+       return Wr
+     }
+ 
+     function fr(rr) {
+       const {
+         hooks: Wr,
+         moduleCodes: or,
+         reads: nr
+       } = rr;
+       return Array.from(rr.variantFlags, ((rr, Sr) => {
+         const Er = Sr * Vr,
+           Kr = or[xr + Sr];
+         return {
+           key: Qr(Sr),
+           hooks: {
+             vertex: lr(Wr[Er]),
+ ... (118 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L61-L64` → after: `L5014-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L5014-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/174.js#L5014-L5110) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/174.js#L61-L64)

```diff
-       renderBanner(tt) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(tt.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, tt.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: tt.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((tt => console.info(tt)))) : console.error("window.gdsdk.AdType.Display is undefined")
+       return rr
+     }
+ 
+     function Dr(rr, Wr) {
+       const or = new DataView(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Nr),
+         [mr, xr, Vr, Zr, dr, Rr] = Br;
+       or.setFloat32(mr.offset, Wr.seconds, !0), or.setUint32(xr.offset, Wr.lit ? 1 : 0, !0);
+       for (let gr = 0; gr < 3; gr++) or.setInt32(Vr.offset + 4 * gr, Wr.renderOffset[gr], !0), or.setFloat32(Zr.offset + 4 * gr, Wr.sunDirection[gr], !0), or.setFloat32(dr.offset + 4 * gr, Wr.eyePosition[gr], !0), or.setFloat32(Rr.offset + 4 * gr, Wr.shadowDirection[gr], !0)
+     }
+ 
+     function pr(rr) {
+       const Wr = new Uint32Array(Math.max(1, rr.length));
+       return rr.forEach(((rr, or) => {
+         let {
+           id: mr,
+           rotation: xr
+ ... (81 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L283) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   9097: (tt, pt, ht) => {
+   8845: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Ar,
+       c: () => fr,
+       f: () => Fr,
+       j: () => Qr
+     });
+     var mr = or(8851);
+     const xr = 8,
+       Vr = 3,
+       Zr = 1,
+       dr = 2,
+       Rr = 4,
+       gr = 8,
+       Xr = 16,
+       nr = 32,
+ ... (264 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L285-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L285-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/175.js#L285-L309) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/175.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => At
+       SHADER_PACK_INPUTS_BINDING: () => Vr.c,
+       SHADER_PACK_INPUTS_GROUP: () => Vr.d,
+       SHADER_PACK_INPUTS_SIZE: () => Vr.g,
+       SHADER_PACK_INPUTS_VAR: () => Vr.h,
+       SHADER_PACK_MODES: () => Vr.k,
+       SHADER_PACK_NOISE_BINDINGS: () => Vr.o,
+       SHADER_PACK_NOISE_SIZE: () => Vr.s,
+       SHADER_PACK_PROGRAMS: () => mr.c,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => Vr.t,
+       SHADER_PACK_SKY_BINDINGS: () => Vr.v,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => Vr.y,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Vr.A,
+       SHADER_PACK_TEXTURES_BINDING: () => Vr.B,
+       SKY_ACCESSOR: () => mr.g,
+       SKY_DEFAULT_ACCESSOR: () => mr.k,
+       SKY_HOOK: () => mr.l,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L54` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/175.js#L311-L313) · [Before (L8-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L54)

```diff
-     var Lt = ht(1608),
-       Rt = ht(1398);
-     class At extends Lt.c {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const tt = document.getElementsByClassName("ads-popup");
-         for (const pt of tt) pt instanceof HTMLElement && (pt.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (31 more removed lines; see GitHub link above)
+     var mr = or(8851),
+       xr = or(8845),
+       Vr = or(39920)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   9099: (tt, pt, ht) => {
+   8866: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L22) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/176.js#L6)

```diff
-       AdMobSdkAdaptor: () => Dt
+       forgetOwnShaderPack: () => Kr,
+       forgetShaderPackActiveHint: () => hr,
+       isOtherApiVersion: () => fr,
+       isShaderPackActive: () => Cr,
+       loadOwnShaderPack: () => pr,
+       pageShaderPackValidationVersion: () => wr,
+       reconcileStoredShaderPackHint: () => kr,
+       removeShaderPack: () => ar,
+       replaceShaderPack: () => lr,
+       restoreOwnShaderPack: () => Dr,
+       saveShaderPack: () => Ur,
+       saveShaderPackIfNone: () => Lr,
+       shaderPackNeedsCheck: () => Or,
+       storedPackOutcome: () => Ar,
+       storedShaderPackFiles: () => Er,
+       switchShaderPack: () => zr,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L16` → after: `L24-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/176.js#L24-L32) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L16)

```diff
-     var Lt = ht(1608),
-       Rt = ht(22),
-       At = ht(6639),
-       bt = ht(2102),
-       Ut = ht(2132),
-       Gt = ht(856),
-       et = ht(1801),
-       kt = ht(1815),
-       mt = ht(1809);
+     var mr = or(5211),
+       xr = or(5205),
+       Vr = or(37),
+       Zr = or(1034),
+       dr = or(5227),
+       Rr = or(5223),
+       gr = or(5236);
+     const Xr = "shaderPackOwn";
+     let nr = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L19-L30` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/176.js#L35-L41) · [Before (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/176.js#L19-L30)

```diff
-       try {
-         (0, kt.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: tt,
-           durationMs: (0, mt.e)(pt, Gt.U),
-           ...void 0 !== ht && {
-             elementValue: ht
-           },
-           ...(0, et.c)()
-         })
-       } catch (Lt) {
-         console.error("App ad milestones failed:", Lt)
+       return {
+         manifest: rr.manifest,
+         files: (0, mr.r)(rr.files),
+         validation: Wr,
+         ...or && {
+           listing: or
+         }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L38-L39` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/176.js#L46-L55) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/176.js#L38-L39)

```diff
-       const pt = rt.find((pt => pt.requestName === tt));
-       void 0 === pt || pt.opened || (pt.opened = !0, Tt("app_ad_opened", performance.now() - pt.requestedAtMs))
+       return Object.keys(rr.files).map((Wr => ({
+         path: Wr,
+         source: rr.files[Wr]
+       })))
+     }
+     let Br = Promise.resolve();
+ 
+     function Nr(rr) {
+       const Wr = Br.then(rr);
+       return Br = Wr.catch((() => {})), Wr
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L42-L68` → after: `L58-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/176.js#L58-L61) · [Before (L42-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/176.js#L42-L68)

```diff
-     function it(tt, pt, ht, Lt, Rt) {
-       const At = performance.now();
-       queueMicrotask((() => {
-         ! function(tt, pt, ht, Lt, Rt, At) {
-           Tt("app_ad_requested", ht, tt), ft || (ft = !0, (0, bt.observeAppRequestProgress)(Kt));
-           const Gt = {
-             requestName: pt,
-             requestedAtMs: ht,
-             opened: !1
-           };
-           rt.push(Gt);
-           let et = !1;
-           const kt = () => {
-             !et && document.hidden && (et = !0, Tt("app_ad_hidden_proxy", performance.now() - ht))
-           };
-           document.addEventListener("visibilitychange", kt);
- ... (11 more removed lines; see GitHub link above)
+     function Ur(rr, Wr) {
+       return Nr((async () => {
+         const or = await Qr(rr, Wr);
+         return or && void 0 === rr.preset && await Vr.f.removeItem(Xr), or
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L73` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/176.js#L66-L69) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/176.js#L73)

```diff
-       document.removeEventListener("visibilitychange", pt), rt.splice(rt.indexOf(tt), 1)
+       return Nr((async () => {
+         const or = await (0, Rr.f)(!0);
+         return !(null !== or && void 0 === or.preset && !await Vr.f.setItem(Xr, or)) && (null === rr ? (await Fr(), !0) : Qr(rr, Wr))
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L75-L102` → after: `L71-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L71-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/176.js#L71-L139) · [Before (L75-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/176.js#L75-L102)

```diff
-     var ot = ht(781),
-       It = ht(5899),
-       Qt = ht(432),
-       Yt = ht(2157);
-     const Bt = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
-           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
-           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
-           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
-           square_1: "ca-app-pub-5991928098122027/6381115670"
-         },
-         rewarded: "ca-app-pub-5991928098122027/5726886857",
-         interstitial: "ca-app-pub-5991928098122027/1979213537"
- ... (12 more removed lines; see GitHub link above)
+ 
+     function Dr(rr) {
+       return Nr((async () => {
+         var Wr;
+         const or = null !== (Wr = await Vr.f.getItem(Xr)) && void 0 !== Wr ? Wr : null;
+         return null !== or && await Qr(or, rr) ? (await Vr.f.removeItem(Xr), or) : null
+       }))
+     }
+     async function pr() {
+       var rr;
+       return null !== (rr = await Vr.f.getItem(Xr)) && void 0 !== rr ? rr : null
+     }
+ 
+     function Kr() {
+       return Nr((async () => {
+         await Vr.f.removeItem(Xr)
+ ... (53 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L104-L195` → after: `L141-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L141-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/176.js#L141-L169) · [Before (L104-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/176.js#L104-L195)

```diff
-     };
-     class Dt extends Lt.c {
-       constructor(tt) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Bt[tt], bt.appBridge.on("ads.bannerStatus", (tt => … [truncated]
-           let {
-             placementId: pt,
-             shown: ht,
-             error: Lt
-           } = tt;
-           const Rt = !this.bannerFirstResponseSeen.has(pt);
-           this.bannerFirstResponseSeen.add(pt), Rt ? ((0, Yt.k)(ht), ht ? console.log(`AD ${pt}: AdMob banner loaded`) : console.warn(`AD ${pt}: AdMob banner failed to load: ${Lt}`)) : ht || console.warn(`AD ${pt}: AdMob banner refresh failed: ${Lt}`)
-         }))
-       }
-       static async setup() {
-         const tt = "mobileIos" === ot.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${tt}`), new Dt(tt)
- ... (76 more removed lines; see GitHub link above)
+     }
+ 
+     function fr(rr) {
+       return !(0, xr.j)(rr.manifest.apiVersion)
+     }
+ 
+     function wr(rr) {
+       return nr ??= rr.mq((0, gr.shaderPackTextures)()), nr
+     }
+ 
+     function Or(rr, Wr) {
+       var or;
+       return (null === (or = rr.validation) || void 0 === or ? void 0 : or.headerVersion) !== wr(Wr)
+     }
+ 
+     function kr(rr) {
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4-L36` → after: `L4-L3276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4-L3276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L3276) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L36)

```diff
-   9111: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       AdsenseForGamesSdkAdaptor: () => At
-     });
-     var Lt = ht(1608),
-       Rt = ht(1398);
-     class At extends Lt.c {
-       constructor() {
-         super(), this.name = "adsense"
-       }
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(tt) {
-           window.adsbygoogle.push(tt)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
- ... (17 more removed lines; see GitHub link above)
+   11413: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => dr
+     });
+     var mr = or(20),
+       xr = or(1329),
+       Vr = or(8896),
+       Zr = or(1425);
+ 
+     function dr(rr) {
+       let {
+         note: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, xr.v)(), {
+ ... (3257 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L38-L40` → after: `L3278-L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L3278-L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/177.js#L3278-L3351) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/177.js#L38-L40)

```diff
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(Lt), window.adStartSoPause(null, {
-               preventMovement: !0
+           className: "FeaturedSettingsEntryIcon"
+         }), (0, Vr.jsxs)("span", {
+           className: "FeaturedSettingsEntryText",
+           children: [(0, Vr.jsx)("span", {
+             className: "FeaturedSettingsEntryTitle",
+             children: mr
+           }), (0, Vr.jsx)("span", {
+             className: "FeaturedSettingsEntrySub",
+             children: Zr
+           })]
+         }), (0, Vr.jsx)("span", {
+           className: "FeaturedSettingsEntryChevron",
+           children: "\u25be"
+         })]
+       })
+     }))
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L43-L44` → after: `L3567-L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L3567-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/177.js#L3567-L3568) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/177.js#L43-L44)

```diff
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
+           Vr = () => {
+             or || document.hasFocus() || mr()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L46-L47` → after: `L3570-L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L3570-L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/177.js#L3570-L3621) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/177.js#L46-L47)

```diff
-           adBreakDone: pt => {
-             console.log("adBreakDone called", pt), clearTimeout(Lt), ht || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), tt())
+           Zr = rr => {
+             or || rr.buttons !== 1 << [0, 2, 1][rr.button] || mr()
+           };
+         return Wr.addEventListener("touchstart", xr, !0), Wr.addEventListener("touchend", xr, !0), Wr.addEventListener("touchcancel", xr, !0), window.addEventListener("blur", Vr), document.addEventListener("mousedown", Zr, !0), () => {
+           Wr.removeEventListener("touchstart", xr, !0), Wr.removeEventListener("touchend", xr, !0), Wr.removeEventListener("touchcancel", xr, !0), window.removeEventListener("blur", Vr), document.removeEventListener("mousedown", Zr, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const Or = (0, mr.useRef)(!1);
+       return (0, Sr.g)(Fr, {
+         adjust: rr => {
+           if (lr) return;
+           const mr = null !== Lr && void 0 !== Lr ? Lr : Math.max(Zr, Math.round((Vr - or) / 20 / Zr) * Zr),
+             xr = Cr(Wr + rr * mr * (gr ? -1 : 1));
+           xr !== Wr && (null === pr || void 0 === pr || pr(), dr(xr), null === Kr || void 0 === Kr || Kr())
+         },
+         setFraction: rr => {
+ ... (36 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/178.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/178.js#L4-L6)

```diff
-   9117: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       AditudeSdkAdaptor: () => bt
+   8932: (rr, Wr, or) => {
+     or.d(Wr, {
+       encodeBinaryMessageWithMetricsCookies: () => xr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L8-L79` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/178.js#L8-L11) · [Before (L8-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/178.js#L8-L79)

```diff
-     var Lt = ht(1608),
-       Rt = ht(1398);
-     const At = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class bt extends Lt.c {
-       constructor() {
-         super(), this.name = "aditude"
-       }
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, Rt.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new bt
-       }
-       playVideoAd(tt, pt) {
- ... (56 more removed lines; see GitHub link above)
+     var mr = or(3132);
+ 
+     function xr(rr) {
+       return mr.f.toBuffer(rr)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L5-L3008` → after: `L4-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L145) · [Before (L5-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/179.js#L5-L3008)

```diff
-   9139: (tt, pt, ht) => {
-     var Lt = ht(9141);
-     pt.c = {
-       prefix: Lt.prefix,
-       iconName: Lt.iconName,
-       icon: [Lt.width, Lt.height, Lt.aliases, Lt.unicode, Lt.svgPathData]
-     }, pt.g = pt.c, Lt.prefix, Lt.iconName, Lt.width, Lt.height, Lt.aliases, Lt.unicode, Lt.svgPathData, Lt.aliases
-   },
-   9145: (tt, pt) => {
-     var ht = "alarm-clock",
-       Lt = [9200],
-       Rt = "f34e",
-       At = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     pt.e = {
-       prefix: "fas",
-       iconName: ht,
- ... (2988 more removed lines; see GitHub link above)
+   8943: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       BloxdDiscordSDK: () => Ur,
+       DiscordLoginCancelledError: () => Nr,
+       discordPopupTimeoutMs: () => Br
+     });
+     var mr = or(684),
+       xr = or(405),
+       Vr = or(1270),
+       Zr = or(1282),
+       dr = or.n(Zr),
+       Rr = or(1343),
+       gr = or(37),
+       Xr = or(699),
+       nr = or(2217),
+       Sr = or(1604),
+ ... (126 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4-L13` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L21) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L13)

```diff
-   10762: (tt, pt) => {
-     var ht = "youtube",
-       Lt = [61802],
-       Rt = "f167",
-       At = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     pt.d = {
-       prefix: "fab",
-       iconName: ht,
-       icon: [576, 512, Lt, Rt, At]
-     }, pt.f = pt.d
+   8954: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr,
+       f: () => dr
+     });
+     var mr = or(103);
+     const xr = "AW-16469618203",
+       Vr = !(0, mr.isMobileApp)();
+ 
+     function Zr() {
+       Vr && window.gtag("config", xr)
+     }
+ 
+     function dr() {
+       Vr && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${xr}/ipUBCJKWoJUZEJvcqa09`
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L15-L28` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/180.js#L23-L25) · [Before (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/180.js#L15-L28)

```diff
-   39833: (tt, pt) => {
-     var ht = "anchor",
-       Lt = [9875],
-       Rt = "f13d",
-       At = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     pt.e = {
-       prefix: "fas",
-       iconName: ht,
-       icon: [576, 512, Lt, Rt, At]
-     }, pt.h = pt.e
-   },
-   9298: (tt, pt) => {
-     Object.defineProperty(pt, "__esModule", {
-       value: !0
+   8948: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       BloxdFirebaseSdk: () => Er
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L30-L281` → after: `L27-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L27-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/180.js#L27-L182) · [Before (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/180.js#L30-L281)

```diff
-     var ht = "bolt",
-       Lt = [9889, "zap"],
-       Rt = "f0e7",
-       At = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     pt.definition = {
-       prefix: "fas",
-       iconName: ht,
-       icon: [448, 512, Lt, Rt, At]
-     }, pt.faBolt = pt.definition, pt.prefix = "fas", pt.iconName = ht, pt.width = 448, pt.height = 512, pt.ligatures = Lt, pt.unicode = Rt, pt.svgPathData = At, pt.aliases = Lt
-   },
-   9393: (tt, pt) => {
-     var ht = "circle",
-       Lt = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Rt = "f111",
-       At = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     pt.d = {
- ... (236 more removed lines; see GitHub link above)
+     var mr = or(1323),
+       xr = or(5303),
+       Vr = or(8954),
+       Zr = or(113),
+       dr = or(103),
+       Rr = or(2031),
+       gr = or(2489);
+     const Xr = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var nr = or(2136),
+ ... (140 more added lines; see GitHub link above)
```
