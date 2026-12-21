# Changed — Bundle Modifications Report (Part 019 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `19 / 73` (**258** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L4-L12)

```diff
-   55291: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => tR,
-       g: () => KR,
-       j: () => IR,
-       n: () => ck,
-       q: () => XR,
-       t: () => yk,
-       u: () => ER
+   54477: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       _TGATextureLoader: () => UE
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L14-L15813` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L8) · [Before (L14-L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L14-L15813)

```diff
-     var rk = jk(55297),
-       Yk = jk(55306),
-       Qk = jk(55324);
-     class wk {
-       constructor(kk, Rk, jk, rk) {
-         this.state = kk, this.pos = Rk, this.explicit = jk, this.view = rk, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(kk) {
-         let Rk = (0, Qk.eb)(this.state).resolveInner(this.pos, -1);
-         for (; Rk && kk.indexOf(Rk.name) < 0;) Rk = Rk.parent;
-         return Rk ? {
-           from: Rk.from,
-           to: this.pos,
-           text: this.state.sliceDoc(Rk.from, this.pos),
-           type: Rk.type
-         } : null
- ... (15784 more removed lines; see GitHub link above)
+     var uE = XE(42898);
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L15816-L15825` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L11) · [Before (L15816-L15825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L15816-L15825)

```diff
-       let Rk, jk = kk.scrollDOM.clientHeight < kk.scrollDOM.scrollHeight - 2,
-         rk = 0,
-         Yk = 0;
-       if (jk) {
-         for (let Rk of kk.state.facet(Tk.h.scrollMargins)) {
-           let jk = Rk(kk);
-           (null === jk || void 0 === jk ? void 0 : jk.top) && (rk = Math.max(null === jk || void 0 === jk ? void 0 : jk.top, rk)), (null === jk || void 0 === jk ? void 0 : jk.bottom) && (Yk = Math.max(null === jk || void 0 === jk ? void 0 : jk.bottom, Yk))
-         }
-         Rk = kk.scrollDOM.clientHeight - rk - Yk
-       } else Rk = (kk.dom.ownerDocument.defaultView || window).innerHeight;
+       let mE = 0;
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L15827-L15830` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L13-L23) · [Before (L15827-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L15827-L15830)

```diff
-         marginTop: rk,
-         marginBottom: Yk,
-         selfScroll: jk,
-         height: Math.max(kk.defaultLineHeight, Rk - 5)
+         id_length: EE[mE++],
+         colormap_type: EE[mE++],
+         image_type: EE[mE++],
+         colormap_index: EE[mE++] | EE[mE++] << 8,
+         colormap_length: EE[mE++] | EE[mE++] << 8,
+         colormap_size: EE[mE++],
+         origin: [EE[mE++] | EE[mE++] << 8, EE[mE++] | EE[mE++] << 8],
+         width: EE[mE++] | EE[mE++] << 8,
+         height: EE[mE++] | EE[mE++] << 8,
+         pixel_size: EE[mE++],
+         flags: EE[17]
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L15835-L15872` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L28-L37) · [Before (L15835-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L15835-L15872)

```diff
-       let jk, rk = rR(kk),
-         {
-           state: Yk
-         } = kk,
-         Qk = Vk(Yk.selection, (jk => jk.empty ? kk.moveVertically(jk, Rk, rk.height) : Pk(jk, Rk)));
-       if (Qk.eq(Yk.selection)) return !1;
-       if (rk.selfScroll) {
-         let Rk = kk.coordsAtPos(Yk.selection.main.head),
-           wk = kk.scrollDOM.getBoundingClientRect(),
-           ck = wk.top + rk.marginTop,
-           yk = wk.bottom - rk.marginBottom;
-         Rk && Rk.top > ck && Rk.bottom < yk && (jk = Tk.h.scrollIntoView(Qk.main.head, {
-           y: "start",
-           yMargin: Rk.top - ck
-         }))
-       }
- ... (22 more removed lines; see GitHub link above)
+       if (mE.length < 19) return void uE.d.Error("Unable to load TGA file - Not enough data to contain header");
+       let XE = 18;
+       const pE = OE(mE);
+       if (pE.id_length + XE > mE.length) return void uE.d.Error("Unable to load TGA file - Not enough data");
+       XE += pE.id_length;
+       let UE, DE = !1,
+         qE = !1,
+         CE = !1;
+       switch (pE.image_type) {
+         case 9:
```

#### 6. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L15874-L16090` → after: `L39-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L39-L49) · [Before (L15874-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L15874-L16090)

```diff
-           let Qk = Yk.start.from == Rk.head ? Yk.end.to : Yk.end.from;
-           return jk ? wk.n.range(Rk.anchor, Qk) : wk.n.cursor(Qk)
-         }));
-       return !!rk && (Rk(sk(kk, Yk)), !0)
-     }
- 
-     function yR(kk, Rk) {
-       let jk = Vk(kk.state.selection, (kk => {
-         let jk = Rk(kk);
-         return wk.n.range(kk.anchor, jk.head, jk.goalColumn, jk.bidiLevel || void 0, jk.assoc)
-       }));
-       return !jk.eq(kk.state.selection) && (kk.dispatch(sk(kk.state, jk)), !0)
-     }
- 
-     function UR(kk, Rk) {
-       return yR(kk, (jk => kk.moveByChar(jk, Rk)))
- ... (201 more removed lines; see GitHub link above)
+         case 1:
+           qE = !0;
+           break;
+         case 10:
+           DE = !0;
+         case 2:
+           break;
+         case 11:
+           DE = !0;
+         case 3:
+           CE = !0
```

#### 7. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L16092-L16162` → after: `L51-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L51-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L51-L66) · [Before (L16092-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L16092-L16162)

```diff
-       return !!rk.length && (Rk(kk.update({
-         changes: rk,
-         scrollIntoView: !0,
-         selection: wk.n.create(Yk, kk.selection.mainIndex),
-         userEvent: "move.line"
-       })), !0)
-     }
- 
-     function XR(kk, Rk, jk) {
-       if (kk.readOnly) return !1;
-       let rk = [];
-       for (let Qk of oR(kk)) jk ? rk.push({
-         from: Qk.from,
-         insert: kk.doc.slice(Qk.from, Qk.to) + kk.lineBreak
-       }) : rk.push({
-         from: Qk.to,
- ... (55 more removed lines; see GitHub link above)
+       const IE = pE.pixel_size >> 3,
+         cE = pE.width * pE.height * IE;
+       let LE, ME, eE, AE, PE, oE, JE;
+       if (qE && (LE = mE.subarray(XE, XE += pE.colormap_length * (pE.colormap_size >> 3))), DE) {
+         let EE, uE, OE;
+         UE = new Uint8Array(cE);
+         let pE = 0;
+         const lE = new Uint8Array(IE);
+         for (; XE < cE && pE < cE;)
+           if (EE = mE[XE++], uE = 1 + (127 & EE), 128 & EE) {
+             for (OE = 0; OE < IE; ++OE) lE[OE] = mE[XE++];
+             for (OE = 0; OE < uE; ++OE) UE.set(lE, pE + OE * IE);
+             pE += IE * uE
+           } else {
+             for (uE *= IE, OE = 0; OE < uE; ++OE) UE[pE + OE] = mE[XE++];
+             pE += uE
```

#### 8. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L16164-L16168` → after: `L68-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L68-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L68-L81) · [Before (L16164-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L16164-L16168)

```diff
-         }));
-         return rk(jk.update(Yk, {
-           scrollIntoView: !0,
-           userEvent: "input"
-         })), !0
+       } else UE = mE.subarray(XE, XE + (qE ? pE.width * pE.height : cE));
+       switch ((48 & pE.flags) >> 4) {
+         default:
+         case 2:
+           ME = 0, AE = 1, JE = pE.width, eE = 0, PE = 1, oE = pE.height;
+           break;
+         case 0:
+           ME = 0, AE = 1, JE = pE.width, eE = pE.height - 1, PE = -1, oE = -1;
+           break;
+         case 3:
+           ME = pE.width - 1, AE = -1, JE = -1, eE = 0, PE = 1, oE = pE.height;
+           break;
+         case 1:
+           ME = pE.width - 1, AE = -1, JE = -1, eE = pE.height - 1, PE = -1, oE = -1
```

#### 9. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L16171-L16857` → after: `L87-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L87-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L87-L155) · [Before (L16171-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L16171-L16857)

```diff
- 
-     function NR(kk, Rk) {
-       let jk = -1;
-       return kk.changeByRange((rk => {
-         let Yk = [];
-         for (let wk = rk.from; wk <= rk.to;) {
-           let Qk = kk.doc.lineAt(wk);
-           Qk.number > jk && (rk.empty || rk.to > Qk.from) && (Rk(Qk, Yk, rk), jk = Qk.number), wk = Qk.to + 1
-         }
-         let Qk = kk.changes(Yk);
-         return {
-           changes: Yk,
-           range: wk.n.range(Qk.mapPos(rk.anchor, 1), Qk.mapPos(rk.head, 1))
-         }
-       }))
-     }
- ... (671 more removed lines; see GitHub link above)
+     const lE = {
+       GetTGAHeader: OE,
+       UploadContent: pE,
+       _getImageData8bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+         const qE = XE,
+           CE = mE,
+           IE = EE.width,
+           cE = EE.height;
+         let LE, ME, eE, AE = 0;
+         const PE = new Uint8Array(IE * cE * 4);
+         for (eE = uE; eE !== pE; eE += OE)
+           for (ME = lE; ME !== DE; ME += UE, AE++) LE = qE[AE], PE[4 * (ME + IE * eE) + 3] = 255, PE[4 * (ME + IE * eE) + 2] = CE[3 * LE + 0], PE[4 * (ME + IE * eE) + 1] = CE[3 * LE + 1], PE[4 * (ME + IE * eE) + 0] = CE[3 * LE + 2];
+         return PE
+       },
+       _getImageData16bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+         const qE = XE,
+ ... (53 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L16859` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L157) · [Before (L16859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L16859)

```diff
-     }
+     };
```

#### 11. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L16862-L16875` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L160) · [Before (L16862-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L16862-L16875)

```diff
-         this.interval = null, this.latches = new Set
-       }
-       add(kk) {
-         this.latches.add(kk), this.start()
-       }
-       remove(kk) {
-         this.latches.delete(kk), 0 === this.latches.size && this.stop()
-       }
-       start() {
-         null === this.interval && (this.interval = setInterval((() => {
-           this.latches.forEach((kk => {
-             kk.vA(), kk.isDone && this.remove(kk)
-           }))
-         }), 1))
+         this.supportCascades = !1
```

#### 12. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L16877-L16878` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L162-L163) · [Before (L16877-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L16877-L16878)

```diff
-       stop() {
-         null !== this.interval && (clearInterval(this.interval), this.interval = null)
+       loadCubeData() {
+         throw ".env not supported in Cube."
```

#### 13. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L16880-L16934` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L165-L168) · [Before (L16880-L16934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L16880-L16934)

```diff
-     }
-     var bj = null,
-       Bj = wk.e.define(),
-       Ij = [];
- 
-     function dj(kk) {
-       var {
-         value: Rk,
-         selection: jk,
-         onChange: rk,
-         onStatistics: Yk,
-         onCreateEditor: ck,
-         onUpdate: yk,
-         extensions: Uk = Ij,
-         autoFocus: Ak,
-         theme: Ck = "light",
- ... (39 more removed lines; see GitHub link above)
+       loadData(EE, mE, XE) {
+         const uE = new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength),
+           lE = OE(uE);
+         XE(lE.width, lE.height, mE.generateMipMaps, !1, (() => {
```

#### 14. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L16936-L17226` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/369.js#L170) · [Before (L16936-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/369.js#L16936-L17226)

```diff
-         }
-         Yk && Yk((kk => ({
-           line: kk.state.doc.lineAt(kk.state.selection.main.from),
-           lineCount: kk.state.doc.lines,
-           lineBreak: kk.state.lineBreak,
-           length: kk.state.doc.length,
-           readOnly: kk.state.readOnly,
-           tabSize: kk.state.tabSize,
-           selection: kk.state.selection,
-           selectionAsSingle: kk.state.selection.asSingle().main,
-           AC: kk.state.selection.AC,
-           selectionCode: kk.state.sliceDoc(kk.state.selection.main.from, kk.state.selection.main.to),
-           selections: kk.state.selection.AC.map((Rk => kk.state.sliceDoc(Rk.from, Rk.to))),
-           selectedText: kk.state.selection.AC.some((kk => !kk.empty))
-         }))(kk))
-       })), Nk = function(kk) {
- ... (275 more removed lines; see GitHub link above)
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L28` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L4-L7) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L4-L28)

```diff
-   55297: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => IR,
-       f: () => Zk,
-       ChangeSet: () => tk,
-       j: () => HR,
-       n: () => Vk,
-       p: () => XR,
-       s: () => Pk,
-       u: () => Hk,
-       v: () => QR,
-       A: () => VR,
-       y: () => sR,
-       B: () => JR,
-       F: () => SR,
-       H: () => Mk,
- ... (9 more removed lines; see GitHub link above)
+   54479: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       ReadExrDataAsync: () => Im,
+       _ExrTextureLoader: () => Cm
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L30-L31` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L9-L26) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L30-L31)

