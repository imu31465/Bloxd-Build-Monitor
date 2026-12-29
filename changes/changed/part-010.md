# Changed — Bundle Modifications Report (Part 010 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `10 / 93` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (126 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 26. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L578-L601` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L176-L179) · [Before (L578-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L578-L601)

```diff
-     function kZ(ZZ) {
-       let {
-         product: fZ,
-         draft: QZ,
-         write: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, yZ.J)(), {
-         userContext: GZ
-       } = (0, IZ.d)(), {
-         busy: pZ,
-         asking: NZ,
-         act: CZ
-       } = aZ;
-       return (0, cZ.jsxs)(gZ.U, {
- ... (8 more removed lines; see GitHub link above)
+     function Yk(kk, ek) {
+       if (null === kk || void 0 === kk) return !1;
+       const Ck = Tk();
+       return null === Ck ? ek(kk) : `${kk}` === `${Ck}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L605-L635` → after: `L183-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L183-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L183-L193) · [Before (L605-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L605-L635)

```diff
-       let {
-         product: fZ,
-         write: QZ,
-         onEdit: aZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, yZ.J)(), NZ = (0, PZ.k)(), IZ = "rejected" === fZ.status ? fZ.draft : null;
-       return (0, cZ.jsxs)("div", {
-         className: sZ()("CreatorProductRowOwner", {
-           CreatorProductRowOwnerRejected: null !== IZ
-         }),
-         children: [(0, pZ.d)(fZ) && (0, cZ.jsx)(UZ, {
-           product: fZ,
-           write: QZ
-         }), null !== IZ && (0, cZ.jsx)(kZ, {
- ... (15 more removed lines; see GitHub link above)
+       let ek = Tk();
+       return Sk.c.subscribe("_spectatorHud", (() => {
+         const Ck = Tk();
+         Ck !== ek && (ek = Ck, kk(Ck))
+       }))
+     }
+   },
+   13772: (kk, ek, Ck) => {
+     function Xk(kk, ek) {
+       return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(ek * kk.length))]
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L638-L660` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L196) · [Before (L638-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L638-L660)

```diff
-       var fZ;
-       let {
-         listing: QZ,
-         sku: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, yZ.J)();
-       return (0, cZ.jsxs)("div", {
-         className: "CreatorProductRowText",
-         children: [(0, cZ.jsx)("div", {
-           className: "CreatorProductRowName",
-           children: null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : aZ
-         }), null !== QZ && "" !== QZ.description && (0, cZ.jsx)("div", {
-           className: "CreatorProductRowDescription",
-           children: QZ.description
- ... (7 more removed lines; see GitHub link above)
+       return kk.toFixed(1)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L663-L691` → after: `L230-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L230-L233) · [Before (L663-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L663-L691)

```diff
-     function OZ(ZZ) {
-       let {
-         field: fZ,
-         kind: QZ,
-         draft: aZ,
-         assets: sZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, yZ.J)();
-       switch (fZ) {
-         case "name":
-           return (0, cZ.jsx)(cZ.Fragment, {
-             children: aZ.name
-           });
-         case "description":
- ... (13 more removed lines; see GitHub link above)
+     function uk() {
+       let kk = 0;
+       return ek => {
+         kk >= ik || (kk++, (0, wk.i)("frame", `${ek} at ${(0,Tk.c)(performance.now())} ms${kk===ik?" (last of these lines)":""}`))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L695-L719` → after: `L237-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L237-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L237-L255) · [Before (L695-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L695-L719)

```diff
-     function FZ(ZZ) {
-       let {
-         kind: fZ,
-         live: QZ,
-         draft: aZ,
-         assets: sZ
-       } = ZZ;
-       const {
-         t: pZ
-       } = (0, yZ.J)();
-       return (0, cZ.jsx)("dl", {
-         className: "CreatorProductDevChange",
-         children: (0, DZ.f)(QZ, aZ).map((ZZ => (0, cZ.jsxs)(GZ.Fragment, {
-           children: [(0, cZ.jsx)("dt", {
-             children: pZ(`creatorMonetise:devNew_${ZZ}`)
-           }), (0, cZ.jsx)("dd", {
- ... (9 more removed lines; see GitHub link above)
+     function Kk() {
+       if (dk = 0, Gk) return;
+       Gk = !0, document.hidden && (Vk = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (Vk = performance.now(), Yk = null) : Yk = performance.now()
+       }));
+       const kk = uk();
+       Xk.k.subscribe("cameraZoomSet", (ek => {
+         0 === dk && ek > 0 ? kk(`zoom left first person (to ${ek.toFixed(1)})`) : dk > 0 && 0 === ek && kk("zoom back to first person"), dk = ek
+       }));
+       const ek = uk(),
+         Ck = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L722-L768` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L258-L259) · [Before (L722-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L722-L768)

```diff
-     function TZ(ZZ) {
-       let {
-         product: fZ,
-         assets: QZ,
-         write: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, yZ.J)(), {
-         userContext: GZ
-       } = (0, IZ.d)(), {
-         busy: NZ,
-         asking: CZ,
-         act: KZ,
-         ask: vZ
-       } = aZ;
- ... (31 more removed lines; see GitHub link above)
+     function Qk(kk, ek, Ck) {
+       (0, wk.n)("frame") && (0, wk.i)("frame", `${kk} prewarm ${ek} after ${Math.round(Ck)} ms, at ${(0,Tk.c)(performance.now())} ms`)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L771-L772` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L262-L263) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L771-L772)

```diff
-     function RZ(ZZ, fZ, QZ, aZ) {
-       return !fZ || aZ || QZ && !ZZ.disabledByDeveloper ? QZ && (0, DZ.c)(ZZ, !1) ? "owner" : null : "developer"
+     function Jk(kk, ek) {
+       (0, wk.n)("frame") && (0, wk.i)("frame", `chat effect prewarm scope ${kk}, worn in the room: [${ek.join(", ")}], at ${(0,Tk.c)(performance.now())} ms`)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L775-L799` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L266-L270) · [Before (L775-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L775-L799)

```diff
-     function mZ(ZZ) {
-       let {
-         product: fZ,
-         seller: QZ,
-         write: aZ
-       } = ZZ;
-       const {
-         userContext: sZ
-       } = (0, IZ.d)(), {
-         busy: GZ,
-         asking: pZ,
-         act: yZ,
-         ask: rZ
-       } = aZ;
-       return null === QZ ? null : (0, cZ.jsx)(LZ.e, {
-         product: fZ,
- ... (9 more removed lines; see GitHub link above)
+     function Pk(kk, ek, Ck) {
+       if ((0, wk.n)("frame")) {
+         const Xk = "menu" === Ck ? "for the menu's tiles" : "for a player present";
+         (0, wk.i)("frame", `chat effect prewarm drew ${kk} ${Xk} after ${Math.round(ek)} ms, at ${(0,Tk.c)(performance.now())} ms`)
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L802-L931` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L273-L275) · [Before (L802-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L802-L931)

```diff
-     function lZ(ZZ) {
-       let {
-         product: fZ,
-         count: QZ,
-         isOwn: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, yZ.J)();
-       if (null === fZ.live) return null;
-       if ("product" === fZ.kind) return (0, cZ.jsx)(tZ, {
-         schematicId: fZ.schematicId,
-         sku: fZ.sku,
-         name: fZ.live.name,
-         count: QZ,
-         isOwn: aZ
- ... (114 more removed lines; see GitHub link above)
+     function xk(kk, ek, Ck) {
+       (0, wk.n)("frame") && (0, wk.i)("frame", `emote wheel drawn closed (opacity ${Ck}) ${kk} after ${Math.round(ek)} ms, at ${(0,Tk.c)(performance.now())} ms`)
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L933-L950` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L277-L278) · [Before (L933-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L933-L950)

```diff
-     function IZ(ZZ) {
-       let {
-         product: fZ,
-         disabled: QZ,
-         act: sZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, aZ.J)(), {
-         userContext: IZ
-       } = (0, pZ.d)(), CZ = (0, NZ.k)();
-       return (0, gZ.jsx)(GZ.d, {
-         disabled: QZ || CZ,
-         onClick: CZ ? void 0 : () => {
-           sZ((0, yZ.w)(IZ, fZ, !0))
-         },
- ... (2 more removed lines; see GitHub link above)
+     function ck(kk, ek, Ck) {
+       (0, wk.n)("frame") && (0, wk.i)("frame", `join wait prewarm ${kk} ${ek} after ${Math.round(Ck)} ms, at ${(0,Tk.c)(performance.now())} ms`)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L953-L985` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L281-L282) · [Before (L953-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L953-L985)

```diff
-     function CZ(ZZ) {
-       let {
-         product: fZ,
-         disabled: QZ,
-         asDeveloper: sZ,
-         askStop: NZ,
-         act: CZ
-       } = ZZ;
-       const {
-         t: KZ
-       } = (0, aZ.J)(), {
-         userContext: vZ
-       } = (0, pZ.d)();
-       return (0, rZ.s)(fZ, sZ) ? (0, gZ.jsxs)("div", {
-         className: "CreatorProductSaleActions",
-         children: ["approved" === fZ.status && (0, gZ.jsx)(GZ.P, {
- ... (17 more removed lines; see GitHub link above)
+     function Ak() {
+       (0, wk.n)("frame") && (0, wk.i)("frame", `join wait prewarm off (joinWarm=off), at ${(0,Tk.c)(performance.now())} ms`)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L988-L1021` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L285-L286) · [Before (L988-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L988-L1021)

```diff
-     function KZ(ZZ) {
-       let {
-         product: fZ,
-         saving: QZ,
-         answer: aZ,
-         act: GZ,
-         onKeep: rZ
-       } = ZZ;
-       const {
-         userContext: NZ
-       } = (0, pZ.d)(), {
-         confirmText: IZ,
-         cancelText: CZ,
-         ...KZ
-       } = (0, yZ.q)(fZ, !1);
-       return (0, gZ.jsx)(sZ.f, {
- ... (18 more removed lines; see GitHub link above)
+     function yk() {
+       (0, wk.n)("frame") && (0, wk.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Tk.c)(performance.now())} ms`)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1023-L1036` → after: `L288-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L288-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L288-L294) · [Before (L1023-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1023-L1036)

```diff
-   },
-   10440: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => gZ,
-       g: () => IZ,
-       j: () => CZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1509),
-       pZ = QZ(10409),
-       yZ = QZ(10415),
-       rZ = QZ(10214),
-       NZ = QZ(1395);
+     const Uk = 1e3,
+       Rk = 5e3,
+       lk = {
+         watching: !1,
+         longestMs: 0,
+         frames: 0
+       };
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1039-L1052` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L297-L298) · [Before (L1039-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1039-L1052)

```diff
-       let {
-         product: fZ,
-         inReviewQueue: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, GZ.J)();
-       return (0, NZ.jsx)("span", {
-         className: "CreatorProductBadges",
-         children: (0, pZ.j)(fZ, QZ).map((ZZ => (0, NZ.jsx)("span", {
-           className: sZ()("CreatorProductBadge", `CreatorProductBadge_${ZZ}`),
-           children: aZ(`creatorMonetise:badge_${ZZ}`)
-         }, ZZ)))
-       })
+       var ek;
+       lk.watching && (lk.frames++, lk.longestMs = Math.max(lk.longestMs, kk), null !== (ek = Zk) && void 0 !== ek && ek.tailOver && Lk())
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1056-L1067` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L306) · [Before (L1056-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1056-L1067)

```diff
-       let {
-         product: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, GZ.J)();
-       return null === fZ.rejectionReason ? null : (0, NZ.jsx)("div", {
-         className: "CreatorProductRejection",
-         children: "" === fZ.rejectionReason ? QZ("creatorMonetise:rejectedNoReason") : QZ("creatorMonetise:rejectedBecause", {
-           reason: fZ.rejectionReason
-         })
-       })
+       nk = kk
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1071-L1101` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L310) · [Before (L1071-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1071-L1101)

```diff
-       let {
-         product: fZ,
-         action: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, GZ.J)(), sZ = function(ZZ) {
-         return "approved" === ZZ.status ? null !== ZZ.draft ? null : (0, pZ.p)(ZZ) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, pZ.z)(ZZ) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === ZZ.status ? "creatorMonetis … [truncated]
-       }(fZ), CZ = (0, pZ.z)(fZ);
-       return (0, NZ.jsxs)("div", {
-         className: "CreatorProductStatusLine",
-         children: [(0, NZ.jsx)(gZ, {
-           product: fZ,
-           inReviewQueue: !1
-         }), null !== sZ && (0, NZ.jsxs)("span", {
-           className: "CreatorProductStatusLineText",
- ... (15 more removed lines; see GitHub link above)
+       return kk.join(",")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1103-L1113` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L312) · [Before (L1103-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1103-L1113)

```diff
-   },
-   10214: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => rZ
-     });
-     QZ(10169);
-     var aZ = QZ(1509),
-       sZ = QZ(2261),
-       GZ = QZ(10165),
-       pZ = QZ(1395);
-     const yZ = "help@bloxd.io";
+     let rk = null;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1116-L1236` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L315) · [Before (L1116-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1116-L1236)

```diff
-       let {
-         translationKey: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, aZ.J)(), rZ = (0, GZ.k)(), [NZ, gZ] = (0, sZ.c)(QZ, fZ, "email");
-       return (0, pZ.jsxs)(pZ.Fragment, {
-         children: [NZ, rZ && (0, pZ.jsx)("span", {
-           className: "StudioMonetiseLink StudioMonetiseLinkOff",
-           children: yZ
-         }), !rZ && (0, pZ.jsx)("a", {
-           className: "StudioMonetiseLink",
-           href: `mailto:${yZ}`,
-           children: yZ
-         }), gZ]
-       })
- ... (105 more removed lines; see GitHub link above)
+       rk = kk
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1240-L1251` → after: `L319-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L319-L322) · [Before (L1240-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1240-L1251)

```diff
-       var QZ, aZ;
-       return {
-         title: "creatorMonetise:stopTitle",
-         subtitle: `creatorMonetise:${fZ?"stopLineDev":"stopLine"}_${ZZ.kind}`,
-         textOpts: {
-           title: {
-             name: null !== (QZ = null === (aZ = ZZ.live) || void 0 === aZ ? void 0 : aZ.name) && void 0 !== QZ ? QZ : ZZ.sku
-           }
-         },
-         confirmText: "creatorMonetise:stop",
-         cancelText: "creatorMonetise:keepSelling",
-         tone: "destructive"
+       fk = {
+         atMs: performance.now(),
+         by: kk,
+         slots: bk(ek)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1254-L1255` → after: `L325-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L325-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L325-L358) · [Before (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1254-L1255)

```diff
-     async function vZ(ZZ) {
-       return !0 === await aZ.NotificationProvider.showPromptPopup(KZ(ZZ, !0)).getResult()
+ 
+     function Lk() {
+       var kk;
+       const ek = Zk;
+       if (null === ek) return;
+       Zk = null, null !== ek.timer && clearTimeout(ek.timer);
+       const {
+         longestMs: Ck,
+         frames: Xk
+       } = lk;
+       lk.watching = !1;
+       const Sk = performance.now(),
+         Gk = null !== (kk = ek.closedMs) && void 0 !== kk ? kk : Sk,
+         Vk = `to ${Math.round(Sk-Gk)} ms after its close ${Math.round(Gk-ek.openedMs)} ms in`,
+         Yk = 0 === Xk ? "no drawn frames counted" : `longest frame ${(0,Tk.c)(Ck)} ms of ${Xk}`;
+       ak++, (0, wk.i)("frame", `${ek.text}; ${Yk} ${Vk}${ak===ik?" (last of these lines)":""}`)
+ ... (18 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1259-L1261` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L362-L366) · [Before (L1259-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1259-L1261)

```diff
-       aZ.NotificationProvider.showAlertPopup({
-         title: ZZ
-       })
+       jk("open", kk);
+       const ek = Zk;
+       null !== ek && null === ek.closedMs && (ek.closedMs = performance.now(), ek.timer = setTimeout((() => {
+         ek.tailOver = !0, ek.timer = setTimeout(Lk, Rk)
+       }), Uk))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1264` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L369) · [Before (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1264)

```diff
-   10236: (ZZ, fZ, QZ) => {
+   43165: (kk, ek, Ck) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1268` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L373-L374) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1268)

```diff
-       F: () => gZ,
+       E: () => nk,
+       c: () => Vk,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1270-L1273` → after: `L376-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L376-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L376-L380) · [Before (L1270-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1270-L1273)

```diff
-       i: () => yZ,
-       l: () => qZ,
-       n: () => uZ,
-       r: () => NZ,
+       f: () => yk,
+       g: () => Ak,
+       k: () => Rk,
+       o: () => Uk,
+       s: () => Pk,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1277-L1294` → after: `L384-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L384-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L384-L393) · [Before (L1277-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1277-L1294)

```diff
-     var aZ = QZ(10230),
-       sZ = QZ(10249),
-       GZ = QZ(10245),
-       pZ = QZ(10409);
-     const yZ = {
-         nameMax: aZ.p,
-         descriptionMax: aZ.h,
-         productMin: aZ.q.product.min.toLocaleString(),
-         productMax: aZ.q.product.max.toLocaleString(),
-         membershipMin: aZ.q.membership.min,
-         membershipMax: aZ.q.membership.max,
-         skusMax: aZ.l,
-         pendingMax: aZ.j
-       },
-       rZ = {
-         product: "Gold Coin",
- ... (2 more removed lines; see GitHub link above)
+     var Xk = Ck(1941),
+       Sk = Ck(43173),
+       Tk = Ck(26);
+     const wk = "clientGameCraftableMarksChanged",
+       ik = "clientGameCraftableLocksChanged",
+       Gk = "clientGameCraftableOrderChanged",
+       Vk = "selectCraftable";
+     let Yk = new Set,
+       dk = new Map,
+       uk = new Map;
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1296-L1298` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L395-L396) · [Before (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1296-L1298)

```diff
-     function NZ(ZZ, fZ) {
-       var QZ;
-       return null !== (QZ = (0, GZ.o)(fZ)) && void 0 !== QZ ? QZ : rZ[ZZ]
+     function Kk() {
+       return Yk
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1302-L1308` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L400-L401) · [Before (L1302-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1302-L1308)

```diff
-       return {
-         sku: "",
-         name: "",
-         description: "",
-         icon: rZ[ZZ],
-         price: String(aZ.q[ZZ].min)
-       }
+       const ek = new Set(kk);
+       (0, Sk.b)(ek, Yk) || (Yk = ek, Tk.k.Xd(wk, Yk))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1311-L1313` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L404-L405) · [Before (L1311-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1311-L1313)

```diff
-     function IZ(ZZ) {
-       var fZ;
-       return null !== (fZ = ZZ.draft) && void 0 !== fZ ? fZ : ZZ.live
+     function Jk() {
+       return dk
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1317-L1327` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L409) · [Before (L1317-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1317-L1327)

```diff
-       const fZ = IZ(ZZ);
-       return null === fZ ? {
-         ...gZ(ZZ.kind),
-         sku: ZZ.sku
-       } : {
-         sku: ZZ.sku,
-         name: fZ.name,
-         description: fZ.description,
-         icon: fZ.icon,
-         price: String(fZ.price)
-       }
+       0 === kk.size && 0 === dk.size || (dk = new Map(kk), Tk.k.Xd(ik, dk))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1330-L1331` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L412-L413) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1330-L1331)