```diff
-     let rk = [],
-       Yk = [];
+     var uE = XE(42898),
+       OE = XE(43048),
+       pE = XE(43145);
+     const lE = 4,
+       UE = 4,
+       DE = 1,
+       qE = 2,
+       CE = 8,
+       IE = 65536,
+       cE = IE >> 3,
+       LE = 14,
+       ME = 65537,
+       eE = 1 << LE,
+       AE = eE - 1,
+       PE = 59,
+       oE = 63,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L33-L43` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L28-L33) · [Before (L33-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L33-L43)

```diff
-     function Qk(kk) {
-       if (kk < 768) return !1;
-       for (let Rk = 0, jk = rk.length;;) {
-         let Qk = Rk + jk >> 1;
-         if (kk < rk[Qk]) jk = Qk;
-         else {
-           if (!(kk >= Yk[Qk])) return !0;
-           Rk = Qk + 1
-         }
-         if (Rk == jk) return !1
-       }
+     function bE(EE, mE) {
+       const XE = new Uint8Array(EE);
+       let uE = 0;
+       for (; 0 != XE[mE.value + uE];) uE += 1;
+       const OE = (new TextDecoder).decode(XE.slice(mE.value, mE.value + uE));
+       return mE.value = mE.value + uE + 1, OE
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L55` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L37-L38) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L55)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? yk : Uk)(kk, Rk, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       const XE = EE.getInt32(mE.value, !0);
+       return mE.value += lE, XE
```

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L58-L76` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L41-L43) · [Before (L58-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L58-L76)

```diff
-     function yk(kk, Rk, jk) {
-       if (Rk == kk.length) return Rk;
-       Rk && Ck(kk.charCodeAt(Rk)) && Ek(kk.charCodeAt(Rk - 1)) && Rk--;
-       let rk = Ak(kk, Rk);
-       for (Rk += Gk(rk); Rk < kk.length;) {
-         let Yk = Ak(kk, Rk);
-         if (rk == Tk || Yk == Tk || jk && Qk(Yk)) Rk += Gk(Yk), rk = Yk;
-         else {
-           if (!wk(Yk)) break;
-           {
-             let jk = 0,
-               rk = Rk - 2;
-             for (; rk >= 0 && wk(Ak(kk, rk));) jk++, rk -= 2;
-             if (jk % 2 == 0) break;
-             Rk += 2
-           }
- ... (3 more removed lines; see GitHub link above)
+     function hE(EE, mE) {
+       const XE = EE.getUint32(mE.value, !0);
+       return mE.value += lE, XE
```

#### 6. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L79-L85` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L46-L48) · [Before (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L79-L85)

```diff
-     function Uk(kk, Rk, jk) {
-       for (; Rk > 0;) {
-         let rk = yk(kk, Rk - 2, jk);
-         if (rk < Rk) return rk;
-         Rk--
-       }
-       return 0
+     function jE(EE, mE) {
+       const XE = EE.getUint8(mE.value);
+       return mE.value += DE, XE
```

#### 7. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L89-L92` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L52-L53) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L89-L92)

```diff
-       let jk = kk.charCodeAt(Rk);
-       if (!Ek(jk) || Rk + 1 == kk.length) return jk;
-       let rk = kk.charCodeAt(Rk + 1);
-       return Ck(rk) ? rk - 56320 + (jk - 55296 << 10) + 65536 : jk
+       const XE = EE.getUint16(mE.value, !0);
+       return mE.value += qE, XE
```

#### 8. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L95-L96` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L56-L58) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L95-L96)

```diff
-     function Ck(kk) {
-       return kk >= 56320 && kk < 57344
+     function QE(EE, mE) {
+       const XE = EE[mE.value];
+       return mE.value += DE, XE
```

#### 9. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L99-L100` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L61-L63) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L99-L100)

```diff
-     function Ek(kk) {
-       return kk >= 55296 && kk < 56320
+     function SE(EE, mE) {
+       let XE;
+       return XE = "getBigInt64" in DataView.prototype ? Number(EE.getBigInt64(mE.value, !0)) : EE.getUint32(mE.value + 4, !0) + Number(EE.getUint32(mE.value, !0) << 32), mE.value += CE, XE
```

#### 10. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L103-L104` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L66-L68) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L103-L104)

```diff
-     function Gk(kk) {
-       return kk < 65536 ? 1 : 2
+     function iE(EE, mE) {
+       const XE = EE.getFloat32(mE.value, !0);
+       return mE.value += UE, XE
```

#### 11. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L106-L169` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L70-L72) · [Before (L106-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L106-L169)

```diff
-     class Lk {
-       lineAt(kk) {
-         if (kk < 0 || kk > this.length) throw new RangeError(`Invalid position ${kk} in document of length ${this.length}`);
-         return this.lineInner(kk, !1, 1, 0)
-       }
-       line(kk) {
-         if (kk < 1 || kk > this.lines) throw new RangeError(`Invalid line number ${kk} in ${this.lines}-line document`);
-         return this.lineInner(kk, !0, 1, 0)
-       }
-       replace(kk, Rk, jk) {
-         [kk, Rk] = nk(this, kk, Rk);
-         let rk = [];
-         return this.decompose(0, kk, rk, 2), jk.length && jk.decompose(0, jk.length, rk, 3), this.decompose(Rk, this.length, rk, 1), bk.from(rk, this.length - (Rk - kk) + jk.length)
-       }
-       append(kk) {
-         return this.replace(this.length, this.length, kk)
- ... (48 more removed lines; see GitHub link above)
+ 
+     function sE(EE, mE) {
+       return (0, pE.b)(zE(EE, mE))
```

#### 12. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L171-L236` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L74-L76) · [Before (L171-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L171-L236)

```diff
-     class Dk extends Lk {
-       constructor(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(kk) {
-           let Rk = -1;
-           for (let jk of kk) Rk += jk.length + 1;
-           return Rk
-         }(kk);
-         super(), this.text = kk, this.length = Rk
-       }
-       get lines() {
-         return this.text.length
-       }
-       get children() {
-         return null
-       }
-       lineInner(kk, Rk, jk, rk) {
- ... (50 more removed lines; see GitHub link above)
+ 
+     function RE(EE, mE) {
+       return (0, pE.f)((0, OE.c)(iE(EE, mE), -pE.d, pE.d))
```

#### 13. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L238-L275` → after: `L78-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L78-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L78-L105) · [Before (L238-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L238-L275)

```diff
-     class bk extends Lk {
-       constructor(kk, Rk) {
-         super(), this.children = kk, this.length = Rk, this.lines = 0;
-         for (let jk of kk) this.lines += jk.lines
-       }
-       lineInner(kk, Rk, jk, rk) {
-         for (let Yk = 0;; Yk++) {
-           let Qk = this.children[Yk],
-             wk = rk + Qk.length,
-             Tk = jk + Qk.lines - 1;
-           if ((Rk ? Tk : wk) >= kk) return Qk.lineInner(kk, Rk, jk, rk);
-           rk = wk + 1, jk = Tk + 1
-         }
-       }
-       decompose(kk, Rk, jk, rk) {
-         for (let Yk = 0, Qk = 0; Qk <= Rk && Yk < this.children.length; Yk++) {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function BE(EE, mE, XE, uE) {
+       switch (XE) {
+         case "string":
+         case "stringvector":
+         case "iccProfile":
+           return function(EE, mE, XE) {
+             const uE = (new TextDecoder).decode(new Uint8Array(EE).slice(mE.value, mE.value + XE));
+             return mE.value = mE.value + XE, uE
+           }(EE.buffer, mE, uE);
+         case "chlist":
+           return function(EE, mE, XE) {
+             const uE = mE.value,
+               OE = [];
+             for (; mE.value < uE + XE - 1;) {
+               const XE = bE(EE.buffer, mE),
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L277-L306` → after: `L107-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L107-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L107-L163) · [Before (L277-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L277-L306)

```diff
-             Yk = wk + 1
-           }
-         return super.replace(kk, Rk, jk)
-       }
-       sliceString(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
-           jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
-         [kk, Rk] = nk(this, kk, Rk);
-         let rk = "";
-         for (let Yk = 0, Qk = 0; Yk < this.children.length && Qk <= Rk; Yk++) {
-           let wk = this.children[Yk],
-             Tk = Qk + wk.length;
-           Qk > kk && Yk && (rk += jk), kk < Tk && Rk > Qk && (rk += wk.sliceString(kk - Qk, Rk - Qk, jk)), Qk = Tk + 1
-         }
-         return rk
-       }
- ... (14 more removed lines; see GitHub link above)
+             return mE.value += 1, OE
+           }(EE, mE, uE);
+         case "chromaticities":
+           return function(EE, mE) {
+             return {
+               redX: iE(EE, mE),
+               redY: iE(EE, mE),
+               greenX: iE(EE, mE),
+               greenY: iE(EE, mE),
+               blueX: iE(EE, mE),
+               blueY: iE(EE, mE),
+               whiteX: iE(EE, mE),
+               whiteY: iE(EE, mE)
+             }
+           }(EE, mE);
+         case "compression":
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L308-L330` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L165) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L308-L330)

```diff
-       static from(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.reduce(((kk, Rk) => kk + Rk.length + 1), -1),
-           jk = 0;
-         for (let Ck of kk) jk += Ck.lines;
-         if (jk < 32) {
-           let jk = [];
-           for (let Rk of kk) Rk.flatten(jk);
-           return new Dk(jk, Rk)
-         }
-         let rk = Math.max(32, jk >> 5),
-           Yk = rk << 1,
-           Qk = rk >> 1,
-           wk = [],
-           Tk = 0,
-           ck = -1,
-           yk = [];
- ... (7 more removed lines; see GitHub link above)
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L332-L336` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L167-L170) · [Before (L332-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L332-L336)

```diff
-         function Ak() {
-           0 != Tk && (wk.push(1 == yk.length ? yk[0] : bk.from(yk, ck)), ck = -1, Tk = yk.length = 0)
-         }
-         for (let Ck of kk) Uk(Ck);
-         return Ak(), 1 == wk.length ? wk[0] : new bk(wk, Rk)
+     function fE(EE) {
+       for (let mE = 1; mE < EE.length; mE++) {
+         const XE = EE[mE - 1] + EE[mE] - 128;
+         EE[mE] = XE
```

#### 17. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L341-L349` → after: `L175-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L175-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L175-L186) · [Before (L341-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L341-L349)

```diff
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let Yk = 0, Qk = 0, wk = !0; Qk < kk.length && Yk <= rk; Qk++) {
-         let Tk = kk[Qk],
-           ck = Yk + Tk.length;
-         ck >= jk && (ck > rk && (Tk = Tk.slice(0, rk - Yk)), Yk < jk && (Tk = Tk.slice(jk - Yk)), wk ? (Rk[Rk.length - 1] += Tk, wk = !1) : Rk.push(Tk)), Yk = ck + 1
-       }
-       return Rk
-     }
+       let XE = 0,
+         uE = Math.floor((EE.length + 1) / 2),
+         OE = 0;
+       const pE = EE.length - 1;
+       for (; !(OE > pE) && (mE[OE++] = EE[XE++], !(OE > pE));) mE[OE++] = EE[uE++]
+     }! function(EE) {
+       EE[EE.NO_COMPRESSION = 0] = "NO_COMPRESSION", EE[EE.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", EE[EE.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", EE[EE.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", EE[EE.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", EE[EE.PXR24_COMPRESSION = 5] = "PX … [truncated]
+     }(TE || (TE = {})),
+     function(EE) {
+       EE[EE.INCREASING_Y = 0] = "INCREASING_Y", EE[EE.DECREASING_Y = 1] = "DECREASING_Y"
+     }(yE || (yE = {}));
+     const gE = 20000630;
```

#### 18. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L351-L381` → after: `L188-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L188-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L188-L207) · [Before (L351-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L351-L381)

```diff
-     function Ik(kk, Rk, jk) {
-       return Bk(kk, [""], Rk, jk)
-     }
-     Lk.empty = new Dk([""], 0);
-     class dk {
-       constructor(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = Rk, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [kk], this.offsets = [Rk > 0 ? 1 : (kk instanceof Dk ? kk.text.length : kk.children.length) << 1]
-       }
-       nextInner(kk, Rk) {
-         for (this.done = this.lineBreak = !1;;) {
-           let jk = this.nodes.length - 1,
-             rk = this.nodes[jk],
-             Yk = this.offsets[jk],
-             Qk = Yk >> 1,
-             wk = rk instanceof Dk ? rk.text.length : rk.children.length;
- ... (15 more removed lines; see GitHub link above)
+     function WE(EE, mE) {
+       if (EE.getUint32(0, !0) != gE) throw new Error("Incorrect OpenEXR format");
+       const XE = EE.getUint8(4),
+         OE = EE.getUint8(5),
+         pE = {
+           singleTile: !!(2 & OE),
+           longName: !!(4 & OE),
+           deepFormat: !!(8 & OE),
+           multiPart: !!(16 & OE)
+         };
+       mE.value = 8;
+       const lE = {};
+       let UE = !0;
+       for (; UE;) {
+         const XE = bE(EE.buffer, mE);
+         if (XE) {
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L383-L385` → after: `L209-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L209-L213) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L383-L385)

```diff
-       next() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return kk < 0 && (this.nextInner(-kk, -this.dir), kk = this.value.length), this.nextInner(kk, this.dir)
+       if (0 != (-5 & OE)) throw new Error("Unsupported file format");
+       return {
+         version: XE,
+         spec: pE,
+         ...lE
```

#### 20. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L388-L407` → after: `L216-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L216-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L216-L224) · [Before (L388-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L388-L407)

```diff
-     class lk {
-       constructor(kk, Rk, jk) {
-         this.value = "", this.done = !1, this.cursor = new dk(kk, Rk > jk ? -1 : 1), this.pos = Rk > jk ? kk.length : 0, this.from = Math.min(Rk, jk), this.to = Math.max(Rk, jk)
-       }
-       nextInner(kk, Rk) {
-         if (Rk < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         kk += Math.max(0, Rk < 0 ? this.pos - this.to : this.from - this.pos);
-         let jk = Rk < 0 ? this.pos - this.from : this.to - this.pos;
-         kk > jk && (kk = jk), jk -= kk;
-         let {
-           value: rk
-         } = this.cursor.next(kk);
-         return this.pos += (rk.length + kk) * Rk, this.value = rk.length <= jk ? rk : Rk < 0 ? rk.slice(rk.length - jk) : rk.slice(0, jk), this.done = !this.value, this
-       }
-       next() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
- ... (4 more removed lines; see GitHub link above)
+     const xE = 32768,
+       NE = 65535;
+ 
+     function FE(EE, mE, XE, uE, OE) {
+       for (; XE < EE;) mE = mE << 8 | QE(uE, OE), XE += 8;
+       return {
+         l: mE >> (XE -= EE) & (1 << EE) - 1,
+         c: mE,
+         lc: XE
```

#### 21. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L410-L424` → after: `L227-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L227-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L227-L231) · [Before (L410-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L410-L424)

```diff
-     class Sk {
-       constructor(kk) {
-         this.inner = kk, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: Rk,
-             lineBreak: jk,
-             value: rk
-           } = this.inner.next(kk);
-         return Rk && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Rk ? (this.done = !0, this.value = "") : jk ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = rk, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
+ 
+     function wE(EE, mE, XE, uE) {
+       return {
+         c: EE = EE << 8 | QE(XE, uE),
+         lc: mE += 8
```

#### 22. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L427-L434` → after: `L234-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L234-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L234-L247) · [Before (L427-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L427-L434)

```diff
-     "undefined" != typeof Symbol && (Lk.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, dk.prototype[Symbol.iterator] = lk.prototype[Symbol.iterator] = Sk.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class qk {
-       constructor(kk, Rk, jk, rk) {
-         this.from = kk, this.to = Rk, this.number = jk, this.text = rk
+ 
+     function GE(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       if (EE == mE) {
+         if (uE < 8) {
+           const EE = wE(XE, uE, OE, pE);
+           XE = EE.c, uE = EE.lc
+         }
+         let EE = XE >> (uE -= 8);
+         if (EE = new Uint8Array([EE])[0], UE.value + EE > DE) return null;
+         const mE = lE[UE.value - 1];
+         for (; EE-- > 0;) lE[UE.value++] = mE
+       } else {
+         if (!(UE.value < DE)) return null;
+         lE[UE.value++] = EE
```

#### 23. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L436-L437` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L249-L251) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L436-L437)

```diff
-       get length() {
-         return this.to - this.from
+       return {
+         c: XE,
+         lc: uE
```

#### 24. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L441-L456` → after: `L256-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L256-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L256-L289) · [Before (L441-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L441-L456)

```diff
-     function nk(kk, Rk, jk) {
-       return [Rk = Math.max(0, Math.min(kk.length, Rk)), Math.max(Rk, Math.min(kk.length, jk))]
-     }
- 
-     function Kk(kk, Rk) {
-       return ck(kk, Rk, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
- 
-     function ak(kk, Rk) {
-       let jk = kk.charCodeAt(Rk);
-       if (!((rk = jk) >= 55296 && rk < 56320) || Rk + 1 == kk.length) return jk;
-       var rk;
-       let Yk = kk.charCodeAt(Rk + 1);
-       return function(kk) {
-         return kk >= 56320 && kk < 57344
-       }(Yk) ? Yk - 56320 + (jk - 55296 << 10) + 65536 : jk
+     function nE(EE, mE, XE, uE, OE, pE) {
+       const lE = mE;
+       let UE = 0,
+         DE = 0;
+       for (; uE <= OE; uE++) {
+         if (lE.value - mE.value > XE) return;
+         let qE = FE(6, UE, DE, EE, lE);
+         const CE = qE.l;
+         if (UE = qE.c, DE = qE.lc, pE[uE] = CE, CE == oE) {
+           if (lE.value - mE.value > XE) throw new Error("Error in HufUnpackEncTable");
+           qE = FE(8, UE, DE, EE, lE);
+           let CE = qE.l + JE;
+           if (UE = qE.c, DE = qE.lc, uE + CE > OE + 1) throw new Error("Error in HufUnpackEncTable");
+           for (; CE--;) pE[uE++] = 0;
+           uE--
+         } else if (CE >= PE) {
+ ... (18 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L460` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L293) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L460)

```diff
-       return kk <= 65535 ? String.fromCharCode(kk) : (kk -= 65536, String.fromCharCode(55296 + (kk >> 10), 56320 + (1023 & kk)))
+       return 63 & EE
```

#### 26. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L464` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L297) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L464)

```diff
-       return kk < 65536 ? 1 : 2
+       return EE >> 6
```

#### 27. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L466-L505` → after: `L299-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L299-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L299-L334) · [Before (L466-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L466-L505)

```diff
-     const Fk = /\r\n?|\n/;
-     var Hk = function(kk) {
-       return kk[kk.Simple = 0] = "Simple", kk[kk.TrackDel = 1] = "TrackDel", kk[kk.TrackBefore = 2] = "TrackBefore", kk[kk.TrackAfter = 3] = "TrackAfter", kk
-     }(Hk || (Hk = {}));
-     class Zk {
-       constructor(kk) {
-         this.sections = kk
-       }
-       get length() {
-         let kk = 0;
-         for (let Rk = 0; Rk < this.sections.length; Rk += 2) kk += this.sections[Rk];
-         return kk
-       }
-       get newLength() {
-         let kk = 0;
-         for (let Rk = 0; Rk < this.sections.length; Rk += 2) {
- ... (24 more removed lines; see GitHub link above)
+ 
+     function kE(EE, mE, XE, uE, OE, pE) {
+       const lE = XE.value,
+         UE = hE(mE, XE),
+         DE = hE(mE, XE);
+       XE.value += 4;
+       const qE = hE(mE, XE);
+       if (XE.value += 4, UE < 0 || UE >= ME || DE < 0 || DE >= ME) throw new Error("Wrong HUF_ENCSIZE");
+       const CE = new Array(ME),
+         IE = new Array(eE);
+       ! function(EE) {
+         for (let mE = 0; mE < eE; mE++) EE[mE] = {}, EE[mE].len = 0, EE[mE].lit = 0, EE[mE].p = null
+       }(IE);
+       if (nE(EE, XE, uE - (XE.value - lE), UE, DE, CE), qE > 8 * (uE - (XE.value - lE))) throw new Error("Wrong hufUncompress");
+       ! function(EE, mE, XE, uE) {
+         for (; mE <= XE; mE++) {
+ ... (20 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L507-L519` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L336-L338) · [Before (L507-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L507-L519)

```diff
-         return new Zk(kk)
-       }
-       composeDesc(kk) {
-         return this.empty ? kk : kk.empty ? this : vk(this, kk)
-       }
-       mapDesc(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return kk.empty ? this : Nk(this, kk, Rk)
-       }
-       mapPos(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
-           jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hk.Simple,
-           rk = 0,
+       }(CE, UE, DE, IE),
+       function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+         let qE = 0,
```

#### 29. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L521-L531` → after: `L340-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L340-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L340-L364) · [Before (L521-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L521-L531)

```diff
-         for (let Qk = 0; Qk < this.sections.length;) {
-           let wk = this.sections[Qk++],
-             Tk = this.sections[Qk++],
-             ck = rk + wk;
-           if (Tk < 0) {
-             if (ck > kk) return Yk + (kk - rk);
-             Yk += wk
-           } else {
-             if (jk != Hk.Simple && ck >= kk && (jk == Hk.TrackDel && rk < kk && ck > kk || jk == Hk.TrackBefore && rk < kk || jk == Hk.TrackAfter && ck > kk)) return null;
-             if (ck > kk || ck == kk && Rk < 0 && !wk) return kk == rk || Rk < 0 ? Yk : Yk + Tk;
-             Yk += Tk
+         const IE = lE,
+           cE = Math.trunc(uE.value + (OE + 7) / 8);
+         for (; uE.value < cE;) {
+           let OE = wE(qE, CE, XE, uE);
+           for (qE = OE.c, CE = OE.lc; CE >= LE;) {
+             const lE = mE[qE >> CE - LE & AE];
+             if (lE.len) {
+               CE -= lE.len;
+               const EE = GE(lE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
+               EE && (qE = EE.c, CE = EE.lc)
+             } else {
+               if (!lE.p) throw new Error("hufDecode issues");
+               let mE;
+               for (mE = 0; mE < lE.lit; mE++) {
+                 const LE = VE(EE[lE.p[mE]]);
+                 for (; CE < LE && uE.value < cE;) OE = wE(qE, CE, XE, uE), qE = OE.c, CE = OE.lc;
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L554-L588` → after: `L367-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L367-L374) · [Before (L554-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L554-L588)

```diff
-         return kk
-       }
-       toJSON() {
-         return this.sections
-       }
-       static fromJSON(kk) {
-         if (!Array.isArray(kk) || kk.length % 2 || kk.some((kk => "number" != typeof kk))) throw new RangeError("Invalid JSON representation of ChangeDesc");
-         return new Zk(kk)
-       }
-       static create(kk) {
-         return new Zk(kk)
-       }
-     }
-     class tk extends Zk {
-       constructor(kk, Rk) {
-         super(kk), this.inserted = Rk
- ... (19 more removed lines; see GitHub link above)
+         const ME = 8 - OE & 7;
+         for (qE >>= ME, CE -= ME; CE > 0;) {
+           const EE = mE[qE << LE - CE & AE];
+           if (!EE.len) throw new Error("HufDecode issues");
+           {
+             CE -= EE.len;
+             const mE = GE(EE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
+             mE && (qE = mE.c, CE = mE.lc)
```

#### 31. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L592-L602` → after: `L377-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L377-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L377-L397) · [Before (L592-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L592-L602)

```diff
-         return new tk(Rk, jk)
-       }
-       compose(kk) {
-         return this.empty ? kk : kk.empty ? this : vk(this, kk, !0)
-       }
-       map(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return kk.empty ? this : Nk(this, kk, Rk, !0)
-       }
-       iterChanges(kk) {
-         Jk(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       }(CE, IE, EE, XE, qE, DE, pE, OE, {
+         value: 0
+       })
+     }
+ 
+     function rE(EE) {
+       return 65535 & EE
+     }
+ 
+     function ZE(EE) {
+       const mE = rE(EE);
+       return mE > 32767 ? mE - 65536 : mE
+     }
+ 
+     function dE(EE, mE) {
+       const XE = ZE(EE),
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L604-L605` → after: `L399-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L399-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L399-L407) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L604-L605)

```diff
-       get desc() {
-         return Zk.create(this.sections)
+     }
+ 
+     function aE(EE, mE) {
+       const XE = rE(EE),
+         uE = rE(mE),
+         OE = XE - (uE >> 1) & NE;
+       return {
+         a: uE + OE - xE & NE,
+         b: OE
```

#### 33. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L607-L619` → after: `L409-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L409-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L409-L437) · [Before (L607-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L607-L619)

```diff
-       filter(kk) {
-         let Rk = [],
-           jk = [],
-           rk = [],
-           Yk = new fk(this);
-         kk: for (let Qk = 0, wk = 0;;) {
-           let Tk = Qk == kk.length ? 1e9 : kk[Qk++];
-           for (; wk < Tk || wk == Tk && 0 == Yk.len;) {
-             if (Yk.done) break kk;
-             let kk = Math.min(Yk.len, Tk - wk);
-             Xk(rk, kk, -1);
-             let Qk = -1 == Yk.ins ? -1 : 0 == Yk.off ? Yk.ins : 0;
-             Xk(Rk, kk, Qk), Qk > 0 && xk(jk, Rk, Yk.text), Yk.forward(kk), wk += kk
+     }
+ 
+     function tE(EE, mE, XE, uE, OE, pE, lE) {
+       const UE = lE < 16384,
+         DE = XE > OE ? OE : XE;
+       let qE, CE, IE = 1;
+       for (; IE <= DE;) IE <<= 1;
+       for (IE >>= 1, qE = IE, IE >>= 1; IE >= 1;) {
+         CE = 0;
+         const lE = CE + pE * (OE - qE),
+           DE = pE * IE,
+           cE = pE * qE,
+           LE = uE * IE,
+           ME = uE * qE;
+         let eE, AE, PE, oE;
+         for (; CE <= lE; CE += cE) {
+ ... (13 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L621-L625` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L439-L442) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L621-L625)

```diff
-           let ck = kk[Qk++];
-           for (; wk < ck;) {
-             if (Yk.done) break kk;
-             let kk = Math.min(Yk.len, ck - wk);
-             Xk(Rk, kk, -1), Xk(rk, kk, -1 == Yk.ins ? -1 : 0 == Yk.off ? Yk.ins : 0), Yk.forward(kk), wk += kk
+           if (XE & IE) {
+             const XE = OE + DE;
+             let uE;
+             uE = UE ? dE(EE[OE + mE], EE[XE + mE]) : aE(EE[OE + mE], EE[XE + mE]), eE = uE.a, EE[XE + mE] = uE.b, EE[OE + mE] = eE
```

#### 35. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L628-L690` → after: `L445-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L445-L451) · [Before (L628-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L628-L690)

```diff
-         return {
-           changes: new tk(Rk, jk),
-           filtered: Zk.create(rk)
-         }
-       }
-       toJSON() {
-         let kk = [];
-         for (let Rk = 0; Rk < this.sections.length; Rk += 2) {
-           let jk = this.sections[Rk],
-             rk = this.sections[Rk + 1];
-           rk < 0 ? kk.push(jk) : 0 == rk ? kk.push([jk]) : kk.push([jk].concat(this.inserted[Rk >> 1].toJSON()))
-         }
-         return kk
-       }
-       static of (kk, Rk, jk) {
-         let rk = [],
- ... (47 more removed lines; see GitHub link above)
+         if (OE & IE) {
+           let OE = CE;
+           const pE = CE + uE * (XE - qE);
+           for (; OE <= pE; OE += ME) {
+             const XE = OE + LE;
+             let uE;
+             uE = UE ? dE(EE[OE + mE], EE[XE + mE]) : aE(EE[OE + mE], EE[XE + mE]), eE = uE.a, EE[XE + mE] = uE.b, EE[OE + mE] = eE
```

#### 36. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L693-L696` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L454) · [Before (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L693-L696)

```diff
-         return new tk(Rk, jk)
-       }
-       static createSet(kk, Rk) {
-         return new tk(kk, Rk)
+         qE = IE, IE >>= 1
```

#### 37. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L700-L704` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L459-L460) · [Before (L700-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L700-L704)

```diff
-     function Xk(kk, Rk, jk) {
-       let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == Rk && jk <= 0) return;
-       let Yk = kk.length - 2;
-       Yk >= 0 && jk <= 0 && jk == kk[Yk + 1] ? kk[Yk] += Rk : Yk >= 0 && 0 == Rk && 0 == kk[Yk] ? kk[Yk + 1] += jk : rk ? (kk[Yk] += Rk, kk[Yk + 1] += jk) : kk.push(Rk, jk)
+     function Em(EE) {
+       return new DataView(EE.array.buffer, EE.offset.value, EE.size)
```

#### 38. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L707-L714` → after: `L463-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L463-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L463-L486) · [Before (L707-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L707-L714)

```diff
-     function xk(kk, Rk, jk) {
-       if (0 == jk.length) return;
-       let rk = Rk.length - 2 >> 1;
-       if (rk < kk.length) kk[kk.length - 1] = kk[kk.length - 1].append(jk);
-       else {
-         for (; kk.length < rk;) kk.push(Lk.empty);
-         kk.push(jk)
-       }
+     function mm(EE) {
+       const mE = EE.viewer.buffer.slice(EE.offset.value, EE.offset.value + EE.size),
+         XE = new Uint8Array(function(EE) {
+           let mE = EE.byteLength;
+           const XE = [];
+           let uE = 0;
+           const OE = new DataView(EE);
+           for (; mE > 0;) {
+             const EE = OE.getInt8(uE++);
+             if (EE < 0) {
+               const pE = -EE;
+               mE -= pE + 1;
+               for (let EE = 0; EE < pE; EE++) XE.push(OE.getUint8(uE++))
+             } else {
+               const pE = EE;
+               mE -= 2;
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L717-L730` → after: `L489-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L489-L493) · [Before (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L717-L730)

```diff
-     function Jk(kk, Rk, jk) {
-       let rk = kk.inserted;
-       for (let Yk = 0, Qk = 0, wk = 0; wk < kk.sections.length;) {
-         let Tk = kk.sections[wk++],
-           ck = kk.sections[wk++];
-         if (ck < 0) Yk += Tk, Qk += Tk;
-         else {
-           let yk = Yk,
-             Uk = Qk,
-             Ak = Lk.empty;
-           for (; yk += Tk, Uk += ck, ck && rk && (Ak = Ak.append(rk[wk - 2 >> 1])), !(jk || wk == kk.sections.length || kk.sections[wk + 1] < 0);) Tk = kk.sections[wk++], ck = kk.sections[wk++];
-           Rk(Yk, yk, Qk, Uk, Ak), Yk = yk, Qk = Uk
-         }
-       }
+     function Xm(EE) {
+       const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
+         XE = fflate.unzlibSync(mE),
+         uE = new Uint8Array(XE.length);
+       return fE(XE), KE(XE, uE), new DataView(uE.buffer)
```

#### 40. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L733-L737` → after: `L496-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L496-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L496-L501) · [Before (L733-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L733-L737)

```diff
-     function Nk(kk, Rk, jk) {
-       let rk = [],
-         Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         Qk = new fk(kk),
-         wk = new fk(Rk),
+     function um(EE) {
+       const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
+         XE = fflate.unzlibSync(mE),
+         uE = EE.lines * EE.channels * EE.width,
+         OE = 1 == EE.type ? new Uint16Array(uE) : new Uint32Array(uE);
+       let pE = 0,
```

#### 41. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L739-L767` → after: `L503-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L503-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L503-L517) · [Before (L739-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L739-L767)

```diff
-       for (let ck = -1;;) {
-         if (++Tk > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (Qk.done && wk.len || wk.done && Qk.len) throw new Error("Mismatched change set lengths");
-         if (-1 == Qk.ins && -1 == wk.ins) {
-           let kk = Math.min(Qk.len, wk.len);
-           Xk(rk, kk, -1), Qk.forward(kk), wk.forward(kk)
-         } else if (wk.ins >= 0 && (Qk.ins < 0 || ck == Qk.i || 0 == Qk.off && (wk.len < Qk.len || wk.len == Qk.len && !jk))) {
-           let kk = wk.len;
-           for (Xk(rk, wk.ins, -1); kk;) {
-             if (++Tk > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
-             let Rk = Math.min(Qk.len, kk);
-             Qk.ins >= 0 && ck < Qk.i && Qk.len <= Rk && (Xk(rk, 0, Qk.ins), Yk && xk(Yk, rk, Qk.text), ck = Qk.i), Qk.forward(Rk), kk -= Rk
-           }
-           wk.next()
-         } else {
-           if (!(Qk.ins >= 0)) {
- ... (13 more removed lines; see GitHub link above)
+       const UE = new Array(4);
+       for (let DE = 0; DE < EE.lines; DE++)
+         for (let mE = 0; mE < EE.channels; mE++) {
+           let mE = 0;
+           switch (EE.type) {
+             case 1:
+               UE[0] = pE, UE[1] = UE[0] + EE.width, pE = UE[1] + EE.width;
+               for (let uE = 0; uE < EE.width; ++uE) {
+                 mE += XE[UE[0]++] << 8 | XE[UE[1]++], OE[lE] = mE, lE++
+               }
+               break;
+             case 2:
+               UE[0] = pE, UE[1] = UE[0] + EE.width, UE[2] = UE[1] + EE.width, pE = UE[2] + EE.width;
+               for (let uE = 0; uE < EE.width; ++uE) {
+                 mE += XE[UE[0]++] << 24 | XE[UE[1]++] << 16 | XE[UE[2]++] << 8, OE[lE] = mE, lE++
```

#### 42. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L773` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L521) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L773)

```diff
-       }
+       return new DataView(OE.buffer)
```

#### 43. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L776-L832` → after: `L524-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L524-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L524-L628) · [Before (L776-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L776-L832)

```diff
-     function vk(kk, Rk) {
-       let jk = [],
-         rk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         Yk = new fk(kk),
-         Qk = new fk(Rk),
-         wk = 0;
-       for (let Tk = !1;;) {
-         if (++wk > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (Yk.done && Qk.done) return rk ? tk.createSet(jk, rk) : Zk.create(jk);
-         if (0 == Yk.ins) Xk(jk, Yk.len, 0, Tk), Yk.next();
-         else if (0 != Qk.len || Qk.done) {
-           if (Yk.done || Qk.done) throw new Error("Mismatched change set lengths");
-           {
-             let kk = Math.min(Yk.len2, Qk.len),
-               Rk = jk.length;
-             if (-1 == Yk.ins) {
- ... (41 more removed lines; see GitHub link above)
+     function Om(EE) {
+       const mE = EE.viewer,
+         XE = {
+           value: EE.offset.value
+         },
+         uE = new Uint16Array(EE.width * EE.scanlineBlockSize * (EE.channels * EE.type)),
+         OE = new Uint8Array(cE);
+       let pE = 0;
+       const lE = new Array(EE.channels);
+       for (let qE = 0; qE < EE.channels; qE++) lE[qE] = {}, lE[qE].start = pE, lE[qE].end = lE[qE].start, lE[qE].nx = EE.width, lE[qE].ny = EE.lines, lE[qE].size = EE.type, pE += lE[qE].nx * lE[qE].ny * lE[qE].size;
+       const UE = zE(mE, XE),
+         DE = zE(mE, XE);
+       if (DE >= cE) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
+       if (UE <= DE)
+         for (let qE = 0; qE < DE - UE + 1; qE++) OE[qE + UE] = jE(mE, XE);
+       const CE = new Uint16Array(IE),
+ ... (89 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L835-L877` → after: `L689-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L689-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L689-L716) · [Before (L835-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L835-L877)

```diff
-     class ik {
-       constructor(kk, Rk, jk) {
-         this.from = kk, this.to = Rk, this.flags = jk
-       }
-       get anchor() {
-         return 32 & this.flags ? this.to : this.from
-       }
-       get head() {
-         return 32 & this.flags ? this.from : this.to
-       }
-       get empty() {
-         return this.from == this.to
-       }
-       get assoc() {
-         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
-       }
- ... (27 more removed lines; see GitHub link above)
+ 
+     function qm(EE, mE, XE, uE) {
+       const OE = {
+         value: 0
+       };
+       for (let pE = 0; pE < EE.height / EE.scanlineBlockSize; pE++) {
+         const lE = HE(XE, uE) - mE.dataWindow.yMin;
+         EE.size = hE(XE, uE), EE.lines = lE + EE.scanlineBlockSize > EE.height ? EE.height - lE : EE.scanlineBlockSize;
+         const UE = EE.size < EE.lines * EE.bytesPerLine && EE.uncompress ? EE.uncompress(EE) : Em(EE);
+         uE.value += EE.size;
+         for (let XE = 0; XE < EE.scanlineBlockSize; XE++) {
+           const uE = pE * EE.scanlineBlockSize,
+             lE = XE + EE.scanOrder(uE);
+           if (lE >= EE.height) continue;
+           const DE = XE * EE.bytesPerLine,
+             qE = (EE.height - 1 - lE) * EE.outLineWidth;
+ ... (12 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L889-L904` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L722-L723) · [Before (L889-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L889-L904)

```diff
-       constructor(kk, Rk) {
-         this.AC = kk, this.mainIndex = Rk
-       }
-       map(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return kk.empty ? this : Vk.create(this.AC.map((jk => jk.map(kk, Rk))), this.mainIndex)
-       }
-       eq(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.AC.length != kk.AC.length || this.mainIndex != kk.mainIndex) return !1;
-         for (let jk = 0; jk < this.AC.length; jk++)
-           if (!this.AC[jk].eq(kk.AC[jk], Rk)) return !1;
-         return !0
-       }
-       get main() {
-         return this.AC[this.mainIndex]
+       constructor() {
+         this.supportCascades = !1
```

#### 46. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L906-L907` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L725-L726) · [Before (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L906-L907)

```diff
-       asSingle() {
-         return 1 == this.AC.length ? this : new Vk([this.main], 0)
+       loadCubeData(EE, mE, XE, uE, OE) {
+         throw ".exr not supported in Cube."
```

#### 47. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L909-L911` → after: `L728-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L728-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L728-L744) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L909-L911)

```diff
-       addRange(kk) {
-         let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return Vk.create([kk].concat(this.AC), Rk ? 0 : this.mainIndex + 1)
+       loadData(EE, mE, XE) {
+         const OE = new DataView(EE.buffer),
+           pE = {
+             value: 0
+           },
+           lE = WE(OE, pE);
+         Dm(lE, OE, pE, Um.DefaultOutputType).then((EE => {
+           qm(EE, lE, OE, pE);
+           const uE = lE.dataWindow.xMax - lE.dataWindow.xMin + 1,
+             UE = lE.dataWindow.yMax - lE.dataWindow.yMin + 1;
+           XE(uE, UE, mE.generateMipMaps, !1, (() => {
+             const XE = mE.LJ();
+             mE.format = lE.format, mE.type = EE.textureType, mE.invertY = !1, mE._gammaSpace = !lE.linearSpace, EE.byteArray && XE._uploadDataToTextureDirectly(mE, EE.byteArray, 0, 0, void 0, !0)
+           }))
+         })).catch((EE => {
+           uE.d.Error("Failed to load EXR texture: ", EE)
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L913-L1067` → after: `L746-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L746-L765) · [Before (L913-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L913-L1067)

```diff
-       replaceRange(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
-           jk = this.AC.slice();
-         return jk[Rk] = kk, Vk.create(jk, this.mainIndex)
-       }
-       toJSON() {
-         return {
-           AC: this.AC.map((kk => kk.toJSON())),
-           main: this.mainIndex
-         }
-       }
-       static fromJSON(kk) {
-         if (!kk || !Array.isArray(kk.AC) || "number" != typeof kk.main || kk.main >= kk.AC.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new Vk(kk.AC.map((kk => ik.fromJSON(kk))), kk.main)
-       }
-       static single(kk) {
- ... (139 more removed lines; see GitHub link above)
+     }
+     async function Im(EE) {
+       const mE = new DataView(EE),
+         XE = {
+           value: 0
+         },
+         OE = WE(mE, XE);
+       try {
+         const EE = await Dm(OE, mE, XE, pm.Float);
+         return qm(EE, OE, mE, XE), EE.byteArray ? {
+           width: OE.dataWindow.xMax - OE.dataWindow.xMin + 1,
+           height: OE.dataWindow.yMax - OE.dataWindow.yMin + 1,
+           data: new Float32Array(EE.byteArray)
+         } : (uE.d.Error("Failed to decode EXR data: No byte array available."), {
+           width: 0,
+           height: 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L1070-L2143` → after: `L768-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L768-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/370.js#L768-L770) · [Before (L1070-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/370.js#L1070-L2143)

```diff
-         create(kk) {
-           for (let Rk of rk) UR(kk, Rk);
-           return kk.values[wk] = Tk(kk), 1
-         },
-         update(kk, jk) {
-           if (!ek(kk, Qk)) return 0;
-           let rk = Tk(kk);
-           return Rk.compare(rk, kk.values[wk]) ? 0 : (kk.values[wk] = rk, 1)
-         },
-         reconfigure(kk, Yk) {
-           let Qk = ek(kk, rk),
-             ck = Yk.config.facets[Rk.id],
-             yk = Yk.facet(Rk);
-           if (ck && !Qk && mk(jk, ck)) return kk.values[wk] = yk, 0;
-           let Uk = Tk(kk);
-           return Rk.compare(Uk, yk) ? (kk.values[wk] = yk, 0) : (kk.values[wk] = Uk, 1)
- ... (1058 more removed lines; see GitHub link above)
+         width: 0,
+         height: 0,
+         data: null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/371.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/371.js#L4)

```diff
-   55375: (kk, Rk, jk) => {
+   54559: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L6410` → after: `L8-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L8-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/371.js#L8-L94) · [Before (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/371.js#L8-L6410)

```diff
-     const rk = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (6387 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "bakedVertexAnimation",
+       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54520: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "bakedVertexAnimationDeclaration",
+       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L6412` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L96-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/371.js#L96-L109) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/371.js#L6412)

```diff
-   55370: (kk, Rk, jk) => {
+   54569: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "fogVertex",
+       pE = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54535: (EE, mE, XE) => {
```

#### 4. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L6416-L7448` → after: `L113-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L113-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/371.js#L113-L389) · [Before (L6416-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/371.js#L6416-L7448)

```diff
-     const rk = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (1017 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "fogVertexDeclaration",
+       pE = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54510: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "helperFunctions",
+       pE = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+ ... (261 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L12` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/372.js#L4-L27) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/372.js#L4-L12)

```diff
-   55382: (kk, Rk, jk) => {
-     function rk() {
-       return rk = Object.assign ? Object.assign.bind() : function(kk) {
-         for (var Rk = 1; Rk < arguments.length; Rk++) {
-           var jk = arguments[Rk];
-           for (var rk in jk)({}).hasOwnProperty.call(jk, rk) && (kk[rk] = jk[rk])
-         }
-         return kk
-       }, rk.apply(null, arguments)
+   54601: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "clipPlaneFragment",
+       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54588: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L18-L116` → after: `L34-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L34-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/372.js#L34-L67) · [Before (L18-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/372.js#L18-L116)

```diff
-     var Yk = !1;
-     try {
-       Yk = "undefined" !== typeof localStorage
-     } catch (Gk) {}
-     var Qk = "undefined" !== typeof process,
-       wk = Yk && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Qk && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(kk) {
-         return ""
-       };
- ... (83 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     XE(54489), XE(54497);
+     const OE = "defaultUboDeclaration",
+       pE = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54605: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "fogFragment",
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L118-L120` → after: `L69-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L69-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/372.js#L69-L106) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/372.js#L118-L120)

```diff
- 
-     function ck(kk) {
-       throw new Error("Method '" + kk + "' is not implemented.")
+   },
+   54510: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "helperFunctions",
+       pE = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54539: (EE, mE, XE) => {
+     XE.d(mE, {
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L122-L129` → after: `L108-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L108-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/372.js#L108-L119) · [Before (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/372.js#L122-L129)

```diff
- 
-     function yk(kk, Rk) {
-       return function() {
-         for (var jk = arguments.length, rk = new Array(jk), Yk = 0; Yk < jk; Yk++) rk[Yk] = arguments[Yk];
-         var Qk = Rk.apply(void 0, rk),
-           Tk = "string" === typeof Qk ? Qk.slice(0, 80) + "..." : Qk;
-         return wk.apply(void 0, ["> " + kk].concat(rk)), wk("< " + Tk), Qk
-       }
+   },
+   54497: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "meshUboDeclaration",
+       pE = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 5. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L131-L197` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/372.js#L121-L132) · [Before (L131-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/372.js#L131-L197)

```diff
-     var Uk = function(kk) {
-         return rk({}, kk.getDefaultCompilerOptions(), {
-           jsx: kk.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: kk.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
-           skipDefaultLibCheck: !0
-         }, kk.versionMajorMinor && Number(kk.versionMajorMinor.split(".")[0]) >= 6 ? {
-           ignoreDeprecations: "6.0"
-         } : {
-           moduleResolution: kk.ModuleResolutionKind.NodeJs
-         })
-       },
-       Ak = function(kk) {
- ... (51 more removed lines; see GitHub link above)
+   },
+   54489: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "sceneUboDeclaration",
+       pE = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 6. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L199-L229` → after: `L134-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L134-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/372.js#L134-L339) · [Before (L199-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/372.js#L199-L229)

```diff
- 
-     function Ek(kk, Rk, jk) {
-       var Yk = new Map;
-       return {
-         compilerHost: rk({}, kk, {
-           getCanonicalFileName: function(kk) {
-             return kk
-           },
-           getDefaultLibFileName: function() {
-             return "/" + jk.getDefaultLibFileName(Rk)
-           },
-           getNewLine: function() {
-             return kk.newLine
-           },
-           getSourceFile: function(rk, Qk) {
-             var wk, Tk;
- ... (15 more removed lines; see GitHub link above)
+   },
+   54579: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       defaultPixelShader: () => Vm
+     });
+     var uE = XE(42905);
+     const OE = "decalFragmentDeclaration",
+       pE = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+         name: OE,
+         shader: pE
+       },
+       UE = "defaultFragmentDeclaration",
+       DE = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     uE.d.IncludesShadersStore[UE] || (uE.d.IncludesShadersStore[UE] = DE);
+ ... (190 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L125586` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/373.js#L4-L31) · [Before (L4-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/373.js#L4-L125586)

```diff
-   55397: (kk, Rk, jk) => {
-     var rk = "/index.js",
-       Yk = {};
-     (kk => {
-       var Rk = Object.defineProperty,
-         Yk = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (kk, jk) => {
-           for (var rk in jk) Rk(kk, rk, {
-             get: jk[rk],
-             enumerable: !0
-           })
-         }),
-         Qk = {};
-       Yk(Qk, {
-         ANONYMOUS: () => h_,
-         AccessFlags: () => TQ,
-         AssertionLevel: () => dj,
- ... (125567 more removed lines; see GitHub link above)
+   54510: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "helperFunctions",
+       pE = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   65358: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       rgbdDecodePixelShader: () => DE
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/374.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/374.js#L4)

```diff
-   55685: (kk, Rk, jk) => {
+   54510: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/374.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/374.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => yk
+       b: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L63` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/374.js#L8-L14) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/374.js#L8-L63)

```diff
-     var rk = jk(4309),
-       Yk = jk(42429),
-       Qk = jk(55397),
-       wk = jk.n(Qk);
- 
-     function Tk(kk) {
-       return wk().isImportDeclaration(kk) && wk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
-         const Rk = kk.importClause;
-         if (!Rk) return !0;
-         if (Rk.isTypeOnly) return !1;
-         const jk = Rk.namedBindings;
-         return !(jk && !wk().isNamespaceImport(jk)) || !!Rk.name || jk.elements.some((kk => !kk.isTypeOnly))
-       }(kk) || wk().isExportDeclaration(kk) && kk.moduleSpecifier && wk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
-         return !kk.isTypeOnly && (!kk.exportClause || !wk().isNamedExports(kk.exportClause) || 0 === kk.exportClause.elements.length || kk.exportClause.elements.some((kk => !kk.isTypeOnly)))
-       }(kk) ? kk.moduleSpecifier.text : wk().isImportEqualsDeclaration(kk) && !kk.isTypeOnly && wk().isExternalModuleReference(kk.moduleReference) && kk.moduleReference.expression && wk().isStringLiteral(kk.moduleReference.expression) ? kk.moduleReference.expression.text : wk().i … [truncated]
-     }
- ... (40 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "helperFunctions",
+       pE = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 4. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L66-L69` → after: `L17-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L17-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/374.js#L17-L30) · [Before (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/374.js#L66-L69)

```diff
-   55439: kk => {
-     function Rk(kk) {
-       var Rk = new Error("Cannot find module '" + kk + "'");
-       throw Rk.code = "MODULE_NOT_FOUND", Rk
+   65381: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       rgbdEncodePixelShader: () => DE
+     });
+     var uE = XE(42905),
+       OE = XE(54510);
+     const pE = "rgbdEncodePixelShader",
+       lE = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     uE.d.ShadersStore[pE] || (uE.d.ShadersStore[pE] = lE);
+     const UE = [OE.b];
+     for (const qE of UE) uE.d.IncludesShadersStore[qE.name] || (uE.d.IncludesShadersStore[qE.name] = qE.shader);
+     const DE = {
+       name: pE,
+       shader: lE
```

#### 5. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L71-L79` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/374.js#L32) · [Before (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/374.js#L71-L79)

```diff
-     Rk.keys = () => [], Rk.resolve = Rk, Rk.id = 55439, kk.exports = Rk
-   },
-   55429: () => {},
-   55413: () => {},
-   55446: () => {},
-   55421: () => {},
-   55417: () => {},
-   55406: () => {},
-   55437: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4` → after: `L4-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/375.js#L4-L147) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/375.js#L4)

```diff
-   55466: (kk, Rk, jk) => {
+   54559: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "bakedVertexAnimation",
+       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54520: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+ ... (128 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L6` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/375.js#L149) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/375.js#L6)

```diff
-       default: () => nk
+       colorVertexShader: () => oE
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L22` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/375.js#L151-L170) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/375.js#L8-L22)

```diff
-     var rk = jk(76),
-       Yk = jk(7733),
-       Qk = jk(2307),
-       wk = jk(1383),
-       Tk = jk.n(wk),
-       ck = jk(1970),
-       yk = jk(1528),
-       Uk = jk(7720),
-       Ak = jk(7765),
-       Ck = jk(7725),
-       Ek = jk(7727),
-       Gk = jk(1413);
- 
-     function Lk(kk) {
-       return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     var uE = XE(42905),
+       OE = XE(54517),
+       pE = XE(54520),
+       lE = XE(54533),
+       UE = XE(54535),
+       DE = XE(54523),
+       qE = XE(54546),
+       CE = XE(54550),
+       IE = XE(54559),
+       cE = XE(54563),
+       LE = XE(54569),
+       ME = XE(54571);
+     const eE = "colorVertexShader",
+       AE = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     uE.d.ShadersStore[eE] || (uE.d.ShadersStore[eE] = AE);
+     const PE = [OE.c, pE.d, lE.d, UE.b, DE.b, qE.b, CE.d, IE.c, cE.e, LE.e, ME.b];
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/376.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/376.js#L4)

```diff
-   55665: (kk, Rk, jk) => {
+   54601: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "clipPlaneFragment",
+       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54588: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/376.js#L58) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/376.js#L6)

```diff
-       handleLobbyPromoMessage: () => Uk
+       colorPixelShader: () => IE
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L41` → after: `L60-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L60-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/376.js#L60-L72) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/376.js#L8-L41)

```diff
-     var rk = jk(1018),
-       Yk = jk(42392),
-       Qk = jk(2604),
-       wk = jk(1760);
-     const Tk = 6e5;
- 
-     function ck(kk) {
-       null !== (0, Yk.n)(kk) && (0, wk.x)(rk.w, {
-         maxAgeMs: Tk
-       }).catch((() => null)).then((kk => {
-         null !== kk && Qk.gameBridge.send("setLobbyPromoShown", kk)
-       }))
-     }
-     let yk = !1;
- 
-     function Uk(kk, Rk) {
- ... (18 more removed lines; see GitHub link above)
+     var uE = XE(42905),
+       OE = XE(54588),
+       pE = XE(54592),
+       lE = XE(54601),
+       UE = XE(54605);
+     const DE = "colorPixelShader",
+       qE = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     uE.d.ShadersStore[DE] || (uE.d.ShadersStore[DE] = qE);
+     const CE = [OE.e, pE.c, lE.d, UE.d];
+     for (const cE of CE) uE.d.IncludesShadersStore[cE.name] || (uE.d.IncludesShadersStore[cE.name] = cE.shader);
+     const IE = {
+       name: DE,
+       shader: qE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/377.js#L4-L226) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/377.js#L4)

```diff
-   55672: (kk, Rk, jk) => {
+   54679: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "bakedVertexAnimation",
+       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54637: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+ ... (207 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L6-L36` → after: `L228-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L228-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/377.js#L228-L381) · [Before (L6-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/377.js#L6-L36)

```diff
-       openSeasonPassRewardsCreditedPopup: () => wk
-     });
-     var rk = jk(1828),
-       Yk = jk(1833),
-       Qk = jk(1413);
- 
-     function wk(kk) {
-       rk.NotificationProvider.showCustomPopup({
-         body: Rk => (0, Qk.jsx)(Yk.k, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: Rk
-           },
- ... (15 more removed lines; see GitHub link above)
+       defaultVertexShaderWGSL: () => zm
+     });
+     var uE = XE(42905),
+       OE = XE(54618),
+       pE = XE(54623),
+       lE = XE(54628);
+     const UE = "uvAttributeDeclaration",
+       DE = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     uE.d.IncludesShadersStoreWGSL[UE] || (uE.d.IncludesShadersStoreWGSL[UE] = DE);
+     const qE = {
+       name: UE,
+       shader: DE
+     };
+     var CE = XE(54631),
+       IE = XE(54634),
+       cE = XE(54637),
+ ... (138 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L4)

```diff
-   55694: (kk, Rk, jk) => {
+   54724: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L6)

```diff
-       ensureLocalBloxdTypes: () => bk
+       c: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L20` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L8-L14) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L8-L20)

```diff
-     var rk = jk(7769),
-       Yk = jk(55375),
-       Qk = jk(55370),
-       wk = jk(42416),
-       Tk = jk(42429),
-       ck = jk(42438);
-     const yk = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
- 
-     function Uk(kk) {
-       return kk.replace(/^\//, "")
+     var uE = XE(42905);
+     const OE = "clipPlaneFragment",
+       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 4. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L22-L24` → after: `L16-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L16-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L16-L67) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L22-L24)

```diff
- 
-     function Ak(kk) {
-       return Uk((0, Tk.y)(kk.name, "")).replace(/\/$/, "")
+   },
+   54714: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "clipPlaneFragmentDeclaration",
+       pE = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54628: (EE, mE, XE) => {
+     XE.d(mE, {
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L26-L28` → after: `L69-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L69-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L69-L80) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L26-L28)

```diff
- 
-     function Ck(kk) {
-       return kk.typesVfsPath.slice(kk.typesVfsPath.lastIndexOf("/") + 1)
+   },
+   54631: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "helperFunctions",
+       pE = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 6. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L30-L35` → after: `L82-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L82-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L82-L93) · [Before (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L30-L35)

```diff
- 
-     function Ek(kk) {
-       return JSON.stringify({
-         name: kk.specifier,
-         types: Ck(kk)
-       }, null, "\t") + "\n"
+   },
+   54659: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "logDepthDeclaration",
+       pE = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 7. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L37-L44` → after: `L95-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L95-L106) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L37-L44)

```diff
-     async function Gk(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const jk = [];
-       for await (const [rk, Yk] of kk.entries()) {
-         const kk = Rk ? `${Rk}/${rk}` : rk;
-         "directory" !== Yk.kind ? jk.push(kk) : jk.push(...await Gk(Yk, kk))
-       }
-       return jk
+   },
+   54643: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "mainUVVaryingDeclaration",
+       pE = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 8. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L46-L67` → after: `L108-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L108-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L108-L119) · [Before (L46-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L46-L67)

```diff
-     async function Lk(kk, Rk, jk) {
-       const rk = Ak(Rk),
-         Yk = await (0, ck.n)(kk, rk);
-       if (!Yk) return;
-       const Qk = new Set([Ck(Rk), "package.json"]);
-       if (jk)
-         for (const ck of Object.keys(Rk.files)) Qk.add(ck);
-       const wk = await Gk(Yk),
-         Tk = new Set;
-       for (const Ak of wk) {
-         if (Qk.has(Ak)) continue;
-         await (0, ck.B)(kk, `${rk}/${Ak}`);
-         const Rk = Ak.split("/");
-         for (let kk = 1; kk < Rk.length; kk++) Tk.add(Rk.slice(0, kk).join("/"))
-       }
-       const yk = [...Tk].sort(((kk, Rk) => Rk.split("/").length - kk.split("/").length));
- ... (6 more removed lines; see GitHub link above)
+   },
+   54623: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "meshUboDeclaration",
+       pE = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 9. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L69-L94` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L121-L132) · [Before (L69-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L69-L94)

```diff
- 
-     function Dk(kk) {
-       const Rk = {
-         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
-       };
-       for (const rk of Object.values(wk.h)) Rk[rk.specifier] = [`.${rk.typesVfsPath}`];
-       const jk = [];
-       for (const rk of kk)
-         for (const kk of Object.keys(rk.files)) jk.push(Uk((0, Tk.y)(rk.name, kk)));
-       return JSON.stringify({
-         compilerOptions: {
-           allowJs: !0,
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
- ... (10 more removed lines; see GitHub link above)
+   },
+   54618: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "sceneUboDeclaration",
+       pE = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 10. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L96-L107` → after: `L134-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L134-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/378.js#L134-L332) · [Before (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/378.js#L96-L107)

```diff
-     async function bk(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-       const jk = new Set(Rk.map((kk => kk.name))),
-         Ck = Object.values(wk.h).flatMap((Rk => {
-           const rk = Uk(Rk.typesVfsPath),
-             Yk = `${Ak(Rk)}/package.json`;
-           return [...jk.has(Rk.name) ? Object.entries(Rk.files).map((jk => {
-             let [rk, Yk] = jk;
-             return (0, ck.M)(kk, Uk((0, Tk.y)(Rk.name, rk)), Yk)
-           })) : [], (0, ck.M)(kk, rk, Rk.types), (0, ck.M)(kk, Yk, Ek(Rk))]
-         }));
-       await Promise.all([(0, ck.M)(kk, "node_modules/@bloxd/index.d.ts", rk.default), (0, ck.M)(kk, "node_modules/@bloxd/globals.d.ts", Qk.b), (0, ck.M)(kk, "node_modules/@bloxd/lib.d.ts", Yk.c), (0, ck.M)(kk, "node_modules/@bloxd/package.json", yk), (0, ck.M)(kk, "tsconfig.json" … [truncated]
+   },
+   54705: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       defaultPixelShaderWGSL: () => wm
+     });
+     var uE = XE(42905),
+       OE = XE(54618),
+       pE = XE(54623),
+       lE = XE(54628);
+     const UE = "objectIdFunctions",
+       DE = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     uE.d.IncludesShadersStoreWGSL[UE] || (uE.d.IncludesShadersStoreWGSL[UE] = DE);
+     const qE = {
+         name: UE,
+         shader: DE
+       },
+ ... (183 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/379.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/379.js#L4)

```diff
-   55860: (kk, Rk, jk) => {
+   54631: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/379.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/379.js#L6)

```diff
-       c: () => yk
+       e: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L8-L16` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/379.js#L8-L14) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/379.js#L8-L16)

```diff
-     var rk = jk(43312),
-       Yk = jk(43326),
-       Qk = jk(43307),
-       wk = jk(43317),
-       Tk = jk(43378);
-     class ck {
-       constructor(kk, Rk, jk, rk) {
-         this.name = kk, this.worldAxisForNormal = Rk, this.worldAxisForFileX = jk, this.worldAxisForFileY = rk
-       }
+     var uE = XE(42905);
+     const OE = "helperFunctions",
+       pE = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 4. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L18-L143` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/379.js#L16-L30) · [Before (L18-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/379.js#L18-L143)

```diff
-     class yk {
-       static _NearestPow2Floor(kk) {
-         return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(kk) {
-         if (!kk.isCube) return null;
-         kk.e_()?.YB().flushFramebuffer();
-         const Rk = kk.getSize().width,
-           jk = kk._sphericalPolynomialTargetSize,
-           rk = jk > 0 ? this._NearestPow2Floor(jk) : 0,
-           Yk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
-           Qk = rk > 0 && rk < Rk && Yk,
-           wk = Qk ? Math.max(0, Math.round(Math.log2(Rk / rk))) : 0,
-           Tk = Qk ? Math.max(1, Math.floor(Rk / Math.pow(2, wk))) : Rk,
-           ck = kk.readPixels(0, wk, void 0, !1),
-           yk = kk.readPixels(1, wk, void 0, !1);
- ... (110 more removed lines; see GitHub link above)
+   },
+   65351: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       rgbdDecodePixelShaderWGSL: () => DE
+     });
+     var uE = XE(42905),
+       OE = XE(54631);
+     const pE = "rgbdDecodePixelShader",
+       lE = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     uE.d.ShadersStoreWGSL[pE] || (uE.d.ShadersStoreWGSL[pE] = lE);
+     const UE = [OE.e];
+     for (const qE of UE) uE.d.IncludesShadersStoreWGSL[qE.name] || (uE.d.IncludesShadersStoreWGSL[qE.name] = qE.shader);
+     const DE = {
+       name: pE,
+       shader: lE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/380.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/380.js#L2)

```diff
- export const ids = [379, 380];
+ export const ids = [380];
```

#### 2. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/380.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/380.js#L4-L6)

```diff
-   55870: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       _DDSTextureLoader: () => Qk
+   54631: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L40` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/380.js#L8-L14) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/380.js#L8-L40)

```diff
-     var rk = jk(43307),
-       Yk = jk(55851);
-     class Qk {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(kk, Rk, jk, Qk) {
-         const wk = Rk.YB();
-         let Tk, ck = !1,
-           yk = 1e3;
-         if (Array.isArray(kk))
-           for (let rk = 0; rk < kk.length; rk++) {
-             const jk = kk[rk];
-             Tk = Yk.DDSTools.GetDDSInfo(jk), Rk.width = Tk.width, Rk.height = Tk.height, ck = (Tk.isRGB || Tk.isLuminance || Tk.mipmapCount > 1) && Rk.generateMipMaps, wk._unpackFlipY(Tk.isCompressed), Yk.DDSTools.UploadDDSLevels(wk, Rk, jk, Tk, ck, 6, -1, rk), Tk.isFourCC || 1 ! … [truncated]
-           } else {
-             const Qk = kk;
- ... (17 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "helperFunctions",
+       pE = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 4. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L43-L45` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/380.js#L17-L19) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/380.js#L43-L45)

```diff
-   55860: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => yk
+   65388: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       rgbdEncodePixelShaderWGSL: () => DE
```

#### 5. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L47-L55` → after: `L21-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/380.js#L21-L30) · [Before (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/380.js#L47-L55)

```diff
-     var rk = jk(43312),
-       Yk = jk(43326),
-       Qk = jk(43307),
-       wk = jk(43317),
-       Tk = jk(43378);
-     class ck {
-       constructor(kk, Rk, jk, rk) {
-         this.name = kk, this.worldAxisForNormal = Rk, this.worldAxisForFileX = jk, this.worldAxisForFileY = rk
-       }
+     var uE = XE(42905),
+       OE = XE(54631);
+     const pE = "rgbdEncodePixelShader",
+       lE = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     uE.d.ShadersStoreWGSL[pE] || (uE.d.ShadersStoreWGSL[pE] = lE);
+     const UE = [OE.e];
+     for (const qE of UE) uE.d.IncludesShadersStoreWGSL[qE.name] || (uE.d.IncludesShadersStoreWGSL[qE.name] = qE.shader);
+     const DE = {
+       name: pE,
+       shader: lE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L4-L6)

```diff
-   55884: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       _ENVTextureLoader: () => kR
+   54679: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L8-L1468` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L8-L14) · [Before (L8-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L8-L1468)

```diff
-     var rk = jk(43266),
-       Yk = jk(43312),
-       Qk = jk(43326),
-       wk = jk(43307),
-       Tk = jk(43162),
-       ck = jk(43339),
-       yk = (jk(43416), jk(43345)),
-       Uk = jk(43435),
-       Ak = jk(43169),
-       Ck = jk(43181),
-       Ek = jk(43352),
-       Gk = jk(43369),
-       Lk = jk(43336),
-       Dk = jk(43228),
-       bk = jk(55893);
-     let Bk = (() => {
- ... (1445 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "bakedVertexAnimation",
+       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 3. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1470-L1484` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L16-L27) · [Before (L1470-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1470-L1484)

```diff
- 
-     function Pk(kk, Rk, jk) {
-       const rk = (jk = Vk(jk)).specular;
-       if (!rk) return Promise.resolve([]);
-       kk._lodGenerationScale = rk.lodGenerationScale;
-       const Qk = [],
-         wk = sk(Rk, jk);
-       Qk.push(hk(kk, wk, jk.imageType));
-       const Tk = jk.irradiance?.irradianceTexture;
-       if (Tk) {
-         const rk = uk(Rk, jk);
-         let wk = null;
-         jk.irradiance?.irradianceTexture?.dominantDirection && (wk = Yk.q.FromArray(jk.irradiance.irradianceTexture.dominantDirection)), Qk.push(gk(kk, rk, Tk.size, jk.imageType, wk))
-       }
-       return Promise.all(Qk)
+   },
+   54637: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "bakedVertexAnimationDeclaration",
+       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 4. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1486-L1506` → after: `L29-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L29-L40) · [Before (L1486-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1486-L1506)

```diff
-     async function mk(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk) {
-       return await new Promise(((Ak, Ck) => {
-         if (jk) {
-           const jk = Rk.createTexture(null, !0, !0, null, 1, null, (kk => {
-             Ck(kk)
-           }), kk);
-           rk?.onEffectCreatedObservable.addOnce((Tk => {
-             Tk.executeWhenCompiled((() => {
-               rk.externalTextureSamplerBinding = !0, rk.onApply = rk => {
-                 rk._bindTexture("textureSampler", jk), rk.setFloat2("scale", 1, Rk._features.needsInvertingBitmap && kk instanceof ImageBitmap ? -1 : 1)
-               }, Rk.scenes.length && (Rk.scenes[0].postProcessManager.directRender([rk], yk, !0, Qk, wk), Rk.restoreDefaultFramebuffer(), jk.dispose(), URL.revokeObjectURL(Yk), Ak())
-             }))
-           }))
-         } else {
-           if (Rk._uploadImageToTexture(Uk, kk, Qk, wk), Tk) {
-             const jk = ck[wk];
- ... (5 more removed lines; see GitHub link above)
+   },
+   54634: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "bonesDeclaration",
+       pE = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 5. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1508-L1511` → after: `L42-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L42-L53) · [Before (L1508-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1508-L1511)

```diff
-     async function hk(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vk;
-       const rk = kk.YB();
-       kk.format = 5, kk.type = 0, kk.generateMipMaps = !0, kk._cachedAnisotropicFilteringLevel = null, rk.updateTextureSamplingMode(3, kk), await ek(kk, Rk, !0, jk), kk.isReady = !0
+   },
+   54671: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "bonesVertex",
+       pE = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 6. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1513-L1519` → after: `L55-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L55-L66) · [Before (L1513-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1513-L1519)

```diff
-     async function gk(kk, Rk, jk) {
-       let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vk,
-         Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       const Qk = kk.YB(),
-         wk = new Tk.e(Qk, 5),
-         yk = new ck.b(Qk, wk);
-       kk._irradianceTexture = yk, yk._dominantDirection = Yk, wk.isCube = !0, wk.format = 5, wk.type = 0, wk.generateMipMaps = !0, wk._cachedAnisotropicFilteringLevel = null, wk.generateMipMaps = !0, wk.width = jk, wk.height = jk, Qk.updateTextureSamplingMode(3, wk), await ek(wk, … [truncated]
+   },
+   54682: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "clipPlaneVertex",
+       pE = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 7. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1521-L1615` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L68-L79) · [Before (L1521-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1521-L1615)

```diff
-     async function ek(kk, Rk, Yk) {
-       let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vk;
-       if (!(0, rk.i)(kk.width)) throw new Error("Texture size must be a power of two");
-       const yk = (0, Qk.j)(kk.width) + 1,
-         Uk = kk.YB();
-       let Ak = !1,
-         Ck = !1,
-         Ek = null,
-         Gk = null,
-         Lk = null;
-       const Dk = Uk.getCaps();
-       Dk.textureLOD ? Uk._features.supportRenderAndCopyToLodForFloatTextures ? Dk.textureHalfFloatRender && Dk.textureHalfFloatLinearFiltering ? (Ak = !0, kk.type = 2) : Dk.textureFloatRender && Dk.textureFloatLinearFiltering && (Ak = !0, kk.type = 1) : Ak = !1 : (Ak = !1, Ck = Y … [truncated]
-       let bk = 0;
-       if (Ak) Uk.isWebGPU ? (bk = 1, await jk.e(402).then((() => jk(66927)))) : await jk.e(392).then((() => jk(66931))), Ek = new Bk("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Uk, !1, void 0, kk.type, void 0, null, !1, void 0, bk), kk._isRGBD = !1, kk.invertY = !1, Gk =  … [truncated]
-         generateDepthBuffer: !1,
-         generateMipMaps: !0,
- ... (79 more removed lines; see GitHub link above)
+   },
+   54648: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "clipPlaneVertexDeclaration",
+       pE = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 8. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1617-L1622` → after: `L81-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L81-L92) · [Before (L1617-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1617-L1622)

```diff
- 
-     function Wk(kk, Rk) {
-       const jk = (Rk = Vk(Rk)).irradiance;
-       if (!jk) return;
-       const rk = new wk.h;
-       Yk.q.FromArrayToRef(jk.x, 0, rk.x), Yk.q.FromArrayToRef(jk.y, 0, rk.y), Yk.q.FromArrayToRef(jk.z, 0, rk.z), Yk.q.FromArrayToRef(jk.xx, 0, rk.xx), Yk.q.FromArrayToRef(jk.yy, 0, rk.yy), Yk.q.FromArrayToRef(jk.zz, 0, rk.zz), Yk.q.FromArrayToRef(jk.yz, 0, rk.yz), Yk.q.FromArray … [truncated]
+   },
+   54689: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "fogVertex",
+       pE = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 9. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1624-L1665` → after: `L94-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L94-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L94-L105) · [Before (L1624-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1624-L1665)

```diff
-     var Ok = jk(55860);
-     let Mk = !1;
-     class kR {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(kk, Rk, jk, rk, Yk) {
-         if (Array.isArray(kk)) return;
-         const Qk = ik(kk);
-         if (Qk) {
-           Rk.width = Qk.width, Rk.height = Qk.width;
-           try {
-             Mk || (Mk = !0, ck.b.prototype._sphericalPolynomialTargetSize = 0, ck.b.prototype.forceSphericalPolynomialsRecompute = function() {
-               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-             }, Object.defineProperty(ck.b.prototype, "sphericalPolynomial", {
-               get: function() {
- ... (26 more removed lines; see GitHub link above)
+   },
+   54651: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "fogVertexDeclaration",
+       pE = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 10. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1668` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L108) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1668)

```diff
-   55893: (kk, Rk, jk) => {
+   54640: (EE, mE, XE) => {
```

#### 11. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1673-L1677` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L112-L115) · [Before (L1673-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1673-L1677)

```diff
-     var rk = jk(43466),
-       Yk = jk(43556),
-       Qk = jk(43169),
-       wk = jk(43181),
-       Tk = jk(43631);
+     var uE = XE(42905);
+     const OE = "instancesDeclaration",
+       pE = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
```

#### 12. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1679-L1731` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L117-L118) · [Before (L1679-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1679-L1731)

```diff
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
-     class yk {
-       constructor(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck;
-         this._fullscreenViewport = new Yk.d(0, 0, 1, 1);
-         const jk = Rk.positions ?? ck.positions,
-           Qk = Rk.indices ?? ck.indices;
-         this.engine = kk, this._vertexBuffers = {
-           [rk.i.PositionKind]: new rk.i(kk, jk, rk.i.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = kk.createIndexBuffer(Qk), this._indexBufferLength = Qk.length, this._onContextRestoredObserver = kk.Trk.add((() => {
-           this._indexBuffer = kk.createIndexBuffer(Qk);
-           for (const kk in this._vertexBuffers) {
-             this._vertexBuffers[kk]._rebuild()
-           }
- ... (37 more removed lines; see GitHub link above)
+       name: OE,
+       shader: pE
```

#### 13. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1857` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L121) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1857)

```diff
-   55860: (kk, Rk, jk) => {
+   54664: (EE, mE, XE) => {
```

#### 14. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1859` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L123) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1859)

```diff
-       c: () => yk
+       e: () => lE
```

#### 15. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1861-L1869` → after: `L125-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L125-L131) · [Before (L1861-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1861-L1869)

```diff
-     var rk = jk(43312),
-       Yk = jk(43326),
-       Qk = jk(43307),
-       wk = jk(43317),
-       Tk = jk(43378);
-     class ck {
-       constructor(kk, Rk, jk, rk) {
-         this.name = kk, this.worldAxisForNormal = Rk, this.worldAxisForFileX = jk, this.worldAxisForFileY = rk
-       }
+     var uE = XE(42905);
+     const OE = "instancesVertex",
+       pE = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 16. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L1871-L1996` → after: `L133-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L133-L144) · [Before (L1871-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L1871-L1996)

```diff
-     class yk {
-       static _NearestPow2Floor(kk) {
-         return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(kk) {
-         if (!kk.isCube) return null;
-         kk.e_()?.YB().flushFramebuffer();
-         const Rk = kk.getSize().width,
-           jk = kk._sphericalPolynomialTargetSize,
-           rk = jk > 0 ? this._NearestPow2Floor(jk) : 0,
-           Yk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
-           Qk = rk > 0 && rk < Rk && Yk,
-           wk = Qk ? Math.max(0, Math.round(Math.log2(Rk / rk))) : 0,
-           Tk = Qk ? Math.max(1, Math.floor(Rk / Math.pow(2, wk))) : Rk,
-           ck = kk.readPixels(0, wk, void 0, !1),
-           yk = kk.readPixels(1, wk, void 0, !1);
- ... (110 more removed lines; see GitHub link above)
+   },
+   54696: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "vertexColorMixing",
+       pE = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 17. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L2000` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L147) · [Before (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L2000)

```diff
-   55900: (kk, Rk, jk) => {
+   54737: (EE, mE, XE) => {
```

#### 18. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L2002-L2008` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L149) · [Before (L2002-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L2002-L2008)

```diff
-       Dispose: () => Bk,
-       DumpData: () => bk,
-       DumpDataAsync: () => Dk,
-       DumpFramebuffer: () => Lk,
-       DumpTools: () => Ik,
-       EncodeImageAsync: () => Gk,
-       RegisterDumpTools: () => lk
+       colorVertexShaderWGSL: () => oE
```

#### 19. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L2010-L2134` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L151-L167) · [Before (L2010-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L2010-L2134)

```diff
-     var rk = jk(43345),
-       Yk = jk(55893),
-       Qk = jk(43420),
-       wk = jk(43326),
-       Tk = jk(43174),
-       ck = jk(43185),
-       yk = jk(43392),
-       Uk = jk(43352);
-     let Ak = null;
-     async function Ck() {
-       return Ak || (Ak = async function() {
-         const kk = Tk.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         kk instanceof OffscreenCanvas && ck.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: Rk
-         } = await Promise.resolve().then((() => jk(43176)));
- ... (109 more removed lines; see GitHub link above)
+     var uE = XE(42905),
+       OE = XE(54634),
+       pE = XE(54637),
+       lE = XE(54648),
+       UE = XE(54651),
+       DE = XE(54640),
+       qE = XE(54664),
+       CE = XE(54671),
+       IE = XE(54679),
+       cE = XE(54682),
+       LE = XE(54689),
+       ME = XE(54696);
+     const eE = "colorVertexShader",
+       AE = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform view: mat4x4f;\n#endif\n#i … [truncated]
+     uE.d.ShadersStoreWGSL[eE] || (uE.d.ShadersStoreWGSL[eE] = AE);
+     const PE = [OE.e, pE.b, lE.d, UE.b, DE.e, qE.e, CE.b, IE.c, cE.b, LE.e, ME.b];
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L2136-L2146` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/381.js#L169-L170) · [Before (L2136-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/381.js#L2136-L2146)

```diff
-       DumpData: bk,
-       DumpDataAsync: Dk,
-       DumpFramebuffer: Lk,
-       Dispose: Bk
-     };
-     let dk = !1;
- 
-     function lk() {
-       if (dk) return;
-       dk = !0;
-       Qk.f.DumpData = bk, Qk.f.DumpDataAsync = Dk, Qk.f.DumpFramebuffer = Lk
+       name: eE,
+       shader: AE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/382.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/382.js#L4)

```diff
-   55863: (kk, Rk, jk) => {
+   54724: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "clipPlaneFragment",
+       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54714: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/382.js#L58) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/382.js#L6)

```diff
-       _IESTextureLoader: () => Tk
+       colorPixelShaderWGSL: () => IE
```

#### 3. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L100` → after: `L60-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L60-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/382.js#L60-L72) · [Before (L8-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/382.js#L8-L100)

```diff
-     var rk = jk(43326);
- 
-     function Yk(kk) {
-       return kk.split(" ").filter((kk => "" !== kk)).map((kk => parseFloat(kk)))
-     }
- 
-     function Qk(kk, Rk, jk) {
-       for (; jk.length !== Rk;) {
-         const Rk = Yk(kk.lines[kk.index++]);
-         jk.push(...Rk)
-       }
-     }
- 
-     function wk(kk, Rk, jk) {
-       let Yk = 0,
-         Qk = 0,
- ... (77 more removed lines; see GitHub link above)
+     var uE = XE(42905),
+       OE = XE(54714),
+       pE = XE(54722),
+       lE = XE(54724),
+       UE = XE(54727);
+     const DE = "colorPixelShader",
+       qE = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     uE.d.ShadersStoreWGSL[DE] || (uE.d.ShadersStoreWGSL[DE] = qE);
+     const CE = [OE.b, pE.c, lE.c, UE.e];
+     for (const cE of CE) uE.d.IncludesShadersStoreWGSL[cE.name] || (uE.d.IncludesShadersStoreWGSL[cE.name] = cE.shader);
+     const IE = {
+       name: DE,
+       shader: qE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/383.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/383.js#L4-L6)

```diff
-   55875: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       _BasisTextureLoader: () => Bk
+   54733: (EE, mE, XE) => {
+     function uE(EE) {
+       return Math.floor(EE / 8)
+     }
+ 
+     function OE(EE) {
+       return 1 << EE % 8
+     }
+     XE.d(mE, {
+       OptimizeIndices: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L8-L11` → after: `L15-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L15-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/383.js#L15-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/383.js#L8-L11)

```diff
-     var rk, Yk = jk(43420),
-       Qk = jk(43185),
-       wk = jk(45615),
-       Tk = jk(43162);
+     class pE {
+       constructor(EE) {
+         this.size = EE, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(EE) {
+         if (EE >= this.size) throw new RangeError("Bit index out of range");
+         const mE = uE(EE),
+           XE = OE(EE);
+         return 0 !== (this._byteArray[mE] & XE)
+       }
+       set(EE, mE) {
+         if (EE >= this.size) throw new RangeError("Bit index out of range");
+         const XE = uE(EE),
+           pE = OE(EE);
+         mE ? this._byteArray[XE] |= pE : this._byteArray[XE] &= ~pE
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L13-L46` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L33-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/383.js#L33-L42) · [Before (L13-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/383.js#L13-L46)

```diff
-     function ck() {
-       const kk = 0,
-         Rk = 1,
-         jk = 2,
-         rk = 3,
-         Yk = 6,
-         Qk = 8,
-         wk = 9,
-         Tk = 10,
-         ck = 14;
-       let yk = null;
- 
-       function Uk(kk, Rk, jk, rk, Yk) {
-         const Qk = kk.getImageTranscodedSizeInBytes(Rk, jk, rk);
-         let wk = new Uint8Array(Qk);
-         if (!kk.transcodeImage(wk, Rk, jk, rk, 1, 0)) return null;
- ... (18 more removed lines; see GitHub link above)
+     function lE(EE) {
+       const mE = [],
+         XE = EE.length / 3;
+       for (let pE = 0; pE < XE; pE++) mE.push([EE[3 * pE], EE[3 * pE + 1], EE[3 * pE + 2]]);
+       const uE = new Map;
+       for (let pE = 0; pE < mE.length; pE++) {
+         const EE = mE[pE];
+         for (const mE of EE) {
+           let EE = uE.get(mE);
+           EE || uE.set(mE, EE = []), EE.push(pE)
```

#### 4. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L50-L116` → after: `L45-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L45-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/383.js#L45-L56) · [Before (L50-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/383.js#L50-L116)

```diff
-       onmessage = Ak => {
-         if ("init" === Ak.data.action) {
-           if (Ak.data.url) try {
-             importScripts(Ak.data.url)
-           } catch (Ck) {
-             postMessage({
-               action: "error",
-               error: Ck
-             })
-           }
-           yk || (yk = BASIS({
-             wasmBinary: Ak.data.wasmBinary
-           })), null !== yk && yk.then((kk => {
-             BASIS = kk, kk.initializeBasis(), postMessage({
-               action: "init"
-             })
- ... (51 more removed lines; see GitHub link above)
+       const OE = new pE(XE),
+         lE = [],
+         UE = EE => {
+           const XE = [EE];
+           for (; XE.length > 0;) {
+             const EE = XE.pop();
+             if (!OE.get(EE)) {
+               OE.set(EE, !0), lE.push(mE[EE]);
+               for (const pE of mE[EE]) {
+                 const EE = uE.get(pE);
+                 if (!EE) return;
+                 for (const mE of EE) OE.get(mE) || XE.push(mE)
```

#### 5. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L120-L284` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/383.js#L60-L63) · [Before (L120-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/383.js#L120-L284)

```diff
-           Ek.close(), Ek.delete(), Dk && (Lk = -1), bk ? postMessage({
-             action: "transcode",
-             success: bk,
-             id: Ak.data.id,
-             fileInfo: Gk,
-             format: Lk
-           }, Bk) : postMessage({
-             action: "transcode",
-             success: bk,
-             id: Ak.data.id
-           })
-         }
-       }
-     }! function(kk) {
-       kk[kk.cTFETC1 = 0] = "cTFETC1", kk[kk.cTFETC2 = 1] = "cTFETC2", kk[kk.cTFBC1 = 2] = "cTFBC1", kk[kk.cTFBC3 = 3] = "cTFBC3", kk[kk.cTFBC4 = 4] = "cTFBC4", kk[kk.cTFBC5 = 5] = "cTFBC5", kk[kk.cTFBC7 = 6] = "cTFBC7", kk[kk.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", kk[kk.cTFPVR … [truncated]
-     }(rk || (rk = {}));
- ... (149 more removed lines; see GitHub link above)
+         };
+       for (let pE = 0; pE < XE; pE++) OE.get(pE) || UE(pE);
+       let DE = 0;
+       for (const pE of lE) EE[DE++] = pE[0], EE[DE++] = pE[1], EE[DE++] = pE[2]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/384.js#L4)

```diff
-   55907: (kk, Rk, jk) => {
+   65183: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/384.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/384.js#L6)

```diff
-       _HDRTextureLoader: () => Uk
+       WorldCodeAiOutOfUsage: () => jE
```

#### 3. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L8-L28` → after: `L8-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L8-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/384.js#L8-L43) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/384.js#L8-L28)

```diff
-     var rk = jk(43312);
-     class Yk {
-       static ConvertPanoramaToCubemap(kk, Rk, jk, rk) {
-         let Yk, Qk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           wk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!kk) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (kk.length != Rk * jk * 3) {
-           if (kk.length != Rk * jk * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Yk = 4
-         } else Yk = 3;
-         return {
-           front: this.CreateCubemapTexture(rk, this.FACE_FRONT, kk, Rk, jk, Qk, wk, Yk),
-           back: this.CreateCubemapTexture(rk, this.FACE_BACK, kk, Rk, jk, Qk, wk, Yk),
-           left: this.CreateCubemapTexture(rk, this.FACE_LEFT, kk, Rk, jk, Qk, wk, Yk),
-           right: this.CreateCubemapTexture(rk, this.FACE_RIGHT, kk, Rk, jk, Qk, wk, Yk),
-           up: this.CreateCubemapTexture(rk, this.FACE_UP, kk, Rk, jk, Qk, wk, Yk),
- ... (5 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(1530),
+       UE = XE(1991),
+       DE = XE(2804),
+       qE = XE(1640),
+       CE = XE(1433),
+       IE = XE(1897),
+       cE = XE(54309),
+       LE = XE(54302),
+       ME = XE(2032),
+       eE = XE(1448),
+       AE = XE(4636);
+     const PE = new class {
+       constructor() {
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L30-L52` → after: `L45-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/384.js#L45-L54) · [Before (L30-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/384.js#L30-L52)

```diff
-       }
-       static CreateCubemapTexture(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
-         const ck = new ArrayBuffer(kk * kk * 4 * 3),
-           yk = new Float32Array(ck),
-           Uk = Qk ? Math.max(1, Math.round(rk / 4 / kk)) : 1,
-           Ak = 1 / Uk,
-           Ck = Ak * Ak,
-           Ek = Rk[1].subtract(Rk[0]).scale(Ak / kk),
-           Gk = Rk[3].subtract(Rk[2]).scale(Ak / kk),
-           Lk = 1 / kk;
-         let Dk = 0;
-         for (let bk = 0; bk < kk; bk++)
-           for (let Qk = 0; Qk < Uk; Qk++) {
-             let Qk = Rk[0],
-               ck = Rk[2];
-             for (let Rk = 0; Rk < kk; Rk++)
- ... (7 more removed lines; see GitHub link above)
+         switch ("failed" !== pE.outcome && "unreachable" !== pE.outcome && this.unanswered.get(XE.whamm) === OE && this.unanswered.delete(XE.whamm), pE.outcome) {
+           case "toppedUp": {
+             AE.premiumCurrencyWalletStore.refresh();
+             const EE = await cE.N.refresh({
+               fresh: !0
+             });
+             return {
+               ...pE,
+               usageLeft: null === EE ? null : (0, cE.L)(EE)
+             }
```

#### 5. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L56-L87` → after: `L70-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L70-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/384.js#L70-L79) · [Before (L56-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/384.js#L56-L87)

```diff
-       static CalcProjectionSpherical(kk, Rk, jk, rk, Yk, Qk) {
-         let wk = Math.atan2(kk.z, kk.x);
-         const Tk = Math.acos(kk.y);
-         for (; wk < -Math.PI;) wk += 2 * Math.PI;
-         for (; wk > Math.PI;) wk -= 2 * Math.PI;
-         let ck = wk / Math.PI;
-         const yk = Tk / Math.PI;
-         ck = .5 * ck + .5;
-         let Uk = Math.round(ck * jk);
-         Uk < 0 ? Uk = 0 : Uk >= jk && (Uk = jk - 1);
-         let Ak = Math.round(yk * rk);
-         Ak < 0 ? Ak = 0 : Ak >= rk && (Ak = rk - 1);
-         const Ck = Qk ? rk - Ak - 1 : Ak;
-         return {
-           r: Rk[Ck * jk * Yk + Uk * Yk + 0],
-           g: Rk[Ck * jk * Yk + Uk * Yk + 1],
- ... (16 more removed lines; see GitHub link above)
+     };
+     var oE = XE(54337),
+       JE = XE(2306),
+       TE = XE(4216),
+       yE = XE(1412);
+     const bE = {
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L90-L109` → after: `L82-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L82-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/384.js#L82-L186) · [Before (L90-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/384.js#L90-L109)

```diff
-       let Rk = wk(kk, 0);
-       if ("#" != Rk[0] || "?" != Rk[1]) throw "Bad HDR Format.";
-       let jk = !1,
-         rk = !1,
-         Yk = 0;
-       do {
-         Yk += Rk.length + 1, Rk = wk(kk, Yk), "FORMAT=32-bit_rle_rgbe" == Rk ? rk = !0 : 0 == Rk.length && (jk = !0)
-       } while (!jk);
-       if (!rk) throw "HDR Bad header format, unsupported FORMAT";
-       Yk += Rk.length + 1, Rk = wk(kk, Yk);
-       const Qk = /^-Y (.*) \+X (.*)$/g.exec(Rk);
-       if (!Qk || Qk.length < 3) throw "HDR Bad header format, no size";
-       const Tk = parseInt(Qk[2]),
-         ck = parseInt(Qk[1]);
-       if (Tk < 8 || Tk > 32767) throw "HDR Bad header format, unsupported size";
-       return Yk += Rk.length + 1, {
- ... (4 more removed lines; see GitHub link above)
+       let {
+         title: mE,
+         typedGems: XE,
+         usagePointsPerGem: OE,
+         topUp: DE,
+         extraButtons: qE,
+         onToppedUp: CE,
+         onNotEnoughGems: IE
+       } = EE;
+       const {
+         t: cE
+       } = (0, lE.F)(), ME = (0, AE.usePremiumCurrencyBalance)(), eE = (0, uE.useRef)(null), [PE, oE] = (0, uE.useState)(null === XE ? null : String(XE)), HE = null !== PE && void 0 !== PE ? PE : String(function(EE) {
+         return Math.max(LE.l, Math.min(100, null !== EE && void 0 !== EE ? EE : 100))
+       }(ME));
+       (0, uE.useEffect)((() => {
+         null === PE && null !== ME && null !== eE.current && (eE.current.value = HE, oE(HE))
+ ... (89 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L112-L137` → after: `L191-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L191-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/384.js#L191-L330) · [Before (L112-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/384.js#L112-L137)

```diff
-     function ck(kk, Rk) {
-       return function(kk, Rk) {
-         let jk = Rk.height;
-         const rk = Rk.width;
-         let Yk, wk, Tk, ck, Uk, Ak, Ck, Ek, Gk = Rk.dataPosition;
-         const Lk = new ArrayBuffer(4 * rk),
-           Dk = new Uint8Array(Lk),
-           bk = new ArrayBuffer(Rk.width * Rk.height * 4 * 3),
-           Bk = new Float32Array(bk);
-         for (; jk > 0;) {
-           if (Yk = kk[Gk++], wk = kk[Gk++], Tk = kk[Gk++], ck = kk[Gk++], 2 != Yk || 2 != wk || 128 & Tk || Rk.width < 8 || Rk.width > 32767) return yk(kk, Rk);
-           if ((Tk << 8 | ck) != rk) throw "HDR Bad header format, wrong scan line width";
-           for (Ak = 0, Ek = 0; Ek < 4; Ek++)
-             for (Ck = (Ek + 1) * rk; Ak < Ck;)
-               if (Yk = kk[Gk++], wk = kk[Gk++], Yk > 128) {
-                 if (Uk = Yk - 128, 0 == Uk || Uk > Ck - Ak) throw "HDR Bad Format, bad scanline data (run)";
- ... (10 more removed lines; see GitHub link above)
+     function jE(EE) {
+       var mE, XE;
+       let {
+         kind: OE,
+         typedGems: LE,
+         onGetHyperRank: ME,
+         onNotEnoughGems: eE,
+         onUseBotXd: AE,
+         onAskChatGpt: JE,
+         onAsk: TE
+       } = EE;
+       const {
+         t: bE
+       } = (0, lE.F)(), jE = (0, cE.O)(), {
+         status: zE,
+         canBuySuperRank: QE
+ ... (124 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L139-L173` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/384.js#L332-L333) · [Before (L139-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/384.js#L139-L173)

```diff
- 
-     function yk(kk, Rk) {
-       let jk = Rk.height;
-       const rk = Rk.width;
-       let Yk, wk, Tk, ck, yk, Uk = Rk.dataPosition;
-       const Ak = new ArrayBuffer(Rk.width * Rk.height * 4 * 3),
-         Ck = new Float32Array(Ak);
-       for (; jk > 0;) {
-         for (yk = 0; yk < Rk.width; yk++) Yk = kk[Uk++], wk = kk[Uk++], Tk = kk[Uk++], ck = kk[Uk++], Qk(Ck, Yk, wk, Tk, ck, (Rk.height - jk) * rk * 3 + 3 * yk);
-         jk--
-       }
-       return Ck
-     }
-     Yk.FACE_LEFT = [new rk.q(-1, -1, -1), new rk.q(1, -1, -1), new rk.q(-1, 1, -1), new rk.q(1, 1, -1)], Yk.FACE_RIGHT = [new rk.q(1, -1, 1), new rk.q(-1, -1, 1), new rk.q(1, 1, 1), new rk.q(-1, 1, 1)], Yk.FACE_FRONT = [new rk.q(1, -1, -1), new rk.q(1, -1, 1), new rk.q(1, 1, -1), … [truncated]
-     class Uk {
-       constructor() {
- ... (19 more removed lines; see GitHub link above)
+   },
+   65189: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/385.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/385.js#L4)

```diff
-   55909: (kk, Rk, jk) => {
+   65194: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/385.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/385.js#L6)

```diff
-       _KTXTextureLoader: () => Lk
+       WorldCodeAiNotEnoughGems: () => cE
```

#### 3. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L8-L116` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/385.js#L8-L16) · [Before (L8-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/385.js#L8-L116)

```diff
-     var rk = jk(43185);
-     class Yk {
-       constructor(kk, Rk) {
-         if (this.data = kk, this.isInvalid = !1, !Yk.IsValid(kk)) return this.isInvalid = !0, void rk.b.Error("texture missing KTX identifier");
-         const jk = Uint32Array.BYTES_PER_ELEMENT,
-           Qk = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * jk),
-           wk = 67305985 === Qk.getUint32(0, !0);
-         return this.glType = Qk.getUint32(1 * jk, wk), this.glTypeSize = Qk.getUint32(2 * jk, wk), this.glFormat = Qk.getUint32(3 * jk, wk), this.glInternalFormat = Qk.getUint32(4 * jk, wk), this.glBaseInternalFormat = Qk.getUint32(5 * jk, wk), this.pixelWidth = Qk.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(kk, Rk) {
-         switch (this.loadType) {
-           case Yk.COMPRESSED_2D:
-             this._upload2DCompressedLevels(kk, Rk);
-           case Yk.TEX_2D:
-           case Yk.COMPRESSED_3D:
-           case Yk.TEX_3D:
- ... (93 more removed lines; see GitHub link above)
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1530),
+       lE = XE(4636),
+       UE = XE(1991),
+       DE = XE(1859),
+       qE = XE(4216),
+       CE = (XE(65189), XE(1412));
+     const IE = "\0";
```

#### 4. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L119-L151` → after: `L19-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L19-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/385.js#L19-L59) · [Before (L119-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/385.js#L119-L151)

```diff
-       let Rk;
-       "undefined" === typeof kk && "undefined" !== typeof KTX2DECODER && (kk = KTX2DECODER), onmessage = jk => {
-         if (jk.data) switch (jk.data.action) {
-           case "init": {
-             const rk = jk.data.urls;
-             rk && (rk.jsDecoderModule && "undefined" === typeof kk && (importScripts(rk.jsDecoderModule), kk = KTX2DECODER), Ak(rk)), jk.data.wasmBinaries && Ak(void 0, {
-               ...jk.data.wasmBinaries,
-               jsDecoderModule: kk
-             }), Rk = new kk.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             kk.KTX2Decoder.DefaultDecoderOptions = jk.data.options;
-             break;
- ... (17 more removed lines; see GitHub link above)
+       let {
+         gems: mE,
+         onCancel: XE,
+         onGetGems: uE
+       } = EE;
+       const {
+         t: cE
+       } = (0, pE.F)(), LE = (0, lE.usePremiumCurrencyBalance)(), ME = cE("superBotXdTopUp:notEnoughCost", {
+         cost: `${IE}cost${IE}`,
+         balance: `${IE}balance${IE}`
+       });
+       return (0, CE.jsx)(DE.k, {
+         className: "WorldCodeAiNotEnoughGems",
+         title: "homePage:premiumCurrencyNotEnough",
+         subtitle: (0, CE.jsx)(CE.Fragment, {
+           children: ME.split(IE).map(((EE, XE) => XE % 2 === 0 ? EE : (0, CE.jsx)(qE.f, {
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L153-L302` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/385.js#L61-L64) · [Before (L153-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/385.js#L153-L302)

```diff
-             }))
-         }
-       }
-     }! function(kk) {
-       kk[kk.ETC1S = 0] = "ETC1S", kk[kk.UASTC4x4 = 1] = "UASTC4x4", kk[kk.RGBA32 = 2] = "RGBA32"
-     }(Tk || (Tk = {})),
-     function(kk) {
-       kk[kk.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", kk[kk.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", kk[kk.BC7_RGBA = 1] = "BC7_RGBA", kk[kk.BC3_RGBA = 2] = "BC3_RGBA", kk[kk.BC1_RGB = 3] = "BC1_RGB", kk[kk.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", kk[kk.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(ck || (ck = {})),
-     function(kk) {
-       kk[kk.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", kk[kk.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", kk[kk.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", kk[kk.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(yk || (yk = {}));
-     class Ek {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
- ... (134 more removed lines; see GitHub link above)
+             })]
+           })]
+         })
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L304-L453` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/385.js#L66-L67) · [Before (L304-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/385.js#L304-L453)

```diff
- 
-     function Gk(kk) {
-       switch (kk) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
- ... (134 more removed lines; see GitHub link above)
+   },
+   65189: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/386.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/386.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff)

#### 1. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/386.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/386.js#L4)

```diff
-   55912: (kk, Rk, jk) => {
+   65366: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/386.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/386.js#L6)

```diff
-       _TGATextureLoader: () => Tk
+       postprocessVertexShaderWGSL: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L8-L86` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/386.js#L8-L11) · [Before (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/386.js#L8-L86)

```diff
-     var rk = jk(43185);
- 
-     function Yk(kk) {
-       let Rk = 0;
-       return {
-         id_length: kk[Rk++],
-         colormap_type: kk[Rk++],
-         image_type: kk[Rk++],
-         colormap_index: kk[Rk++] | kk[Rk++] << 8,
-         colormap_length: kk[Rk++] | kk[Rk++] << 8,
-         colormap_size: kk[Rk++],
-         origin: [kk[Rk++] | kk[Rk++] << 8, kk[Rk++] | kk[Rk++] << 8],
-         width: kk[Rk++] | kk[Rk++] << 8,
-         height: kk[Rk++] | kk[Rk++] << 8,
-         pixel_size: kk[Rk++],
-         flags: kk[17]
- ... (63 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "postprocessVertexShader",
+       pE = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
```

#### 4. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L88-L171` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/386.js#L13-L14) · [Before (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/386.js#L88-L171)

```diff
-       GetTGAHeader: Yk,
-       UploadContent: Qk,
-       _getImageData8bits: function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
-         const yk = jk,
-           Uk = Rk,
-           Ak = kk.width,
-           Ck = kk.height;
-         let Ek, Gk, Lk, Dk = 0;
-         const bk = new Uint8Array(Ak * Ck * 4);
-         for (Lk = rk; Lk !== Qk; Lk += Yk)
-           for (Gk = wk; Gk !== ck; Gk += Tk, Dk++) Ek = yk[Dk], bk[4 * (Gk + Ak * Lk) + 3] = 255, bk[4 * (Gk + Ak * Lk) + 2] = Uk[3 * Ek + 0], bk[4 * (Gk + Ak * Lk) + 1] = Uk[3 * Ek + 1], bk[4 * (Gk + Ak * Lk) + 0] = Uk[3 * Ek + 2];
-         return bk
-       },
-       _getImageData16bits: function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
-         const yk = jk,
-           Uk = kk.width,
- ... (68 more removed lines; see GitHub link above)
+       name: OE,
+       shader: pE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/387.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/387.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be)

#### 1. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/387.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/387.js#L4)

```diff
-   55921: (kk, Rk, jk) => {
+   65373: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/387.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/387.js#L6-L7)

```diff
-       ReadExrDataAsync: () => CR,
-       _ExrTextureLoader: () => AR
+       postprocessVertexShader: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L9-L771` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/387.js#L8-L14) · [Before (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/387.js#L9-L771)

```diff
-     var rk = jk(43185),
-       Yk = jk(43326),
-       Qk = jk(43400);
-     const wk = 4,
-       Tk = 4,
-       ck = 1,
-       yk = 2,
-       Uk = 8,
-       Ak = 65536,
-       Ck = Ak >> 3,
-       Ek = 14,
-       Gk = 65537,
-       Lk = 1 << Ek,
-       Dk = Lk - 1,
-       bk = 59,
-       Bk = 63,
- ... (747 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "postprocessVertexShader",
+       pE = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/388.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/388.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a)

#### 1. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/388.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/388.js#L4-L6)

```diff
-   56009: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => wk
+   65395: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       lod3DPixelShader: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L8-L392` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/388.js#L8-L11) · [Before (L8-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/388.js#L8-L392)

```diff
-     var rk = jk(43187);
-     const Yk = "bakedVertexAnimation",
-       Qk = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   55961: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "bakedVertexAnimationDeclaration",
-       Qk = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
- ... (369 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "lod3DPixelShader",
+       pE = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/389.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/389.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4)

#### 1. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L4-L57` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/389.js#L4) · [Before (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/389.js#L4-L57)

```diff
-   55947: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => wk
-     });
-     var rk = jk(43187);
-     jk(55939), jk(55941);
-     const Yk = "defaultUboDeclaration",
-       Qk = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   55977: (kk, Rk, jk) => {
-     jk.d(Rk, {
- ... (38 more removed lines; see GitHub link above)
+   65403: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L59` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/389.js#L6) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/389.js#L59)

```diff
-       defaultPixelShader: () => XR
+       lodCubePixelShader: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L61-L228` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/389.js#L8-L11) · [Before (L61-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/389.js#L61-L228)

```diff
-     var rk = jk(43187);
-     const Yk = "decalFragmentDeclaration",
-       Qk = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-         name: Yk,
-         shader: Qk
-       },
-       Tk = "defaultFragmentDeclaration",
-       ck = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     rk.e.IncludesShadersStore[Tk] || (rk.e.IncludesShadersStore[Tk] = ck);
-     const yk = {
-       name: Tk,
-       shader: ck
-     };
-     var Uk = jk(55939),
- ... (152 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "lodCubePixelShader",
+       pE = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/390.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/390.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061)

#### 1. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/390.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/390.js#L4-L6)

```diff
-   56066: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
+   65408: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       lodPixelShader: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L8-L142` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/390.js#L8-L11) · [Before (L8-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/390.js#L8-L142)

```diff
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragment",
-       Qk = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56054: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragmentDeclaration",
-       Qk = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (119 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "lodPixelShader",
+       pE = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/391.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/391.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982)

#### 1. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/391.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/391.js#L4-L6)

```diff
-   56066: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
+   65410: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       lod3DPixelShaderWGSL: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L8-L118` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/391.js#L8-L11) · [Before (L8-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/391.js#L8-L118)

```diff
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragment",
-       Qk = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56054: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragmentDeclaration",
-       Qk = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (95 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "lod3DPixelShader",
+       pE = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/392.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/392.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d)

#### 1. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/392.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/392.js#L4-L6)

```diff
-   55950: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
+   65418: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       lodCubePixelShaderWGSL: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L8-L27` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/392.js#L8-L11) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/392.js#L8-L27)

```diff
-     var rk = jk(43187);
-     const Yk = "helperFunctions",
-       Qk = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   66931: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       rgbdDecodePixelShader: () => ck
-     });
-     var rk = jk(43187),
-       Yk = jk(55950);
-     const Qk = "rgbdDecodePixelShader",
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "lodCubePixelShader",
+       pE = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/393.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/393.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234)

#### 1. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/393.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/393.js#L4-L6)

```diff
-   55950: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
+   65426: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       lodPixelShaderWGSL: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L8-L27` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/393.js#L8-L11) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/393.js#L8-L27)

```diff
-     var rk = jk(43187);
-     const Yk = "helperFunctions",
-       Qk = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   66951: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       rgbdEncodePixelShader: () => ck
-     });
-     var rk = jk(43187),
-       Yk = jk(55950);
-     const Qk = "rgbdEncodePixelShader",
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "lodPixelShader",
+       pE = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/394.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/394.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239)

#### 1. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/394.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/394.js#L4-L6)

```diff
-   56009: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => wk
+   65431: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       passPixelShaderWGSL: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L167` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/394.js#L8-L11) · [Before (L8-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/394.js#L8-L167)

```diff
-     var rk = jk(43187);
-     const Yk = "bakedVertexAnimation",
-       Qk = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   55961: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "bakedVertexAnimationDeclaration",
-       Qk = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
- ... (144 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "passPixelShader",
+       pE = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/395.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/395.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec)

#### 1. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/395.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/395.js#L4-L6)

```diff
-   56013: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
+   65435: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       passPixelShader: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L8-L97` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/395.js#L8-L11) · [Before (L8-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/395.js#L8-L97)

```diff
-     var rk = jk(43187);
-     const Yk = "clipPlaneVertex",
-       Qk = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   55983: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneVertexDeclaration",
-       Qk = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
- ... (74 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "passPixelShader",
+       pE = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/396.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/396.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7)

#### 1. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/396.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/396.js#L4-L6)

```diff
-   56013: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
+   65439: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       passCubePixelShaderWGSL: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L8-L97` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/396.js#L8-L11) · [Before (L8-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/396.js#L8-L97)

```diff
-     var rk = jk(43187);
-     const Yk = "clipPlaneVertex",
-       Qk = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   55983: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneVertexDeclaration",
-       Qk = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
- ... (74 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "passCubePixelShader",
+       pE = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/397.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/397.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f)

#### 1. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/397.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/397.js#L4-L6)

```diff
-   56066: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
+   65442: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       passCubePixelShader: () => lE
```

#### 2. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L8-L69` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/397.js#L8-L11) · [Before (L8-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/397.js#L8-L69)

```diff
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragment",
-       Qk = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56054: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragmentDeclaration",
-       Qk = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (46 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "passCubePixelShader",
+       pE = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/398.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/398.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168)

#### 1. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L4-L389` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/398.js#L4-L5) · [Before (L4-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/398.js#L4-L389)

```diff
-   56163: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "bakedVertexAnimation",
-       Qk = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56133: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
- ... (370 more removed lines; see GitHub link above)
+   65460: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/399.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/399.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d)

#### 1. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L4-L376` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/399.js#L4-L5) · [Before (L4-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/399.js#L4-L376)

```diff
-   56236: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragment",
-       Qk = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56225: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk
- ... (357 more removed lines; see GitHub link above)
+   65469: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/400.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/400.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b)

#### 1. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L4-L193` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/400.js#L4-L5) · [Before (L4-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/400.js#L4-L193)

```diff
-   56236: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragment",
-       Qk = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56225: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk
- ... (174 more removed lines; see GitHub link above)
+   65472: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/401.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/401.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4)

#### 1. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L4-L122` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/401.js#L4-L5) · [Before (L4-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/401.js#L4-L122)

```diff
-   56236: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragment",
-       Qk = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56225: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk
- ... (103 more removed lines; see GitHub link above)
+   65480: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/402.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/402.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af)

#### 1. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L4-L31` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/402.js#L4-L5) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/402.js#L4-L31)

```diff
-   56116: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "helperFunctions",
-       Qk = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   66927: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       rgbdDecodePixelShaderWGSL: () => ck
- ... (12 more removed lines; see GitHub link above)
+   65482: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/403.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/403.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af)

#### 1. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L4-L31` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/403.js#L4-L5) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/403.js#L4-L31)

```diff
-   56116: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "helperFunctions",
-       Qk = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   66955: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       rgbdEncodePixelShaderWGSL: () => ck
- ... (12 more removed lines; see GitHub link above)
+   65489: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/404.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/404.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960)

#### 1. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L4-L171` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/404.js#L4-L5) · [Before (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/404.js#L4-L171)

```diff
-   56163: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "bakedVertexAnimation",
-       Qk = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56133: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
- ... (152 more removed lines; see GitHub link above)
+   65498: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/405.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/405.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9)

#### 1. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L4-L101` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/405.js#L4-L5) · [Before (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/405.js#L4-L101)

```diff
-   56172: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneVertex",
-       Qk = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56141: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => wk
- ... (82 more removed lines; see GitHub link above)
+   65505: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/406.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/406.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e)

#### 1. `bundles/bloxd.io/chunks/js/406.js` (Changed code · before: `L4-L101` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/406.js#L4-L5) · [Before (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/406.js#L4-L101)

```diff
-   56172: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneVertex",
-       Qk = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56141: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => wk
- ... (82 more removed lines; see GitHub link above)
+   65510: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/407.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/407.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06)

#### 1. `bundles/bloxd.io/chunks/js/407.js` (Changed code · before: `L4-L73` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/407.js#L4-L5) · [Before (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/407.js#L4-L73)

```diff
-   56236: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "clipPlaneFragment",
-       Qk = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
-   },
-   56225: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk
- ... (54 more removed lines; see GitHub link above)
+   65514: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/408.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/408.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679)

#### 1. `bundles/bloxd.io/chunks/js/408.js` (Changed code · before: `L4-L64` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/408.js#L4-L5) · [Before (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/408.js#L4-L64)

```diff
-   56255: (kk, Rk, jk) => {
-     function rk(kk) {
-       return Math.floor(kk / 8)
-     }
- 
-     function Yk(kk) {
-       return 1 << kk % 8
-     }
-     jk.d(Rk, {
-       OptimizeIndices: () => wk
-     });
-     class Qk {
-       constructor(kk) {
-         this.size = kk, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(kk) {
- ... (45 more removed lines; see GitHub link above)
+   65523: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/409.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/409.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50)

#### 1. `bundles/bloxd.io/chunks/js/409.js` (Changed code · before: `L4-L4813` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/409.js#L4-L5) · [Before (L4-L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/409.js#L4-L4813)

```diff
-   66121: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Qk
-     });
-     var rk = jk(43435),
-       Yk = jk(66125);
-     class Qk {
-       constructor(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = jk, this.Hrk = [], this._maxBlockCapacity = Rk || 64, this._selectionContent = new rk.e(1024), this._creationFunc = kk
-       }
-       update(kk, Rk, jk) {
-         Yk.d._CreateBlocks(kk, Rk, jk, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       Urk(kk) {
-         for (let Rk = 0; Rk < this.blocks.length; Rk++) {
- ... (4794 more removed lines; see GitHub link above)
+   65532: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/410.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/410.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5)

#### 1. `bundles/bloxd.io/chunks/js/410.js` (Changed code · before: `L4-L65` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/410.js#L4-L5) · [Before (L4-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/410.js#L4-L65)

```diff
-   66141: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       installImageBitmapTextureLoader: () => yk
-     });
-     var rk = jk(43212),
-       Yk = jk(43385);
-     (0, Yk.r)();
-     var Qk = jk(6239);
- 
-     function wk(kk, Rk) {
-       if ("string" === typeof kk) {
-         const jk = (0, Qk.o)(kk);
-         return jk ? new Blob([(0, Qk.d)(jk.base64)], {
-           type: jk.mimeType || Rk
-         }) : null
-       }
- ... (46 more removed lines; see GitHub link above)
+   65537: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/411.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/411.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1)

#### 1. `bundles/bloxd.io/chunks/js/411.js` (Changed code · before: `L4-L333` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/411.js#L4-L6) · [Before (L4-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/411.js#L4-L333)

```diff
-   66898: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       WorldCodeAiOutOfUsage: () => Kk
-     });
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(1528),
-       Tk = jk(1970),
-       ck = jk(2782),
-       yk = jk(1642),
-       Uk = jk(1445),
-       Ak = jk(1867),
-       Ck = jk(55608),
-       Ek = jk(55603),
-       Gk = jk(2015),
- ... (314 more removed lines; see GitHub link above)
+   65546: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/412.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/412.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc)

#### 1. `bundles/bloxd.io/chunks/js/412.js` (Changed code · before: `L4-L67` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/412.js#L4-L6) · [Before (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/412.js#L4-L67)

```diff
-   66910: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       WorldCodeAiNotEnoughGems: () => Ck
-     });
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(1528),
-       wk = jk(4655),
-       Tk = jk(1970),
-       ck = jk(1833),
-       yk = jk(4277),
-       Uk = (jk(66903), jk(1413));
-     const Ak = "\0";
- 
-     function Ck(kk) {
-       let {
- ... (48 more removed lines; see GitHub link above)
+   65552: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/413.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/413.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b)

#### 1. `bundles/bloxd.io/chunks/js/413.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/413.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/413.js#L4-L15)

```diff
-   66940: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       postprocessVertexShaderWGSL: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "postprocessVertexShader",
-       Qk = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     rk.e.ShadersStoreWGSL[Yk] || (rk.e.ShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65561: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/414.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/414.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd)

#### 1. `bundles/bloxd.io/chunks/js/414.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/414.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/414.js#L4-L15)

```diff
-   66944: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       postprocessVertexShader: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "postprocessVertexShader",
-       Qk = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     rk.e.ShadersStore[Yk] || (rk.e.ShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65564: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/415.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/415.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21)

#### 1. `bundles/bloxd.io/chunks/js/415.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/415.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/415.js#L4-L15)

```diff
-   66958: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       lod3DPixelShader: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "lod3DPixelShader",
-       Qk = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     rk.e.ShadersStore[Yk] || (rk.e.ShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65569: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/416.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/416.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b)

#### 1. `bundles/bloxd.io/chunks/js/416.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/416.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/416.js#L4-L15)

```diff
-   66965: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       lodCubePixelShader: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "lodCubePixelShader",
-       Qk = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     rk.e.ShadersStore[Yk] || (rk.e.ShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65572: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/417.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/417.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88)

#### 1. `bundles/bloxd.io/chunks/js/417.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/417.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/417.js#L4-L15)

```diff
-   66972: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       lodPixelShader: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "lodPixelShader",
-       Qk = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     rk.e.ShadersStore[Yk] || (rk.e.ShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65576: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/418.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/418.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4)

#### 1. `bundles/bloxd.io/chunks/js/418.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/418.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/418.js#L4-L15)

```diff
-   66975: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       lod3DPixelShaderWGSL: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "lod3DPixelShader",
-       Qk = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     rk.e.ShadersStoreWGSL[Yk] || (rk.e.ShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65580: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/419.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/419.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e)

#### 1. `bundles/bloxd.io/chunks/js/419.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/419.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/419.js#L4-L15)

```diff
-   66982: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       lodCubePixelShaderWGSL: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "lodCubePixelShader",
-       Qk = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     rk.e.ShadersStoreWGSL[Yk] || (rk.e.ShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65583: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/420.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/420.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35)

#### 1. `bundles/bloxd.io/chunks/js/420.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/420.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/420.js#L4-L15)

```diff
-   66989: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       lodPixelShaderWGSL: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "lodPixelShader",
-       Qk = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     rk.e.ShadersStoreWGSL[Yk] || (rk.e.ShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65592: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/421.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/421.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76)

#### 1. `bundles/bloxd.io/chunks/js/421.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/421.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/421.js#L4-L15)

```diff
-   66993: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       passPixelShaderWGSL: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "passPixelShader",
-       Qk = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     rk.e.ShadersStoreWGSL[Yk] || (rk.e.ShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65600: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/422.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/422.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6)

#### 1. `bundles/bloxd.io/chunks/js/422.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/422.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/422.js#L4-L15)

```diff
-   66999: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       passPixelShader: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "passPixelShader",
-       Qk = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     rk.e.ShadersStore[Yk] || (rk.e.ShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65603: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/423.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/423.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01)

#### 1. `bundles/bloxd.io/chunks/js/423.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/423.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/423.js#L4-L15)

```diff
-   67001: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       passCubePixelShaderWGSL: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "passCubePixelShader",
-       Qk = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     rk.e.ShadersStoreWGSL[Yk] || (rk.e.ShadersStoreWGSL[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65607: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/424.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/424.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44)

#### 1. `bundles/bloxd.io/chunks/js/424.js` (Changed code · before: `L4-L15` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/424.js#L4-L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/424.js#L4-L15)

```diff
-   67010: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       passCubePixelShader: () => wk
-     });
-     var rk = jk(43187);
-     const Yk = "passCubePixelShader",
-       Qk = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     rk.e.ShadersStore[Yk] || (rk.e.ShadersStore[Yk] = Qk);
-     const wk = {
-       name: Yk,
-       shader: Qk
-     }
+   65616: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/425.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/425.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c)

#### 1. `bundles/bloxd.io/chunks/js/425.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/425.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/425.js#L4-L5)

```diff
-   67025: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   65620: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/426.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/426.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59b)

#### 1. `bundles/bloxd.io/chunks/js/426.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/426.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/426.js#L4-L5)

```diff
-   67027: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   65626: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/427.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/427.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8eb)

#### 1. `bundles/bloxd.io/chunks/js/427.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8ebR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8eb) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/427.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/427.js#L4-L5)

```diff
-   67036: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   65633: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/428.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/428.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2e)

#### 1. `bundles/bloxd.io/chunks/js/428.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/428.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/428.js#L4-L5)

```diff
-   67040: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   65636: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/429.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/429.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982ab)

#### 1. `bundles/bloxd.io/chunks/js/429.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982ab) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/429.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/429.js#L4-L5)

```diff
-   67043: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   65640: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/430.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/430.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1)

#### 1. `bundles/bloxd.io/chunks/js/430.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/430.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/430.js#L4-L5)

```diff
-   67047: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   65642: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/431.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/431.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2)

#### 1. `bundles/bloxd.io/chunks/js/431.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/431.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/431.js#L4-L5)

```diff
-   67054: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   65650: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/432.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/432.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28)

#### 1. `bundles/bloxd.io/chunks/js/432.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/432.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/432.js#L4-L5)

```diff
-   67058: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   65659: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/433.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/433.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5)

#### 1. `bundles/bloxd.io/chunks/js/433.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/433.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/433.js#L4-L5)

```diff
-   67065: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   65664: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/434.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/434.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09)

#### 1. `bundles/bloxd.io/chunks/js/434.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/434.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/434.js#L4-L5)

```diff
-   67074: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   65667: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/435.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/435.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243ad)

#### 1. `bundles/bloxd.io/chunks/js/435.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243ad) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/435.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/435.js#L4-L5)

```diff
-   67081: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   65671: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/436.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/436.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4a)

#### 1. `bundles/bloxd.io/chunks/js/436.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/436.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/436.js#L4-L5)

```diff
-   67085: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   65673: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/437.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/437.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216f)

#### 1. `bundles/bloxd.io/chunks/js/437.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/437.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/437.js#L4-L5)

```diff
-   67088: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   65682: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/438.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/438.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f1cecb561253ad03bd37b966efb244c8bfd5eae29907489aac7580918ffc8f67)

#### 1. `bundles/bloxd.io/chunks/js/438.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f1cecb561253ad03bd37b966efb244c8bfd5eae29907489aac7580918ffc8f67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f1cecb561253ad03bd37b966efb244c8bfd5eae29907489aac7580918ffc8f67) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/438.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/438.js#L4-L5)

```diff
-   67097: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   65684: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/439.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/439.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0029d62a652f34c9ac3b8ebae8f439bd0485ea1cffafa765cf91842367a139fd)

#### 1. `bundles/bloxd.io/chunks/js/439.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0029d62a652f34c9ac3b8ebae8f439bd0485ea1cffafa765cf91842367a139fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0029d62a652f34c9ac3b8ebae8f439bd0485ea1cffafa765cf91842367a139fd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/439.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/439.js#L4-L5)

```diff
-   67106: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   65690: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/440.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/440.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2bf053dbad8dd2d457004f220a112f2ede5c9048c68988fab3c6483cfadfea15)

#### 1. `bundles/bloxd.io/chunks/js/440.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2bf053dbad8dd2d457004f220a112f2ede5c9048c68988fab3c6483cfadfea15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2bf053dbad8dd2d457004f220a112f2ede5c9048c68988fab3c6483cfadfea15) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/440.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/440.js#L4-L5)

```diff
-   67110: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   65693: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/441.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/441.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1fe773bef066cc7c4f7b7eeacdfce467a4b296ef79e5effef503a0c02473414e)

#### 1. `bundles/bloxd.io/chunks/js/441.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1fe773bef066cc7c4f7b7eeacdfce467a4b296ef79e5effef503a0c02473414eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1fe773bef066cc7c4f7b7eeacdfce467a4b296ef79e5effef503a0c02473414e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/441.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/441.js#L4-L5)

```diff
-   67116: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   65696: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/442.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/442.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3da6449088340ca464cc88a4e6f405f350c119863a7115d188757c67ea6bf557)

#### 1. `bundles/bloxd.io/chunks/js/442.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3da6449088340ca464cc88a4e6f405f350c119863a7115d188757c67ea6bf557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3da6449088340ca464cc88a4e6f405f350c119863a7115d188757c67ea6bf557) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/442.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/442.js#L4-L5)

```diff
-   67120: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   65699: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/443.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/443.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e1739a37de37d4a42b68f23eb66210d1d39869efcae3ecb57183b737df702bf4)

#### 1. `bundles/bloxd.io/chunks/js/443.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e1739a37de37d4a42b68f23eb66210d1d39869efcae3ecb57183b737df702bf4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e1739a37de37d4a42b68f23eb66210d1d39869efcae3ecb57183b737df702bf4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/443.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/443.js#L4-L5)

```diff
-   67127: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   65704: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAvSURBVAiZY3h5YPf/C3Pn/v/w+PF/Bihg/PD48X8BWVmGW6tWMfCLCTI8v/uIAQDQfhMsC1+8ywAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.61541 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/444.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/444.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7e0b0d482cad93d6a47cd2cd5d8d72261f0fc4469740046a88c9a03c08b822cc)

#### 1. `bundles/bloxd.io/chunks/js/444.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7e0b0d482cad93d6a47cd2cd5d8d72261f0fc4469740046a88c9a03c08b822ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7e0b0d482cad93d6a47cd2cd5d8d72261f0fc4469740046a88c9a03c08b822cc) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/444.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/444.js#L4-L5)

```diff
-   67133: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   65706: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQljcSGxAXsHcDeAcQ5HMsJ7B3AMSRsJNLYsqpYlBpv6pua/2/ZTGdePi/US11mdNrsbpb7z4ej6fzpeuks9/dMp/+BPNRG/UHhtf56KUMdb … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/445.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/445.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1d91de159e05364c0ef95d9406852a816183a75b6d843f615c6a3f9cda193257)

#### 1. `bundles/bloxd.io/chunks/js/445.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1d91de159e05364c0ef95d9406852a816183a75b6d843f615c6a3f9cda193257R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1d91de159e05364c0ef95d9406852a816183a75b6d843f615c6a3f9cda193257) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/445.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/445.js#L4-L5)

```diff
-   67142: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   65713: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY7w8f/5/MUUZBgAUqwNl1ncXcwAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.70912,1,0,0.70912,1,0,0.70912,1,0,0.79277,0.9 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/446.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/446.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c9dbbb7c54df298395e7edb56a5d77caa846dd2ab927aa7126ff074e1ce61ea2)

#### 1. `bundles/bloxd.io/chunks/js/446.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c9dbbb7c54df298395e7edb56a5d77caa846dd2ab927aa7126ff074e1ce61ea2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c9dbbb7c54df298395e7edb56a5d77caa846dd2ab927aa7126ff074e1ce61ea2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/446.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/446.js#L4-L5)

```diff
-   67146: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
+   65722: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY7i1atX/5xcv/mdgYPj/8sDu/wBgKgsY6yMuIAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.9375,0.50631,0.361,0.9375,0.50631 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/447.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/447.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2f69378b9d653d127b41ccead5660684d83494eb14dee127fe50bd36ff4d477a)

#### 1. `bundles/bloxd.io/chunks/js/447.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2f69378b9d653d127b41ccead5660684d83494eb14dee127fe50bd36ff4d477aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2f69378b9d653d127b41ccead5660684d83494eb14dee127fe50bd36ff4d477a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/447.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/447.js#L4-L5)

```diff
-   67148: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
+   65726: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/448.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/448.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c4e4dc1bb20b18691873779e6bb1abe70870186b6a26af70a0727363195ed811)

#### 1. `bundles/bloxd.io/chunks/js/448.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c4e4dc1bb20b18691873779e6bb1abe70870186b6a26af70a0727363195ed811R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c4e4dc1bb20b18691873779e6bb1abe70870186b6a26af70a0727363195ed811) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/448.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/448.js#L4-L5)

```diff
-   67151: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
+   65733: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVCiRY2CgK2BE5hjVmvz/9/UfAxM3E8O55jOMGIpgCmAAXSEKMCgy+o8uxkSMm4hSRD0wZIOAKEUAGl0ftSoKsxQAAAAASUVORK5CYII=","alphaCutoff":0.050 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/449.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/449.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-662155b985ce62545ec2fb3e92130106304b8881418efdd79a22b933f4ee0de3)

#### 1. `bundles/bloxd.io/chunks/js/449.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-662155b985ce62545ec2fb3e92130106304b8881418efdd79a22b933f4ee0de3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-662155b985ce62545ec2fb3e92130106304b8881418efdd79a22b933f4ee0de3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/449.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/449.js#L4-L5)

```diff
-   67157: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
+   65735: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB2SURBVCiRtZAxDsAgDANNVj6DEC9jZ+rel1Won2FNOoEghYqlt0RKbNkKAMCnID4FQcdr56KXr2m0mwuDLCEf13Brgt6t4weqqIeW6l9EwO6fKvo/0ziyBBe9kB1bmOokS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/450.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/450.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f150ee93acd8f15d7b73e9f081f1c322394ed5222497de5ac801c2cc889c5d64)

#### 1. `bundles/bloxd.io/chunks/js/450.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f150ee93acd8f15d7b73e9f081f1c322394ed5222497de5ac801c2cc889c5d64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f150ee93acd8f15d7b73e9f081f1c322394ed5222497de5ac801c2cc889c5d64) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/450.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/450.js#L4-L5)

```diff
-   67159: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
+   65737: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/451.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/451.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8b5c5ee862339df70d934e5ad63f170b6005f798983bc10ac6557b88236fb636)

#### 1. `bundles/bloxd.io/chunks/js/451.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8b5c5ee862339df70d934e5ad63f170b6005f798983bc10ac6557b88236fb636R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8b5c5ee862339df70d934e5ad63f170b6005f798983bc10ac6557b88236fb636) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/451.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/451.js#L4-L5)

```diff
-   67168: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
+   65739: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/452.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/452.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aea185569e2e4eff4c70493e8ade2dd3c50b5af098c61c5923cd0c94d783823b)

#### 1. `bundles/bloxd.io/chunks/js/452.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aea185569e2e4eff4c70493e8ade2dd3c50b5af098c61c5923cd0c94d783823bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-aea185569e2e4eff4c70493e8ade2dd3c50b5af098c61c5923cd0c94d783823b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/452.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/452.js#L4-L5)

```diff
-   67177: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
+   65744: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/453.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/453.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dddf02efb3b09ef704599ecbffdf5359d8ec083749b423207d4f36ed10ea036d)

#### 1. `bundles/bloxd.io/chunks/js/453.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dddf02efb3b09ef704599ecbffdf5359d8ec083749b423207d4f36ed10ea036dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dddf02efb3b09ef704599ecbffdf5359d8ec083749b423207d4f36ed10ea036d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/453.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/453.js#L4-L5)

```diff
-   67181: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
+   65752: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF4AAABrCAYAAAD+ZTVwAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAT+SURBVHic7Zw/iBVHHMd/m6ze5faKiF0gBznUJojYSERISJAcoga1D6lsU4igTVKYJo2NqeRKwTJIjMiFEDhFBJsgQqqgIIeFIF5xu3on3rPYN8/d2T8zszszv9+8/X3g8 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/454.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/454.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-058e84759f142a936336b5624fc73d2d13114cc825fdd782039094836a8dd32a)

#### 1. `bundles/bloxd.io/chunks/js/454.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-058e84759f142a936336b5624fc73d2d13114cc825fdd782039094836a8dd32aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-058e84759f142a936336b5624fc73d2d13114cc825fdd782039094836a8dd32a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/454.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/454.js#L4-L5)

```diff
-   67183: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
+   65756: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAeCAYAAABJ/8wUAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEjSURBVFiFY9w0Iek/AwnAr2Ae49lLt3DqMdZTYyTHTCZSNCCDm3cekKsVK2CBMb58/YFXIQ83BwpfXUUBp1q/gnmMZDuEFKChitsRDAwMDLCoM9ZTY9w/N+M/AwMDw+fPv … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/455.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/455.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f275b68823fa49dc177211dd6bf1c8acc6d4c751f1f6c71f537be6c65aa72f30)

#### 1. `bundles/bloxd.io/chunks/js/455.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f275b68823fa49dc177211dd6bf1c8acc6d4c751f1f6c71f537be6c65aa72f30R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f275b68823fa49dc177211dd6bf1c8acc6d4c751f1f6c71f537be6c65aa72f30) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/455.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/455.js#L4-L5)

```diff
-   67190: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
+   65758: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD4AAAA+CAYAAABzwahEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAG3SURBVGiB7dixTsJAGAfw+0jjZCQNEVYjL4Abq2Fy8A1kcyMObjpoJF3YXOgTsDmy8Ai4yeDiUBYnNQZ9gnOitsfZa88vgr3/b6N3/eBPr98VSGhc3L/K5OvLUT81Xg1D0 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/456.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/456.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-da13241633b5a3b46793fa576b5136fa98280641b0d83464d166c7bd0afb74c7)

#### 1. `bundles/bloxd.io/chunks/js/456.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-da13241633b5a3b46793fa576b5136fa98280641b0d83464d166c7bd0afb74c7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-da13241633b5a3b46793fa576b5136fa98280641b0d83464d166c7bd0afb74c7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/456.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/456.js#L4-L5)

```diff
-   67198: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
+   65765: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAOCAYAAAD9lDaoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVCiRYwgKiv7PAAXIbBoBqlnHGB2T+Z+BgYHh+7dPKBKcXHwMDAwMDEuXTGdkIsYkFpgJ69YtZcTlVqJMop4iFpgv0MMIJk60SUQBAGjCGCvRlcOvAAAAAElFTkSuQ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/457.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/457.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-32af998a738d5186da7018e78dd219ad1c591156902ddf1b4b2f8ca2fd38d0fa)

#### 1. `bundles/bloxd.io/chunks/js/457.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-32af998a738d5186da7018e78dd219ad1c591156902ddf1b4b2f8ca2fd38d0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-32af998a738d5186da7018e78dd219ad1c591156902ddf1b4b2f8ca2fd38d0fa) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/457.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/457.js#L4-L5)

```diff
-   67206: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   65771: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAqCAYAAABGB/BgAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAD4SURBVFiF7ZYxDoJAEEXfqpUFBQfgBsbCg1h4GwsLC09CZ4zxGBYWhhtwAAsTqTRY4CBunMJARjH8hsxfwuezf5ZxKNjcdjnAIT8CMHFjALaXGIDzKQUgCCMA4mDttGf1t … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/458.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/458.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d572be22cd0625211d9376cb85f147e454470c42159be35ae1071d626ca8eb6e)

#### 1. `bundles/bloxd.io/chunks/js/458.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d572be22cd0625211d9376cb85f147e454470c42159be35ae1071d626ca8eb6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d572be22cd0625211d9376cb85f147e454470c42159be35ae1071d626ca8eb6e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/458.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/458.js#L4-L5)

```diff
-   67208: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   65780: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zi9SgQxFIVv1lFRwUJQ8V3sV/E93MLGKRQWLAdshBXBYn0IrRadVux8EJEFC0HF37HJwN7sbDIzCSSE83XJ3JvMzZmQzBFkycbZRUFEVHz/EhHRuJ8KXfz66 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/459.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/459.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fd7e7f0210c9cf232986d5086cfc45d2c2e369aae6e6f2f504187ae58a3fd61e)

#### 1. `bundles/bloxd.io/chunks/js/459.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fd7e7f0210c9cf232986d5086cfc45d2c2e369aae6e6f2f504187ae58a3fd61eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fd7e7f0210c9cf232986d5086cfc45d2c2e369aae6e6f2f504187ae58a3fd61e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/459.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/459.js#L4-L5)

```diff
-   67214: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
+   65788: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYAx1NSAPri6wA/y8MA1sEa4oTj3EEAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/460.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/460.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-842b47ef8ddf75174894fcd001a52c4da52e528f2713ac4a93758e6a30b4e0b6)

#### 1. `bundles/bloxd.io/chunks/js/460.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-842b47ef8ddf75174894fcd001a52c4da52e528f2713ac4a93758e6a30b4e0b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-842b47ef8ddf75174894fcd001a52c4da52e528f2713ac4a93758e6a30b4e0b6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/460.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/460.js#L4-L5)

```diff
-   67217: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
+   65792: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY4wvV/i/TSCfgUWImyFEto4BACzPBDzVKZ6iAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/461.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/461.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-72197c965f956cecdb81542ee394f475c98ba4ccdff2cb934b432f730322359a)

#### 1. `bundles/bloxd.io/chunks/js/461.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-72197c965f956cecdb81542ee394f475c98ba4ccdff2cb934b432f730322359aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-72197c965f956cecdb81542ee394f475c98ba4ccdff2cb934b432f730322359a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/461.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/461.js#L4-L5)

```diff
-   67226: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
+   65794: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5ScOes/AwMDw/P0NEbR9v7/DAwMDEwMWAAAyvYGLkl26sMAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/462.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/462.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6f7d7a36249acd85917af86f015497553f5d65d5a45bcc3f97d52654ed0c8013)

#### 1. `bundles/bloxd.io/chunks/js/462.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6f7d7a36249acd85917af86f015497553f5d65d5a45bcc3f97d52654ed0c8013R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6f7d7a36249acd85917af86f015497553f5d65d5a45bcc3f97d52654ed0c8013) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/462.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/462.js#L4-L5)

```diff
-   67233: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
+   65799: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEwAAAACCAYAAADyxTo3AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEuSURBVCiR7dBNK8MBAIDx579mzMbe/pumLdOWvB3cJ0Y5eD24jYNSCq24oNQuLkzZiMvKMqG0ZG2tVtrBWa0WUiQOa4QwL6UYc3VRPoDnGzw/YXktmDcaDNRW1xDdT/KXN … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/463.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/463.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-58f15574a2aae33bb7c7168451b22140ad77dc7d9677c74cfada044316ec0abf)

#### 1. `bundles/bloxd.io/chunks/js/463.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-58f15574a2aae33bb7c7168451b22140ad77dc7d9677c74cfada044316ec0abfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-58f15574a2aae33bb7c7168451b22140ad77dc7d9677c74cfada044316ec0abf) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/463.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/463.js#L4-L5)

```diff
-   67240: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
+   65801: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoqnD+zwAFdR17GdH50suWw/kMDAwMT6MiGUXb+1HEXlcWMjIxUBGwMDAwMCj/eIIiiM7/9/U7UYZR32WEwPPUJEZ0sdeVhRhiRBmGLQKwqaO+N798/ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/464.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/464.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c6888d872fdf7a7053487b02f39acb0c04a3fc976af596f054729e657d259bd)

#### 1. `bundles/bloxd.io/chunks/js/464.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c6888d872fdf7a7053487b02f39acb0c04a3fc976af596f054729e657d259bdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c6888d872fdf7a7053487b02f39acb0c04a3fc976af596f054729e657d259bd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/464.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/464.js#L4-L5)

```diff
-   67249: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
+   65803: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGDSURBVGiB7ZixSgNBEIb/OcZC7IQUgvgivoSNlb0WNl55T5AytfZWNnkJX0QEkYN0wcLgWpiTRVPk7v83DnIfhM1CMjez/8zcsHZ2/5BAML84t8l0Rtlom1piwx+fnhkbM … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/465.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/465.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1fb3427ebb56d7b76a1e82dc69b342571d7f1bf34919cb951b15e05867e3144b)

#### 1. `bundles/bloxd.io/chunks/js/465.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1fb3427ebb56d7b76a1e82dc69b342571d7f1bf34919cb951b15e05867e3144bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1fb3427ebb56d7b76a1e82dc69b342571d7f1bf34919cb951b15e05867e3144b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/465.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/465.js#L4-L5)

```diff
-   67256: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
+   65810: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAJCAYAAAD+WDajAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABMSURBVBiVY3QIZf/f6pvDgA6s43oZmTBEkQDLgdU/GT/YffqPLOidO5uRgYGBgYWBgYFBgJ8Pq068xuK3k4GBgeHDx0+4JXHZiRcAADlyDh3q8hR1AAAAAElFTkSuQmCC" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/466.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/466.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-87ffadfcfee0c910b01ec7ee92d8d691dcea6a5d5e8e4091c691da3a83eeb581)

#### 1. `bundles/bloxd.io/chunks/js/466.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-87ffadfcfee0c910b01ec7ee92d8d691dcea6a5d5e8e4091c691da3a83eeb581R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-87ffadfcfee0c910b01ec7ee92d8d691dcea6a5d5e8e4091c691da3a83eeb581) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/466.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/466.js#L4-L5)

```diff
-   67259: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
+   65814: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAJCAYAAAAPU20uAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABfSURBVBiVYwzKkvnPgAbevX7NwMDAwNDqm8PAwsvLgiL5+fMfFD4LugBM94HVPxk/2H36z4RuPDIQ4OdjwKuAgYEB0w3vXqMpQHfDgdU/GWHsDx8/4bdCgJ+PkAsYGAA3k … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/467.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/467.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7f2827a8cc49f8cff6e408a7368548acafdebebc2b31881be32bff284c097a7d)

#### 1. `bundles/bloxd.io/chunks/js/467.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7f2827a8cc49f8cff6e408a7368548acafdebebc2b31881be32bff284c097a7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7f2827a8cc49f8cff6e408a7368548acafdebebc2b31881be32bff284c097a7d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/467.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/467.js#L4-L5)

```diff
-   67264: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
+   65821: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAWCAYAAADeiIy1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAH0SURBVEiJzVQxiNRAFH0jKbYRDQjCapmBRVmLS5FKBiFXWITbZkGwTSPYbW21rXZXpt0qzcqVN3AM2qTwilvuWIilLiwIWdlmu2/hTpxNsu54pPA1yc//w38v//1hPFXUD … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/468.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/468.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2861c4ab0d8b7254004702b9b7f6bf200db00351d19e500833e6fe43d21c30e2)

#### 1. `bundles/bloxd.io/chunks/js/468.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2861c4ab0d8b7254004702b9b7f6bf200db00351d19e500833e6fe43d21c30e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2861c4ab0d8b7254004702b9b7f6bf200db00351d19e500833e6fe43d21c30e2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/468.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/468.js#L4-L5)

```diff
-   67270: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
+   65823: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAABCAYAAAAMwoR9AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAwSURBVAiZASUA2v8A/wCZ/x+Rpf//ADP//wAA/8z////l/fP/P+/J/yWrwf/M/zP/t8EZO2UdOzkAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.14287 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/469.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/469.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ed3052752144c0082eaaab2c7750e9c409f8cd12c4384fec8b79198f4887e238)

#### 1. `bundles/bloxd.io/chunks/js/469.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ed3052752144c0082eaaab2c7750e9c409f8cd12c4384fec8b79198f4887e238R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ed3052752144c0082eaaab2c7750e9c409f8cd12c4384fec8b79198f4887e238) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/469.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/469.js#L4-L5)

```diff
-   67277: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   65829: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAoCAYAAAC8cqlMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAElSURBVFiFY2SgEOisP/wfn/yVQFtGepjJRKolgxWMemSwAZaBdgADAwOD0tTtKHni27MvJKm/l+3JOBoj1ARcUjwUmzFsYoTR++PZ/wwMDAyz+dRRJFI/3UTh00p+K78xy … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/470.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/470.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-48d74638e7768e764c4880e2eaa940d4230cb829772ffee0b6097bb49e982db3)

#### 1. `bundles/bloxd.io/chunks/js/470.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-48d74638e7768e764c4880e2eaa940d4230cb829772ffee0b6097bb49e982db3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-48d74638e7768e764c4880e2eaa940d4230cb829772ffee0b6097bb49e982db3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/470.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/470.js#L4-L5)

```diff
-   67284: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAvSURBVAiZY3h5YPf/C3Pn/v/w+PF/Bihg/PD48X8BWVmGW6tWMfCLCTI8v/uIAQDQfhMsC1+8ywAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.61541 … [truncated]
+   65831: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAIQSURBVGiB7ZgxS8NAFMffSZKCgp/CwcHJwUUHJyMoitWhKIibg5uDk2NnJx3ERQSlg61YWjWC0sXVydFPUVBoUoiDPchdc3dJ7mhDeL/tkutd3/vf5d79CWhSWV8Oo+1aq … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/471.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/471.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-061e954d42edaef8191f33b56dd45e1b8c0f10af93d355afe12313dfc3bf635a)

#### 1. `bundles/bloxd.io/chunks/js/471.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-061e954d42edaef8191f33b56dd45e1b8c0f10af93d355afe12313dfc3bf635aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-061e954d42edaef8191f33b56dd45e1b8c0f10af93d355afe12313dfc3bf635a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/471.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/471.js#L4-L5)

```diff
-   67291: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQljcSGxAXsHcDeAcQ5HMsJ7B3AMSRsJNLYsqpYlBpv6pua/2/ZTGdePi/US11mdNrsbpb7z4ej6fzpeuks9/dMp/+BPNRG/UHhtf56KUMdb … [truncated]
+   65834: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAPWSURBVFiF3ZdbaBxlFIC/TWazk73imDQslazUEmgDqVECsSEPgkEQKfrQIl5AWSo2pn2xt9gmkiamaWy9NAEjkjSUIDFRlAh98TG0DyoI4oulxiRGI9ZOdrM7k393NqwP6 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/472.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/472.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-afb2d50ac7e9f46109f6d45c8f42750638b70f102a6df766b05ba6385d313f20)

#### 1. `bundles/bloxd.io/chunks/js/472.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-afb2d50ac7e9f46109f6d45c8f42750638b70f102a6df766b05ba6385d313f20R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-afb2d50ac7e9f46109f6d45c8f42750638b70f102a6df766b05ba6385d313f20) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/472.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/472.js#L4-L5)

```diff
-   67293: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY7w8f/5/MUUZBgAUqwNl1ncXcwAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.70912,1,0,0.70912,1,0,0.70912,1,0,0.79277,0.9 … [truncated]
+   65843: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAA4CAYAAABQZsDpAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANySURBVGiB3Vm/ixNREJ7Vl8idtlaKhYU2AbFI5X9wcCBYCWdznCJaWAQhYHGkOBBF8BoRUZsE0gpC/gOrCBKwkCvsrGz1DpM9ziKZ9e28eTsvu7NJ3K/Jj/dr9n3fzHszG … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/473.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/473.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-117bc8cf7ce14eadd4358aebd49dc9fcc9bb3076ea279421ebbf60b79e79b026)

#### 1. `bundles/bloxd.io/chunks/js/473.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-117bc8cf7ce14eadd4358aebd49dc9fcc9bb3076ea279421ebbf60b79e79b026R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-117bc8cf7ce14eadd4358aebd49dc9fcc9bb3076ea279421ebbf60b79e79b026) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/473.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/473.js#L4-L5)

```diff
-   67295: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY7i1atX/5xcv/mdgYPj/8sDu/wBgKgsY6yMuIAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.9375,0.50631,0.361,0.9375,0.50631 … [truncated]
+   65851: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAANCAYAAABy6+R8AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB4SURBVCiRY2AYfoARXcAixuo/AwMDw9fXHxjYuDkYGBgYGH59/cHALSrAwMDAwHBiyTFGFlymXd55DcVAmGFYga67Fk5JmBwTugTMSdgATA5DEzEAQ9Ovrz9wKobJYWjiF … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/474.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/474.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ab2372663361e2720fcf2603ee36615e7f8395ce174dabb31ab36c93d6a6b66a)

#### 1. `bundles/bloxd.io/chunks/js/474.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ab2372663361e2720fcf2603ee36615e7f8395ce174dabb31ab36c93d6a6b66aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ab2372663361e2720fcf2603ee36615e7f8395ce174dabb31ab36c93d6a6b66a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/474.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/474.js#L4-L5)

```diff
-   67300: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
+   65856: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE0AAAABCAYAAACbkyOnAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEXSURBVBiVdcE9LwNhAMDxv/Z6KvdSvZ6USNOIRGKxiEnEYkMHpn4BC0obiUlj8tZSX0BCTJKGIDZWwiYMEglhs5RGe889pz0+gd+vZWOv/DuSVDAtm8rtOTfqEPePOaT0M … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/475.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/475.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-558b39b2568be22f70eebd7c406a9413f558ca83f1b65509ad90dc9f08db638f)

#### 1. `bundles/bloxd.io/chunks/js/475.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-558b39b2568be22f70eebd7c406a9413f558ca83f1b65509ad90dc9f08db638fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-558b39b2568be22f70eebd7c406a9413f558ca83f1b65509ad90dc9f08db638f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/475.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/475.js#L4-L5)

```diff
-   67304: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVCiRY2CgK2BE5hjVmvz/9/UfAxM3E8O55jOMGIpgCmAAXSEKMCgy+o8uxkSMm4hSRD0wZIOAKEUAGl0ftSoKsxQAAAAASUVORK5CYII=","alphaCutoff":0.050 … [truncated]
+   65859: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAABCAYAAADq6085AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVAiZATEAzv8B9Ke5//lBEQD1VWYA0wwrADMxNQDo4N4AC/P/ACOSdACgm5kANVRKAPLu7AAGX5UAEdoULN8RPVsAAAAASUVORK5CYII=","alphaCutoff":0,"ve … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/476.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/476.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4a563a3833ef61c9c9db235ccfa529372fea42ea638be7f61854205c0b0acf4)

#### 1. `bundles/bloxd.io/chunks/js/476.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4a563a3833ef61c9c9db235ccfa529372fea42ea638be7f61854205c0b0acf4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a4a563a3833ef61c9c9db235ccfa529372fea42ea638be7f61854205c0b0acf4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/476.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/476.js#L4-L5)

```diff
-   67310: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB2SURBVCiRtZAxDsAgDANNVj6DEC9jZ+rel1Won2FNOoEghYqlt0RKbNkKAMCnID4FQcdr56KXr2m0mwuDLCEf13Brgt6t4weqqIeW6l9EwO6fKvo/0ziyBBe9kB1bmOokS … [truncated]
+   65863: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG0AAAANCAYAAACjDOAMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJjSURBVFiF7ZbNS1RhFIefiaCU/IohSxsiBElosBknN8L4BS10lYES2N6dK/FvCFftZm8gBuZqWgh9KLRJU0MhGQiRsdFksJpkRlenhZ7hXufet7mzqrjP8j7vub/FgcMPf … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/477.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/477.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-58cba4d5cb9244bd5351c2f0eb16136c83990ed3c972bf5eea185d036b2ae008)

#### 1. `bundles/bloxd.io/chunks/js/477.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-58cba4d5cb9244bd5351c2f0eb16136c83990ed3c972bf5eea185d036b2ae008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-58cba4d5cb9244bd5351c2f0eb16136c83990ed3c972bf5eea185d036b2ae008) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/477.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/477.js#L4-L5)

```diff
-   67315: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
+   65871: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAOCAYAAAD9lDaoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVCiRYwgKiv7PAAXIbBoBqlnHGB2T+Z+BgYHh+7dPKBKcXHwMDAwMDEuXTGdkIsYkFpgJ69YtZcTlVqJMop4iFpgv0MMIJk60SUQBAGjCGCvRlcOvAAAAAElFTkSuQ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/478.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/478.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-64b1bb189681a912a3d10d7c932433375c0ba1727be4ca8d957ee1e306f77fc2)

#### 1. `bundles/bloxd.io/chunks/js/478.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-64b1bb189681a912a3d10d7c932433375c0ba1727be4ca8d957ee1e306f77fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-64b1bb189681a912a3d10d7c932433375c0ba1727be4ca8d957ee1e306f77fc2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/478.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/478.js#L4-L5)

```diff
-   67321: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
+   65878: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABCSURBVBiVY1RSVv7PAAWXr1yHMRl0dTTh7Ht37zIyMRAJiFbI+PX7L7jVyNYhO4Obk40GVrPgsg5ZnCQTiVZINAAAQoERlZZrqhQAAAAASUVORK5CYII=","alphaCutof … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/479.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/479.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33a5343617d53ddfdef739a99bd3b3ee8f2a1cdfc385737af12cfa44d12ac4d7)

#### 1. `bundles/bloxd.io/chunks/js/479.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33a5343617d53ddfdef739a99bd3b3ee8f2a1cdfc385737af12cfa44d12ac4d7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33a5343617d53ddfdef739a99bd3b3ee8f2a1cdfc385737af12cfa44d12ac4d7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/479.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/479.js#L4-L5)

```diff
-   67330: kk => {
-     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
+   65882: EE => {
+     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAYAAADE6YVjAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC+SURBVEiJY2xpn/qfgQhQU5nNSIra/XMz/jMwMDA4Js9gZCJGE6WABcaYN6cPq4KklCI4+/2bV0Qb7Jg8gxHDEmJAb28jIxHKMABJlpASJ8h8+sYJMYCUOCHbEorjBDkV4 … [truncated]
```