```diff
-     function KZ(ZZ) {
-       return ZZ.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, aZ.r).replace(/_+$/, "")
+     function xk() {
+       return uk
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1335-L1336` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L417) · [Before (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1335-L1336)

```diff
-       const fZ = ZZ.replace(/\s/g, "");
-       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(fZ) ? Number(fZ.replace(/[,.']/g, "")) : NaN
+       kk.length === uk.size && kk.every(((kk, ek) => uk.get(kk) === ek)) || (uk = new Map(kk.map(((kk, ek) => [kk, ek]))), Tk.k.Xd(Gk, uk))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1339-L1345` → after: `L420-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L420-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L420-L433) · [Before (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1339-L1345)

```diff
-     function uZ(ZZ) {
-       return {
-         name: ZZ.name.trim(),
-         description: ZZ.description.trim(),
-         icon: ZZ.icon,
-         price: vZ(ZZ.price)
-       }
+     function Ak(kk, ek, Ck, Xk) {
+       if (! function(kk, ek, Ck) {
+           return kk.size > 0 || ek.size > 0 || Ck.size > 0
+         }(ek, Ck, Xk)) return kk;
+       const Sk = kk => {
+         const Xk = Ck.get(kk.name);
+         var Sk;
+         return Xk ? null !== (Sk = Xk.stepsAway) && void 0 !== Sk ? Sk : 1 : ek.has(kk.name) ? -1 : 0
+       };
+       return [...kk].sort(((kk, ek) => Sk(kk) - Sk(ek) || ((kk, ek) => {
+         const Ck = Xk.get(kk.name),
+           Sk = Xk.get(ek.name);
+         return void 0 === Ck || void 0 === Sk ? (void 0 === Ck ? 1 : 0) - (void 0 === Sk ? 1 : 0) : Number(ek.haveIngredients) - Number(kk.haveIngredients) || Ck - Sk
+       })(kk, ek)))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1349-L1357` → after: `L437-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L437-L443) · [Before (L1349-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1349-L1357)

```diff
-       const GZ = {};
-       null !== QZ && ((0, aZ.x)(fZ.sku) ? QZ.some((ZZ => ZZ.sku === fZ.sku)) && (GZ.sku = "creatorMonetise:skuTaken") : GZ.sku = "" === fZ.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
-       const pZ = fZ.name.trim();
-       "" === pZ ? GZ.name = "creatorMonetise:nameMissing" : pZ.length > aZ.p && (GZ.name = "creatorMonetise:nameTooLong"), fZ.description.trim().length > aZ.h && (GZ.description = "creatorMonetise:descriptionTooLong");
-       const {
-         min: yZ,
-         max: rZ
-       } = aZ.q[ZZ], NZ = vZ(fZ.price);
-       return NZ >= yZ && NZ <= rZ || (GZ.price = `creatorMonetise:priceRange_${ZZ}`), (0, sZ.q)(fZ.icon) || (GZ.icon = "creatorMonetise:iconMissing"), GZ
+       const Xk = [...ek.keys()].sort(((kk, Ck) => ek.get(kk) - ek.get(Ck)));
+       return kk.forEach(((Sk, Tk) => {
+         const wk = Ck(Sk);
+         ek.has(wk) || (Xk.splice(0 === Tk ? 0 : Xk.indexOf(Ck(kk[Tk - 1])) + 1, 0, wk), ek.set(wk, -1))
+       })), Xk.forEach(((kk, Ck) => {
+         ek.set(kk, Ck)
+       })), [...kk].sort(((kk, Xk) => ek.get(Ck(kk)) - ek.get(Ck(Xk))))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1361-L1366` → after: `L447-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L447-L451) · [Before (L1361-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1361-L1366)

```diff
-       const QZ = IZ(ZZ);
-       return null !== QZ && 0 === (0, pZ.f)(QZ, fZ).length
-     }
- 
-     function hZ(ZZ, fZ) {
-       return null !== ZZ && zZ(ZZ, uZ(fZ))
+       const Ck = {
+         variation: kk,
+         itemName: ek
+       };
+       Tk.k.Xd(Vk, Ck)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1369-L1380` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L454-L455) · [Before (L1369-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1369-L1380)

```diff
-     function oZ(ZZ) {
-       switch (ZZ.outcome) {
-         case "conflict":
-           return "creatorMonetise:saveConflict";
-         case "limit":
-           return `creatorMonetise:limit_${ZZ.limit}`;
-         case "notAllowed":
-           return "creatorMonetise:saveNotAllowed";
-         case "failed":
-           return "creatorMonetise:saveFailed"
-       }
-       return console.warn("Unknown creator product write outcome", ZZ), "creatorMonetise:saveFailed"
+     function Rk() {
+       Qk([]), Pk(new Map), ck([])
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1383-L1408` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L458-L459) · [Before (L1383-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1383-L1408)

```diff
-     function nZ(ZZ, fZ) {
-       if ("invalid" === ZZ.outcome) switch (ZZ.problem) {
-         case "name":
-         case "description":
-         case "price":
-         case "icon":
-         case "sku":
-           return {
-             field: ZZ.problem, key: `creatorMonetise:invalid_${ZZ.problem}`
-           };
-         case "membershipPrice":
-           return {
-             field: "price", key: "creatorMonetise:membershipPriceLocked"
-           };
-         case "kindChange":
-           return {
- ... (10 more removed lines; see GitHub link above)
+     function lk() {
+       return (0, Xk.d)(wk, Kk)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1418-L1419` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L462-L463) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1418-L1419)

```diff
-     function sZ(ZZ, fZ) {
-       return ZZ.some((ZZ => ZZ.sku === fZ.sku)) ? ZZ.map((ZZ => ZZ.sku === fZ.sku ? fZ : ZZ)) : [...ZZ, fZ]
+     function pk() {
+       return (0, Xk.d)(ik, Jk)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1422-L1423` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L466-L467) · [Before (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1422-L1423)

```diff
-     function GZ(ZZ) {
-       return ZZ.reduce(((ZZ, fZ) => ZZ + fZ.products.filter(aZ.e).length), 0)
+     function nk() {
+       return (0, Xk.d)(Gk, xk)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1426` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L470) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1426)

```diff
-   10245: (ZZ, fZ, QZ) => {
+   43094: (kk, ek, Ck) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1431-L1432` → after: `L477-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L477-L481) · [Before (L1431-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1431-L1432)

```diff
-       m: () => rZ,
-       o: () => zZ
+       k: () => Qk,
+       n: () => Jk,
+       o: () => Vk,
+       r: () => Gk,
+       u: () => Yk
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1434-L1437` → after: `L483-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L483-L486) · [Before (L1434-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1434-L1437)

```diff
-     var aZ = QZ(10249),
-       sZ = QZ(10251),
-       GZ = QZ(10105);
-     const pZ = 120;
+     const Xk = Math.PI / 2 - .001,
+       Sk = .0066 * Math.PI / 180,
+       Tk = 2 * Math.PI,
+       wk = 1e-9;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1439-L1440` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L488-L489) · [Before (L1439-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1439-L1440)

```diff
-     function yZ(ZZ) {
-       return ZZ.replace(/-/g, " ")
+     function ik(kk, ek) {
+       ek.heading = kk.heading, ek.pitch = kk.pitch
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1443-L1444` → after: `L492-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L492-L494) · [Before (L1443-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1443-L1444)

```diff
-     function rZ(ZZ) {
-       return yZ(ZZ.toLowerCase()).replace(/\s+/g, " ").trim()
+     function Gk(kk, ek) {
+       const Ck = ek - kk;
+       return Ck - Tk * Math.floor((Ck + Math.PI) / Tk)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1447-L1457` → after: `L497-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L497-L500) · [Before (L1447-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1447-L1457)

```diff
-     function NZ(ZZ, fZ) {
-       const QZ = [
-         [],
-         [],
-         []
-       ];
-       for (const aZ of ZZ) {
-         const ZZ = yZ(aZ.toLowerCase()),
-           sZ = ZZ.indexOf(fZ); - 1 !== sZ && QZ[ZZ === fZ ? 0 : 0 === sZ || " " === ZZ[sZ - 1] ? 1 : 2].push(aZ)
-       }
-       return QZ
+     function Vk(kk) {
+       if (!Number.isFinite(kk)) return kk;
+       const ek = kk - Tk * Math.floor(kk / Tk);
+       return ek < Tk ? ek : 0
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1461-L1479` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L504) · [Before (L1461-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1461-L1479)

```diff
-       if ("" === fZ) {
-         const fZ = "items" === ZZ ? (0, aZ.e)() : sZ.h;
-         return {
-           shown: "items" === ZZ ? fZ.slice(0, pZ) : fZ,
-           total: fZ.length
-         }
-       }
-       const QZ = NZ((0, aZ.e)(), fZ),
-         GZ = NZ(sZ.h, fZ),
-         yZ = [];
-       let rZ = pZ;
-       for (let aZ = 0; aZ < QZ.length; aZ++) {
-         const ZZ = QZ[aZ].slice(0, rZ);
-         rZ -= ZZ.length, yZ.push(...GZ[aZ], ...ZZ)
-       }
-       return {
- ... (3 more removed lines; see GitHub link above)
+       return kk + Gk(kk, ek)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1483` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L508) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1483)

```diff
-       return rZ(ZZ).split(" ").map((ZZ => ZZ.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
+       return Math.max(-Xk, Math.min(Xk, kk))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1487-L1493` → after: `L511-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L511-L513) · [Before (L1487-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1487-L1493)

```diff
-     function KZ(ZZ) {
-       const fZ = new Map;
-       for (const QZ of ZZ) {
-         const ZZ = IZ(QZ).join(" ");
-         fZ.has(ZZ) || fZ.set(ZZ, QZ)
-       }
-       return fZ
+     function uk(kk, ek, Ck) {
+       const Xk = Math.cos(ek);
+       return Ck[0] = Xk * Math.sin(kk), Ck[1] = -Math.sin(ek), Ck[2] = Xk * Math.cos(kk), Ck
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1497-L1501` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L516-L518) · [Before (L1497-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1497-L1501)

```diff
-     function uZ() {
-       return vZ ??= {
-         items: KZ((0, aZ.e)()),
-         symbols: KZ(sZ.h.filter((ZZ => CZ.has(ZZ))))
-       }, vZ
+     function Kk(kk, ek, Ck, Xk) {
+       const Sk = Math.sqrt(kk * kk + Ck * Ck);
+       return Sk < wk && Math.abs(ek) < wk || (Sk >= wk && (Xk.heading = Math.atan2(kk, Ck)), Xk.pitch = dk(Math.atan2(-ek, Sk) + 0)), Xk
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1505-L1513` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L522) · [Before (L1505-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1505-L1513)

```diff
-       for (let QZ = ZZ.length; QZ > 0; QZ--)
-         for (let aZ = ZZ.length - QZ; aZ >= 0; aZ--) {
-           const sZ = ZZ.slice(aZ, aZ + QZ),
-             pZ = sZ[QZ - 1];
-           for (const ZZ of new Set([(0, GZ.p)(pZ), pZ])) {
-             const QZ = fZ.get([...sZ.slice(0, -1), ZZ].join(" "));
-             if (void 0 !== QZ) return QZ
-           }
-         }
+       return Kk(kk[0], kk[1], kk[2], ek)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1516-L1522` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L525-L526) · [Before (L1516-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1516-L1522)

```diff
-     function zZ(ZZ) {
-       var fZ, QZ;
-       const {
-         items: aZ,
-         symbols: sZ
-       } = uZ(), GZ = IZ(ZZ);
-       return null !== (fZ = null !== (QZ = qZ(GZ, aZ)) && void 0 !== QZ ? QZ : qZ(GZ, sZ)) && void 0 !== fZ ? fZ : null
+     function Jk(kk, ek, Ck) {
+       return Kk(ek[0] - kk[0], ek[1] - kk[1], ek[2] - kk[2], Ck)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1525` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L529) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1525)

```diff
-   10409: (ZZ, fZ, QZ) => {
+   43388: (kk, ek, Ck) => {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1527` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L531) · [Before (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1527)

```diff
-       A: () => KZ,
+       b: () => uk,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1529-L1536` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L533-L534) · [Before (L1529-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1529-L1536)

```diff
-       f: () => uZ,
-       j: () => sZ,
-       l: () => IZ,
-       p: () => GZ,
-       s: () => gZ,
-       v: () => yZ,
-       w: () => pZ,
-       z: () => rZ
+       d: () => dk,
+       g: () => Yk
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1538-L1547` → after: `L536-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L536-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L536-L541) · [Before (L1538-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1538-L1547)

```diff
-     var aZ = QZ(10230);
- 
-     function sZ(ZZ, fZ) {
-       const QZ = [];
-       return "disabled" === ZZ.status ? QZ.push(ZZ.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === ZZ.status || "pendingReview" === ZZ.status && !fZ) && QZ.push(ZZ.status), null === ZZ.draft || null === ZZ.live || fZ ? GZ(ZZ) && QZ.push("changeRejected … [truncated]
-     }
- 
-     function GZ(ZZ) {
-       return ("approved" === ZZ.status || "disabled" === ZZ.status) && null !== ZZ.rejectionReason
-     }
+     var Xk = Ck(43094);
+     const Sk = -10 * Math.PI / 180,
+       Tk = 80 * Math.PI / 180,
+       wk = 10 * Math.PI / 180;
+     let ik = 0,
+       Gk = 0;
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1549-L1566` → after: `L543-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L543-L545) · [Before (L1549-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1549-L1566)

```diff
-     function pZ(ZZ) {
-       return null !== ZZ.rejectionReason
-     }
- 
-     function yZ(ZZ) {
-       return "disabled" === ZZ.status && !ZZ.disabledByDeveloper
-     }
- 
-     function rZ(ZZ) {
-       return "disabled" === ZZ.status && ZZ.disabledByDeveloper
-     }
- 
-     function NZ(ZZ, fZ) {
-       return fZ ? rZ(ZZ) : yZ(ZZ)
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+     function Vk(kk, ek, Ck) {
+       const Sk = Ck * Xk.f;
+       ik += kk * Sk, Gk += ek * Sk
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1570` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L549) · [Before (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1570)

```diff
-       return (0, aZ.e)(ZZ) || gZ(ZZ, !0)
+       kk.dragHeading = ik, kk.dragPitch = Gk, ik = 0, Gk = 0
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1579-L1586` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L552-L553) · [Before (L1579-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1579-L1586)

```diff
-     function KZ(ZZ) {
-       return [...ZZ].sort(((ZZ, fZ) => {
-         const QZ = pZ(ZZ) ? 0 : 1,
-           sZ = pZ(fZ) ? 0 : 1,
-           GZ = (0, aZ.e)(ZZ) ? 0 : 1,
-           yZ = (0, aZ.e)(fZ) ? 0 : 1;
-         return QZ - sZ || CZ[ZZ.status] - CZ[fZ.status] || GZ - yZ || (ZZ.sku < fZ.sku ? -1 : ZZ.sku > fZ.sku ? 1 : 0)
-       }))
+     function dk() {
+       ik = 0, Gk = 0
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1588-L1596` → after: `L555-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L555-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L555-L598) · [Before (L1588-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1588-L1596)

```diff
-     const vZ = Object.keys({
-       name: !0,
-       description: !0,
-       icon: !0,
-       price: !0
-     });
- 
-     function uZ(ZZ, fZ) {
-       return vZ.filter((QZ => ZZ[QZ] !== fZ[QZ]))
+     class uk {
+       constructor() {
+         this.yaw = 0, this.pitch = 0, this.framePitch = 0
+       }
+       update(kk) {
+         var ek, Ck;
+         const Sk = null !== (ek = kk.dragHeading) && void 0 !== ek ? ek : 0,
+           Tk = null !== (Ck = kk.dragPitch) && void 0 !== Ck ? Ck : 0;
+         if (this.framePitch = 0, !Number.isFinite(Sk) || !Number.isFinite(Tk) || 0 === Sk && 0 === Tk) return;
+         this.yaw = (0, Xk.r)(0, this.yaw + Sk);
+         const wk = Math.max(-Math.PI, Math.min(Math.PI, this.pitch + Tk));
+         this.framePitch = wk - this.pitch, this.pitch = wk
+       }
+       get turned() {
+         return 0 !== this.yaw || 0 !== this.pitch
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1599` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L601) · [Before (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1599)

```diff
-   10220: (ZZ, fZ, QZ) => {
+   43386: (kk, ek, Ck) => {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1604-L1609` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L604-L605) · [Before (L1604-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1604-L1609)

```diff
-       g: () => uZ,
-       h: () => CZ,
-       j: () => KZ,
-       k: () => qZ,
-       n: () => IZ,
-       o: () => NZ,
+       i: () => Sk,
+       l: () => Tk,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1612-L1613` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L608-L609) · [Before (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1612-L1613)

```diff
-       u: () => nZ,
-       x: () => zZ
+       s: () => dk,
+       t: () => Gk
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1615-L1642` → after: `L611-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L611-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L611-L617) · [Before (L1615-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1615-L1642)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1957),
-       GZ = QZ(1422),
-       pZ = QZ(10009),
-       yZ = QZ(10223);
-     async function rZ(ZZ, fZ) {
-       return await sZ.c.makeSocialApiRequest("/social/creator-products/upsert", ZZ, fZ)
-     }
-     async function NZ(ZZ, fZ) {
-       return await sZ.c.makeSocialApiRequest("/social/creator-products/set-enabled", ZZ, fZ)
-     }
-     async function gZ(ZZ, fZ) {
-       return await sZ.c.makeSocialApiRequest("/social/creator-products/delete", ZZ, fZ)
-     }
-     async function IZ(ZZ, fZ) {
-       return await sZ.c.makeSocialApiRequest("/social/creator-products/review", ZZ, fZ)
- ... (12 more removed lines; see GitHub link above)
+     const Xk = [0, 0, 1, 1],
+       Sk = [.42, 0, 1, 1],
+       Tk = [0, 0, .58, 1],
+       wk = [.42, 0, .58, 1];
+ 
+     function ik(kk) {
+       return Math.min(1, Math.max(0, kk))
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1644-L1658` → after: `L619-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L619-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L619-L623) · [Before (L1644-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1644-L1658)

```diff
-     async function KZ(ZZ, fZ, QZ) {
-       const aZ = await sZ.c.makeSocialApiRequest("/social/creator-products/on-sale", ZZ, void 0 === QZ ? {
-         cursor: fZ
-       } : {
-         cursor: fZ,
-         schematicId: QZ
-       }, {
-         retries: 2
-       });
-       if ("ok" !== aZ.outcome) throw new Error(`Creator products on sale answered ${aZ.outcome}`);
-       return {
-         items: aZ.items,
-         gamesWithMore: aZ.gamesWithMore,
-         cursor: aZ.cursor
-       }
+ 
+     function Gk(kk, ek, Ck) {
+       const Xk = 1 - Ck,
+         Sk = Ck * Ck;
+       return 3 * (Xk * Xk) * Ck * kk + 3 * Xk * Sk * ek + Sk * Ck
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1661-L1695` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L626-L628) · [Before (L1661-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1661-L1695)

```diff
-     function vZ(ZZ) {
-       const {
-         userContext: fZ,
-         isUserContextUpdating: QZ
-       } = (0, GZ.d)();
-       return (0, pZ.h)((async () => {
-         const QZ = await sZ.c.makeSocialApiRequest("/social/creator-sales/summary", fZ, {
-           schematicId: ZZ
-         }, {
-           retries: 2
-         });
-         if ("ok" !== QZ.outcome) throw new Error(`Creator sales summary answered ${QZ.outcome}`);
-         return QZ.summary
-       }), [fZ, ZZ], !QZ, "Failed to load creator sales")
-     }
-     async function uZ(ZZ, fZ, QZ) {
- ... (19 more removed lines; see GitHub link above)
+     function Vk(kk, ek, Ck) {
+       const Xk = 1 - Ck;
+       return 3 * (Xk * Xk) * kk + 6 * Xk * Ck * (ek - kk) + 3 * (Ck * Ck) * (1 - ek)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1699-L1723` → after: `L632-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L632-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L632-L649) · [Before (L1699-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1699-L1723)

```diff
-       const {
-         userContext: QZ,
-         isUserContextUpdating: aZ
-       } = (0, GZ.d)();
-       return (0, pZ.h)((async () => {
-         const fZ = await sZ.c.makeSocialApiRequest("/social/creator-payout/progress", QZ, void 0 === ZZ ? {} : {
-           ownerDbId: ZZ
-         }, {
-           retries: 2
-         });
-         if ("ok" !== fZ.outcome) throw new Error(`Creator payout progress answered ${fZ.outcome}`);
-         return fZ.progress
-       }), [QZ, ZZ], fZ && !aZ, "Failed to load creator payout progress")
-     }
-     async function hZ(ZZ, fZ) {
-       const QZ = await sZ.c.makeSocialApiRequest("/social/creator-products/list", ZZ, {
- ... (9 more removed lines; see GitHub link above)
+       const Ck = ik(kk);
+       if (0 === Ck || 1 === Ck) return Ck;
+       const Xk = ik(ek[0]),
+         Sk = ek[1],
+         Tk = ik(ek[2]),
+         wk = ek[3];
+       if (Xk === Sk && Tk === wk) return Ck;
+       let Yk = Ck,
+         dk = !1;
+       for (let uk = 0; uk < 8; uk++) {
+         const kk = Gk(Xk, Tk, Yk) - Ck;
+         if (Math.abs(kk) < 1e-6) {
+           dk = !0;
+           break
+         }
+         const ek = Vk(Xk, Tk, Yk);
+ ... (2 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1725-L1750` → after: `L651-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L651-L659) · [Before (L1725-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1725-L1750)

```diff
-     }
- 
-     function oZ(ZZ) {
-       const {
-         userContext: fZ,
-         isUserContextUpdating: QZ
-       } = (0, GZ.d)(), [sZ, rZ] = (0, pZ.k)((async () => await hZ(fZ, ZZ)), [fZ, ZZ], !QZ, "Failed to load creator products", {
-         keepOnReload: fZ => fZ.schematicId === ZZ
-       });
-       return {
-         state: sZ,
-         onProduct: (0, aZ.useCallback)((ZZ => {
-           rZ((fZ => ({
-             ...fZ,
-             products: (0, yZ.g)(fZ.products, ZZ)
-           })))
- ... (10 more removed lines; see GitHub link above)
+       if (!dk) {
+         let kk = 0,
+           ek = 1;
+         Yk = Ck;
+         for (let Sk = 0; Sk < 12; Sk++) {
+           const Sk = Gk(Xk, Tk, Yk);
+           if (Math.abs(Sk - Ck) < 1e-6) break;
+           Ck > Sk ? kk = Yk : ek = Yk, Yk = (kk + ek) / 2
+         }
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1754-L1774` → after: `L664-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L664-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L664-L675) · [Before (L1754-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1754-L1774)

```diff
-     function nZ(ZZ, fZ) {
-       const {
-         userContext: QZ,
-         isUserContextUpdating: rZ
-       } = (0, GZ.d)(), [NZ, gZ] = (0, pZ.k)((async () => await async function(ZZ, fZ) {
-         const QZ = await sZ.c.makeSocialApiRequest("/social/creator-products/games", ZZ, void 0 === fZ ? {} : {
-           ownerDbId: fZ
-         }, {
-           retries: 2
-         });
-         if ("ok" !== QZ.outcome) throw new Error(`Creator product games answered ${QZ.outcome}`);
-         return QZ.games
-       }(QZ, ZZ)), [QZ, ZZ], fZ && !rZ, "Failed to load creator products");
-       return {
-         state: NZ,
-         onProduct: (0, aZ.useCallback)((ZZ => {
- ... (5 more removed lines; see GitHub link above)
+     function dk(kk) {
+       switch (kk) {
+         case "linear":
+           return Xk;
+         case "easeIn":
+           return Sk;
+         case "easeOut":
+           return Tk;
+         case "easeInOut":
+           return wk;
+         default:
+           return kk
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1778` → after: `L679-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L679-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L679-L683) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1778)

```diff
-   10436: (ZZ, fZ, QZ) => {
+   42957: (kk, ek, Ck) => {
+     const Xk = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
+     (0, Ck(1510).c)(Xk)
+   },
+   13770: (kk, ek, Ck) => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1780` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L685-L686) · [Before (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1780)

```diff
-       d: () => sZ
+       e: () => Tk,
+       f: () => Sk
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1782` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L688) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1782)

```diff
-     var aZ = QZ(1509);
+     let Xk = null;
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1784-L1792` → after: `L690-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L690-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L690-L695) · [Before (L1784-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1784-L1792)

```diff
-     function sZ(ZZ, fZ) {
-       const QZ = new Date(fZ).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
-       return (0, aZ.i)(ZZ, "creatorPayout:salesTitle", fZ, {
-         day: "numeric",
-         month: "short",
-         year: QZ,
-         hour: "2-digit",
-         minute: "2-digit"
-       })
+     function Sk() {
+       Xk = performance.now()
+     }
+ 
+     function Tk() {
+       return Xk
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1795-L1797` → after: `L698-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L698-L700) · [Before (L1795-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1795-L1797)

```diff
-   10421: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ, QZ, aZ) {
-       return QZ && aZ ? ZZ("creatorPayout:buyerYou") : null !== fZ && void 0 !== fZ ? fZ : ZZ("creatorPayout:buyerDeleted")
+   43173: (kk, ek, Ck) => {
+     function Xk(kk, ek) {
+       return kk.size === ek.size && [...kk].every((kk => ek.has(kk)))
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1803` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L706) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1803)

```diff
-   8399: (ZZ, fZ, QZ) => {
+   43097: (kk, ek, Ck) => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1805` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L708-L710) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1805)

```diff
-       d: () => GZ
+       e: () => Tk,
+       h: () => ik,
+       k: () => wk
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1807` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L712) · [Before (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1807)

```diff
-     var aZ = QZ(74);
+     const Xk = 4;
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1826-L1831` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L716-L717) · [Before (L1826-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1826-L1831)

```diff
-       let fZ = GZ[ZZ];
-       const QZ = ZZ.split(" ");
-       if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
-         const ZZ = QZ.join(" "),
-           aZ = sZ[ZZ];
-         aZ && (fZ = aZ)
+       return Sk = kk, () => {
+         Sk === kk && (Sk = null)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1836-L1837` → after: `L735-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L735-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L735-L738) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1836-L1837)

```diff
-       e: () => GZ,
-       i: () => aZ
+       d: () => Sk,
+       f: () => wk,
+       j: () => ik,
+       m: () => Gk
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1839-L1863` → after: `L740-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L740-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L740-L754) · [Before (L1839-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1839-L1863)

```diff
-     const sZ = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
-         Magenta: [199, 78, 189],
-         Orange: [249, 128, 29],
- ... (9 more removed lines; see GitHub link above)
+     var Xk = Ck(26);
+     const Sk = "touchSprintChanged";
+     let Tk = !0;
+ 
+     function wk() {
+       return Tk
+     }
+ 
+     function ik(kk) {
+       kk !== Tk && (Tk = kk, Xk.k.Xd(Sk, kk))
+     }
+ 
+     function Gk(kk, ek) {
+       return null !== kk && null !== ek && kk > ek
+     }
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1865` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L756) · [Before (L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1865)

```diff
-   10393: (ZZ, fZ, QZ) => {
+   8620: (kk, ek, Ck) => {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1867` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L758-L760) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1867)

```diff
-       b: () => aZ
+       e: () => Gk,
+       f: () => Tk,
+       g: () => ik
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1869-L2025` → after: `L762-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L762-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L762-L776) · [Before (L1869-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L1869-L2025)

```diff
-     const aZ = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (141 more removed lines; see GitHub link above)
+     var Xk = Ck(4728),
+       Sk = Ck(8623);
+ 
+     function Tk(kk) {
+       let {
+         action: ek,
+         flags: Ck
+       } = kk;
+       return "mid-fire" === ek && 0 !== (Ck & Xk.b.AltLeftClick)
+     }
+     const wk = new Set;
+ 
+     function ik(kk) {
+       return wk.add(kk), () => {
+         wk.delete(kk)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2029` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L793) · [Before (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2029)

```diff
-   10249: (ZZ, fZ, QZ) => {
+   43048: (kk, ek, Ck) => {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2034-L2035` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L799) · [Before (L2034-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2034-L2035)

```diff
-       m: () => IZ,
-       q: () => CZ
+       o: () => dk
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2037-L2043` → after: `L801-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L801-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L801-L808) · [Before (L2037-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2037-L2043)

```diff
-     var aZ = QZ(10251),
-       sZ = QZ(10260),
-       GZ = QZ(10258),
-       pZ = QZ(155);
-     const yZ = new Set(["Air", "Unloaded", "temp"]),
-       rZ = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       NZ = new Set(aZ.h);
+     var Xk = Ck(21),
+       Sk = Ck(4728),
+       Tk = Ck(4737),
+       wk = Ck(4744),
+       ik = Ck(4924),
+       Gk = Ck(26);
+     let Vk = !1;
+     const Yk = [0, 0];
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2045-L2047` → after: `L810-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L810-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L810-L813) · [Before (L2045-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2045-L2047)

```diff
-     function gZ(ZZ) {
-       var fZ;
-       return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
+     function dk(kk, ek) {
+       if (Vk = 0 !== kk || 0 !== ek, (0, wk.c)() && Vk) return !1;
+       const Ck = (0, Tk.q)(Sk.g.Joystick, 0, kk, ek, 0);
+       return Ck && (Yk[0] = kk, Yk[1] = ek), Ck
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2050-L2051` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L816-L817) · [Before (L2050-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2050-L2051)

```diff
-     function IZ(ZZ) {
-       return NZ.has(ZZ)
+     function uk() {
+       return Vk
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2055` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L830) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2055)

```diff
-       return gZ(ZZ) || IZ(ZZ)
+       return kk.classList.contains("TouchKeyHit") && Pk() ? null : kk.firstElementChild
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2060` → after: `L834-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L834-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L834-L840) · [Before (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2060)

```diff
-       return KZ.includes(ZZ)
+       return kk.classList.contains("TouchKeyHit") && !kk.classList.contains("CanvasZone") ? {
+         whole: !Pk(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: xk(Qk(kk))
+       }
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2065` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L844) · [Before (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2065)

```diff
-       return null === uZ && (sZ.d.finish(), uZ = Object.keys(sZ.e).filter(gZ).sort(((ZZ, fZ) => Number(void 0 === sZ.e[ZZ].type) - Number(void 0 === sZ.e[fZ].type)))), uZ
+       return document.documentElement.classList.contains(ik.l)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2069-L2070` → after: `L848-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L848-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L848-L864) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2069-L2070)

```diff
-       var fZ, QZ;
-       return ("GrayscaleArmour" === (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.type) || Object.hasOwn(GZ.e, ZZ)) && null !== (QZ = (0, GZ.i)(ZZ)) && void 0 !== QZ ? QZ : null
+       return !(kk instanceof HTMLElement) || kk.offsetWidth <= 0 || kk.offsetHeight <= 0 ? null : {
+         width: kk.offsetWidth,
+         height: kk.offsetHeight
+       }
+     }
+ 
+     function ck(kk, ek) {
+       const Ck = kk => Math.min(65535, Math.round(4 * kk));
+       return (Ck(kk) | Ck(ek) << 16) >>> 0
+     }
+ 
+     function Ak(kk) {
+       return {
+         x: kk.left + kk.width / 2,
+         y: kk.top + kk.height / 2,
+         radius: Math.min(kk.width, kk.height) / 2
+ ... (1 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2073` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L932) · [Before (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2073)

```diff
-   10230: (ZZ, fZ, QZ) => {
+   40101: (kk, ek, Ck) => {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2080-L2085` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L938) · [Before (L2080-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2080-L2085)

```diff
-       l: () => gZ,
-       p: () => pZ,
-       q: () => rZ,
-       r: () => aZ,
-       u: () => vZ,
-       x: () => GZ
+       n: () => Gk
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2087-L2094` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L940-L941) · [Before (L2087-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2087-L2094)

```diff
-     const aZ = 32,
-       sZ = new RegExp(`^[a-z0-9_]{1,${aZ}}$`);
- 
-     function GZ(ZZ) {
-       return "string" === typeof ZZ && sZ.test(ZZ)
-     }
-     const pZ = 40,
-       yZ = 200,
+     var Xk = Ck(156);
+     const Sk = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2096-L2098` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L943-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L943-L989) · [Before (L2096-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2096-L2098)

```diff
-         product: {
-           min: 250,
-           max: 1e4
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+           translationKey: "enchantments:healthDescription"
+         },
+         "Health Regen": {
+ ... (31 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2100-L2102` → after: `L991-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L991-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L991-L1013) · [Before (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2100-L2102)

```diff
-         membership: {
-           min: 1,
-           max: 10
+         "Digging Aura": {
+           translationKey: "enchantments:diggingAuraDescription"
+         },
+         "Lumber Aura": {
+           translationKey: "enchantments:lumberAuraDescription"
+         },
+         "Farming Aura": {
+           translationKey: "enchantments:farmingAuraDescription"
+         },
+         "Horizontal Knockback": {
+           translationKey: "enchantments:horizontalKnockbackDescription"
+         },
+         "Vertical Knockback": {
+           translationKey: "enchantments:verticalKnockbackDescription"
+         },
+         "Firecracker Cooldown": {
+ ... (7 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2104-L2110` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L1015) · [Before (L2104-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2104-L2110)

```diff
-       },
-       NZ = {
-         product: 30,
-         membership: 5
-       },
-       gZ = 100,
-       IZ = 20;
+       };
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2113` → after: `L1018-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L1018-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L1018-L1021) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2113)

```diff
-       return void 0 !== ZZ.draft && null !== ZZ.draft && "rejected" !== ZZ.status
+       var ek;
+       return null !== (ek = Tk[kk]) && void 0 !== ek ? ek : {
+         translationKey: ""
+       }
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2117` → after: `L1077-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L1077-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L1077-L1149) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2117)

```diff
-       return void 0 === ZZ.live || null === ZZ.live
+       return Sk.includes(kk)
+     }
+ 
+     function Vk(kk) {
+       var ek;
+       return !0 === (null === kk || void 0 === kk || null === (ek = kk.customAttributes) || void 0 === ek ? void 0 : ek.cannotEnchant)
+     }
+ 
+     function Yk(kk) {
+       const ek = Math.sin(kk / 80),
+         Ck = kk => {
+           if (kk <= 0) return 0;
+           if (kk > 1) return 1;
+           let ek = 0;
+           const Ck = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let Xk = 0; Xk < Ck.length; Xk++) {
+ ... (57 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2129` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L1152) · [Before (L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2129)

```diff
-   10380: (ZZ, fZ, QZ) => {
+   43343: (kk, ek, Ck) => {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2132` → after: `L1155-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L1155-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L1155-L1160) · [Before (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2132)

```diff
-       g: () => GZ
+       f: () => Sk,
+       i: () => Gk,
+       l: () => Tk,
+       m: () => Vk,
+       p: () => Xk,
+       t: () => ik
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2134-L2136` → after: `L1162-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L1162-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L1162-L1183) · [Before (L2134-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L2134-L2136)

```diff
-     var aZ = QZ(10310);
-     const sZ = "Air",
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     let Xk = function(kk) {
+         return kk[kk.DEFAULT = 0] = "DEFAULT", kk[kk.BOAT = 1] = "BOAT", kk[kk.GLIDER = 2] = "GLIDER", kk[kk.BALLOON = 3] = "BALLOON", kk[kk.SLEEPING = 4] = "SLEEPING", kk[kk.RIDING_MOB = 5] = "RIDING_MOB", kk[kk.CAR = 6] = "CAR", kk[kk.HOVERCRAFT = 7] = "HOVERCRAFT", kk
+       }({}),
+       Sk = function(kk) {
+         return kk[kk.WOOD = 0] = "WOOD", kk[kk.OBSIDIAN = 1] = "OBSIDIAN", kk[kk.SPEED = 2] = "SPEED", kk
+       }({}),
+       Tk = function(kk) {
+         return kk[kk.WOOD = 0] = "WOOD", kk[kk.IRON = 1] = "IRON", kk[kk.GOLD = 2] = "GOLD", kk[kk.DIAMOND = 3] = "DIAMOND", kk
+       }({}),
+       wk = function(kk) {
+         return kk[kk.YELLOW = 0] = "YELLOW", kk[kk.WHITE = 1] = "WHITE", kk[kk.RED = 2] = "RED", kk[kk.PURPLE = 3] = "PURPLE", kk[kk.PINK = 4] = "PINK", kk[kk.ORANGE = 5] = "ORANGE", kk[kk.MAGENTA = 6] = "MAGENTA", kk[kk.LIME = 7] = "LIME", kk[kk.LIGHT_GRAY = 8] = "LIGHT_GRAY", k … [truncated]
+       }({}),
+       ik = function(kk) {
+         return kk[kk.ROTATION_1 = 0] = "ROTATION_1", kk[kk.ROTATION_2 = 1] = "ROTATION_2", kk[kk.ROTATION_3 = 2] = "ROTATION_3", kk[kk.ROTATION_4 = 3] = "ROTATION_4", kk
+       }({}),
+       Gk = function(kk) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (142 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128, 708];
+ export const ids = [128];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L4)

```diff
-   55443: (ZZ, fZ, QZ) => {
+   10500: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L6-L12)

```diff
-       d: () => KZ,
-       e: () => CZ,
-       h: () => IZ,
-       i: () => NZ,
-       j: () => pZ,
-       l: () => gZ,
-       n: () => yZ
+       c: () => uk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L14-L34` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L8-L16) · [Before (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L14-L34)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(55406),
-       GZ = QZ(55416);
-     const pZ = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new sZ.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (ZZ => {
-           this.setStatus(ZZ)
-         }), (() => {
-           this.setStatus(null)
-         })), this.getStatus = () => this.status, this.subscribe = ZZ => (this.listeners.add(ZZ), () => {
-           this.listeners.delete(ZZ)
-         })
-       }
-       setStatus(ZZ) {
-         this.status = ZZ;
-         for (const fZ of this.listeners) fZ()
- ... (5 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(1510),
+       Tk = Ck(2019),
+       wk = Ck(1876),
+       ik = Ck(2007),
+       Gk = Ck(8788),
+       Vk = Ck(1414),
+       Yk = Ck(8040),
+       dk = Ck(1402);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L36-L40` → after: `L18-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L18-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L18-L118) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L36-L40)

```diff
-     function yZ() {
-       const [ZZ, fZ] = (0, aZ.useState)(pZ.getStatus);
-       return (0, aZ.useEffect)((() => (fZ(pZ.getStatus()), pZ.subscribe((() => {
-         fZ(pZ.getStatus())
-       })))), []), ZZ
+     function uk(kk) {
+       let {
+         close: ek,
+         mode: Ck
+       } = kk;
+       const {
+         t: uk,
+         selectedLanguage: Kk
+       } = (0, Sk.D)(), {
+         userContext: Qk
+       } = (0, Vk.b)(), [Jk, Pk] = (0, Xk.useState)(null), [xk, ck] = (0, Xk.useState)(0), [Ak, yk] = (0, Xk.useState)(null), [Uk, Rk] = (0, Xk.useState)(!1), [lk, pk] = (0, Xk.useState)(null), nk = "ok" === (null === Jk || void 0 === Jk ? void 0 : Jk.outcome) ? Jk.agreement.versi … [truncated]
+         yk(nk)
+       }), [nk]), qk = () => {
+         ck((kk => kk + 1))
+       }, bk = "refused" === (null === lk || void 0 === lk ? void 0 : lk.kind) ? "ok" === (null === Jk || void 0 === Jk ? void 0 : Jk.outcome) && (Jk.agreement.version === lk.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : lk && "creatorMonetise:a … [truncated]
+       (0, Xk.useEffect)((() => {
+ ... (85 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L43-L45` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L130-L135) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L43-L45)

```diff
-     function rZ(ZZ, fZ) {
-       const QZ = (0, GZ.H)(ZZ.resetsAt, fZ);
-       return null === QZ ? "" : ` ${QZ}.`
+     function wk(kk, ek, Ck) {
+       return "deletionPending" === Ck.reason ? kk("creatorMonetise:heldDeletionPending") : null === Ck.until ? kk("creatorMonetise:heldBanned") : kk("creatorMonetise:heldBannedUntil", {
+         date: (0, Xk.g)(ek, "creatorMonetise:heldBannedUntil", Ck.until, {
+           dateStyle: "medium"
+         })
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L49-L61` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L139-L154) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L49-L61)

```diff
-       var fZ;
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (ZZ.availability) {
-         case "guest":
-           return "Sign in and play for a week to use Bot.xd.";
-         case "tooNew":
-           return `Bot.xd unlocks in ${(0,GZ.f)((null!==(fZ=ZZ.availableFrom)&&void 0!==fZ?fZ:QZ)-QZ)}.`;
-         case "noUsageLeft":
-           return `You've used this week's Bot.xd usage.${rZ(ZZ,QZ)}`;
-         case "ok":
-         case "unavailable":
-           return null
-       }
+       let {
+         status: ek
+       } = kk;
+       const {
+         t: Ck,
+         selectedLanguage: ik
+       } = (0, Xk.D)();
+       return null === ek.revokedAt && null !== ek.hold ? (0, Tk.jsx)("div", {
+         className: "StudioPageMessage",
+         children: wk(Ck, ik.code, ek.hold)
+       }) : (null === ek.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", ek.dbId), (0, Tk.jsx)("div", {
+         className: "StudioPageMessage",
+         children: (0, Tk.jsx)(Sk.d, {
+           translationKey: "creatorMonetise:revokedLine"
+         })
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L65-L77` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L207-L210) · [Before (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L65-L77)

```diff
-       var fZ;
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (ZZ.availability) {
-         case "guest":
-           return !0;
-         case "tooNew":
-           return (null !== (fZ = ZZ.availableFrom) && void 0 !== fZ ? fZ : 0) > QZ;
-         case "noUsageLeft":
-           return ZZ.resetsAt > QZ;
-         case "ok":
-         case "unavailable":
-           return !1
-       }
+       let {
+         kind: ek
+       } = kk;
+       return "product" === ek ? (0, Sk.jsx)(Xk.f, {}) : (0, Sk.jsx)(Xk.d, {})
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L81` → after: `L214-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L214-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L214-L223) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L81)

```diff
-       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${rZ(ZZ,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
+       let {
+         kind: ek,
+         price: Ck
+       } = kk;
+       return (0, Sk.jsxs)("span", {
+         className: "CreatorProductPrice",
+         children: [(0, Sk.jsx)(Tk, {
+           kind: ek
+         }), Ck.toLocaleString()]
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L84-L85` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L251-L255) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L84-L85)

```diff
-     function CZ(ZZ) {
-       return "guest" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.availability) ? "Log in to use Bot.xd." : null
+     function lk(kk, ek) {
+       const Ck = Math.floor((Date.now() - ek) / uk.f);
+       return Ck < 1 ? kk("creatorMonetise:memberJoinedToday") : kk(1 === Ck ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
+         count: Ck
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L89-L91` → after: `L295-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L295-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L295-L340) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L89-L91)

```diff
-       var fZ, QZ;
-       const aZ = null === ZZ ? "" : null !== (fZ = NZ(ZZ)) && void 0 !== fZ ? fZ : "ok" === ZZ.availability ? (0, GZ.t)(ZZ) : "";
-       return null !== (QZ = CZ(ZZ)) && void 0 !== QZ ? QZ : `Bloxd's own AI. ${aZ}`.trim()
+       let {
+         close: ek,
+         membershipName: Ck,
+         isOwn: Xk,
+         firstLoad: Sk,
+         load: wk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, ik.D)(), [Vk, dk] = (0, Tk.useState)(0), uk = (0, ck.e)((() => 0 === Vk ? Sk : wk()), [Vk], !0, "Failed to load a membership's members"), Kk = "loaded" === uk.status && uk.data.length > 0 ? uk.data : null;
+       return (0, Rk.jsxs)(Jk.j, {
+         close: ek,
+         className: "CreatorMembersPopup",
+         title: "creatorMonetise:membersTitle",
+         textOpts: {
+           title: {
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L150` → after: `L344-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L344-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L344-L378) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L150)

```diff
-       return ZZ > 36e5
+       var ek, Ck;
+       let {
+         product: Xk,
+         label: Sk,
+         isOwn: wk
+       } = kk;
+       const {
+         userContext: ik
+       } = (0, dk.b)(), [Gk, Vk] = (0, Tk.useState)(null), {
+         schematicId: Yk,
+         sku: uk
+       } = Xk, Qk = (0, Tk.useCallback)((() => (0, yk.s)(ik, Yk, uk)), [ik, Yk, uk]), Jk = (0, Tk.useCallback)((() => {
+         Vk(null)
+       }), []);
+       return (0, Rk.jsxs)(Rk.Fragment, {
+         children: [(0, Rk.jsx)("button", {
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L153-L156` → after: `L387-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L387-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L387-L413) · [Before (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L153-L156)

```diff
-     function pZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = ZZ.headers.get(fZ)) || void 0 === QZ ? void 0 : QZ.trim();
-       return void 0 !== aZ && /^\d+$/.test(aZ) ? Number(aZ) : null
+     function jk(kk) {
+       let {
+         product: ek,
+         write: Ck
+       } = kk;
+       const {
+         t: Xk
+       } = (0, ik.D)(), {
+         userContext: Sk
+       } = (0, dk.b)(), {
+         busy: Tk,
+         asking: wk,
+         act: Vk,
+         ask: uk
+       } = Ck;
+       return (0, Rk.jsxs)(Yk.V, {
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L160-L162` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L417-L439) · [Before (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L160-L162)

```diff
-       var fZ;
-       const QZ = null !== (fZ = pZ(ZZ, "retry-after")) && void 0 !== fZ ? fZ : pZ(ZZ, "ratelimit-reset");
-       return null === QZ ? null : 1e3 * QZ
+       let {
+         product: ek,
+         draft: Ck,
+         write: Xk
+       } = kk;
+       const {
+         t: Sk
+       } = (0, ik.D)(), {
+         userContext: Tk
+       } = (0, dk.b)(), {
+         busy: wk,
+         asking: Vk,
+         act: uk
+       } = Xk;
+       return (0, Rk.jsxs)(Yk._, {
+         disabled: wk || Vk,
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L165-L166` → after: `L442-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L442-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L442-L471) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L165-L166)

```diff
-     function rZ(ZZ, fZ) {
-       return `${function(ZZ){var fZ;if("string"===typeof ZZ)return ZZ;if(429!==ZZ.status)return`http-${ZZ.status}`;if(GZ(null!==(fZ=yZ(ZZ))&&void 0!==fZ?fZ:0))return"yearly-limit";const QZ=pZ(ZZ,"retry-after");return null===QZ?"busy":`busy-ra${QZ}`}(fZ)}__${ZZ.replace(/[^A-Za-z0- … [truncated]
+     function zk(kk) {
+       let {
+         product: ek,
+         write: Ck,
+         onEdit: Xk
+       } = kk;
+       const {
+         t: Tk
+       } = (0, ik.D)(), Vk = (0, Mk.l)(), dk = "rejected" === ek.status ? ek.draft : null;
+       return (0, Rk.jsxs)("div", {
+         className: Sk()("CreatorProductRowOwner", {
+           CreatorProductRowOwnerRejected: null !== dk
+         }),
+         children: [(0, wk.e)(ek) && (0, Rk.jsx)(jk, {
+           product: ek,
+           write: Ck
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L168-L188` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L473) · [Before (L168-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L168-L188)

```diff
-     new class {
-       constructor(ZZ) {
-         this.loadReporter = ZZ, this.reportedCodes = new Set
-       }
-       report(ZZ, fZ) {
-         const QZ = rZ(ZZ, fZ);
-         "undefined" === typeof window || this.reportedCodes.has(QZ) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(QZ), this.loadReporter().then((fZ => {
-           let {
-             reportCappedWasmFailure: aZ
-           } = fZ;
-           aZ("ai_helper_failed", `World Code AI: ${ZZ} failed`, QZ)
-         })).catch((ZZ => {
-           console.error("World Code AI: couldn't report a failure", ZZ)
-         })))
-       }
-     }((() => QZ.e(302).then((() => QZ(42041)))));
- ... (5 more removed lines; see GitHub link above)
+     var hk = Ck(10724);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L192-L200` → after: `L477-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L477-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L477-L498) · [Before (L192-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L192-L200)

```diff
-       return {
-         format: null !== (fZ = ZZ.callFormat) && void 0 !== fZ ? fZ : "simple",
-         nativeTools: !0 === ZZ.nativeTools
-       }
-     }
-     class uZ extends Error {
-       constructor(ZZ, fZ) {
-         super(`World Code AI ${ZZ}`), this.reason = ZZ, this.why = fZ
-       }
+       let {
+         listing: Ck,
+         sku: Xk
+       } = kk;
+       const {
+         t: Sk
+       } = (0, ik.D)();
+       return (0, Rk.jsxs)("div", {
+         className: "CreatorProductRowText",
+         children: [(0, Rk.jsx)("div", {
+           className: "CreatorProductRowName",
+           children: null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : Xk
+         }), null !== Ck && "" !== Ck.description && (0, Rk.jsx)("div", {
+           className: "CreatorProductRowDescription",
+           children: Ck.description
+         }), (0, Rk.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L205-L217` → after: `L512-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L512-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L512-L529) · [Before (L205-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L205-L217)

```diff
-         case "busy":
-           return "Bot.xd is busy right now.";
-         case "tooLarge":
-         case "failed":
-           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
-         case "timeout":
-           return "Bot.xd was thinking for too long and timed out.";
-         case "turnedAway":
-           return "Bot.xd was unable to answer.";
-         case "unavailable":
-           return "Bot.xd (free) can't answer for now.";
-         case "checkUnavailable":
-           return "The safety check isn't available right now."
+         case "name":
+           return (0, Rk.jsx)(Rk.Fragment, {
+             children: Xk.name
+           });
+         case "description":
+           return (0, Rk.jsx)(Rk.Fragment, {
+             children: "" === Xk.description ? Tk("creatorMonetise:devNoDescription") : Xk.description
+           });
+         case "icon":
+           return (0, Rk.jsx)(ak.e, {
+             name: Xk.icon,
+             assets: Sk
+           });
+         case "price":
+           return (0, Rk.jsx)(Ak.e, {
+             kind: Ck,
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L221-L227` → after: `L533-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L533-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L533-L557) · [Before (L221-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L221-L227)

```diff
-     function zZ(ZZ, fZ) {
-       var QZ, aZ, sZ, GZ, pZ;
-       const yZ = ZZ[null !== (QZ = fZ.index) && void 0 !== QZ ? QZ : 0] ??= {
-         name: "",
-         args: ""
-       };
-       yZ.name += null !== (aZ = null === (sZ = fZ.function) || void 0 === sZ ? void 0 : sZ.name) && void 0 !== aZ ? aZ : "", yZ.args += null !== (GZ = null === (pZ = fZ.function) || void 0 === pZ ? void 0 : pZ.arguments) && void 0 !== GZ ? GZ : ""
+     function sk(kk) {
+       let {
+         kind: ek,
+         live: Ck,
+         draft: Xk,
+         assets: Sk
+       } = kk;
+       const {
+         t: wk
+       } = (0, ik.D)();
+       return (0, Rk.jsx)("dl", {
+         className: "CreatorProductDevChange",
+         children: (0, hk.g)(Ck, Xk).map((kk => (0, Rk.jsxs)(Tk.Fragment, {
+           children: [(0, Rk.jsx)("dt", {
+             children: wk(`creatorMonetise:devNew_${kk}`)
+           }), (0, Rk.jsx)("dd", {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L231` → after: `L561-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L561-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L561-L606) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L231)

```diff
-       return "mcp" === ZZ ? "simple" : ZZ
+       let {
+         product: ek,
+         assets: Ck,
+         write: Xk
+       } = kk;
+       const {
+         t: Sk
+       } = (0, ik.D)(), {
+         userContext: Tk
+       } = (0, dk.b)(), {
+         busy: Vk,
+         asking: uk,
+         act: Kk,
+         ask: Qk
+       } = Xk;
+       return (0, wk.j)(ek) ? (0, Rk.jsxs)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L235-L277` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L610) · [Before (L235-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L235-L277)

```diff
-       let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return nZ(ZZ, fZ, QZ, hZ(aZ), sZ).answer
-     }
- 
-     function nZ(ZZ, fZ, QZ, sZ, GZ) {
-       const pZ = QZ.flatMap((ZZ => {
-         const fZ = (0, CZ.g)(ZZ.name, ZZ.args);
-         return null === fZ ? [] : [(0, KZ.o)((0, aZ.d)(sZ), fZ.name, fZ.args)]
-       }));
-       let yZ = !1;
-       return 0 !== pZ.length || 0 !== (0, CZ.j)(ZZ, sZ).length || ZZ.includes("```") || (pZ.push(...GZ ? [] : (0, CZ.b)(fZ, sZ, NZ.y)), yZ = pZ.length > 0), {
-         answer: [ZZ, ...pZ].join("\n\n").trim(),
-         hasCallsFromReasoning: yZ
-       }
-     }
-     async function JZ(ZZ, fZ) {
- ... (27 more removed lines; see GitHub link above)
+       return !ek || Xk || Ck && !kk.disabledByDeveloper ? Ck && (0, hk.e)(kk, !1) ? "owner" : null : "developer"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L281-L312` → after: `L614-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L614-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L614-L637) · [Before (L281-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L281-L312)

```diff
-       return ZZ.map((ZZ => ({
-         type: "function",
-         function: {
-           name: ZZ.name,
-           description: ZZ.description,
-           parameters: ZZ.inputSchema
-         }
-       })))
-     }
- 
-     function bZ(ZZ, fZ, QZ, aZ, sZ) {
-       var GZ;
-       let pZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         yZ = fZ;
-       var rZ;
-       ZZ.nativeTools && pZ && (yZ = null !== (rZ = function(ZZ) {
- ... (16 more removed lines; see GitHub link above)
+       let {
+         product: ek,
+         seller: Ck,
+         write: Xk
+       } = kk;
+       const {
+         userContext: Sk
+       } = (0, dk.b)(), {
+         busy: Tk,
+         asking: wk,
+         act: ik,
+         ask: Gk
+       } = Xk;
+       return null === Ck ? null : (0, Rk.jsx)(Zk.d, {
+         product: ek,
+         disabled: Tk || wk,
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L316-L317` → after: `L641-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L641-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L641-L668) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L316-L317)

```diff
-       const fZ = ZZ.trim();
-       return fZ.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(fZ) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(fZ) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+       let {
+         product: ek,
+         count: Ck,
+         isOwn: Xk
+       } = kk;
+       const {
+         t: Sk
+       } = (0, ik.D)();
+       if (null === ek.live) return null;
+       if ("product" === ek.kind) return (0, Rk.jsx)(qk.e, {
+         schematicId: ek.schematicId,
+         sku: ek.sku,
+         name: ek.live.name,
+         count: Ck,
+         isOwn: Xk
+       });
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L320` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L757) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L320)

```diff
-   55404: (ZZ, fZ, QZ) => {
+   10751: (kk, ek, Ck) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L322` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L759-L760) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L322)

```diff
-       e: () => gZ
+       d: () => uk,
+       g: () => Kk
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L324-L330` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L762-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L762-L769) · [Before (L324-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L324-L330)

```diff
-     var aZ = QZ(55408),
-       sZ = QZ(55406);
-     const GZ = 15e3,
-       pZ = aZ.d;
-     let yZ = [],
-       rZ = 0,
-       NZ = null;
+     var Xk = Ck(1510),
+       Sk = Ck(1876),
+       Tk = Ck(2007),
+       wk = Ck(1414),
+       ik = Ck(10754),
+       Gk = Ck(10724),
+       Vk = Ck(10454),
+       Yk = Ck(1402);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L332-L333` → after: `L771-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L771-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L771-L788) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L332-L333)

```diff
-     function gZ() {
-       rZ += 1, IZ()
+     function dk(kk) {
+       let {
+         product: ek,
+         disabled: Ck,
+         act: Sk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, Xk.D)(), {
+         userContext: dk
+       } = (0, wk.b)(), uk = (0, Vk.l)();
+       return (0, Yk.jsx)(Tk.d, {
+         disabled: Ck || uk,
+         onClick: uk ? void 0 : () => {
+           Sk((0, ik.z)(dk, ek, !0))
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L336-L353` → after: `L791-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L791-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L791-L823) · [Before (L336-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L336-L353)

```diff
-     function IZ() {
-       NZ ??= setTimeout((() => {
-         CZ()
-       }), GZ)
-     }
-     async function CZ() {
-       null !== NZ && (clearTimeout(NZ), NZ = null);
-       const ZZ = yZ.slice(0, pZ);
-       yZ = yZ.slice(pZ), yZ.length > 0 && (NZ = setTimeout((() => {
-         CZ()
-       }), GZ));
-       const fZ = rZ;
-       if (rZ = 0, 0 !== ZZ.length || 0 !== fZ) try {
-         await (0, sZ.postToGameServer)("/ai-helper/usage", {
-           calls: ZZ,
-           pastes: fZ
- ... (2 more removed lines; see GitHub link above)
+     function uk(kk) {
+       let {
+         product: ek,
+         disabled: Ck,
+         asDeveloper: Sk,
+         askStop: Vk,
+         act: uk
+       } = kk;
+       const {
+         t: Kk
+       } = (0, Xk.D)(), {
+         userContext: Qk
+       } = (0, wk.b)();
+       return (0, Gk.s)(ek, Sk) ? (0, Yk.jsxs)("div", {
+         className: "CreatorProductSaleActions",
+         children: ["approved" === ek.status && (0, Yk.jsx)(Tk.V, {
+ ... (17 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L355-L374` → after: `L825-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L825-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L825-L858) · [Before (L355-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L355-L374)

```diff
-   },
-   55406: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       ServerBotStatusRequest: () => GZ,
-       postToGameServer: () => sZ
-     });
-     var aZ = QZ(23);
-     async function sZ(ZZ, fZ, aZ) {
-       const [{
-         clientSideServerUrls: sZ
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: GZ
-       }, {
-         gameBridge: pZ
-       }] = await Promise.all([Promise.resolve().then((() => QZ(1514))), Promise.resolve().then((() => QZ(1428))), Promise.resolve().then((() => QZ(2637)))]), yZ = pZ.latest("connectedGame").websocketUrl;
-       if (!yZ) throw new Error("AI Helper: not connected to a game server");
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Kk(kk) {
+       let {
+         product: ek,
+         saving: Ck,
+         answer: Xk,
+         act: Tk,
+         onKeep: Gk
+       } = kk;
+       const {
+         userContext: Vk
+       } = (0, wk.b)(), {
+         confirmText: dk,
+         cancelText: uk,
+         ...Kk
+       } = (0, ik.s)(ek, !1);
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L399` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L862) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L399)

```diff
-   55416: (ZZ, fZ, QZ) => {
+   10766: (kk, ek, Ck) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L410-L419` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L865) · [Before (L410-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L410-L419)

```diff
-       f: () => tZ,
-       g: () => KZ,
-       h: () => HZ,
-       l: () => UZ,
-       m: () => SZ,
-       q: () => eZ,
-       s: () => MZ,
-       t: () => dZ,
-       v: () => gZ,
-       y: () => rZ
+       e: () => Zk
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L421-L438` → after: `L867-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L867-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L867-L893) · [Before (L421-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L421-L438)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(167),
-       GZ = QZ(55425),
-       pZ = QZ(5594),
-       yZ = QZ(55406);
-     const rZ = "Super Bot.xd",
-       NZ = {
-         ovh: {
-           name: rZ,
-           temperature: .6,
-           nativeTools: !0,
-           callFormat: "qwenXml"
-         },
-         deepseek: {
-           name: rZ,
-           temperature: 1,
- ... (2 more removed lines; see GitHub link above)
+     Ck(10460);
+     var Xk = Ck(62),
+       Sk = Ck(2043),
+       Tk = Ck(1510),
+       wk = Ck(1363),
+       ik = Ck.n(wk),
+       Gk = Ck(10532),
+       Vk = Ck(1917),
+       Yk = Ck(2019),
+       dk = Ck(1876),
+       uk = Ck(4702),
+       Kk = Ck(1579),
+       Qk = Ck(2007),
+       Jk = Ck(1414),
+       Pk = Ck(10286),
+       xk = Ck(10730),
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L440-L452` → after: `L895-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L895-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L895-L934) · [Before (L440-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L440-L452)

```diff
-         openai: {
-           name: rZ,
-           temperature: 1,
-           nativeTools: !0,
-           callFormat: "deepseek"
-         }
-       };
- 
-     function gZ(ZZ) {
-       return NZ[null !== ZZ && void 0 !== ZZ ? ZZ : "ovh"]
-     }
-     const IZ = "bloxdAiHelperSuperBot",
-       CZ = "bloxdAiHelperDeepSeekNotice";
+         isOwn: wk
+       } = kk;
+       const {
+         t: Gk,
+         selectedLanguage: Vk
+       } = (0, Tk.D)(), Yk = (0, yk.b)(Gk, Ck.buyerName, Ck.byCreator, wk);
+       return (0, Uk.jsxs)(Kk.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: "CreatorPayoutLine",
+         children: [(0, Uk.jsxs)("span", {
+           className: "CreatorPayoutLineText",
+           children: [(0, Uk.jsx)("span", {
+             className: "CreatorPayoutLineTitle",
+             children: null !== ek && void 0 !== ek ? ek : Yk
+ ... (24 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L455-L537` → after: `L937-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L937-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L937-L1020) · [Before (L455-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L455-L537)

```diff
-       if ("deepseek" !== ZZ) return !0;
-       try {
-         return "undefined" !== typeof window && "1" === window.localStorage.getItem(CZ)
-       } catch {
-         return !1
-       }
-     }
- 
-     function vZ() {
-       try {
-         window.localStorage.setItem(CZ, "1")
-       } catch {}
-     }
- 
-     function uZ() {
-       try {
- ... (67 more removed lines; see GitHub link above)
+       var ek;
+       let {
+         name: Ck,
+         isOwn: Sk,
+         getPage: wk,
+         close: ik
+       } = kk;
+       const {
+         t: uk
+       } = (0, Tk.D)(), {
+         isUserContextUpdating: Kk
+       } = (0, Jk.b)(), [xk, ck] = (0, Xk.useState)(0), [Ak, yk] = (0, Pk.i)((async () => await wk(null)), [wk, xk], !Kk, "Failed to load a creator's sales"), [lk, pk] = (0, Xk.useState)(!1), [nk, fk] = (0, Xk.useState)(!1), Zk = "loaded" === Ak.status ? Ak.data : null, ak = null  … [truncated]
+       return (0, Uk.jsx)(dk.j, {
+         close: ik,
+         className: "CreatorSkuSalesPopup",
+         title: "creatorMonetise:salesOfTitle",
+ ... (68 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L539-L559` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1022) · [Before (L539-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L539-L559)

```diff
-       }
-       refresh(ZZ) {
-         return this.statusRequest.run(ZZ)
-       }
-       update(ZZ) {
-         this.state = {
-           ...this.state,
-           ...ZZ
-         };
-         try {
-           window.sessionStorage.setItem(IZ, this.state.picked ? "1" : "0")
-         } catch {}
-         for (const fZ of this.listeners) fZ()
-       }
-     };
- 
- ... (5 more removed lines; see GitHub link above)
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L564-L576` → after: `L1026-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1026-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1026-L1041) · [Before (L564-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L564-L576)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       if (null === ZZ) return "Checking whether Super Bot.xd can answer for you\u2026";
-       switch (ZZ.availability) {
-         case "ok":
-           return null;
-         case "guest":
-         case "tooNew":
-           return hZ;
-         case "noUsageLeft":
-           return ZZ.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(ZZ,fZ){const QZ=Math.ceil((ZZ-fZ)/36e5);if(QZ<=24)return QZ<=1?"within the hour":`in ${QZ} hours`;return`in ${tZ(ZZ-fZ)}`}(ZZ.resetsAt,fZ)}.` : hZ;
-         case "unavailable":
-           return "Super Bot.xd can't answer right now. Try again later."
-       }
+       let {
+         schematicId: ek,
+         sku: Ck,
+         name: Sk,
+         isOwn: Tk,
+         close: wk
+       } = kk;
+       const {
+         userContext: ik
+       } = (0, Jk.b)(), Gk = (0, Xk.useCallback)((kk => (0, ck.A)(ik, ek, Ck, kk)), [ik, ek, Ck]);
+       return (0, Uk.jsx)(lk, {
+         name: Sk,
+         isOwn: Tk,
+         getPage: Gk,
+         close: wk
+       })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L586-L587` → after: `L1046-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1046-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1046-L1049) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L586-L587)

```diff
-         canBuySuperRank: aZ,
-         holdsSuperGems: sZ
+         schematicId: ek,
+         name: Ck,
+         onSold: Sk,
+         close: Tk
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L589-L600` → after: `L1051-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1051-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1051-L1075) · [Before (L589-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L589-L600)

```diff
-       return (!1 !== aZ || !0 === sZ) && (null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.usagePointsPerGem) && void 0 !== QZ ? QZ : 0) > 0
-     }
- 
-     function cZ(ZZ, fZ) {
-       return JZ(ZZ, fZ) && ("noUsageLeft" === ZZ.availability || "guest" === ZZ.availability || "tooNew" === ZZ.availability)
-     }
- 
-     function bZ(ZZ, fZ) {
-       return "ok" === ZZ.availability || cZ(ZZ, {
-         ...fZ,
-         holdsSuperGems: !1 !== fZ.holdsSuperGems
-       }) || !1 !== fZ.canBuySuperRank && nZ(ZZ)
+       const {
+         userContext: wk
+       } = (0, Jk.b)(), ik = (0, Xk.useCallback)((async kk => {
+         const Ck = await (0, ck.j)(wk, ek, kk);
+         return null === kk && (Sk(Ck.sold), (0, xk.e)(wk, ek, Ck.sold)), {
+           sales: Ck.sales.map((kk => {
+             var ek;
+             return {
+               ...kk,
+               title: null !== (ek = kk.productName) && void 0 !== ek ? ek : kk.sku
+             }
+           })),
+           before: Ck.before,
+           totals: {
+             sold: Ck.sold,
+             undone: Ck.undone
+ ... (9 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L604` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1079-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1079-L1103) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L604)

```diff
-       return cZ(ZZ.status, ZZ) || !0 === ZZ.canBuySuperRank && nZ(ZZ.status)
+       let {
+         count: ek,
+         analyticsId: Ck,
+         renderPopup: wk
+       } = kk;
+       const {
+         t: ik
+       } = (0, Tk.D)(), [Gk, Vk] = (0, Xk.useState)(!1);
+       return (0, Uk.jsxs)(Uk.Fragment, {
+         children: [null !== ek && (0, Uk.jsx)("button", {
+           type: "button",
+           className: "CreatorProductRowCount StudioMonetiseLink",
+           ...(0, Sk.getAnalyticsClickAttributes)({
+             id: Ck
+           }),
+           onClick: () => {
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L608` → after: `L1107-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1107-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1107-L1124) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L608)

```diff
-       return AZ(ZZ) ? null : oZ(ZZ.status)
+       let {
+         schematicId: ek,
+         sku: Ck,
+         name: Xk,
+         count: Sk,
+         isOwn: Tk
+       } = kk;
+       return (0, Uk.jsx)(fk, {
+         count: Sk,
+         analyticsId: "studio_monetise.product_sales",
+         renderPopup: kk => (0, Uk.jsx)(pk, {
+           schematicId: ek,
+           sku: Ck,
+           name: Xk,
+           isOwn: Tk,
+           close: kk
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L612-L613` → after: `L1128-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1128-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1128-L1145) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L612-L613)

```diff
-       const fZ = cZ(ZZ.status, ZZ) ? null : oZ(ZZ.status);
-       return null !== fZ && void 0 !== fZ ? fZ : `Bloxd's better AI. ${ZZ.status?dZ(ZZ.status):""}`.trim()
+       let {
+         schematicId: ek,
+         name: Ck,
+         count: Sk
+       } = kk;
+       const [Tk, wk] = (0, Xk.useState)(Sk);
+       return (0, Xk.useEffect)((() => {
+         wk(Sk)
+       }), [Sk]), (0, Uk.jsx)(fk, {
+         count: Tk,
+         analyticsId: "studio_monetise.game_sales",
+         renderPopup: kk => (0, Uk.jsx)(nk, {
+           schematicId: ek,
+           name: Ck,
+           onSold: wk,
+           close: kk
+ ... (2 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L617` → after: `L1163-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1163-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1163-L1176) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L617)

```diff
-       return null === ZZ.status || null === WZ(ZZ) ? ZZ.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : ZZ.status.isSuper || "unavailable" === ZZ.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+       let {
+         product: ek,
+         inReviewQueue: Ck
+       } = kk;
+       const {
+         t: Xk
+       } = (0, Tk.D)();
+       return (0, Vk.jsx)("span", {
+         className: "CreatorProductBadges",
+         children: (0, wk.j)(ek, Ck).map((kk => (0, Vk.jsx)("span", {
+           className: Sk()("CreatorProductBadge", `CreatorProductBadge_${kk}`),
+           children: Xk(`creatorMonetise:badge_${kk}`)
+         }, kk)))
+       })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L621` → after: `L1180-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1180-L1191) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L621)

```diff
-       return ZZ.picked && null === WZ(ZZ)
+       let {
+         product: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Tk.D)();
+       return null === ek.rejectionReason ? null : (0, Vk.jsx)("div", {
+         className: "CreatorProductRejection",
+         children: "" === ek.rejectionReason ? Ck("creatorMonetise:rejectedNoReason") : Ck("creatorMonetise:rejectedBecause", {
+           reason: ek.rejectionReason
+         })
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L625-L664` → after: `L1195-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1195-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1195-L1225) · [Before (L625-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L625-L664)

```diff
-       return ZZ.picked && AZ(ZZ)
-     }
- 
-     function XZ(ZZ) {
-       const fZ = ZZ.weeklyLeft < ZZ.minQuestionPoints ? 0 : ZZ.weeklyLeft;
-       return Math.round(fZ + ZZ.bonusUsage)
-     }
- 
-     function dZ(ZZ) {
-       return `Usage left: ${XZ(ZZ)}`
-     }
- 
-     function EZ(ZZ, fZ) {
-       return ZZ <= fZ ? null : `Limit resets in ${(0,pZ.b)(Math.ceil((ZZ-fZ)/6e4))}`
-     }
- 
- ... (24 more removed lines; see GitHub link above)
+       let {
+         product: ek,
+         action: Ck
+       } = kk;
+       const {
+         t: Xk
+       } = (0, Tk.D)(), Sk = function(kk) {
+         return "approved" === kk.status ? null !== kk.draft ? null : (0, wk.p)(kk) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, wk.y)(kk) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === kk.status ? "creatorMonetis … [truncated]
+       }(ek), uk = (0, wk.y)(ek);
+       return (0, Vk.jsxs)("div", {
+         className: "CreatorProductStatusLine",
+         children: [(0, Vk.jsx)(Yk, {
+           product: ek,
+           inReviewQueue: !1
+         }), null !== Sk && (0, Vk.jsxs)("span", {
+           className: "CreatorProductStatusLineText",
+ ... (15 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L667` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1228) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L667)

```diff
-   55317: (ZZ, fZ, QZ) => {
+   10513: (kk, ek, Ck) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L669-L681` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1230) · [Before (L669-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L669-L681)

```diff
-       B: () => uZ,
-       D: () => NZ,
-       G: () => rZ,
-       d: () => CZ,
-       g: () => KZ,
-       h: () => yZ,
-       i: () => IZ,
-       m: () => oZ,
-       o: () => qZ,
-       q: () => hZ,
-       s: () => zZ,
-       v: () => gZ,
-       y: () => nZ
+       d: () => Gk
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L683-L787` → after: `L1232-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1232-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1232-L1237) · [Before (L683-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L683-L787)

```diff
-     var aZ = QZ(55206),
-       sZ = QZ.n(aZ);
-     const GZ = 10,
-       pZ = 7;
- 
-     function yZ(ZZ, fZ) {
-       return sZ().isCallExpression(ZZ) && sZ().isPropertyAccessExpression(ZZ.expression) && "api" === ZZ.expression.expression.getText(fZ)
-     }
- 
-     function rZ(ZZ) {
-       return (null !== ZZ && void 0 !== ZZ && ZZ.isUnion() ? ZZ.types : ZZ ? [ZZ] : []).filter((ZZ => ZZ.isStringLiteral())).map((ZZ => ZZ.value))
-     }
- 
-     function NZ(ZZ, fZ) {
-       var QZ;
-       const aZ = ZZ.getPropertiesOfType(ZZ.getNonNullableType(fZ)),
- ... (89 more removed lines; see GitHub link above)
+     Ck(10460);
+     var Xk = Ck(1510),
+       Sk = Ck(2407),
+       Tk = Ck(10454),
+       wk = Ck(1402);
+     const ik = "help@bloxd.io";
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L790-L803` → after: `L1240-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1240-L1241) · [Before (L790-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L790-L803)

```diff
-       if (sZ().isBinaryExpression(ZZ)) {
-         const {
-           kind: fZ
-         } = ZZ.operatorToken;
-         return fZ >= sZ().SyntaxKind.FirstAssignment && fZ <= sZ().SyntaxKind.LastAssignment ? ZZ.left : void 0
-       }
-       return !sZ().isPrefixUnaryExpression(ZZ) && !sZ().isPostfixUnaryExpression(ZZ) || ZZ.operator !== sZ().SyntaxKind.PlusPlusToken && ZZ.operator !== sZ().SyntaxKind.MinusMinusToken ? void 0 : ZZ.operand
-     }
- 
-     function hZ(ZZ) {
-       let fZ = ZZ;
-       for (; sZ().isParenthesizedExpression(fZ.parent) || sZ().isArrayLiteralExpression(fZ.parent) || sZ().isSpreadElement(fZ.parent) || sZ().isSpreadAssignment(fZ.parent) || sZ().isShorthandPropertyAssignment(fZ.parent) || sZ().isPropertyAssignment(fZ.parent) && fZ.parent.initia … [truncated]
-       const {
-         parent: QZ
+       let {
+         translationKey: ek
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L805-L832` → after: `L1243-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1243-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1243-L1255) · [Before (L805-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L805-L832)

```diff
-       return zZ(QZ) === fZ || (sZ().isForOfStatement(QZ) || sZ().isForInStatement(QZ)) && QZ.initializer === fZ
-     }
- 
-     function oZ(ZZ, fZ, QZ, aZ) {
-       var GZ, pZ;
-       if (!fZ || "ItemAttributes" !== (null === (GZ = aZ.getNonNullableType(fZ).aliasSymbol) || void 0 === GZ ? void 0 : GZ.name)) return !1;
-       if (qZ(ZZ, QZ)) return !0;
-       const yZ = sZ().isIdentifier(ZZ) ? aZ.getSymbolAtLocation(ZZ) : void 0,
-         rZ = 1 === (null === yZ || void 0 === yZ || null === (pZ = yZ.declarations) || void 0 === pZ ? void 0 : pZ.length) ? yZ.declarations[0] : void 0;
-       if (!rZ || !sZ().isVariableDeclaration(rZ) || !qZ(rZ.initializer, QZ)) return !1;
-       const NZ = ZZ => sZ().isIdentifier(ZZ) && hZ(ZZ) && aZ.getSymbolAtLocation(ZZ) === yZ || !0 === sZ().forEachChild(ZZ, NZ);
-       return 0 !== (rZ.parent.flags & sZ().NodeFlags.Const) || !NZ(QZ)
-     }
- 
-     function nZ(ZZ, fZ) {
-       const QZ = new Set,
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: Ck
+       } = (0, Xk.D)(), Gk = (0, Tk.l)(), [Vk, Yk] = (0, Sk.e)(Ck, ek, "email");
+       return (0, wk.jsxs)(wk.Fragment, {
+         children: [Vk, Gk && (0, wk.jsx)("span", {
+           className: "StudioMonetiseLink StudioMonetiseLinkOff",
+           children: ik
+         }), !Gk && (0, wk.jsx)("a", {
+           className: "StudioMonetiseLink",
+           href: `mailto:${ik}`,
+           children: ik
+         }), Yk]
+       })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L835` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1258) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L835)

```diff
-   55295: (ZZ, fZ, QZ) => {
+   10730: (kk, ek, Ck) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L837-L856` → after: `L1260-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1260-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1260-L1261) · [Before (L837-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L837-L856)

```diff
-       C: () => WZ,
-       G: () => gZ,
-       I: () => hZ,
-       K: () => CZ,
-       M: () => iZ,
-       Q: () => VZ,
-       U: () => SZ,
-       Y: () => DZ,
-       ab: () => LZ,
-       b: () => XZ,
-       db: () => zZ,
-       f: () => rZ,
-       j: () => kZ,
-       n: () => IZ,
-       r: () => eZ,
-       s: () => UZ,
- ... (4 more removed lines; see GitHub link above)
+       e: () => dk,
+       i: () => uk
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L858-L951` → after: `L1263-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1263-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1263-L1268) · [Before (L858-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L858-L951)

```diff
-     var aZ = QZ(55206),
-       sZ = QZ.n(aZ),
-       GZ = QZ(55298),
-       pZ = QZ(55309),
-       yZ = QZ(55317);
- 
-     function rZ(ZZ, fZ) {
-       const QZ = [],
-         aZ = GZ => {
-           sZ().isCallExpression(GZ) && GZ.expression.getText(ZZ) === fZ && QZ.push(GZ), sZ().forEachChild(GZ, aZ)
-         };
-       return aZ(ZZ), QZ
-     }
- 
-     function NZ(ZZ, fZ, QZ) {
-       const aZ = sZ().isStringLiteral(ZZ) ? ZZ.getText(QZ)[0] : "";
- ... (78 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(10532),
+       Tk = Ck(1414),
+       wk = Ck(10522);
+     const ik = 3e4,
+       Gk = 3e5;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L954-L997` → after: `L1271-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1271-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1271-L1273) · [Before (L954-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L954-L997)

```diff
-       if (sZ().isStringLiteralLike(ZZ)) return !0;
-       if (!sZ().isObjectLiteralExpression(ZZ)) return !1;
-       const fZ = ZZ.properties.map(pZ.o);
-       return (fZ.includes("str") || fZ.includes("icon")) && fZ.every((ZZ => "str" === ZZ || "icon" === ZZ || "style" === ZZ))
-     }
- 
-     function zZ(ZZ, fZ, QZ) {
-       const aZ = (0, pZ.k)(ZZ).file,
-         GZ = rZ(aZ, fZ).flatMap((ZZ => ZZ.arguments.flatMap((fZ => sZ().isArrayLiteralExpression(fZ) && vZ(ZZ, fZ) && (0, yZ.v)(fZ.getText(aZ)) === QZ ? [fZ] : []))));
-       return GZ.every(uZ) ? (0, pZ.e)(ZZ, GZ.map((ZZ => ({
-         from: ZZ.getStart(aZ),
-         to: ZZ.getEnd(),
-         text: `{ content: ${ZZ.getText(aZ)} }`
-       })))) : ZZ
-     }
-     const hZ = ["api.setTargetedPlayerSettingForEveryone", "api.setEveryoneSettingForPlayer", "api.setOtherEntitySetting"],
- ... (28 more removed lines; see GitHub link above)
+       const ek = [];
+       for (let Ck = 0; Ck < kk.length; Ck += Sk.g) ek.push(kk.slice(Ck, Ck + Sk.g));
+       return ek
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L999-L1015` → after: `L1275-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1275-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1275-L1280) · [Before (L999-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L999-L1015)

```diff
- 
-     function WZ(ZZ, fZ, QZ) {
-       if (!AZ(fZ, QZ)) return ZZ;
-       const aZ = (0, pZ.k)(ZZ).file,
-         GZ = [];
-       for (const pZ of rZ(aZ, fZ))
-         for (const fZ of pZ.arguments) {
-           if (!vZ(pZ, fZ)) continue;
-           if (!sZ().isObjectLiteralExpression(fZ)) {
-             if (bZ(fZ, QZ)) return ZZ;
-             continue
-           }
-           const yZ = cZ(fZ, QZ, aZ);
-           if (!yZ) return ZZ;
-           GZ.push(...yZ)
-         }
- ... (1 more removed lines; see GitHub link above)
+     const Yk = new WeakMap;
+     async function dk(kk, ek, Ck) {
+       var Xk, Sk;
+       const Tk = Yk.get(kk),
+         wk = await (null === Tk || void 0 === Tk || null === (Xk = Tk.get(ek)) || void 0 === Xk ? void 0 : Xk.answer);
+       (null === wk || void 0 === wk || null === (Sk = wk.get(ek)) || void 0 === Sk ? void 0 : Sk.sold) !== Ck && (null === Tk || void 0 === Tk || Tk.delete(ek))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1019-L1024` → after: `L1284-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1284-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1284-L1296) · [Before (L1019-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L1019-L1024)

```diff
-       return hZ.flatMap((fZ => rZ(ZZ, fZ).flatMap((ZZ => ZZ.arguments.flatMap((fZ => {
-         if (!vZ(ZZ, fZ)) return [];
-         const QZ = sZ().isObjectLiteralExpression(fZ) ? fZ.properties.filter(sZ().isPropertyAssignment) : [];
-         return [{
-           value: fZ,
-           texts: QZ.filter((ZZ => {
+       const {
+         userContext: ek
+       } = (0, Tk.b)(), [Ck, Sk] = (0, Xk.useState)(new Map), [dk, uk] = (0, Xk.useState)(new Map), Kk = kk.map((kk => {
+         let {
+           schematicId: ek
+         } = kk;
+         return ek
+       })).join(",");
+       return (0, Xk.useEffect)((() => {
+         if ("" === Kk) return;
+         const kk = Kk.split(",");
+         let Ck = !1;
+         for (const ik of function(kk, ek) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1026` → after: `L1298-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1298-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1298-L1338) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L1026)

```diff
-             return ["content", "subtitle"].includes(null !== (fZ = (0, pZ.o)(ZZ)) && void 0 !== fZ ? fZ : "")
+             const Xk = Date.now(),
+               Sk = null !== (Ck = Yk.get(kk)) && void 0 !== Ck ? Ck : new Map;
+             Yk.set(kk, Sk);
+             const Tk = async ek => {
+               const Ck = new Map;
+               try {
+                 for (const Xk of await (0, wk.p)(kk, ek)) Ck.set(Xk.schematicId, Xk)
+               } catch (Xk) {
+                 console.error("Failed to load games' sales counts", Xk)
+               }
+               for (const kk of ek) Ck.has(kk) || Sk.delete(kk);
+               return Ck
+             }, ik = ek.filter((kk => {
+               var ek, Ck;
+               return Xk - (null !== (ek = null === (Ck = Sk.get(kk)) || void 0 === Ck ? void 0 : Ck.readAt) && void 0 !== ek ? ek : -1 / 0) >= Gk
+             }));
+ ... (25 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1072-L1126` → after: `L1341-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1341-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1341-L1344) · [Before (L1072-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L1072-L1126)

```diff
-       for (const sZ of rZ(aZ, fZ)) sZ.arguments.forEach(NZ);
-       const gZ = [...GZ],
-         IZ = gZ.every((ZZ => uZ(ZZ) && function(ZZ, fZ, QZ) {
-           const aZ = ZZ.parent;
-           if (!sZ().isArrayLiteralExpression(aZ) || 1 !== aZ.elements.length) return !1;
-           let GZ = aZ;
-           if (sZ().isPropertyAssignment(aZ.parent)) {
-             if ("content" !== (0, pZ.o)(aZ.parent)) return !1;
-             GZ = aZ.parent.parent
-           }
-           const yZ = GZ.parent;
-           return !(!sZ().isCallExpression(yZ) || yZ.expression.getText(fZ) !== QZ) && (GZ === aZ ? !hZ.includes(QZ) : vZ(yZ, GZ))
-         }(ZZ, aZ, fZ)));
-       return IZ ? (0, pZ.e)(ZZ, gZ.map((ZZ => ({
-         from: ZZ.parent.getStart(aZ),
-         to: ZZ.parent.getEnd(),
- ... (39 more removed lines; see GitHub link above)
+         Xk();
+         const Tk = setInterval(Xk, ik);
+         return () => {
+           Ck = !0, clearInterval(Tk)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1128-L1163` → after: `L1346-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1346-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1346-L1350) · [Before (L1128-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L1128-L1163)

```diff
-       }
-       const yZ = pZ;
-       if (!GZ || !yZ) return;
-       const rZ = yZ.initializer;
-       if (!(sZ().isVariableDeclarationList(yZ.parent) && 0 !== (yZ.parent.flags & sZ().NodeFlags.Const)) || yZ.type || !rZ || !sZ().isArrayLiteralExpression(rZ) || 1 !== rZ.elements.length) return;
-       const NZ = rZ.elements[0];
-       if (!sZ().isIdentifier(NZ)) return;
-       const gZ = dZ(GZ.statements, NZ.text),
-         IZ = "other" === gZ ? void 0 : gZ,
-         CZ = null === IZ || void 0 === IZ ? void 0 : IZ.initializer;
-       if (!IZ || 0 === (IZ.parent.flags & sZ().NodeFlags.BlockScoped) || IZ.end > yZ.getStart(fZ) || !CZ || !sZ().isArrayLiteralExpression(CZ) || 0 !== CZ.elements.length && !uZ(CZ)) return;
-       let KZ = !0;
-       const vZ = GZ => {
-         sZ().isIdentifier(GZ) && !EZ(GZ) && (GZ.text !== ZZ.text || GZ === yZ.name || (ZZ => {
-           const GZ = ZZ.parent;
-           return sZ().isCallExpression(GZ) && GZ.arguments[aZ] === ZZ && GZ.expression.getText(fZ) === QZ
- ... (20 more removed lines; see GitHub link above)
+       }), [ek, Kk]), kk => {
+         var ek, Xk;
+         return {
+           counts: null !== (ek = Ck.get(kk)) && void 0 !== ek ? ek : null,
+           players: null !== (Xk = dk.get(kk)) && void 0 !== Xk ? Xk : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1233` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1355) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L1233)

```diff
-   55359: (ZZ, fZ, QZ) => {
+   10754: (kk, ek, Ck) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1235-L1237` → after: `L1357-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1357-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1357-L1359) · [Before (L1235-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L1235-L1237)

```diff
-       c: () => OZ,
-       g: () => TZ,
-       i: () => xZ,
+       b: () => Jk,
+       f: () => uk,
+       h: () => Yk,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1241` → after: `L1362-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1362-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1362-L1365) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L1241)

```diff
-       r: () => YZ
+       s: () => Kk,
+       w: () => Vk,
+       x: () => dk,
+       z: () => ik
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1243-L16477` → after: `L1367-L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1367-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1367-L1380) · [Before (L1243-L16477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L1243-L16477)

```diff
-     var aZ = QZ(764),
-       sZ = QZ(55206),
-       GZ = QZ.n(sZ),
-       pZ = QZ(55298),
-       yZ = QZ(55309),
-       rZ = QZ(55295),
-       NZ = QZ(461);
-     const gZ = new Map([...NZ.l.map((ZZ => [ZZ.toLowerCase(), ZZ])), ["head", "HeadMesh"],
-       ["body", "TorsoNode"],
-       ["torso", "TorsoNode"],
-       ["chest", "TorsoNode"],
-       ["leftarm", "ArmLeftMesh"],
-       ["armleft", "ArmLeftMesh"],
-       ["rightarm", "ArmRightMesh"],
-       ["armright", "ArmRightMesh"],
-       ["leftleg", "LegLeftMesh"],
- ... (15219 more removed lines; see GitHub link above)
+     var Xk = Ck(1874),
+       Sk = Ck(10534),
+       Tk = Ck(10522);
+     async function wk(kk, ek, Ck) {
+       try {
+         const kk = await Ck();
+         return "saved" === kk.outcome ? {
+           product: kk.product,
+           problemKey: null
+         } : "deleted" === kk.outcome || "conflict" === kk.outcome && null === kk.product ? {
+           deleted: ek
+         } : {
+           product: "conflict" === kk.outcome ? kk.product : null,
+           problemKey: (0, Sk.j)(kk, !1).key
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L16479-L16699` → after: `L1382-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1382-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1382-L1385) · [Before (L16479-L16699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L16479-L16699)

```diff
-       }({
-         ...fZ,
-         settings: [...fZ.settings, ...sZ]
-       }, QZ, aZ),
-       yZ = sZ.filter((ZZ => pZ.values.has(ZZ.key))),
-       rZ = (0, GZ.j)(ZZ, nZ({
-         ...fZ,
-         settings: [...fZ.settings, ...yZ]
-       }, pZ.values), {
-         owner: fZ.name,
-         overrides: new Set(pZ.values.keys()),
-         heading: "" === ZZ.trim() ? void 0 : `// ---- ${fZ.title} (ready-made) ----`
-       });
-     if (!rZ) return {
-       error: (0, GZ.s)(ZZ) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
-     };
- ... (205 more removed lines; see GitHub link above)
+       } catch (Xk) {
+         return console.error(`Failed to ${kk} a creator product`, Xk), {
+           product: null,
+           problemKey: "creatorMonetise:saveFailed"
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17577-L17586` → after: `L1388-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1388-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1388-L1422) · [Before (L17577-L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17577-L17586)

```diff
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
+     }
+     async function ik(kk, ek, Ck) {
+       return await wk("turn on or off", ek, (() => (0, Tk.G)(kk, {
+         schematicId: ek.schematicId,
+         sku: ek.sku,
+         enabled: Ck,
+         expectedVersion: ek.version
+       })))
+     }
+     async function Gk(kk, ek) {
+       return await wk("delete", ek, (() => (0, Tk.d)(kk, {
+         schematicId: ek.schematicId,
+         sku: ek.sku,
+         expectedVersion: ek.version,
+         submittedAt: ek.submittedAt,
+         reviewedAt: ek.reviewedAt
+ ... (19 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17589-L17604` → after: `L1425-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1425-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1425-L1447) · [Before (L17589-L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17589-L17604)

```diff
-         required: ["words"]
-       },
-       annotations: yZ,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
+         confirmText: "general:delete",
+         cancelText: "general:cancel",
+         tone: "destructive"
+       }).getResult()
+     }
+     async function dk(kk, ek, Ck, Xk) {
+       return await wk(Ck, ek, (() => (0, Tk.E)(kk, {
+         schematicId: ek.schematicId,
+         sku: ek.sku,
+         decision: Ck,
+         reason: Xk,
+         expectedVersion: ek.version,
+         submittedAt: ek.submittedAt
+       })))
+     }
+     async function uk(kk) {
+ ... (7 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17607-L17622` → after: `L1450-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1450-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1450-L1467) · [Before (L17607-L17622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17607-L17622)

```diff
-         required: []
-       },
-       annotations: yZ,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
+         maxLength: 500,
+         multiline: !0,
+         submitText: "creatorMonetise:reject",
+         secondaryButtonText: "general:cancel",
+         tone: "destructive",
+         disableExitButton: !0
+       }).getResult();
+       return "object" === typeof Sk && "submit" === (null === Sk || void 0 === Sk ? void 0 : Sk.type) ? Sk.value.trim() : null
+     }
+ 
+     function Kk(kk, ek) {
+       var Ck, Xk;
+       return {
+         title: "creatorMonetise:stopTitle",
+         subtitle: `creatorMonetise:${ek?"stopLineDev":"stopLine"}_${kk.kind}`,
+         textOpts: {
+ ... (2 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17625-L17629` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1470-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1470-L1472) · [Before (L17625-L17629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17625-L17629)

```diff
-         required: ["name"]
-       },
-       annotations: yZ,
-       _meta: {
-         isLookup: !0
+         confirmText: "creatorMonetise:stop",
+         cancelText: "creatorMonetise:keepSelling",
+         tone: "destructive"
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17631-L17638` → after: `L1474-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1474-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1474-L1510) · [Before (L17631-L17638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17631-L17638)

```diff
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
+     }
+     async function Qk(kk) {
+       return !0 === await Xk.NotificationProvider.showPromptPopup(Kk(kk, !0)).getResult()
+     }
+ 
+     function Jk(kk) {
+       Xk.NotificationProvider.showAlertPopup({
+         title: kk
+       })
+     }
+   },
+   10534: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => uk,
+       d: () => ik,
+       e: () => Pk,
+ ... (21 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17640-L17644` → after: `L1512-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1512-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1512-L1515) · [Before (L17640-L17644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17640-L17644)

```diff
-       annotations: yZ,
-       _meta: {
-         isLookup: !0
-       }
-     }];
+       Gk = {
+         product: "Gold Coin",
+         membership: "Gold Trophy"
+       };
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17646-L17648` → after: `L1517-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1517-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1517-L1520) · [Before (L17646-L17648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17646-L17648)

```diff
-   function NZ(ZZ) {
-     return rZ.some((fZ => fZ.name === ZZ))
-   }
+     function Vk(kk, ek) {
+       var Ck;
+       return null !== (Ck = (0, Tk.h)(ek)) && void 0 !== Ck ? Ck : Gk[kk]
+     }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17650-L17653` → after: `L1522-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1522-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1522-L1530) · [Before (L17650-L17653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17650-L17653)

```diff
-   function gZ(ZZ) {
-     var fZ;
-     return !0 === (null === (fZ = IZ(ZZ)._meta) || void 0 === fZ ? void 0 : fZ.isLookup)
-   }
+     function Yk(kk) {
+       return {
+         sku: "",
+         name: "",
+         description: "",
+         icon: Gk[kk],
+         price: String(Xk.x[kk].min)
+       }
+     }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17655-L17680` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1532-L1534) · [Before (L17655-L17680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17655-L17680)

```diff
-   function IZ(ZZ) {
-     const fZ = rZ.find((fZ => fZ.name === ZZ));
-     if (!fZ) throw new Error(`No AI Helper tool ${ZZ}`);
-     return fZ
-   }
- }, 55429: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     b: () => yZ,
-     e: () => KZ,
-     g: () => JZ,
-     h: () => cZ,
-     j: () => qZ,
-     k: () => uZ,
-     n: () => hZ,
-     o: () => zZ,
-     s: () => NZ,
- ... (10 more removed lines; see GitHub link above)
+     function dk(kk) {
+       var ek;
+       return null !== (ek = kk.draft) && void 0 !== ek ? ek : kk.live
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17684-L17686` → after: `L1537-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1537-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1537-L1549) · [Before (L17684-L17686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17684-L17686)

```diff
-   function rZ(ZZ, fZ) {
-     return ("" === fZ ? ZZ : ZZ.split(fZ).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
-   }
+     function uk(kk) {
+       const ek = dk(kk);
+       return null === ek ? {
+         ...Yk(kk.kind),
+         sku: kk.sku
+       } : {
+         sku: kk.sku,
+         name: ek.name,
+         description: ek.description,
+         icon: ek.icon,
+         price: String(ek.price)
+       }
+     }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17688-L17706` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1551-L1552) · [Before (L17688-L17706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17688-L17706)

```diff
-   function NZ(ZZ, fZ) {
-     const QZ = "custom" === fZ ? "That server" : GZ.u[fZ].shortName;
-     switch (ZZ) {
-       case "badKey":
-         return `${QZ} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
-       case "busy":
-         return "Too many requests right now. Wait a minute and try again.";
-       case "noModel":
-         return `${QZ} can't find that model. Check its name.`;
-       case "unreachable":
-         return "anthropic" === fZ ? "Claude didn't accept your key: check it, or make a new one." : "custom" === fZ ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
-       case "noCredit":
-         return "custom" === fZ ? "That server stopped your key for now: it has used all it can." : `${QZ} stopped your key for now: it has used all it can. Check it on ${QZ}'s website.`;
-       case "blocked":
-         return `${QZ} doesn't work from where you are.`;
-       case "timeout":
- ... (3 more removed lines; see GitHub link above)
+     function Kk(kk) {
+       return kk.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, Xk.z).replace(/_+$/, "")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17713-L17715` → after: `L1555-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1555-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1555-L1558) · [Before (L17713-L17715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17713-L17715)

```diff
-   function KZ(ZZ) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${ZZ?` Your ${ZZ.name} call${ZZ.path?` for ${ZZ.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
-   }
+     function Qk(kk) {
+       const ek = kk.replace(/\s/g, "");
+       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(ek) ? Number(ek.replace(/[,.']/g, "")) : NaN
+     }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17717-L17730` → after: `L1560-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1560-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1560-L1566) · [Before (L17717-L17730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17717-L17730)

```diff
-   function vZ(ZZ) {
-     var fZ;
-     const QZ = ZZ.at(-1);
-     if (!QZ || null !== (0, pZ.g)(QZ.name, QZ.args) || function(ZZ) {
-         try {
-           return JSON.parse(ZZ), !0
-         } catch {
-           return !1
-         }
-       }(QZ.args)) return;
-     const aZ = null === (fZ = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(QZ.args)) || void 0 === fZ ? void 0 : fZ[1];
-     return {
-       name: QZ.name || "write_file",
-       path: aZ
+     function Jk(kk) {
+       return {
+         name: kk.name.trim(),
+         description: kk.description.trim(),
+         icon: kk.icon,
+         price: Qk(kk.price)
+       }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17732-L17769` → after: `L1568-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1568-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1568-L1578) · [Before (L17732-L17769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17732-L17769)

```diff
-   }
-   const uZ = 1e4,
-     qZ = 3e5,
-     zZ = 16e3;
-   async function hZ(ZZ, fZ, QZ, aZ) {
-     if ("custom" !== ZZ && !(0, GZ.h)(fZ)) throw new Error(`AI key request to an unknown host for ${ZZ}`);
-     const sZ = await fetch(fZ, {
-       ...QZ,
-       credentials: "omit",
-       referrerPolicy: "no-referrer",
-       signal: aZ
-     });
-     if (!sZ.ok) {
-       const fZ = await sZ.text().catch((() => ""));
-       throw console.warn(`AI key request: ${ZZ} answered ${sZ.status}`), new yZ(function(ZZ, fZ, QZ) {
-         const aZ = !("gemini" === ZZ && 429 === fZ) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(QZ);
- ... (22 more removed lines; see GitHub link above)
+ 
+     function Pk(kk, ek, Ck) {
+       const Tk = {};
+       null !== Ck && ((0, Xk.D)(ek.sku) ? Ck.some((kk => kk.sku === ek.sku)) && (Tk.sku = "creatorMonetise:skuTaken") : Tk.sku = "" === ek.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
+       const wk = ek.name.trim();
+       "" === wk ? Tk.name = "creatorMonetise:nameMissing" : wk.length > Xk.w && (Tk.name = "creatorMonetise:nameTooLong"), ek.description.trim().length > Xk.m && (Tk.description = "creatorMonetise:descriptionTooLong");
+       const {
+         min: ik,
+         max: Gk
+       } = Xk.x[kk], Vk = Qk(ek.price);
+       return Vk >= ik && Vk <= Gk || (Tk.price = `creatorMonetise:priceRange_${kk}`), (0, Sk.m)(ek.icon) || (Tk.icon = "creatorMonetise:iconMissing"), Tk
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17771-L17781` → after: `L1580-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1580-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1580-L1583) · [Before (L17771-L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17771-L17781)

```diff
-     return sZ
-   }
-   async function oZ(ZZ, fZ, QZ) {
-     const sZ = (0, aZ.i)(ZZ, fZ);
-     try {
-       return await QZ(sZ.signal)
-     } catch (GZ) {
-       if (GZ instanceof yZ || null !== fZ && void 0 !== fZ && fZ.aborted) throw GZ;
-       throw sZ.signal.aborted || console.warn("AI key request couldn't be read", GZ), new yZ(sZ.signal.aborted ? "timeout" : "unreachable")
-     } finally {
-       sZ.clear()
+ 
+     function xk(kk, ek) {
+       const Ck = dk(kk);
+       return null !== Ck && 0 === (0, wk.g)(Ck, ek).length
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17785-L17801` → after: `L1586-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1586-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1586-L1588) · [Before (L17785-L17801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17785-L17801)

```diff
-   function nZ(ZZ) {
-     let fZ = ZZ.length;
-     const QZ = ZZ.lastIndexOf("<tool_call"); - 1 === QZ || ZZ.includes("</tool_call>", QZ) || (fZ = QZ);
-     const aZ = [...ZZ.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((fZ => null === function(ZZ, fZ) {
-       let QZ = 0,
-         aZ = !1;
-       for (let sZ = fZ; sZ < ZZ.length; sZ++) {
-         const fZ = ZZ[sZ];
-         if (aZ) "\\" === fZ ? sZ++ : '"' === fZ && (aZ = !1);
-         else if ('"' === fZ) aZ = !0;
-         else if ("{" === fZ) QZ++;
-         else if ("}" === fZ && (QZ--, 0 === QZ)) return sZ + 1
-       }
-       return null
-     }(ZZ, fZ.index)));
-     return aZ && aZ.index < fZ && (fZ = aZ.index), ZZ.slice(0, fZ).replace(/```[\w-]*\s*$/, "").trim()
- ... (1 more removed lines; see GitHub link above)
+     function ck(kk, ek) {
+       return null !== kk && xk(kk, Jk(ek))
+     }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17803-L17831` → after: `L1590-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1590-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1590-L1601) · [Before (L17803-L17831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17803-L17831)

```diff
-   function JZ(ZZ, fZ) {
-     let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-       aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-     const {
-       answer: GZ,
-       reasoning: pZ,
-       bfZ: rZ,
-       isCutShort: NZ,
-       nativeCalls: KZ = []
-     } = fZ, uZ = GZ.replace(/<think>[\s\S]*?<\/think>/g, ""), qZ = "" === aZ ? uZ.trim() : function(ZZ, fZ) {
-       var QZ, aZ;
-       const sZ = fZ.trimStart(),
-         GZ = ZZ.trimStart();
-       if (GZ.length >= gZ && sZ.startsWith(GZ.slice(0, CZ))) return sZ;
-       const pZ = null !== (QZ = null === (aZ = ZZ.match(/```/g)) || void 0 === aZ ? void 0 : aZ.length) && void 0 !== QZ ? QZ : 0,
-         yZ = nZ(ZZ) !== ZZ.trim() || pZ % 2 === 1 ? IZ : gZ;
- ... (13 more removed lines; see GitHub link above)
+     function Ak(kk) {
+       switch (kk.outcome) {
+         case "conflict":
+           return "creatorMonetise:saveConflict";
+         case "limit":
+           return `creatorMonetise:limit_${kk.limit}`;
+         case "notAllowed":
+           return "creatorMonetise:saveNotAllowed";
+         case "failed":
+           return "creatorMonetise:saveFailed"
+       }
+       return console.warn("Unknown creator product write outcome", kk), "creatorMonetise:saveFailed"
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17835-L17954` → after: `L1604-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1604-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1604-L1628) · [Before (L17835-L17954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17835-L17954)

```diff
-   function cZ(ZZ) {
-     const fZ = ZZ.findIndex((ZZ => "user" === ZZ.role));
-     return -1 === fZ ? [] : ZZ.slice(fZ)
-   }
- }, 55440: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     d: () => gZ,
-     h: () => rZ,
-     l: () => NZ,
-     o: () => aZ
-   });
-   const aZ = {
-       fast: "Fast",
-       smart: "Smart",
-       smartest: "Smartest"
-     },
- ... (104 more removed lines; see GitHub link above)
+     function yk(kk, ek) {
+       if ("invalid" === kk.outcome) switch (kk.problem) {
+         case "name":
+         case "description":
+         case "price":
+         case "icon":
+         case "sku":
+           return {
+             field: kk.problem, key: `creatorMonetise:invalid_${kk.problem}`
+           };
+         case "membershipPrice":
+           return {
+             field: "price", key: "creatorMonetise:membershipPriceLocked"
+           };
+         case "kindChange":
+           return {
+ ... (9 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17956-L17957` → after: `L1630-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1630-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1630-L1637) · [Before (L17956-L17957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17956-L17957)

```diff
-     },
-     GZ = 20;
+     }
+   },
+   10525: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Tk,
+       f: () => Sk
+     });
+     var Xk = Ck(10532);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17959-L17961` → after: `L1639-L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1639-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1639-L1641) · [Before (L17959-L17961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17959-L17961)

```diff
-   function pZ(ZZ) {
-     return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(ZZ) ? "mcp" : "simple"
-   }
+     function Sk(kk, ek) {
+       return kk.some((kk => kk.sku === ek.sku)) ? kk.map((kk => kk.sku === ek.sku ? ek : kk)) : [...kk, ek]
+     }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17963-L17965` → after: `L1643-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1643-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1643-L1658) · [Before (L17963-L17965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17963-L17965)

```diff
-   function yZ(ZZ, fZ) {
-     return "custom" !== ZZ && /claude-|gpt-|gemini-/.test(fZ)
-   }
+     function Tk(kk) {
+       return kk.reduce(((kk, ek) => kk + ek.products.filter(Xk.j).length), 0)
+     }
+   },
+   10541: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Yk,
+       c: () => Jk,
+       e: () => ik,
+       g: () => Gk,
+       h: () => xk
+     });
+     var Xk = Ck(10545),
+       Sk = Ck(10553),
+       Tk = Ck(10358);
+     const wk = 120;
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17967-L17974` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1660-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1660-L1661) · [Before (L17967-L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17967-L17974)

```diff
-   function rZ(ZZ, fZ, QZ) {
-     var aZ;
-     const sZ = QZ.find((ZZ => ZZ.id === fZ));
-     return {
-       id: fZ,
-       name: null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.name) && void 0 !== aZ ? aZ : fZ,
-       callFormat: pZ(fZ),
-       nativeTools: yZ(ZZ, fZ)
+     function ik(kk) {
+       return kk.replace(/-/g, " ")
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17978-L17992` → after: `L1664-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1664-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1664-L1666) · [Before (L17978-L17992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17978-L17992)

```diff
-   function NZ(ZZ, fZ) {
-     return "custom" !== ZZ ? function(ZZ, fZ) {
-       if ("custom" === ZZ) return [];
-       const QZ = new Set(fZ.map((ZZ => ZZ.id))),
-         aZ = sZ[ZZ];
-       return Object.keys(aZ).flatMap((sZ => {
-         const GZ = aZ[sZ].find((ZZ => QZ.has(ZZ.id)));
-         return GZ ? [{
-           ...rZ(ZZ, GZ.id, fZ),
-           name: GZ.name,
-           tier: sZ
-         }] : []
-       }))
-     }(ZZ, fZ) : fZ.slice(0, GZ).map((QZ => rZ(ZZ, QZ.id, fZ)))
-   }
+     function Gk(kk) {
+       return ik(kk.toLowerCase()).replace(/\s+/g, " ").trim()
+     }
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L17994-L18043` → after: `L1668-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1668-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1668-L1676) · [Before (L17994-L18043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L17994-L18043)

```diff
-   function gZ(ZZ) {
-     var fZ;
-     return null !== (fZ = ZZ.find((ZZ => "smart" === ZZ.tier))) && void 0 !== fZ ? fZ : ZZ[0]
-   }
- }, 55432: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     b: () => yZ,
-     e: () => rZ,
-     h: () => pZ,
-     j: () => IZ,
-     l: () => NZ,
-     n: () => gZ,
-     q: () => sZ,
-     u: () => aZ
-   });
-   const aZ = {
- ... (34 more removed lines; see GitHub link above)
+     function Vk(kk, ek) {
+       const Ck = [
+         [],
+         [],
+         []
+       ];
+       for (const Xk of kk) {
+         const kk = ik(Xk.toLowerCase()),
+           Sk = kk.indexOf(ek); - 1 !== Sk && Ck[kk === ek ? 0 : 0 === Sk || " " === kk[Sk - 1] ? 1 : 2].push(Xk)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18045-L18055` → after: `L1678-L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1678-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1678-L1679) · [Before (L18045-L18055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18045-L18055)

```diff
-     },
-     sZ = ["openrouter", "anthropic", "openai", "gemini", "custom"],
-     GZ = new Set(Object.values(aZ).flatMap((ZZ => "" === ZZ.baseUrl ? [] : [new URL(ZZ.baseUrl).host])));
- 
-   function pZ(ZZ) {
-     return GZ.has(new URL(ZZ).host)
-   }
- 
-   function yZ(ZZ) {
-     return ZZ.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
-   }
+       return Ck
+     }
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18057-L18059` → after: `L1681-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1681-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1681-L1701) · [Before (L18057-L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18057-L18059)

```diff
-   function rZ(ZZ) {
-     return ZZ.startsWith("sk-or-") ? "openrouter" : ZZ.startsWith("sk-ant-") ? "anthropic" : ZZ.startsWith("AIza") ? "gemini" : ZZ.startsWith("sk-") ? "openai" : null
-   }
+     function Yk(kk, ek) {
+       if ("" === ek) {
+         const ek = "items" === kk ? (0, Xk.e)() : Sk.f;
+         return {
+           shown: "items" === kk ? ek.slice(0, wk) : ek,
+           total: ek.length
+         }
+       }
+       const Ck = Vk((0, Xk.e)(), ek),
+         Tk = Vk(Sk.f, ek),
+         ik = [];
+       let Gk = wk;
+       for (let Xk = 0; Xk < Ck.length; Xk++) {
+         const kk = Ck[Xk].slice(0, Gk);
+         Gk -= kk.length, ik.push(...Tk[Xk], ...kk)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18061-L18067` → after: `L1703-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1703-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1703-L1706) · [Before (L18061-L18067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18061-L18067)

```diff
-   function NZ(ZZ, fZ) {
-     var QZ, aZ;
-     if ("" === ZZ) return "no key needed";
-     if (ZZ.length <= 12) return "\u2022\u2022\u2022\u2022";
-     if ("custom" === fZ) return `key \u2026${ZZ.slice(-4)}`;
-     return `${(null!==(QZ=null===(aZ=/^[a-zA-Z]+-/.exec(ZZ))||void 0===aZ?void 0:aZ[0])&&void 0!==QZ?QZ:ZZ.slice(0,4)).slice(0,6)}\u2026${ZZ.slice(-4)}`
-   }
+     function dk(kk) {
+       return Gk(kk).split(" ").map((kk => kk.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
+     }
+     const uk = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18069-L18074` → after: `L1708-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1708-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1708-L1714) · [Before (L18069-L18074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18069-L18074)

```diff
-   function gZ(ZZ) {
-     let fZ;
-     try {
-       fZ = new URL(ZZ.trim())
-     } catch {
-       return null
+     function Kk(kk) {
+       const ek = new Map;
+       for (const Ck of kk) {
+         const kk = dk(Ck).join(" ");
+         ek.has(kk) || ek.set(kk, Ck)
+       }
+       return ek
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18076-L18078` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1716) · [Before (L18076-L18078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18076-L18078)

```diff
-     const QZ = "localhost" === fZ.hostname || "127.0.0.1" === fZ.hostname;
-     return "https:" !== fZ.protocol && ("http:" !== fZ.protocol || !QZ) || fZ.username || fZ.password || fZ.search ? null : `${fZ.origin}${fZ.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
-   }
+     let Qk = null;
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18080-L18096` → after: `L1718-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1718-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1718-L1723) · [Before (L18080-L18096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18080-L18096)

```diff
-   function IZ(ZZ, fZ) {
-     let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-     return "custom" === ZZ && fZ ? new URL(fZ).host : QZ ? aZ[ZZ].shortName : aZ[ZZ].name
-   }
- }, 55425: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     e: () => WZ,
-     g: () => vZ,
-     j: () => uZ,
-     n: () => bZ,
-     r: () => cZ,
-     u: () => JZ
-   });
-   var aZ = QZ(74),
-     sZ = QZ(55399),
-     GZ = QZ(55429),
- ... (1 more removed lines; see GitHub link above)
+     function Jk() {
+       return Qk ??= {
+         items: Kk((0, Xk.e)()),
+         symbols: Kk(Sk.f.filter((kk => uk.has(kk))))
+       }, Qk
+     }
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18098-L18136` → after: `L1725-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1725-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1725-L1733) · [Before (L18098-L18136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18098-L18136)

```diff
-   function yZ(ZZ, fZ) {
-     var QZ;
-     const aZ = null !== (QZ = fZ.tools) && void 0 !== QZ ? QZ : [];
-     if (0 === aZ.length) return {};
-     switch (ZZ) {
-       case "openai":
-         return {
-           tools: (0, sZ.u)(aZ)
-         };
-       case "anthropic":
-         return {
-           tools: aZ.map((ZZ => ({
-             name: ZZ.name,
-             description: ZZ.description,
-             input_schema: ZZ.inputSchema
-           })))
- ... (23 more removed lines; see GitHub link above)
+     function Pk(kk, ek) {
+       for (let Ck = kk.length; Ck > 0; Ck--)
+         for (let Xk = kk.length - Ck; Xk >= 0; Xk--) {
+           const Sk = kk.slice(Xk, Xk + Ck),
+             wk = Sk[Ck - 1];
+           for (const kk of new Set([(0, Tk.o)(wk), wk])) {
+             const Ck = ek.get([...Sk.slice(0, -1), kk].join(" "));
+             if (void 0 !== Ck) return Ck
+           }
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18139-L18156` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1736-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1736-L1743) · [Before (L18139-L18156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18139-L18156)

```diff
-   }
-   class rZ {
-     constructor(ZZ, fZ, QZ) {
-       this.provider = ZZ, this.baseUrl = fZ, this.key = QZ
-     }
-     async check(ZZ) {
-       return (0, GZ.u)(GZ.k, ZZ, (async ZZ => {
-         var fZ;
-         const QZ = await (0, GZ.n)(this.provider, `${this.baseUrl}/models`, {
-           headers: this.headers()
-         }, ZZ);
-         return {
-           models: (null !== (fZ = (await QZ.json()).data) && void 0 !== fZ ? fZ : []).map((ZZ => ({
-             id: ZZ.id,
-             name: ZZ.name
-           })))
- ... (2 more removed lines; see GitHub link above)
+ 
+     function xk(kk) {
+       var ek, Ck;
+       const {
+         items: Xk,
+         symbols: Sk
+       } = Jk(), Tk = dk(kk);
+       return null !== (ek = null !== (Ck = Pk(Tk, Xk)) && void 0 !== Ck ? Ck : Pk(Tk, Sk)) && void 0 !== ek ? ek : null
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18158-L18200` → after: `L1745-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1745-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1745-L1763) · [Before (L18158-L18200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18158-L18200)

```diff
-     async ask(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       return (0, GZ.u)(GZ.j, QZ.signal, (async aZ => {
-         var pZ;
-         const rZ = await (0, GZ.n)(this.provider, `${this.baseUrl}/chat/completions`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: ZZ,
-             messages: fZ,
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: GZ.o,
-             stream: !0,
-             ...yZ("openai", QZ)
-           })
-         }, aZ);
-         let NZ = "",
- ... (27 more removed lines; see GitHub link above)
+   },
+   10724: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       C: () => Kk,
+       e: () => Vk,
+       g: () => Jk,
+       j: () => Sk,
+       n: () => dk,
+       p: () => Tk,
+       s: () => Yk,
+       t: () => ik,
+       u: () => wk,
+       y: () => Gk
+     });
+     var Xk = Ck(10532);
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18202-L18208` → after: `L1765-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1765-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1765-L1767) · [Before (L18202-L18208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18202-L18208)

```diff
-     headers() {
-       return "" === this.key ? {
-         "Content-Type": "application/json"
-       } : {
-         Authorization: `Bearer ${this.key}`,
-         "Content-Type": "application/json"
-       }
+ 
+     function Tk(kk) {
+       return ("approved" === kk.status || "disabled" === kk.status) && null !== kk.rejectionReason
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18210-L18213` → after: `L1769-L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1769-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1769-L1771) · [Before (L18210-L18213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18210-L18213)

```diff
-   }
-   class NZ {
-     constructor(ZZ) {
-       this.key = ZZ, this.chat = void 0, this.chat = new rZ("openrouter", pZ.u.openrouter.baseUrl, ZZ)
+ 
+     function wk(kk) {
+       return null !== kk.rejectionReason
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18215-L18220` → after: `L1773-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1773-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1773-L1775) · [Before (L18215-L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18215-L18220)

```diff
-     async check(ZZ) {
-       return await (0, GZ.u)(GZ.k, ZZ, (async ZZ => (0, GZ.n)("openrouter", `${pZ.u.openrouter.baseUrl}/key`, {
-         headers: {
-           Authorization: `Bearer ${this.key}`
-         }
-       }, ZZ))), this.chat.check(ZZ)
+ 
+     function ik(kk) {
+       return "disabled" === kk.status && !kk.disabledByDeveloper
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18222-L18223` → after: `L1777-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1777-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1777-L1779) · [Before (L18222-L18223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18222-L18223)

```diff
-     ask(ZZ, fZ, QZ) {
-       return this.chat.ask(ZZ, fZ, QZ)
+ 
+     function Gk(kk) {
+       return "disabled" === kk.status && kk.disabledByDeveloper
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18225-L18228` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1781-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1781-L1783) · [Before (L18225-L18228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18225-L18228)

```diff
-   }
-   class gZ {
-     constructor(ZZ) {
-       this.key = ZZ, this.baseUrl = pZ.u.anthropic.baseUrl
+ 
+     function Vk(kk, ek) {
+       return ek ? Gk(kk) : ik(kk)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18230-L18242` → after: `L1785-L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1785-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1785-L1787) · [Before (L18230-L18242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18230-L18242)

```diff
-     async check(ZZ) {
-       return (0, GZ.u)(GZ.k, ZZ, (async ZZ => {
-         var fZ;
-         const QZ = await (0, GZ.n)("anthropic", `${this.baseUrl}/models?limit=1000`, {
-           headers: this.headers()
-         }, ZZ);
-         return {
-           models: (null !== (fZ = (await QZ.json()).data) && void 0 !== fZ ? fZ : []).map((ZZ => ({
-             id: ZZ.id,
-             name: ZZ.display_name
-           })))
-         }
-       }))
+ 
+     function Yk(kk, ek) {
+       return "approved" === kk.status || Vk(kk, ek) || ek && ik(kk)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18244-L18302` → after: `L1789-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1789-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1789-L1806) · [Before (L18244-L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18244-L18302)

```diff
-     async ask(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const aZ = fZ.filter((ZZ => "system" === ZZ.role)).map((ZZ => ZZ.content)).join("\n\n"),
-         pZ = (0, GZ.h)(fZ).map((ZZ => ({
-           role: ZZ.role,
-           content: ZZ.content
-         })));
-       return (0, GZ.u)(GZ.j, QZ.signal, (async fZ => {
-         var rZ;
-         const NZ = await (0, GZ.n)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: ZZ,
-             max_tokens: GZ.o,
-             system: aZ,
- ... (43 more removed lines; see GitHub link above)
+ 
+     function dk(kk) {
+       return (0, Xk.j)(kk) || Yk(kk, !0)
+     }
+     const uk = {
+       rejected: 0,
+       pendingReview: 1,
+       approved: 2,
+       disabled: 3
+     };
+ 
+     function Kk(kk) {
+       return [...kk].sort(((kk, ek) => {
+         const Ck = wk(kk) ? 0 : 1,
+           Sk = wk(ek) ? 0 : 1,
+           Tk = (0, Xk.j)(kk) ? 0 : 1,
+ ... (2 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18305-L18311` → after: `L1809-L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1809-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1809-L1817) · [Before (L18305-L18311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18305-L18311)

```diff
-     headers() {
-       return {
-         "x-api-key": this.key,
-         "anthropic-version": "2023-06-01",
-         "anthropic-dangerous-direct-browser-access": "true",
-         "Content-Type": "application/json"
-       }
+     const Qk = Object.keys({
+       name: !0,
+       description: !0,
+       icon: !0,
+       price: !0
+     });
+ 
+     function Jk(kk, ek) {
+       return Qk.filter((Ck => kk[Ck] !== ek[Ck]))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18313-L18316` → after: `L1819-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1819-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1819-L1845) · [Before (L18313-L18316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18313-L18316)

```diff
-   }
-   class IZ {
-     constructor(ZZ) {
-       this.key = ZZ, this.baseUrl = pZ.u.gemini.baseUrl
+   },
+   10522: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       A: () => Pk,
+       E: () => dk,
+       G: () => Vk,
+       K: () => Gk,
+       M: () => lk,
+       N: () => pk,
+       R: () => Uk,
+       S: () => Qk,
+       d: () => Yk,
+       g: () => Rk,
+       j: () => ck,
+       m: () => yk,
+       p: () => Ak,
+ ... (11 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18318-L18333` → after: `L1847-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1847-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1847-L1848) · [Before (L18318-L18333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18318-L18333)

```diff
-     async check(ZZ) {
-       return (0, GZ.u)(GZ.k, ZZ, (async ZZ => {
-         var fZ;
-         const QZ = await (0, GZ.n)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-           headers: this.headers()
-         }, ZZ);
-         return {
-           models: (null !== (fZ = (await QZ.json()).models) && void 0 !== fZ ? fZ : []).filter((ZZ => {
-             var fZ, QZ;
-             return null === (fZ = null === (QZ = ZZ.supportedGenerationMethods) || void 0 === QZ ? void 0 : QZ.includes("generateContent")) || void 0 === fZ || fZ
-           })).map((ZZ => ({
-             id: ZZ.name.replace(/^models\//, ""),
-             name: ZZ.displayName
-           })))
-         }
-       }))
+     async function Vk(kk, ek) {
+       return await Sk.c.makeSocialApiRequest("/social/creator-products/set-enabled", kk, ek)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18335-L18397` → after: `L1850-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1850-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1850-L1854) · [Before (L18335-L18397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18335-L18397)

```diff
-     async ask(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const aZ = fZ.filter((ZZ => "system" === ZZ.role)).map((ZZ => ({
-           text: ZZ.content
-         }))),
-         pZ = (0, GZ.h)(fZ).map((ZZ => ({
-           role: "assistant" === ZZ.role ? "model" : "user",
-           parts: [{
-             text: ZZ.content
-           }]
-         })));
-       return (0, GZ.u)(GZ.j, QZ.signal, (async fZ => {
-         var rZ;
-         const NZ = await (0, GZ.n)("gemini", `${this.baseUrl}/models/${encodeURIComponent(ZZ)}:streamGenerateContent?alt=sse`, {
-           method: "POST",
-           headers: this.headers(),
- ... (47 more removed lines; see GitHub link above)
+     async function Yk(kk, ek) {
+       return await Sk.c.makeSocialApiRequest("/social/creator-products/delete", kk, ek)
+     }
+     async function dk(kk, ek) {
+       return await Sk.c.makeSocialApiRequest("/social/creator-products/review", kk, ek)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18399` → after: `L1856-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1856-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1856-L1862) · [Before (L18399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18399)

```diff
-     headers() {
+     async function uk(kk, ek) {
+       const Ck = await Sk.c.makeSocialApiRequest("/social/creator-products/review-queue", kk, {
+         cursor: ek
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Ck.outcome) throw new Error(`Creator product review queue answered ${Ck.outcome}`);
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18401-L18402` → after: `L1864-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1864-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1864-L1865) · [Before (L18401-L18402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18401-L18402)

```diff
-         "x-goog-api-key": this.key,
-         "Content-Type": "application/json"
+         items: Ck.items,
+         cursor: Ck.cursor
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18405-L18418` → after: `L1868-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1868-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1868-L1882) · [Before (L18405-L18418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18405-L18418)

```diff
-   }
- 
-   function CZ(ZZ, fZ, QZ) {
-     switch (ZZ) {
-       case "openrouter":
-         return new NZ(fZ);
-       case "anthropic":
-         return new gZ(fZ);
-       case "gemini":
-         return new IZ(fZ);
-       case "openai":
-         return new rZ("openai", pZ.u.openai.baseUrl, fZ);
-       case "custom":
-         return new rZ("custom", null !== QZ && void 0 !== QZ ? QZ : "", fZ)
+     async function Kk(kk, ek, Ck) {
+       const Xk = await Sk.c.makeSocialApiRequest("/social/creator-products/on-sale", kk, void 0 === Ck ? {
+         cursor: ek
+       } : {
+         cursor: ek,
+         schematicId: Ck
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Xk.outcome) throw new Error(`Creator products on sale answered ${Xk.outcome}`);
+       return {
+         items: Xk.items,
+         gamesWithMore: Xk.gamesWithMore,
+         cursor: Xk.cursor
+       }
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18436-L18446` → after: `L1885-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1885-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1885-L1898) · [Before (L18436-L18446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18436-L18446)

```diff
-   function hZ(ZZ, fZ) {
-     return ZZ.id === fZ.id || "custom" === ZZ.provider && "custom" === fZ.provider && ZZ.baseUrl === fZ.baseUrl
-   }
- 
-   function oZ(ZZ) {
-     if ("custom" !== ZZ.provider) return !0;
-     try {
-       var fZ;
-       return new URL(null !== (fZ = ZZ.baseUrl) && void 0 !== fZ ? fZ : "").protocol.startsWith("http")
-     } catch {
-       return !1
+     function Qk(kk) {
+       const {
+         userContext: ek,
+         isUserContextUpdating: Ck
+       } = (0, Tk.b)();
+       return (0, wk.e)((async () => {
+         const Ck = await Sk.c.makeSocialApiRequest("/social/creator-sales/summary", ek, {
+           schematicId: kk
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Ck.outcome) throw new Error(`Creator sales summary answered ${Ck.outcome}`);
+         return Ck.summary
+       }), [ek, kk], !Ck, "Failed to load creator sales")
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18448-L18454` → after: `L1900-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1900-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1900-L1919) · [Before (L18448-L18454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18448-L18454)

```diff
-   }
- 
-   function nZ(ZZ) {
-     try {
-       return "undefined" === typeof window ? null : window[ZZ]
-     } catch (fZ) {
-       return console.warn(`AI Helper: no ${ZZ}`, fZ), null
+     async function Jk(kk, ek, Ck) {
+       const Xk = await Sk.c.makeSocialApiRequest("/social/creator-sales/members", kk, {
+         schematicId: ek,
+         sku: Ck
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Xk.outcome) throw new Error(`Creator membership members answered ${Xk.outcome}`);
+       return Xk.members
+     }
+     async function Pk(kk, ek, Ck, Xk) {
+       const Tk = await Sk.c.makeSocialApiRequest("/social/creator-sales/of-sku", kk, {
+         schematicId: ek,
+         sku: Ck,
+         before: Xk
+       }, {
+ ... (4 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18456-L18461` → after: `L1921-L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1921-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1921-L1923) · [Before (L18456-L18461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18456-L18461)

```diff
-   }
-   const JZ = new class {
-     constructor(ZZ, fZ) {
-       var QZ;
-       this.session = ZZ, this.local = fZ, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = ZZ => (this.listeners.add(ZZ), () => {
-         this.listeners.delete(ZZ)
+     async function xk(kk, ek, Ck, Xk) {
+       const Tk = await Sk.c.makeSocialApiRequest(ek, kk, Ck, {
+         retries: Xk
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18463-L18469` → after: `L1925-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1925-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1925-L1926) · [Before (L18463-L18469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18463-L18469)

```diff
-       for (const GZ of [ZZ, fZ]) null !== GZ && void 0 !== GZ && GZ.getItem(qZ) && !this.read(GZ) && GZ.removeItem(qZ);
-       const aZ = this.read(ZZ),
-         sZ = this.read(fZ);
-       this.state = null !== aZ && void 0 !== aZ && aZ.remember ? null !== sZ && void 0 !== sZ && sZ.remember ? sZ : {
-         ...aZ,
-         remember: !1
-       } : null !== (QZ = null !== aZ && void 0 !== aZ ? aZ : sZ) && void 0 !== QZ ? QZ : zZ, this.ownsRemembered = this.state.remember && null !== sZ
+       if ("ok" !== Tk.outcome) throw new Error(`${ek} answered ${Tk.outcome}`);
+       return Tk
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18471-L18472` → after: `L1928-L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1928-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1928-L1932) · [Before (L18471-L18472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18471-L18472)

```diff
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     async function ck(kk, ek, Ck) {
+       return (await xk(kk, "/social/creator-sales/of-game", {
+         schematicId: ek,
+         before: Ck
+       }, 2)).page
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18474-L18481` → after: `L1934-L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1934-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1934-L1937) · [Before (L18474-L18481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18474-L18481)

```diff
-     activeKey() {
-       const ZZ = this.state.selected,
-         fZ = ZZ ? this.state.keys.find((fZ => fZ.id === ZZ.keyId)) : void 0,
-         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.models.find((fZ => fZ.id === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.modelId)));
-       return fZ && QZ ? {
-         ...fZ,
-         model: QZ
-       } : null
+     async function Ak(kk, ek) {
+       return (await xk(kk, "/social/creator-sales/counts", {
+         schematicIds: ek
+       }, 2)).games
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18483-L18510` → after: `L1939-L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1939-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1939-L1942) · [Before (L18483-L18510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18483-L18510)

```diff
-     addKey(ZZ, fZ, QZ) {
-       var aZ, sZ, GZ;
-       const pZ = this.state.keys.find((fZ => "custom" === fZ.provider && fZ.baseUrl === ZZ.baseUrl)),
-         yZ = "custom" !== ZZ.provider ? ZZ.provider : null !== (aZ = null === pZ || void 0 === pZ ? void 0 : pZ.id) && void 0 !== aZ ? aZ : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         rZ = void 0 === fZ ? (0, KZ.d)(ZZ.models) : null !== (sZ = ZZ.models.find((ZZ => ZZ.id === fZ))) && void 0 !== sZ ? sZ : ZZ.models[0],
-         NZ = this.state.keys.find((ZZ => ZZ.id === yZ)),
-         gZ = {
-           ...ZZ,
-           id: yZ,
-           usedAt: this.nextUsedAt(),
-           ...rZ ? {
-             usedModelId: rZ.id
-           } : {},
-           ...null !== NZ && void 0 !== NZ && NZ.name && !ZZ.name ? {
-             name: NZ.name
-           } : {}
- ... (12 more removed lines; see GitHub link above)
+     async function yk(kk, ek) {
+       return (await xk(kk, "/social/creator-products/live-players", {
+         schematicIds: ek
+       }, 0)).games
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18512-L18526` → after: `L1944-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1944-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1944-L1958) · [Before (L18512-L18526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18512-L18526)

```diff
-     renameKey(ZZ, fZ) {
-       const QZ = fZ.replace(/\s+/g, " ").trim().slice(0, vZ);
-       this.update({
-         keys: this.state.keys.map((fZ => {
-           if (fZ.id !== ZZ) return fZ;
-           const {
-             name: aZ,
-             ...sZ
-           } = fZ;
-           return "" === QZ ? sZ : {
-             ...sZ,
-             name: QZ
-           }
-         }))
-       })
+ 
+     function Uk(kk, ek) {
+       const {
+         userContext: Ck,
+         isUserContextUpdating: Xk
+       } = (0, Tk.b)();
+       return (0, wk.e)((async () => {
+         const ek = await Sk.c.makeSocialApiRequest("/social/creator-payout/progress", Ck, void 0 === kk ? {} : {
+           ownerDbId: kk
+         }, {
+           retries: 2
+         });
+         if ("ok" !== ek.outcome) throw new Error(`Creator payout progress answered ${ek.outcome}`);
+         return ek.progress
+       }), [Ck, kk], ek && !Xk, "Failed to load creator payout progress")
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18528-L18538` → after: `L1960-L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1960-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1960-L1971) · [Before (L18528-L18538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18528-L18538)

```diff
-     select(ZZ) {
-       const fZ = this.nextUsedAt(),
-         QZ = null === ZZ ? this.state.keys : this.state.keys.map((QZ => QZ.id === ZZ.keyId ? {
-           ...QZ,
-           usedAt: fZ,
-           usedModelId: ZZ.modelId
-         } : QZ));
-       this.update({
-         keys: QZ,
-         selected: ZZ
-       })
+     async function Rk(kk, ek) {
+       const Ck = await Sk.c.makeSocialApiRequest("/social/creator-products/list", kk, {
+         schematicId: ek
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Ck.outcome) throw new Error(`Creator products answered ${Ck.outcome}`);
+       return {
+         schematicId: ek,
+         ownerDbId: Ck.ownerDbId,
+         products: Ck.products
+       }
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18540-L18545` → after: `L1973-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1973-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1973-L1984) · [Before (L18540-L18545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18540-L18545)

```diff
-     refreshModels(ZZ, fZ, QZ) {
-       const aZ = this.state.keys.find((fZ => fZ.id === ZZ));
-       if (!aZ || QZ && (aZ.key !== QZ.key || aZ.baseUrl !== QZ.baseUrl)) return !1;
-       const sZ = [...fZ.map((ZZ => {
-           const fZ = aZ.models.find((fZ => fZ.id === ZZ.id));
-           return {
+ 
+     function lk(kk) {
+       const {
+         userContext: ek,
+         isUserContextUpdating: Ck
+       } = (0, Tk.b)(), [Sk, Gk] = (0, wk.i)((async () => await Rk(ek, kk)), [ek, kk], !Ck, "Failed to load creator products", {
+         keepOnReload: ek => ek.schematicId === kk
+       });
+       return {
+         state: Sk,
+         onProduct: (0, Xk.useCallback)((kk => {
+           Gk((ek => ({
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18547-L18567` → after: `L1986-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1986-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L1986-L1998) · [Before (L18547-L18567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18547-L18567)

```diff
-             ...!1 === (null === fZ || void 0 === fZ ? void 0 : fZ.nativeTools) ? {
-               nativeTools: !1
-             } : {},
-             ...null !== fZ && void 0 !== fZ && fZ.typed ? {
-               typed: !0
-             } : {}
-           }
-         })), ...aZ.models.filter((ZZ => ZZ.typed && !fZ.some((fZ => fZ.id === ZZ.id))))],
-         GZ = this.state.selected,
-         pZ = (null === GZ || void 0 === GZ ? void 0 : GZ.keyId) === ZZ && !sZ.some((ZZ => ZZ.id === GZ.modelId)),
-         yZ = (0, KZ.d)(sZ);
-       return this.update({
-         keys: this.state.keys.map((fZ => fZ.id === ZZ ? {
-           ...fZ,
-           models: sZ
-         } : fZ)),
- ... (5 more removed lines; see GitHub link above)
+             products: (0, ik.f)(ek.products, kk)
+           })))
+         }), [Gk]),
+         onDeleted: (0, Xk.useCallback)((kk => {
+           Gk((ek => {
+             const Ck = ek.products.filter((ek => ek.sku !== kk.sku));
+             return {
+               ...ek,
+               products: Ck
+             }
+           }))
+         }), [Gk])
+       }
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18569-L18577` → after: `L2000-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2000-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2000-L2017) · [Before (L18569-L18577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18569-L18577)

```diff
-     stopNativeTools(ZZ, fZ) {
-       this.update({
-         keys: this.state.keys.map((QZ => {
-           if (QZ.id !== ZZ) return QZ;
-           const aZ = QZ.models.map((ZZ => ZZ.id === fZ ? {
-             ...ZZ,
-             nativeTools: !1
-           } : ZZ));
-           return {
+ 
+     function pk(kk, ek) {
+       const {
+         userContext: Ck,
+         isUserContextUpdating: Gk
+       } = (0, Tk.b)(), [Vk, Yk] = (0, wk.i)((async () => await async function(kk, ek) {
+         const Ck = await Sk.c.makeSocialApiRequest("/social/creator-products/games", kk, void 0 === ek ? {} : {
+           ownerDbId: ek
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Ck.outcome) throw new Error(`Creator product games answered ${Ck.outcome}`);
+         return Ck.games
+       }(Ck, kk)), [Ck, kk], ek && !Gk, "Failed to load creator products");
+       return {
+         state: Vk,
+ ... (2 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18579-L18606` → after: `L2019-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2019-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2019-L2021) · [Before (L18579-L18606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18579-L18606)

```diff
-             models: aZ
-           }
-         }))
-       })
-     }
-     removeKey(ZZ) {
-       var fZ;
-       const QZ = this.state,
-         aZ = QZ.keys.findIndex((fZ => fZ.id === ZZ)),
-         sZ = QZ.keys[aZ];
-       if (!sZ) return () => {};
-       const GZ = QZ.keys.filter((fZ => fZ.id !== ZZ)),
-         pZ = (null === (fZ = QZ.selected) || void 0 === fZ ? void 0 : fZ.keyId) === ZZ ? null : QZ.selected;
-       return this.update({
-         keys: GZ,
-         selected: pZ,
- ... (12 more removed lines; see GitHub link above)
+             products: (0, ik.f)(ek.products, kk)
+           }))))
+         }), [Yk])
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18609-L18618` → after: `L2024-L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2024-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2024-L2038) · [Before (L18609-L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18609-L18618)

```diff
-     removeAll() {
-       this.update(zZ), this.local && null !== this.local.getItem(qZ) && (this.local.setItem(qZ, JSON.stringify(zZ)), this.local.removeItem(qZ))
-     }
-     setRemember(ZZ) {
-       var fZ;
-       const QZ = ZZ && !this.ownsRemembered ? this.read(this.local) : null,
-         aZ = (null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.keys) && void 0 !== fZ ? fZ : []).filter((ZZ => this.state.keys.every((fZ => !hZ(fZ, ZZ)))));
-       this.update({
-         remember: ZZ,
-         keys: [...aZ, ...this.state.keys]
+   },
+   10768: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Sk
+     });
+     var Xk = Ck(1510);
+ 
+     function Sk(kk, ek) {
+       const Ck = new Date(ek).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
+       return (0, Xk.g)(kk, "creatorPayout:salesTitle", ek, {
+         day: "numeric",
+         month: "short",
+         year: Ck,
+         hour: "2-digit",
+         minute: "2-digit"
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18621-L18647` → after: `L2041-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2041-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2041-L2044) · [Before (L18621-L18647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18621-L18647)

```diff
-     otherTabChanged(ZZ) {
-       var fZ;
-       if (!this.state.remember) return;
-       const QZ = ZZ ? this.parse(ZZ) : null;
-       QZ ? (this.state = QZ, this.ownsRemembered = QZ.remember) : (this.ownsRemembered = !1, this.state = {
-         ...this.state,
-         remember: !1
-       }), null === (fZ = this.session) || void 0 === fZ || fZ.setItem(qZ, JSON.stringify(this.state)), this.notify()
-     }
-     notify() {
-       for (const ZZ of this.listeners) ZZ()
-     }
-     update(ZZ) {
-       var fZ;
-       this.state = {
-         ...this.state,
- ... (11 more removed lines; see GitHub link above)
+   },
+   10749: (kk, ek, Ck) => {
+     function Xk(kk, ek, Ck, Xk) {
+       return Ck && Xk ? kk("creatorPayout:buyerYou") : null !== ek && void 0 !== ek ? ek : kk("creatorPayout:buyerDeleted")
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18649-L18651` → after: `L2046-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2046-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2046-L2068) · [Before (L18649-L18651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18649-L18651)

```diff
-     read(ZZ) {
-       const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.getItem(qZ);
-       return fZ ? this.parse(fZ) : null
+     Ck.d(ek, {
+       b: () => Xk
+     })
+   },
+   8626: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Tk
+     });
+     var Xk = Ck(62);
+     let Sk = null;
+ 
+     function Tk() {
+       const [kk, ek] = (0, Xk.useState)(null);
+       return (0, Xk.useEffect)((() => {
+         let kk = !1;
+         return Sk ??= Promise.all([Ck.e(102), Ck.e(104), Ck.e(103), Ck.e(105), Ck.e(101), Ck.e(39), Ck.e(179)]).then((() => Ck(43715))), Sk.then((Ck => {
+ ... (7 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18653-L18661` → after: `L2070-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2070-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2070-L2078) · [Before (L18653-L18661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18653-L18661)

```diff
-     parse(ZZ) {
-       try {
-         const fZ = {
-           ...zZ,
-           ...JSON.parse(ZZ)
-         };
-         return Array.isArray(fZ.keys) && fZ.keys.every(oZ) ? fZ : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
-       } catch (fZ) {
-         return console.warn("AI Helper: saved keys couldn't be read", fZ instanceof Error ? fZ.name : "error"), null
+   },
+   10558: (kk, ek, Ck) => {
+     function Xk(kk) {
+       let ek = Tk[kk];
+       const Ck = kk.split(" ");
+       if (Ck.splice(Ck.length - 2, 2), Ck.length > 0) {
+         const kk = Ck.join(" "),
+           Xk = Sk[kk];
+         Xk && (ek = Xk)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18664-L18686` → after: `L2082-L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2082-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2082-L2102) · [Before (L18664-L18686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18664-L18686)

```diff
-   }(nZ("sessionStorage"), nZ("localStorage"));
- 
-   function cZ() {
-     const ZZ = function() {
-         const [ZZ, fZ] = (0, aZ.useState)(JZ.getState);
-         return (0, aZ.useEffect)((() => (fZ(JZ.getState()), JZ.subscribe((() => {
-           fZ(JZ.getState())
-         })))), []), ZZ
-       }(),
-       fZ = JZ.activeKey();
-     return {
-       ...ZZ,
-       active: fZ,
-       isSelected: QZ => {
-         return (aZ = fZ ? ZZ.selected : null) === (sZ = QZ) || null !== aZ && null !== sZ && aZ.keyId === sZ.keyId && aZ.modelId === sZ.modelId;
-         var aZ, sZ
- ... (7 more removed lines; see GitHub link above)
+     Ck.d(ek, {
+       b: () => Tk,
+       d: () => Xk
+     });
+     const Sk = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+ ... (5 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18688-L18689` → after: `L2104-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2104-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2104-L2109) · [Before (L18688-L18689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18688-L18689)

```diff
-       setRemember: ZZ => {
-         JZ.setRemember(ZZ)
+       Tk = {
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18691-L18739` → after: `L2111-L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2111-L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2111-L2272) · [Before (L18691-L18739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18691-L18739)

```diff
-     }
-   }
-   async function bZ(ZZ, fZ) {
-     var QZ;
-     let {
-       provider: aZ,
-       key: sZ,
-       baseUrl: pZ,
-       modelName: yZ
-     } = ZZ;
-     const rZ = null !== (QZ = null === yZ || void 0 === yZ ? void 0 : yZ.trim()) && void 0 !== QZ ? QZ : "";
-     let NZ = [];
-     try {
-       NZ = (await CZ(aZ, sZ, pZ).check(fZ)).models
-     } catch (gZ) {
-       if (!("custom" === aZ && gZ instanceof GZ.b && ("failed" === gZ.problem || "noModel" === gZ.problem))) throw gZ
- ... (33 more removed lines; see GitHub link above)
+   },
+   10709: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Xk
+     });
+     const Xk = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+ ... (146 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18757-L18769` → after: `L2275-L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2275-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2275-L2290) · [Before (L18757-L18769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18757-L18769)

```diff
-     var NZ, gZ, IZ
-   }
- }, 10116: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     b: () => IZ,
-     c: () => pZ,
-     g: () => yZ
-   });
-   QZ(10108);
-   var aZ = QZ(74),
-     sZ = QZ(8338),
-     GZ = QZ(1395);
-   const pZ = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+   },
+   10545: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Pk,
+       i: () => xk,
+       k: () => Qk,
+       l: () => dk,
+       m: () => uk
+     });
+     var Xk = Ck(10553),
+       Sk = Ck(10561),
+       Tk = Ck(10558),
+       wk = Ck(145);
+     const ik = new Set(["Air", "Unloaded", "temp"]),
+       Gk = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       Vk = new Set(Xk.f);
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18771-L18773` → after: `L2292-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2292-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2292-L2295) · [Before (L18771-L18773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18771-L18773)

```diff
-   function yZ(ZZ, fZ) {
-     return ZZ === fZ ? ZZ : `${ZZ} (${fZ})`
-   }
+     function Yk(kk) {
+       var ek;
+       return !ik.has(kk) && !Gk.test(kk) && (null === (ek = (0, wk.e)(Sk.e, kk)) || void 0 === ek ? void 0 : ek.name) === kk
+     }
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18775-L18787` → after: `L2297-L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2297-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2297-L2298) · [Before (L18775-L18787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18775-L18787)

```diff
-   function rZ(ZZ) {
-     const fZ = [];
-     let QZ = 0;
-     for (const aZ of ZZ.matchAll(pZ)) {
-       aZ.index > QZ && fZ.push(ZZ.slice(QZ, aZ.index));
-       const [, sZ, pZ, rZ, NZ, gZ, IZ] = aZ;
-       void 0 !== sZ ? fZ.push(yZ(sZ, pZ)) : void 0 !== rZ || void 0 !== NZ ? fZ.push((0, GZ.jsx)("strong", {
-         children: null !== rZ && void 0 !== rZ ? rZ : NZ
-       }, aZ.index)) : void 0 !== gZ ? fZ.push((0, GZ.jsx)("em", {
-         children: gZ
-       }, aZ.index)) : fZ.push((0, GZ.jsx)("code", {
-         children: IZ
-       }, aZ.index)), QZ = aZ.index + aZ[0].length
+     function dk(kk) {
+       return Vk.has(kk)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18792-L18803` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2301-L2304) · [Before (L18792-L18803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18792-L18803)

```diff
-   function NZ(ZZ, fZ) {
-     let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-     const aZ = ZZ.map(((ZZ, fZ) => (0, GZ.jsxs)("li", {
-       children: [rZ(ZZ.text), ZZ.children.length > 0 && NZ(ZZ.children, !1)]
-     }, fZ)));
-     return fZ ? (0, GZ.jsx)("ol", {
-       start: QZ,
-       children: aZ
-     }) : (0, GZ.jsx)("ul", {
-       children: aZ
-     })
-   }
+     function uk(kk) {
+       return Yk(kk) || dk(kk)
+     }
+     const Kk = ["SuperGem", "MemberCore"];
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18805-L18852` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2306-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2306-L2307) · [Before (L18805-L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18805-L18852)

```diff
-   function gZ(ZZ, fZ) {
-     switch (ZZ.kind) {
-       case "heading":
-         return ZZ.level <= 2 ? (0, GZ.jsx)("h3", {
-           children: rZ(ZZ.text)
-         }, fZ) : (0, GZ.jsx)("h4", {
-           children: rZ(ZZ.text)
-         }, fZ);
-       case "paragraph":
-         return (0, GZ.jsx)("p", {
-           children: rZ(ZZ.text)
-         }, fZ);
-       case "list":
-         return (0, GZ.jsx)(aZ.Fragment, {
-           children: NZ(ZZ.items, ZZ.ordered)
-         }, fZ);
- ... (32 more removed lines; see GitHub link above)
+     function Qk(kk) {
+       return Kk.includes(kk)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18854` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2309) · [Before (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18854)

```diff
-   }
+     let Jk = null;
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18856-L18888` → after: `L2311-L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2311-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2311-L2313) · [Before (L18856-L18888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18856-L18888)

```diff
-   function IZ(ZZ) {
-     let {
-       markdown: fZ
-     } = ZZ, QZ = 0;
-     return (0, GZ.jsx)("div", {
-       className: "StudioAiAnswerText",
-       children: (0, sZ.A)(fZ).map(((ZZ, fZ) => {
-         if ("list" !== ZZ.kind || !ZZ.ordered) return QZ = 0, gZ(ZZ, fZ);
-         const sZ = QZ + 1;
-         return QZ += ZZ.items.length, (0, GZ.jsx)(aZ.Fragment, {
-           children: NZ(ZZ.items, !0, sZ)
-         }, fZ)
-       }))
-     })
-   }
- }, 8403: (ZZ, fZ, QZ) => {
- ... (17 more removed lines; see GitHub link above)
+     function Pk() {
+       return null === Jk && (Sk.c.finish(), Jk = Object.keys(Sk.e).filter(Yk).sort(((kk, ek) => Number(void 0 === Sk.e[kk].type) - Number(void 0 === Sk.e[ek].type)))), Jk
+     }
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18890-L18892` → after: `L2315-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2315-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2315-L2336) · [Before (L18890-L18892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18890-L18892)

```diff
-   function yZ(ZZ, fZ) {
-     return `${ZZ.url}${encodeURIComponent(fZ.toWellFormed())}`
-   }
+     function xk(kk) {
+       var ek, Ck;
+       return ("GrayscaleArmour" === (null === (ek = (0, wk.e)(Sk.e, kk)) || void 0 === ek ? void 0 : ek.type) || Object.hasOwn(Tk.b, kk)) && null !== (Ck = (0, Tk.d)(kk)) && void 0 !== Ck ? Ck : null
+     }
+   },
+   10532: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       A: () => Qk,
+       D: () => Tk,
+       e: () => Kk,
+       g: () => Jk,
+       j: () => uk,
+       m: () => ik,
+       p: () => dk,
+       r: () => Vk,
+       t: () => Yk,
+ ... (6 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18894-L18901` → after: `L2338-L2339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2338-L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2338-L2339) · [Before (L18894-L18901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18894-L18901)

```diff
-   function rZ(ZZ) {
-     const fZ = yZ(sZ, ZZ);
-     return fZ.length <= 3e4 ? {
-       url: fZ,
-       sendsPrompt: !0
-     } : {
-       url: new URL(sZ.url).origin,
-       sendsPrompt: !1
+     function Tk(kk) {
+       return "string" === typeof kk && Sk.test(kk)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18903-L18907` → after: `L2341-L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2341-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2341-L2358) · [Before (L18903-L18907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18903-L18907)

```diff
-   }
- }, 8405: (ZZ, fZ, QZ) => {
-   function aZ(ZZ) {
-     return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
-   }
+     const wk = 40,
+       ik = 200,
+       Gk = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+         }
+       },
+       Vk = {
+         product: 30,
+         membership: 5
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18909-L18929` → after: `L2360-L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2360-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2360-L2362) · [Before (L18909-L18929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18909-L18929)

```diff
-   function sZ(ZZ) {
-     return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
-   }
-   QZ.d(fZ, {
-     b: () => sZ,
-     d: () => aZ
-   })
- }, 55408: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     d: () => gZ,
-     g: () => yZ,
-     j: () => sZ,
-     n: () => aZ,
-     p: () => NZ
-   });
-   const aZ = 10,
- ... (5 more removed lines; see GitHub link above)
+     function uk(kk) {
+       return void 0 !== kk.draft && null !== kk.draft && "rejected" !== kk.status
+     }
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L18931-L18933` → after: `L2364-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2364-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/128.js#L2364-L2385) · [Before (L18931-L18933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/128.js#L18931-L18933)

```diff
-   function NZ(ZZ) {
-     var fZ, QZ, aZ, sZ, NZ, gZ, IZ;
-     return ZZ.messages.length > pZ || ZZ.messages.some((ZZ => ZZ.content.length > yZ)) || (null !== (fZ = null === (QZ = ZZ.toolsJson) || void 0 === QZ ? void 0 : QZ.length) && void 0 !== fZ ? fZ : 0) > rZ || (null !== (aZ = null === (sZ = ZZ.request) || void 0 === sZ ? void 0 :  … [truncated]
+     function Kk(kk) {
+       return void 0 === kk.live || null === kk.live
+     }
+     const Qk = 50,
+       Jk = 50
+   },
+   10553: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Xk,
+       f: () => Sk
+     });
+     const Xk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Sk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10682: (kk, ek, Ck) => {
+     Ck.d(ek, {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129, 149];
+ export const ids = [129, 712];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L4)

```diff
-   13779: (ZZ, fZ, QZ) => {
+   55714: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L6)

```diff
-       b: () => nZ
+       d: () => Kk,
+       g: () => uk,
+       i: () => dk,
+       j: () => Vk,
+       k: () => wk,
+       n: () => Yk,
+       o: () => ik
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L8-L240` → after: `L14-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L14-L24) · [Before (L8-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L8-L240)

```diff
-     var aZ = QZ(1581),
-       sZ = QZ(1357),
-       GZ = QZ(1360),
-       pZ = QZ.n(GZ),
-       yZ = QZ(74),
-       rZ = QZ(1957),
-       NZ = QZ(5396),
-       gZ = QZ(1509),
-       IZ = QZ(4072),
-       CZ = QZ(1923),
-       KZ = QZ(5331),
-       vZ = QZ(4977),
-       uZ = QZ(5467),
-       qZ = QZ(1422),
-       zZ = QZ(1395);
-     const hZ = 15e3,
- ... (217 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(55672),
+       Tk = Ck(55681);
+     const wk = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new Sk.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (kk => {
+           this.setStatus(kk)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = kk => (this.listeners.add(kk), () => {
+           this.listeners.delete(kk)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L242-L243` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L26-L34) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L242-L243)

```diff
-       })
-     }
+       }
+       setStatus(kk) {
+         this.status = kk;
+         for (const ek of this.listeners) ek()
+       }
+       refresh() {
+         return this.statusRequest.run()
+       }
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L245-L290` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L36-L40) · [Before (L245-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L245-L290)

```diff
-     function JZ(ZZ) {
-       let {
-         event: fZ,
-         progress: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, gZ.J)(), sZ = null !== QZ && fZ.prizeGoals.some(((ZZ, fZ) => QZ[fZ] >= ZZ.target));
-       let GZ = 1 === fZ.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return sZ && (GZ = "gameEvents:prizeEarned"), (0, zZ.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, zZ.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: aZ(GZ)
-         }), (0, zZ.jsx)("div", {
-           className: "GameEventPanelGoalRow",
- ... (30 more removed lines; see GitHub link above)
+     function ik() {
+       const [kk, ek] = (0, Xk.useState)(wk.getStatus);
+       return (0, Xk.useEffect)((() => (ek(wk.getStatus()), wk.subscribe((() => {
+         ek(wk.getStatus())
+       })))), []), kk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L331-L426` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L43-L45) · [Before (L331-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L331-L426)

```diff
-     function PZ(ZZ) {
-       let {
-         gameNameWithVariation: fZ
-       } = ZZ;
-       const QZ = (0, MZ.z)(fZ),
-         [aZ, sZ] = (0, zZ.useState)(null);
-       if ((0, zZ.useEffect)((() => {
-           if (!QZ) return;
-           let ZZ = !0;
-           return Promise.all([(0, XZ.e)(QZ), (0, EZ.c)()]).then((fZ => {
-             let [QZ] = fZ;
-             ZZ && sZ(QZ)
-           })).catch((ZZ => {
-             console.error(`Failed to load the page copy for ${QZ.name}`, ZZ)
-           })), () => {
-             ZZ = !1
- ... (80 more removed lines; see GitHub link above)
+     function Gk(kk, ek) {
+       const Ck = (0, Tk.L)(kk.resetsAt, ek);
+       return null === Ck ? "" : ` ${Ck}.`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L490-L505` → after: `L48-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L48-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L48-L60) · [Before (L490-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L490-L505)

```diff
-     function DZ() {
-       const ZZ = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kZ].sort(((ZZ, fZ) => ZZ.mmr - fZ.mmr)),
-         fZ = [];
-       for (let GZ = 0; GZ < ZZ.length; GZ++) {
-         var QZ, aZ, sZ;
-         const pZ = null !== (QZ = ZZ[GZ].divisions) && void 0 !== QZ ? QZ : 1,
-           yZ = ZZ[GZ].mmr,
-           rZ = null !== (aZ = null === (sZ = ZZ[GZ + 1]) || void 0 === sZ ? void 0 : sZ.mmr) && void 0 !== aZ ? aZ : 1 / 0;
-         for (let QZ = 0; QZ < pZ; QZ++) fZ.push({
-           name: 1 === pZ ? ZZ[GZ].name : `${ZZ[GZ].name} ${VZ[QZ]}`,
-           shorthand: 1 === pZ ? "" : VZ[QZ],
-           color: ZZ[GZ].color,
-           icon: ZZ[GZ].icon,
-           min: 1 === pZ ? yZ : Math.round(yZ + (rZ - yZ) * QZ / pZ),
-           max: 1 === pZ ? rZ : Math.round(yZ + (rZ - yZ) * (QZ + 1) / pZ)
-         })
+     function Vk(kk) {
+       var ek;
+       let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (kk.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,Tk.f)((null!==(ek=kk.availableFrom)&&void 0!==ek?ek:Ck)-Ck)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${Gk(kk,Ck)}`;
+         case "ok":
+         case "unavailable":
+           return null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L510-L519` → after: `L64-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L64-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L64-L76) · [Before (L510-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L510-L519)

```diff
-     function YZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DZ();
-       const fZ = [];
-       for (const QZ of ZZ) {
-         const ZZ = "" === QZ.shorthand ? QZ.name : QZ.name.slice(0, -(QZ.shorthand.length + 1)),
-           aZ = fZ[fZ.length - 1];
-         (null === aZ || void 0 === aZ ? void 0 : aZ.name) === ZZ ? aZ.tiers.push(QZ) : fZ.push({
-           name: ZZ,
-           tiers: [QZ]
-         })
+     function Yk(kk) {
+       var ek;
+       let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (kk.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (ek = kk.availableFrom) && void 0 !== ek ? ek : 0) > Ck;
+         case "noUsageLeft":
+           return kk.resetsAt > Ck;
+         case "ok":
+         case "unavailable":
+           return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L596-L603` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L81) · [Before (L596-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L596-L603)

```diff
-       let {
-         icon: fZ
-       } = ZZ;
-       return Object.hasOwn(gf, fZ) ? (0, HZ.jsx)(qf, {
-         icon: fZ
-       }, fZ) : (0, HZ.jsx)(zf, {
-         url: Nf[fZ]
-       })
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Gk(kk,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L607-L633` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L85) · [Before (L607-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L607-L633)

```diff
-       let {
-         icon: fZ
-       } = ZZ;
-       const [QZ, aZ] = (0, zZ.useState)(null), [sZ, GZ] = (0, zZ.useState)(!1);
-       return (0, zZ.useEffect)((() => {
-         let ZZ = !0;
-         return function(ZZ) {
-           let fZ = Kf.get(ZZ);
-           return void 0 === fZ && (fZ = (0, jZ.e)().then((fZ => {
-             let {
-               drawBlockIcon: QZ
-             } = fZ;
-             return QZ(ZZ, If, Cf, (() => gf[ZZ]))
-           })).then((ZZ => ZZ.toDataURL())), Kf.set(ZZ, fZ), fZ.catch((() => {
-             Kf.delete(ZZ)
-           }))), fZ
- ... (11 more removed lines; see GitHub link above)
+       return "guest" === (null === kk || void 0 === kk ? void 0 : kk.availability) ? "Log in to use Bot.xd." : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L637-L649` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L89-L91) · [Before (L637-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L637-L649)

```diff
-       let {
-         url: fZ,
-         smooth: QZ = !1
-       } = ZZ;
-       return (0, HZ.jsx)("span", {
-         className: uZ()("RankedTierIcon", {
-           RankedTierIconSmooth: QZ
-         }),
-         style: void 0 === fZ ? void 0 : {
-           backgroundImage: `url("${fZ}")`
-         },
-         "aria-hidden": "true"
-       })
+       var ek, Ck;
+       const Xk = null === kk ? "" : null !== (ek = Vk(kk)) && void 0 !== ek ? ek : "ok" === kk.availability ? (0, Tk.A)(kk) : "";
+       return null !== (Ck = uk(kk)) && void 0 !== Ck ? Ck : `Bloxd's own AI. ${Xk}`.trim()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L653-L666` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L150-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L150-L156) · [Before (L653-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L653-L666)

```diff
-       let {
-         name: fZ,
-         color: QZ
-       } = ZZ;
-       const aZ = fZ === vf;
-       return (0, HZ.jsx)("span", {
-         className: uZ()("RankedTierName", {
-           RankedTierNameTop: aZ
-         }),
-         style: aZ ? void 0 : {
-           color: (0, wZ.e)(QZ)
-         },
-         children: fZ
-       })
+       return kk > 36e5
+     }
+ 
+     function wk(kk, ek) {
+       var Ck;
+       const Xk = null === (Ck = kk.headers.get(ek)) || void 0 === Ck ? void 0 : Ck.trim();
+       return void 0 !== Xk && /^\d+$/.test(Xk) ? Number(Xk) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L671-L675` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L160-L162) · [Before (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L671-L675)

```diff
-       let {
-         min: fZ,
-         max: QZ
-       } = ZZ;
-       return QZ === 1 / 0 ? `${fZ}+` : `${fZ}\u2013${QZ-1}`
+       var ek;
+       const Ck = null !== (ek = wk(kk, "retry-after")) && void 0 !== ek ? ek : wk(kk, "ratelimit-reset");
+       return null === Ck ? null : 1e3 * Ck
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L678-L733` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L165-L166) · [Before (L678-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L678-L733)

```diff
-     function bf() {
-       const {
-         t: ZZ
-       } = (0, NZ.J)();
-       return (0, HZ.jsxs)(HZ.Fragment, {
-         children: [(0, HZ.jsx)(nf.d, {
-           children: ZZ("homePage:rankGuide")
-         }), (0, HZ.jsx)("div", {
-           className: "RankGuideScroller",
-           children: (0, HZ.jsxs)("table", {
-             className: "RankGuide",
-             children: [(0, HZ.jsx)("thead", {
-               children: (0, HZ.jsxs)("tr", {
-                 children: [(0, HZ.jsx)("th", {
-                   scope: "col",
-                   children: ZZ("homePage:rankGuideRank")
- ... (40 more removed lines; see GitHub link above)
+     function Gk(kk, ek) {
+       return `${function(kk){var ek;if("string"===typeof kk)return kk;if(429!==kk.status)return`http-${kk.status}`;if(Tk(null!==(ek=ik(kk))&&void 0!==ek?ek:0))return"yearly-limit";const Ck=wk(kk,"retry-after");return null===Ck?"busy":`busy-ra${Ck}`}(ek)}__${kk.replace(/[^A-Za-z0- … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L735` → after: `L168-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L168-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L168-L188) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L735)

```diff
-     let Af = !1;
+     new class {
+       constructor(kk) {
+         this.loadReporter = kk, this.reportedCodes = new Set
+       }
+       report(kk, ek) {
+         const Ck = Gk(kk, ek);
+         "undefined" === typeof window || this.reportedCodes.has(Ck) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Ck), this.loadReporter().then((ek => {
+           let {
+             reportCappedWasmFailure: Xk
+           } = ek;
+           Xk("ai_helper_failed", `World Code AI: ${kk} failed`, Ck)
+         })).catch((kk => {
+           console.error("World Code AI: couldn't report a failure", kk)
+         })))
+       }
+     }((() => Ck.e(304).then((() => Ck(42247)))));
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L737-L745` → after: `L190-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L190-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L190-L200) · [Before (L737-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L737-L745)

```diff
-     function Wf() {
-       if (Af) return;
-       Af = !0;
-       of.NotificationProvider.showCustomPopup({
-         body: (0, HZ.jsx)(bf, {}),
-         middleScreenPopupClassName: "RankGuidePopup"
-       }).getResult().then((() => {
-         Af = !1
-       }))
+     function Qk(kk) {
+       var ek;
+       return {
+         format: null !== (ek = kk.callFormat) && void 0 !== ek ? ek : "simple",
+         nativeTools: !0 === kk.nativeTools
+       }
+     }
+     class Jk extends Error {
+       constructor(kk, ek) {
+         super(`World Code AI ${kk}`), this.reason = kk, this.why = ek
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L750` → after: `L204-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L204-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L204-L218) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L750)

```diff
-       return `rankedStandingLines:${ZZ}`
+       switch (kk) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L754-L756` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L222-L227) · [Before (L754-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L754-L756)

```diff
-       try {
-         localStorage.setItem(Lf(ZZ), String(fZ))
-       } catch {}
+       var Ck, Xk, Sk, Tk, wk;
+       const ik = kk[null !== (Ck = ek.index) && void 0 !== Ck ? Ck : 0] ??= {
+         name: "",
+         args: ""
+       };
+       ik.name += null !== (Xk = null === (Sk = ek.function) || void 0 === Sk ? void 0 : Sk.name) && void 0 !== Xk ? Xk : "", ik.args += null !== (Tk = null === (wk = ek.function) || void 0 === wk ? void 0 : wk.arguments) && void 0 !== Tk ? Tk : ""
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L760-L770` → after: `L231-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L231-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L231-L242) · [Before (L760-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L760-L770)

```diff
-       var fZ;
-       let {
-         standing: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, NZ.J)(), sZ = Sf.find((ZZ => {
-         let {
-           name: fZ
-         } = ZZ;
-         return fZ === QZ.tierName
+       return "mcp" === kk ? "simple" : kk
+     }
+ 
+     function Ak(kk, ek, Ck, Xk) {
+       let Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return yk(kk, ek, Ck, ck(Xk), Sk).answer
+     }
+ 
+     function yk(kk, ek, Ck, Sk, Tk) {
+       const wk = Ck.flatMap((kk => {
+         const ek = (0, uk.j)(kk.name, kk.args);
+         return null === ek ? [] : [(0, Kk.g)((0, Xk.d)(Sk), ek.name, ek.args)]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L772-L791` → after: `L244-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L244-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L244-L277) · [Before (L772-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L772-L791)

```diff
-       return (0, HZ.jsxs)("span", {
-         className: "RankedStanding",
-         children: [(0, HZ.jsx)(xZ.d, {
-           name: "pc" === QZ.inputClass ? "desktop" : "mobile-screen-button",
-           className: "RankedStandingDevice"
-         }), (0, HZ.jsx)("span", {
-           className: "RankedStandingDeviceName",
-           children: "pc" === QZ.inputClass ? aZ("homePage:rankedOnPc") : aZ("homePage:rankedOnPhone")
-         }), sZ && (0, HZ.jsx)(uf, {
-           icon: sZ.icon
-         }), null !== QZ.tierName && null !== QZ.tierColor ? (0, HZ.jsx)(hf, {
-           name: QZ.tierName,
-           color: QZ.tierColor
-         }) : (0, HZ.jsx)("span", {
-           children: aZ("homePage:rankedUnranked")
-         }), (0, HZ.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       let ik = !1;
+       return 0 !== wk.length || 0 !== (0, uk.m)(kk, Sk).length || kk.includes("```") || (wk.push(...Tk ? [] : (0, uk.d)(ek, Sk, Vk.q)), ik = wk.length > 0), {
+         answer: [kk, ...wk].join("\n\n").trim(),
+         hasCallsFromReasoning: ik
+       }
+     }
+     async function Uk(kk, ek) {
+       const Ck = kk.getReader(),
+         Xk = new TextDecoder;
+       let Sk = "";
+       for (;;) {
+         const {
+           done: kk,
+           value: Tk
+         } = await Ck.read();
+         if (kk) break;
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L795-L850` → after: `L281-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L281-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L281-L311) · [Before (L795-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L795-L850)

```diff
-       let {
-         gameNameWithVariation: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, NZ.J)(), {
-         userContext: aZ,
-         isUserContextUpdating: sZ
-       } = (0, cZ.d)(), GZ = (0, OZ.Fb)(fZ), pZ = (0, OZ.Lb)(fZ) === FZ && function(ZZ) {
-         return TZ.includes(ZZ)
-       }(GZ), [yZ, rZ] = (0, zZ.useState)(null), gZ = `${aZ.getPlayerName()}|${fZ}`;
-       (0, zZ.useEffect)((() => {
-         let ZZ = !0;
-         return pZ && !sZ && async function(ZZ, fZ) {
-           try {
-             const QZ = await (0, mZ.postJsonWithMetricsCookiesAndJsonResponse)(`${RZ.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
- ... (40 more removed lines; see GitHub link above)
+       return kk.map((kk => ({
+         type: "function",
+         function: {
+           name: kk.name,
+           description: kk.description,
+           parameters: kk.inputSchema
+         }
+       })))
+     }
+ 
+     function lk(kk, ek, Ck, Xk, Sk) {
+       var Tk;
+       let wk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         ik = ek;
+       var Gk;
+       kk.nativeTools && wk && (ik = null !== (Gk = function(kk) {
+ ... (15 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L894-L913` → after: `L316-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L316-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L316-L351) · [Before (L894-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L894-L913)

```diff
-       let {
-         preview: fZ,
-         isBroken: QZ
-       } = ZZ;
-       const aZ = null === fZ ? null : (0, pZ.d)(fZ, "small"),
-         sZ = (0, GZ.g)(null !== aZ && void 0 !== aZ ? aZ : pZ.p);
-       return null === fZ ? (0, HZ.jsx)("div", {
-         className: uZ()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: QZ
-         }),
-         children: (0, HZ.jsx)(xZ.d, {
-           name: QZ ? "triangle-exclamation" : "star"
-         })
-       }) : (0, HZ.jsx)("div", {
-         className: uZ()("FeaturedGamesPopupSlotThumbnail", rZ.i),
-         style: (0, rZ.e)(sZ),
- ... (4 more removed lines; see GitHub link above)
+       const ek = kk.trim();
+       return ek.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(ek) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(ek) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+     }
+   },
+   55668: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Yk
+     });
+     var Xk = Ck(55677),
+       Sk = Ck(55672);
+     const Tk = 15e3,
+       wk = Xk.e;
+     let ik = [],
+       Gk = 0,
+       Vk = null;
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L919-L929` → after: `L455-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L455-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L455-L494) · [Before (L919-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L919-L929)

```diff
-       let {
-         schematicId: fZ,
-         gameName: QZ
-       } = ZZ;
-       const {
-         userContext: aZ
-       } = (0, cZ.d)(), GZ = (0, sQ.b)(), [pZ, yZ] = (0, zZ.useState)(null), [rZ, NZ] = (0, zZ.useState)(null), [gZ, IZ] = (0, zZ.useState)(!1), CZ = (0, zZ.useCallback)((() => {
-         NZ(null), tf.c.getFeaturedGames(aZ).then((ZZ => {
-           GZ.current && yZ(ZZ.slots)
-         })).catch((ZZ => {
-           console.error("Failed to get featured games", ZZ), GZ.current && NZ("Failed to load featured games")
+       if ("deepseek" !== kk) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(uk)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function Qk() {
+       try {
+         window.localStorage.setItem(uk, "1")
+       } catch {}
+     }
+ 
+     function Jk() {
+       try {
+ ... (24 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L931-L1025` → after: `L496-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L496-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L496-L576) · [Before (L931-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L931-L1025)

```diff
-       }), [aZ, GZ]);
-       (0, zZ.useEffect)((() => {
-         CZ()
-       }), [CZ]);
-       const vZ = (ZZ, fZ) => {
-         gZ || (IZ(!0), tf.c.setFeaturedGame(aZ, ZZ, fZ).then((() => {
-           GZ.current && CZ()
-         })).catch((ZZ => {
-           console.error("Failed to set featured game", ZZ), GZ.current && NZ("Failed to update the featured slot")
-         })).finally((() => {
-           GZ.current && IZ(!1)
-         })))
-       };
-       return (0, HZ.jsxs)("div", {
-         className: "FeaturedGamesPopupBody",
-         children: [(0, HZ.jsx)(nf.d, {
- ... (79 more removed lines; see GitHub link above)
+       }
+       isAnswering() {
+         var kk;
+         return this.state.picked && "ok" === (null === (kk = this.state.status) || void 0 === kk ? void 0 : kk.availability)
+       }
+       nK() {
+         Tk.t.select(null), this.update({
+           picked: !0
+         })
+       }
+       unpick() {
+         this.update({
+           picked: !1
+         })
+       }
+       setStatus(kk) {
+ ... (65 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1034-L1037` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L586-L587) · [Before (L1034-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1034-L1037)

```diff
-         customLobbies: fZ,
-         favouriteLobbies: QZ,
-         toggleLikeLobby: aZ,
-         showReport: sZ
+         canBuySuperRank: Xk,
+         holdsSuperGems: Sk
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1039-L1055` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L589) · [Before (L1039-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1039-L1055)

```diff
-       const [GZ, pZ] = (0, zZ.useState)(gQ);
-       return (0, zZ.useEffect)((() => {
-         if (GZ >= fZ.length) return;
-         let ZZ = !0;
-         return (0, EZ.c)().then((() => {
-           ZZ && pZ(GZ + IQ)
-         })), () => {
-           ZZ = !1
-         }
-       }), [GZ, fZ.length]), (0, HZ.jsx)(HZ.Fragment, {
-         children: fZ.slice(0, GZ).map((ZZ => (0, HZ.jsx)(NQ.c, {
-           customLobby: ZZ,
-           favouriteLobbies: QZ,
-           toggleLikeLobby: aZ,
-           showReport: sZ
-         }, ZZ.name)))
- ... (1 more removed lines; see GitHub link above)
+       return (!1 !== Xk || !0 === Sk) && (null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.usagePointsPerGem) && void 0 !== Ck ? Ck : 0) > 0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1090-L1107` → after: `L593-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L593-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L593-L600) · [Before (L1090-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1090-L1107)

```diff
-       const QZ = ZQ.i[ZZ.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, pZ.d)(ZZ, "large"),
-         badges: (0, IZ.filterBadges)(null === QZ || void 0 === QZ ? void 0 : QZ.badges),
-         category: ZZ.gameCategory,
-         title: void 0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.title) ? fZ(QZ.title) : ZZ.name,
-         variationTitle: null,
-         description: void 0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.description) ? fZ(QZ.description) : ZZ.description,
-         ownerSocialPreviewWithoutLocation: "owner" in ZZ ? ZZ.owner : null,
-         ccu: ZZ.ccu,
-         favourites: ZZ.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in ZZ ? ZZ.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (2 more removed lines; see GitHub link above)
+       return Uk(kk, ek) && ("noUsageLeft" === kk.availability || "guest" === kk.availability || "tooNew" === kk.availability)
+     }
+ 
+     function lk(kk, ek) {
+       return "ok" === kk.availability || Rk(kk, {
+         ...ek,
+         holdsSuperGems: !1 !== ek.holdsSuperGems
+       }) || !1 !== ek.canBuySuperRank && yk(kk)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1111-L1118` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L604) · [Before (L1111-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1111-L1118)

```diff
-       var fZ, QZ, aZ;
-       return null !== (fZ = null !== (QZ = (0, cQ.m)() ? function(ZZ) {
-         for (const [fZ, QZ] of Object.entries(bQ)) {
-           const aZ = [fZ, ...QZ.map((ZZ => (0, OZ.Jb)(fZ, ZZ)))];
-           if (aZ.includes(ZZ)) return aZ
-         }
-         return null
-       }(ZZ) : null) && void 0 !== QZ ? QZ : null === (aZ = ZQ.e[ZZ]) || void 0 === aZ ? void 0 : aZ.listedVariations) && void 0 !== fZ ? fZ : null
+       return Rk(kk.status, kk) || !0 === kk.canBuySuperRank && yk(kk.status)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1122-L1130` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L607-L608) · [Before (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1122-L1130)

```diff
-     function MQ() {
-       const {
-         gameNameWithVariation: ZZ
-       } = (0, Uf.H)();
-       if ((0, zZ.useEffect)(qQ.r, []), ZZ && (0, Ff.s)(ZZ)) return (0, HZ.jsx)(XQ, {
-         urlId: ZZ
-       }, ZZ);
-       const fZ = ZZ && (0, Tf.l)(ZZ) ? ZZ : "firstParty";
-       return (0, HZ.jsx)(EQ, {}, fZ)
+     function nk(kk) {
+       return pk(kk) ? null : Ak(kk.status)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1134-L1170` → after: `L612-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L612-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L612-L634) · [Before (L1134-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1134-L1170)

```diff
-       let {
-         urlId: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, NZ.J)(), {
-         userContext: aZ,
-         isUserContextUpdating: sZ
-       } = (0, cZ.d)(), GZ = (0, zZ.useMemo)((() => (0, Pf.k)(fZ)), [fZ]);
-       (0, zZ.useMemo)((() => {
-         if (null === GZ) return;
-         const ZZ = mZ.userContextManager.peekCurrentUserContext();
-         (null !== ZZ ? tf.c.getGame(ZZ, GZ.schematicId) : mZ.userContextManager.getCurrentUserContext().then((ZZ => tf.c.getGame(ZZ, GZ.schematicId)))).catch((ZZ => {
-           null === (0, tf.f)(ZZ) && console.error(`Failed to get the custom game ${GZ.schematicId}`, ZZ), (0, Pf.g)(fZ)
-         }))
-       }), [GZ, fZ]);
- ... (21 more removed lines; see GitHub link above)
+       const ek = Rk(kk.status, kk) ? null : Ak(kk.status);
+       return null !== ek && void 0 !== ek ? ek : `Bloxd's better AI. ${kk.status?rk(kk.status):""}`.trim()
+     }
+ 
+     function Zk(kk) {
+       return null === kk.status || null === nk(kk) ? kk.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : kk.status.isSuper || "unavailable" === kk.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+     }
+ 
+     function ak(kk) {
+       return kk.picked && null === nk(kk)
+     }
+ 
+     function qk(kk) {
+       return kk.picked && pk(kk)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1174` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L638) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1174)

```diff
-       (0, kf.navigateToHomePage)(), (0, JQ.c)(ZZ, fZ)
+       return kk <= ek ? null : `Limit resets in ${(0,wk.e)(Math.ceil((kk-ek)/6e4))}`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1178-L1222` → after: `L642-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L642-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L642-L696) · [Before (L1178-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1178-L1222)

```diff
-       var fZ, QZ, yZ, vZ, XZ, dZ, EZ, tZ;
-       let {
-         gameNameWithVariation: iZ,
-         knownCustomGame: UZ = null
-       } = ZZ;
-       const {
-         t: kZ
-       } = (0, NZ.J)();
-       (0, jf.i)();
-       const VZ = (0, jf.n)(),
-         {
-           userContext: DZ,
-           isUserContextUpdating: YZ
-         } = (0, cZ.d)(),
-         FZ = (0, uQ.f)(),
-         TZ = (0, kf.useNavigatePreserveSearch)(),
- ... (29 more removed lines; see GitHub link above)
+       const ek = Math.max(1, Math.ceil(kk / Sk.f));
+       return 1 === ek ? "1 day" : `${ek} days`
+     }
+     const Lk = ["busy", "tooLong", "tooLarge"];
+ 
+     function zk(kk) {
+       return Lk.includes(kk)
+     }
+ 
+     function hk(kk) {
+       switch (kk) {
+         case "busy":
+           return "Super Bot.xd is busy right now.";
+         case "tooLong":
+           return "That message is too big for your Super Bot.xd usage.";
+         case "tooLarge":
+ ... (39 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1224-L1255` → after: `L698-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L698-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L698-L747) · [Before (L1224-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1224-L1255)

```diff
-       BZ = lZ.gameNameWithVariation, (0, zZ.useEffect)((() => {
-         if (!oQ.i.has(BZ)) return nQ.e.setViewingGame(BZ), () => {
-           nQ.e.setViewingGame(null)
-         }
-       }), [BZ]);
-       const [Zf, ff] = (0, zZ.useState)(""), Qf = zZ.useRef(null), [af, sf] = (0, zZ.useState)(), Gf = (0, Tf.l)(wZ.gameNameWithVariation), pf = (0, zZ.useMemo)((() => Gf ? null : function(ZZ, fZ, QZ) {
-         var aZ, sZ;
-         const GZ = ZQ.e[ZZ];
-         return (0, AQ.I)(GZ) ? null : {
-           listedVariations: LQ(ZZ),
-           backgroundImage: (0, pZ.j)(ZZ, (0, pZ.c)(GZ)),
-           badges: (0, IZ.filterBadges)(GZ.badges),
-           category: GZ.type,
-           title: QZ(GZ.title),
-           variationTitle: GZ.variationTitle ? QZ(GZ.variationTitle) : null,
-           description: QZ(GZ.description),
- ... (16 more removed lines; see GitHub link above)
+       const Xk = kk.getPropertiesOfType(kk.getNonNullableType(ek)),
+         Sk = null !== (Ck = Xk.find((kk => "color" === kk.name))) && void 0 !== Ck ? Ck : Xk[0];
+       if (!Sk) return;
+       const Tk = kk.typeToString(kk.getNonNullableType(kk.getTypeOfSymbol(Sk))),
+         wk = "color" === Sk.name ? '"red"' : Tk.includes("number") ? "1" : "boolean" === Tk ? "true" : '"..."';
+       return `{ ${Sk.name}: ${wk} }`
+     }
+ 
+     function Yk(kk) {
+       const ek = kk.replace(/\s+/g, " ");
+       return ek.length > 40 ? `${ek.slice(0,37)}...` : ek
+     }
+ 
+     function dk(kk) {
+       return kk.isUnion() ? kk.types.every((kk => 0 !== (kk.flags & Sk().TypeFlags.Object))) : 0 !== (kk.flags & Sk().TypeFlags.Object)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1257-L1399` → after: `L749-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L749-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L749-L906) · [Before (L1257-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1257-L1399)

```diff
-         const GZ = ZZ => {
-             const QZ = (0, Tf.v)(ZZ),
-               aZ = fZ.find((fZ => "custom" === fZ.type ? fZ.schematicId === QZ : fZ.gameNameWithVariation === ZZ));
-             return aZ ? [...aZ.recentLobbies] : []
-           },
-           pZ = (0, IZ.getRecentGameNameWithVariationLobbiesKey)(ZZ),
-           yZ = null !== (sZ = gZ.j.getItem(pZ)) && void 0 !== sZ ? sZ : [],
-           rZ = [...GZ(ZZ), ...yZ],
-           NZ = [];
-         for (const gZ of rZ)(0, QQ.F)(gZ) && !NZ.includes(gZ) && NZ.push(gZ);
-         let CZ = rZ;
-         if (QZ) {
-           const ZZ = GZ("classic_worlds"),
-             fZ = rZ.filter((fZ => !ZZ.includes(fZ)));
-           CZ = [...ZZ, ...fZ]
-         }
- ... (127 more removed lines; see GitHub link above)
+         if (kk.getTypeOfSymbol(ek).flags & Sk().TypeFlags.Undefined) return !0;
+         const wk = Ck.getProperty(ek.name),
+           ik = wk ? kk.getTypeOfSymbol(wk) : null === (Tk = kk.getIndexInfoOfType(Ck, Sk().IndexKind.String)) || void 0 === Tk ? void 0 : Tk.type;
+         return void 0 !== ik && Xk(kk.getTypeOfSymbol(ek), ik)
+       })) : Ck.isNumberLiteral() && ek.flags === Sk().TypeFlags.Number || Ck.isStringLiteral() && ek.flags === Sk().TypeFlags.String))
+     }
+ 
+     function Qk(kk, ek) {
+       return Sk().isTypeReferenceNode(kk) && Sk().isIdentifier(kk.typeName) && ek.has(kk.typeName.text) || !!Sk().forEachChild(kk, (kk => Qk(kk, ek) || void 0))
+     }
+ 
+     function Jk(kk, ek) {
+       const Ck = new Set,
+         Xk = Tk => {
+           if (ik(Tk, kk)) {
+             var wk, Gk, Vk;
+ ... (142 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1401-L1404` → after: `L908-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L908-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L908-L1020) · [Before (L1401-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1401-L1404)

```diff
-         })).catch((fZ => {
-           console.error("Failed to get open custom lobbies", fZ), ZZ && nf(!1)
-         }))), () => {
-           ZZ = !1
+         },
+         uk = Gk(Tk, ek);
+       for (const Sk of uk)
+         for (const kk of Sk.arguments) dk(kk, 0);
+       if (ik.length > 0) {
+         const ek = Math.min(...ik.map((kk => kk.depth)));
+         return (0, wk.c)(kk, ik.flatMap((kk => kk.depth !== ek || kk.od ? [] : [kk.edit])))
+       }
+       const Kk = uk.flatMap((kk => {
+         const ek = kk.arguments.find((kk => Sk().isStringLiteral(kk) && kk.text === Ck));
+         return ek ? [Vk(ek, Xk, Tk)] : []
+       }));
+       return (0, wk.c)(kk, Kk)
+     }
+ 
+     function uk(kk, ek, Ck) {
+ ... (97 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1406-L1414` → after: `L1022-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1022-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L1022-L1087) · [Before (L1406-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1406-L1414)

```diff
-       }), [YZ, wZ, Sf, Kf.showWorldsInsteadOfCustomLobbies, Kf.canCreateCustomLobbies, DZ]);
-       const cQ = (0, zZ.useCallback)((async ZZ => {
-           try {
-             if (!Af) return;
-             Af.includes(ZZ) ? (tf.c.unfavouriteLobby(DZ, ZZ), Wf(Af.filter((fZ => fZ !== ZZ)))) : (tf.c.favouriteLobby(DZ, ZZ).catch((ZZ => {
-               console.error("Failed to favourite lobby", ZZ)
-             })), Wf([...Af, ZZ]))
-           } catch (fZ) {
-             console.error("Failed to like lobby", fZ)
+       return (0, wk.c)(kk, Tk)
+     }
+ 
+     function Zk(kk) {
+       return Ak.flatMap((ek => Gk(kk, ek).flatMap((kk => kk.arguments.flatMap((ek => {
+         if (!Jk(kk, ek)) return [];
+         const Ck = Sk().isObjectLiteralExpression(ek) ? ek.properties.filter(Sk().isPropertyAssignment) : [];
+         return [{
+           value: ek,
+           texts: Ck.filter((kk => {
+             var ek;
+             return ["content", "subtitle"].includes(null !== (ek = (0, wk.n)(kk)) && void 0 !== ek ? ek : "")
+           }))
+         }]
+       }))))))
+     }
+ ... (50 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1416-L1829` → after: `L1089-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1089-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L1089-L1114) · [Before (L1416-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1416-L1829)

```diff
-         }), [DZ, Af]),
-         bQ = (null === af || void 0 === af ? void 0 : af.schematicId) === (0, Tf.v)(lZ.gameNameWithVariation) ? af : null,
-         MQ = bQ && (0, MZ.A)(lZ.gameNameWithVariation, (ZZ => kZ(ZZ)), bQ);
-       (0, Vf.i)(bQ && (0, MZ.x)(lZ.gameNameWithVariation, bQ));
-       const XQ = Ef.featureFlags.canUseCustomLobbies && !0 === Kf.canCreateCustomLobbies;
-       (0, zZ.useEffect)((() => {
-         XQ && (0, Yf.f)()
-       }), [XQ]);
-       const EQ = (0, HZ.jsx)("div", {
-         className: "GameInformationPageContentAnchor",
-         children: (0, HZ.jsx)(PZ, {
-           gameNameWithVariation: wZ.gameNameWithVariation
-         })
-       });
-       return (0, HZ.jsx)(HZ.Fragment, {
-         children: (0, HZ.jsxs)("article", {
- ... (398 more removed lines; see GitHub link above)
+           const ik = Tk.parent;
+           return !(!Sk().isCallExpression(ik) || ik.expression.getText(ek) !== Ck) && (Tk === Xk ? !Ak.includes(Ck) : Jk(ik, Tk))
+         }(kk, Xk, ek)));
+       return dk ? (0, wk.c)(kk, Yk.map((kk => ({
+         from: kk.parent.getStart(Xk),
+         to: kk.parent.getEnd(),
+         text: kk.getText(Xk)
+       })))) : kk
+     }
+     const bk = new Map([
+       ["api.sendMessage", 1],
+       ["api.broadcastMessage", 0]
+     ]);
+ 
+     function rk(kk, ek) {
+       return Sk().isIdentifier(kk) ? kk.text === ek : kk.elements.some((kk => !Sk().isOmittedExpression(kk) && rk(kk.name, ek)))
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1833-L1836` → after: `L1118-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L1118-L1119) · [Before (L1833-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1833-L1836)

```diff
-       let {
-         variation: fZ,
-         isSelected: QZ,
-         children: sZ
+       const {
+         parent: ek
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1838-L1866` → after: `L1121-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1121-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L1121-L1241) · [Before (L1838-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1838-L1866)

```diff
-       const NZ = ZQ.e[fZ],
-         IZ = (0, pZ.j)(fZ, (0, pZ.l)(NZ)),
-         CZ = (0, GZ.g)(IZ),
-         KZ = (0, yZ.d)([(0, pZ.h)(fZ, (0, pZ.c)(NZ))]);
-       return (0, HZ.jsxs)(aZ.d, {
-         as: kf.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, MZ.x)(fZ),
-         replace: !0,
-         className: uZ()("GameInformationVariation", rZ.i, {
-           SelectedGameInformationVariation: QZ
-         }),
-         onClick: ZZ => {
-           if (!(0, Df.d)(ZZ)) return;
-           const QZ = (0, oZ.j)(fZ);
- ... (13 more removed lines; see GitHub link above)
+       return (Sk().isPropertyAccessExpression(ek) || Sk().isPropertyAssignment(ek) || Sk().isPropertySignature(ek) || Sk().isMethodSignature(ek) || Sk().isEnumMember(ek) || Sk().isMethodDeclaration(ek) || Sk().isPropertyDeclaration(ek) || Sk().isGetAccessorDeclaration(ek) || Sk() … [truncated]
+     }
+ 
+     function Lk(kk, ek, Ck, Xk) {
+       let Tk, wk;
+       for (let Jk = kk; !Tk; Jk = Jk.parent) {
+         if (Sk().isFunctionLike(Jk) || Sk().isSourceFile(Jk)) return;
+         const ek = Sk().isForStatement(Jk) || Sk().isForInStatement(Jk) || Sk().isForOfStatement(Jk) ? Jk.initializer : void 0;
+         if (void 0 !== ek && Sk().isVariableDeclarationList(ek) && ek.declarations.some((ek => rk(ek.name, kk.text))) || Sk().isCatchClause(Jk) && void 0 !== Jk.variableDeclaration && rk(Jk.variableDeclaration.name, kk.text)) return;
+         if (Sk().isBlock(Jk) || Sk().isCaseClause(Jk) || Sk().isDefaultClause(Jk)) {
+           const ek = Mk(Jk.statements, kk.text);
+           if ("other" === ek || ek && !Sk().isBlock(Jk)) return;
+           ek && Sk().isBlock(Jk) && (Tk = Jk, wk = ek)
+         }
+       }
+       const ik = wk;
+ ... (105 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1869` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L1244) · [Before (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1869)

```diff
-   10638: (ZZ, fZ, QZ) => {
+   55614: (kk, ek, Ck) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1871-L1872` → after: `L1246-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1246-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L1246-L1252) · [Before (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1871-L1872)

```diff
-       b: () => rZ,
-       e: () => NZ
+       e: () => Bk,
+       g: () => ke,
+       j: () => Se,
+       l: () => Ce,
+       n: () => Xe,
+       p: () => ee,
+       q: () => Nk
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1874-L1878` → after: `L1254-L18567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1254-L18567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L1254-L18567) · [Before (L1874-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1874-L1878)

```diff
-     var aZ = QZ(8405);
-     const sZ = "#35436e",
-       GZ = 3,
-       pZ = "#35436e",
-       yZ = 4.5;
+     var Xk = Ck(758),
+       Sk = Ck(55462),
+       Tk = Ck.n(Sk),
+       wk = Ck(55559),
+       ik = Ck(55577),
+       Gk = Ck(55554),
+       Vk = Ck(900);
+     const Yk = "inbuiltLevel",
+       dk = new Set(["magnitude", "strength", "power", "potency"]),
+       uk = /^api\.applyEffect has no setting called "([^"]+)"\. It takes \{[^}]*\binbuiltLevel\?[^}]*\}\.$/;
+ 
+     function Kk(kk) {
+       const ek = void 0 !== kk && Tk().isNumericLiteral(kk) ? Number(kk.text) : 0;
+       return Number.isInteger(ek) && ek >= 1 && ek <= Vk.i
+     }
+ 
+ ... (17298 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1880-L1882` → after: `L18569-L18571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18569-L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18569-L18571) · [Before (L1880-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1880-L1882)

```diff
-     function rZ(ZZ) {
-       return gZ(ZZ, sZ, GZ)
-     }
+   function ck(kk, ek) {
+     return kk.id === ek.id || "custom" === kk.provider && "custom" === ek.provider && kk.baseUrl === ek.baseUrl
+   }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1884-L1885` → after: `L18573-L18579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18573-L18579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18573-L18579) · [Before (L1884-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1884-L1885)

```diff
-     function NZ(ZZ) {
-       return gZ(ZZ, pZ, yZ)
+   function Ak(kk) {
+     if ("custom" !== kk.provider) return !0;
+     try {
+       var ek;
+       return new URL(null !== (ek = kk.baseUrl) && void 0 !== ek ? ek : "").protocol.startsWith("http")
+     } catch {
+       return !1
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1888-L1900` → after: `L18583-L18587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18583-L18587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18583-L18587) · [Before (L1888-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1888-L1900)

```diff
-     function gZ(ZZ, fZ, QZ) {
-       const sZ = IZ((0, aZ.b)(fZ)),
-         GZ = ZZ => {
-           return fZ = IZ(ZZ), aZ = sZ, (Math.max(fZ, aZ) + .05) / (Math.min(fZ, aZ) + .05) >= QZ;
-           var fZ, aZ
-         },
-         pZ = (0, aZ.b)(ZZ);
-       if (GZ(pZ)) return ZZ;
-       for (let yZ = 5; yZ < 100; yZ += 5) {
-         const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
-         if (GZ(ZZ)) return (0, aZ.d)(ZZ)
-       }
-       return "#ffffff"
+   function yk(kk) {
+     try {
+       return "undefined" === typeof window ? null : window[kk]
+     } catch (ek) {
+       return console.warn(`AI Helper: no ${kk}`, ek), null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1902-L1908` → after: `L18589-L18602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18589-L18602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18589-L18602) · [Before (L1902-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1902-L1908)

```diff
- 
-     function IZ(ZZ) {
-       const [fZ, QZ, aZ] = ZZ.map((ZZ => {
-         const fZ = ZZ / 255;
-         return fZ <= .03928 ? fZ / 12.92 : ((fZ + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * fZ + .7152 * QZ + .0722 * aZ
+   }
+   const Uk = new class {
+     constructor(kk, ek) {
+       var Ck;
+       this.session = kk, this.local = ek, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = kk => (this.listeners.add(kk), () => {
+         this.listeners.delete(kk)
+       });
+       for (const Tk of [kk, ek]) null !== Tk && void 0 !== Tk && Tk.getItem(Pk) && !this.read(Tk) && Tk.removeItem(Pk);
+       const Xk = this.read(kk),
+         Sk = this.read(ek);
+       this.state = null !== Xk && void 0 !== Xk && Xk.remember ? null !== Sk && void 0 !== Sk && Sk.remember ? Sk : {
+         ...Xk,
+         remember: !1
+       } : null !== (Ck = null !== Xk && void 0 !== Xk ? Xk : Sk) && void 0 !== Ck ? Ck : xk, this.ownsRemembered = this.state.remember && null !== Sk
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1910-L1969` → after: `L18604-L18658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18604-L18658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18604-L18658) · [Before (L1910-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1910-L1969)

```diff
-   },
-   10149: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => oZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1909),
-       GZ = QZ(1957),
-       pZ = QZ(3040),
-       yZ = QZ(1422),
-       rZ = QZ(1923),
-       NZ = QZ(1794),
-       gZ = QZ(1829),
-       IZ = QZ(1360),
-       CZ = QZ.n(IZ),
-       KZ = QZ(10141),
- ... (44 more removed lines; see GitHub link above)
+     nextUsedAt() {
+       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     }
+     activeKey() {
+       const kk = this.state.selected,
+         ek = kk ? this.state.keys.find((ek => ek.id === kk.keyId)) : void 0,
+         Ck = null === ek || void 0 === ek ? void 0 : ek.models.find((ek => ek.id === (null === kk || void 0 === kk ? void 0 : kk.modelId)));
+       return ek && Ck ? {
+         ...ek,
+         model: Ck
+       } : null
+     }
+     addKey(kk, ek, Ck) {
+       var Xk, Sk, Tk;
+       const wk = this.state.keys.find((ek => "custom" === ek.provider && ek.baseUrl === kk.baseUrl)),
+         ik = "custom" !== kk.provider ? kk.provider : null !== (Xk = null === wk || void 0 === wk ? void 0 : wk.id) && void 0 !== Xk ? Xk : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+ ... (39 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1972-L1983` → after: `L18661-L18670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18661-L18670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18661-L18670) · [Before (L1972-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1972-L1983)

```diff
-     var qZ = QZ(1509),
-       zZ = QZ(1782),
-       hZ = QZ(1599);
- 
-     function oZ(ZZ) {
-       zZ.NotificationProvider.showCustomPopup({
-         body: () => (0, vZ.jsx)(nZ, {
-           ...ZZ
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
+     select(kk) {
+       const ek = this.nextUsedAt(),
+         Ck = null === kk ? this.state.keys : this.state.keys.map((Ck => Ck.id === kk.keyId ? {
+           ...Ck,
+           usedAt: ek,
+           usedModelId: kk.modelId
+         } : Ck));
+       this.update({
+         keys: Ck,
+         selected: kk
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1986-L2001` → after: `L18673-L18713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18673-L18713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18673-L18713) · [Before (L1986-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L1986-L2001)

```diff
- 
-     function nZ(ZZ) {
-       let {
-         schematicId: fZ,
-         canOverride: QZ,
-         onApprovalChanged: IZ
-       } = ZZ;
-       const {
-         t: CZ
-       } = (0, qZ.J)(), {
-         userContext: KZ
-       } = (0, yZ.d)(), zZ = (0, pZ.b)(), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(null), [bZ, AZ] = (0, aZ.useState)(!1), WZ = (0, aZ.useCallback)((() => {
-         cZ(null), GZ.c.getGameApprovalInfo(KZ, fZ).then((ZZ => {
-           zZ.current && nZ(ZZ)
-         })).catch((ZZ => {
-           console.error("Failed to get game approval info", ZZ), zZ.current && cZ(CZ("studio:approvalLoadFailed"))
+     refreshModels(kk, ek, Ck) {
+       const Xk = this.state.keys.find((ek => ek.id === kk));
+       if (!Xk || Ck && (Xk.key !== Ck.key || Xk.baseUrl !== Ck.baseUrl)) return !1;
+       const Sk = [...ek.map((kk => {
+           const ek = Xk.models.find((ek => ek.id === kk.id));
+           return {
+             ...kk,
+             ...!1 === (null === ek || void 0 === ek ? void 0 : ek.nativeTools) ? {
+               nativeTools: !1
+             } : {},
+             ...null !== ek && void 0 !== ek && ek.typed ? {
+               typed: !0
+             } : {}
+           }
+         })), ...Xk.models.filter((kk => kk.typed && !ek.some((ek => ek.id === kk.id))))],
+         Tk = this.state.selected,
+ ... (25 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2080-L2155` → after: `L18717-L18739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18717-L18739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18717-L18739) · [Before (L2080-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2080-L2155)

```diff
-   },
-   10141: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ,
-       g: () => pZ
-     });
-     var aZ = QZ(167),
-       sZ = QZ(1509);
-     const GZ = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
- ... (60 more removed lines; see GitHub link above)
+     removeKey(kk) {
+       var ek;
+       const Ck = this.state,
+         Xk = Ck.keys.findIndex((ek => ek.id === kk)),
+         Sk = Ck.keys[Xk];
+       if (!Sk) return () => {};
+       const Tk = Ck.keys.filter((ek => ek.id !== kk)),
+         wk = (null === (ek = Ck.selected) || void 0 === ek ? void 0 : ek.keyId) === kk ? null : Ck.selected;
+       return this.update({
+         keys: Tk,
+         selected: wk,
+         remember: Tk.length > 0 && Ck.remember
+       }), () => {
+         var ek;
+         if (this.state.keys.some((kk => ck(kk, Sk)))) return;
+         const Tk = [...this.state.keys];
+ ... (7 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2158-L2160` → after: `L18742-L18743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18742-L18743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18742-L18743) · [Before (L2158-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2158-L2160)

```diff
- 
-     function yZ(ZZ) {
-       return null === ZZ.manualOverride && ZZ.rows.some((ZZ => "reportHold" === ZZ.kind && !ZZ.passed))
+     removeAll() {
+       this.update(xk), this.local && null !== this.local.getItem(Pk) && (this.local.setItem(Pk, JSON.stringify(xk)), this.local.removeItem(Pk))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2162-L2213` → after: `L18745-L18752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18745-L18752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18745-L18752) · [Before (L2162-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2162-L2213)

```diff
-   },
-   13577: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qZ,
-       c: () => zZ
-     });
-     var aZ = QZ(459),
-       sZ = QZ(913),
-       GZ = QZ(164),
-       pZ = QZ(1331),
-       yZ = QZ(746),
-       rZ = QZ(2637),
-       NZ = QZ(3146),
-       gZ = QZ(1957),
-       IZ = QZ(1782),
-       CZ = QZ(1428),
- ... (36 more removed lines; see GitHub link above)
+     setRemember(kk) {
+       var ek;
+       const Ck = kk && !this.ownsRemembered ? this.read(this.local) : null,
+         Xk = (null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.keys) && void 0 !== ek ? ek : []).filter((kk => this.state.keys.every((ek => !ck(ek, kk)))));
+       this.update({
+         remember: kk,
+         keys: [...Xk, ...this.state.keys]
+       })
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2215-L2219` → after: `L18754-L18761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18754-L18761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18754-L18761) · [Before (L2215-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2215-L2219)

```diff
- 
-     function zZ(ZZ, fZ) {
-       !0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.takenDown) ? JZ(ZZ, ZZ("general:cantJoinThisGame"), sZ.d.customGameTakenDown.text) : oZ(ZZ, "lock", ZZ("studio:gameTakenDownTitle", {
-         game: fZ.name
-       }), ZZ("studio:viewInStudio"), fZ.schematicId)
+     otherTabChanged(kk) {
+       var ek;
+       if (!this.state.remember) return;
+       const Ck = kk ? this.parse(kk) : null;
+       Ck ? (this.state = Ck, this.ownsRemembered = Ck.remember) : (this.ownsRemembered = !1, this.state = {
+         ...this.state,
+         remember: !1
+       }), null === (ek = this.session) || void 0 === ek || ek.setItem(Pk, JSON.stringify(this.state)), this.notify()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2221-L2223` → after: `L18763-L18764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18763-L18764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18763-L18764) · [Before (L2221-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2221-L2223)

```diff
- 
-     function hZ() {
-       return (0, GZ.v)(rZ.gameBridge.latest("connectedGame").gameNameWithVariation)
+     notify() {
+       for (const kk of this.listeners) kk()
```
